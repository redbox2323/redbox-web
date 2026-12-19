// Sklad merche: web ukazuje jen varianty, které Printful právě umí vyrobit, a jednou týdně pošle přehled změn.
//
// Zdroj pravdy je Printful (API v1):
//   /store/products/@{external_id}  -> naše varianty v obchodě Printfulu, pole availability_status
//                                      (active | discontinued | out_of_stock | temporary_out_of_stock)
//   /products/{product_id}          -> katalog výrobce: všechny barvy a velikosti, in_stock a stav po regionech
//   /store/products                 -> seznam produktů v obchodě (hlídání nových a vyřazených)
//
// Snímek skladu se ukládá do KV (binding MERCH_STOCK). U varianty mimo sklad si pamatuje, odkdy chybí,
// aby report poznal „dlouho mimo sklad“. Bez KV vše funguje, jen se snímek drží v mezipaměti a délka výpadku se neví.
// Částečný výpadek Printfulu nikdy nevymaže nabídku: u produktu, který se nepodařilo načíst, zůstane poslední známý stav.
import { STOCK_WATCH, STOCK_REGION, LONG_OUT_DAYS, STOCK_CHUNK } from "./catalog.js";
import { PRODUCTS } from "./products.js";

const KEY = "stock:v1";
const CACHE_URL = "https://stock.redbox.internal/v1";
const FRESH_MS = 6 * 3600 * 1000; // /api/stock po 6 h obnoví snímek na pozadí
const OK_REGION = ["in_stock", "stocked_on_demand"];
let memo = null; // poslední snímek v tomto běhu workeru

const pfHeaders = (env) => ({
  Authorization: "Bearer " + env.PRINTFUL_API_TOKEN,
  ...(env.PRINTFUL_STORE_ID ? { "X-PF-Store-Id": String(env.PRINTFUL_STORE_ID) } : {}),
});
async function pf(env, path) {
  const r = await fetch("https://api.printful.com" + path, { headers: pfHeaders(env) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.result) throw new Error("printful " + r.status + " " + path);
  return d;
}
// Stejný převod jako tools/merch/build.py (slug = external_id malými písmeny, jiné znaky -> pomlčka)
const slugify = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// slug webu -> external_id v Printfulu (u všech stejné, jen bunda má v Printfulu vlastní ID)
const EXT = {};
const extId = (slug) => EXT[slug] || slug;
const webSlug = (p) => (/bomber/i.test(p.name || "") && !PRODUCTS[slugify(p.external_id)] ? "varsity-bomber-jacket" : slugify(p.external_id));

// Katalogová varianta je k dispozici, když ji výrobce má v našem regionu (nebo obecně in_stock, když region chybí)
function catalogOk(v) {
  const reg = (v.availability_status || []).find((x) => x.region === STOCK_REGION);
  return reg ? OK_REGION.includes(reg.status) : v.in_stock !== false;
}

// Živý stav jednoho produktu: { variants: { "Barva|Velikost": status }, unknown: [...], options: [...] }
// cat = mezipaměť katalogu výrobce v rámci jednoho běhu (víc našich produktů sdílí stejný výrobek)
export async function productStock(env, slug, cat = {}) {
  const known = (PRODUCTS[slug] && PRODUCTS[slug].v) || {};
  const bySync = {};
  for (const [k, v] of Object.entries(known)) bySync[v[0]] = k;
  const sp = (await pf(env, "/store/products/@" + encodeURIComponent(extId(slug)))).result;
  const sv = sp.sync_variants || [];
  const pid = (sv.find((v) => v.product && v.product.product_id) || {}).product;
  let vars = [];
  if (pid) {
    const id = pid.product_id;
    if (!cat[id]) cat[id] = pf(env, "/products/" + id).then((d) => d.result.variants || []);
    vars = await cat[id];
  }
  const catById = Object.fromEntries(vars.map((v) => [v.id, v]));
  const variants = {}, unknown = [];
  for (const v of sv) {
    const key = bySync[v.id];
    const c = catById[v.variant_id];
    let st = v.availability_status || "active";
    if (st === "active" && c && !catalogOk(c)) st = "out_of_stock";
    if (key) variants[key] = st;
    else unknown.push({ key: (v.color || "") + "|" + (v.size || ""), status: st }); // v Printfulu přidaná po posledním buildu
  }
  // co web zná, ale v obchodě Printfulu už není
  for (const k of Object.keys(known)) if (!(k in variants)) variants[k] = "removed";
  // díry v naší nabídce: barva i velikost už prodáváme, jen ne v této kombinaci, a výrobce ji má skladem
  // (celý katalog výrobce s desítkami dalších barev do reportu nepatří)
  const mine = new Set(sv.map((v) => v.variant_id));
  const cols = new Set(sv.map((v) => v.color || "")), sizes = new Set(sv.map((v) => v.size || ""));
  const free = vars.filter((v) => !mine.has(v.id) && catalogOk(v));
  const options = free.filter((v) => cols.has(v.color || "") && sizes.has(v.size || "")).map((v) => (v.color || "") + "|" + (v.size || ""));
  return { variants, unknown, options };
}

const isOut = (st) => st !== "active";
export const watched = () => (STOCK_WATCH === "all" ? Object.keys(PRODUCTS) : STOCK_WATCH);

// Další dávka snímku. Cloudflare dovolí workeru jen omezený počet dotazů na jedno spuštění, proto se produkty
// procházejí po STOCK_CHUNK kusech dokola (cron každou hodinu). prev = předchozí snímek: produkty mimo dávku
// i ty, které se teď nepodařilo načíst, si ponechají poslední známý stav a datum „mimo sklad od“.
export async function refreshStock(env, prev) {
  const now = new Date().toISOString();
  const old = (prev && prev.products) || {};
  const all = watched();
  const snap = { ...(prev || {}), updatedAt: now, products: {} };
  Object.assign(EXT, (prev && prev.store && prev.store.ext) || {});
  for (const s of all) if (old[s]) snap.products[s] = old[s];
  let cursor = prev && prev.cursor < all.length ? prev.cursor : 0;
  const cat = {};
  // na začátku každého kola i seznam produktů v obchodě Printfulu (nové a vyřazené produkty)
  if (cursor === 0 || !snap.store) {
    try {
      const ids = [];
      for (let off = 0; ; off += 100) {
        const d = await pf(env, "/store/products?limit=100&offset=" + off);
        ids.push(...d.result.map((p) => { const slug = webSlug(p); if (slug !== p.external_id) EXT[slug] = p.external_id; return { slug, name: p.name, ext: p.external_id }; }));
        if (!d.paging || off + 100 >= d.paging.total) break;
      }
      if (!ids.length) throw new Error("empty store list");
      const inStore = new Set(ids.map((x) => x.slug));
      snap.store = { checkedAt: now, ext: Object.fromEntries(ids.filter((x) => x.slug !== x.ext).map((x) => [x.slug, x.ext])), notOnWeb: ids.filter((x) => !PRODUCTS[x.slug]), missing: Object.keys(PRODUCTS).filter((s) => !inStore.has(s)) };
    } catch (e) {
      snap.store = { ...(snap.store || { notOnWeb: [], missing: [] }), error: e.message };
    }
  }
  for (const slug of all.slice(cursor, cursor + STOCK_CHUNK)) {
    try {
      const s = await productStock(env, slug, cat);
      const before = (old[slug] && old[slug].variants) || {};
      const variants = {};
      for (const [k, st] of Object.entries(s.variants)) {
        const b = before[k];
        variants[k] = isOut(st) ? { st, since: b && isOut(b.st) && b.since ? b.since : now } : { st };
      }
      snap.products[slug] = { variants, unknown: s.unknown, options: s.options, checkedAt: now };
    } catch (e) {
      snap.products[slug] = { ...(old[slug] || { variants: {}, unknown: [], options: [] }), error: e.message }; // poslední platný stav zůstává
    }
  }
  cursor += STOCK_CHUNK;
  if (cursor >= all.length) { cursor = 0; snap.cycleAt = now; }
  snap.cursor = cursor;
  snap.errors = [...Object.entries(snap.products).filter(([, p]) => p.error).map(([s, p]) => s + ": " + p.error), ...(snap.store && snap.store.error ? ["seznam produktů: " + snap.store.error] : [])];
  snap.ok = !snap.errors.length;
  if (snap.ok) snap.lastOk = now;
  return snap;
}

// ---------- uložení snímku ----------
export async function loadSnap(env) {
  if (env.MERCH_STOCK) {
    try { const s = await env.MERCH_STOCK.get(KEY, "json"); if (s) return (memo = s); } catch (e) { console.log("kv read", e.message); }
  }
  if (memo) return memo;
  try { const r = await caches.default.match(CACHE_URL); if (r) return (memo = await r.json()); } catch (e) {}
  return null;
}
async function saveSnap(env, snap) {
  memo = snap;
  if (env.MERCH_STOCK) { try { await env.MERCH_STOCK.put(KEY, JSON.stringify(snap)); } catch (e) { console.log("kv write", e.message); } }
  try { await caches.default.put(CACHE_URL, new Response(JSON.stringify(snap), { headers: { "content-type": "application/json", "cache-control": "max-age=604800" } })); } catch (e) {}
}
export async function updateStock(env) {
  const snap = await refreshStock(env, await loadSnap(env));
  await saveSnap(env, snap);
  return snap;
}

// ---------- pro web ----------
// Webu stačí, co je mimo sklad: { updatedAt, products: { slug: ["Barva|Velikost", …] } }
export const publicStock = (snap) => ({
  updatedAt: snap.updatedAt,
  products: Object.fromEntries(Object.entries(snap.products || {}).map(([s, p]) => [s, Object.entries(p.variants).filter(([, v]) => isOut(v.st)).map(([k]) => k)]).filter(([, out]) => out.length)),
});

export async function stockResponse(env, ctx) {
  const json = (d, status = 200, cache = "public, max-age=300") => new Response(JSON.stringify(d), { status, headers: { "content-type": "application/json", "cache-control": cache } });
  if (!env.PRINTFUL_API_TOKEN) return json({ error: "not configured" }, 503, "no-store");
  let snap = await loadSnap(env);
  if (!snap) {
    try { snap = await updateStock(env); } catch (e) { return json({ error: "stock unavailable" }, 502, "no-store"); }
  } else if (Date.now() - Date.parse(snap.updatedAt) > FRESH_MS && ctx) {
    ctx.waitUntil(updateStock(env).catch((e) => console.log("stock refresh", e.message)));
  }
  return json(publicStock(snap));
}

// Kontrola těsně před platbou (živě z Printfulu). Vrátí seznam řádků mimo sklad.
// Když Printful neodpovídá, nákup neblokuje (výpadek dat není vyprodání); objednávka v Printfulu stejně čeká na potvrzení.
export async function outOfStock(env, lines) {
  const out = [];
  const w = watched(), cat = {};
  // nejvýš 10 různých produktů (limit dotazů workeru); zbytek hlídá hodinová obnova skladu
  const slugs = [...new Set(lines.map((l) => l.slug).filter((s) => w.includes(s)))].slice(0, 10);
  for (const slug of slugs) {
    let s;
    try { s = await productStock(env, slug, cat); } catch (e) { console.log("stock check skipped", slug, e.message); continue; }
    for (const l of lines) if (l.slug === slug && isOut(s.variants[l.key] || "removed")) out.push({ slug, color: l.color, size: l.size });
  }
  return out;
}

// ---------- týdenní report ----------
const day = (iso) => (iso ? iso.slice(0, 10) : "?");
const daysSince = (iso) => Math.floor((Date.now() - Date.parse(iso)) / 86400000);
const label = (k) => k.split("|").filter((x) => x && x !== "One size").join(" / ") || k;
const ST = { discontinued: "vyřazeno výrobcem", removed: "chybí v obchodě Printfulu", out_of_stock: "mimo sklad", temporary_out_of_stock: "dočasně mimo sklad" };

export function stockReport(snap, kv) {
  const L = [], name = (s) => (PRODUCTS[s] ? PRODUCTS[s].name : s);
  let found = 0;
  const sec = (title, rows) => { if (rows.length) { found++; L.push("", title, ...rows.map((r) => "  • " + r)); } };
  const gone = [], long = [], short = [], options = [], unknown = [];
  for (const [slug, p] of Object.entries(snap.products || {})) {
    for (const [k, v] of Object.entries(p.variants)) {
      if (!isOut(v.st)) continue;
      const row = name(slug) + " – " + label(k) + " (" + (ST[v.st] || v.st) + (kv ? ", od " + day(v.since) : "") + ")";
      if (v.st === "discontinued" || v.st === "removed") gone.push(row);
      else if (kv && daysSince(v.since) >= LONG_OUT_DAYS) long.push(row);
      else short.push(row);
    }
    if (p.options.length) options.push(name(slug) + ": " + p.options.map(label).join(", "));
    if (p.unknown.length) unknown.push(name(slug) + ": " + p.unknown.map((u) => label(u.key)).join(", "));
  }
  L.push("Merch – týdenní přehled skladu (" + day(snap.updatedAt) + ")");
  L.push("Hlídané produkty: " + watched().length + ", celé kolo kontroly naposledy dokončeno " + day(snap.cycleAt) + ".");
  if (!snap.ok) L.push("", "POZOR: část dat se nepodařilo načíst, u nich platí poslední známý stav (vše v pořádku naposledy " + day(snap.lastOk) + "):", ...snap.errors.map((e) => "  • " + e));
  sec("Nahradit – výrobce variantu vyřadil:", gone);
  sec("Zvážit náhradu – mimo sklad " + LONG_OUT_DAYS + " a více dní (na webu skryto):", long);
  sec("Krátce mimo sklad (na webu skryto, vrátí se samo):", short);
  sec("Díry v nabídce – naše barva i velikost, jen ne v této kombinaci; výrobce ji má skladem (lze doplnit v Printfulu):", options);
  sec("Přidáno v Printfulu, web to ještě nezná (spustit tools/merch/build.py):", unknown);
  if (snap.store && snap.store.checkedAt) {
    sec("Nové produkty v obchodě Printfulu, které nejsou na webu:", snap.store.notOnWeb.map((x) => x.name + " (" + x.slug + ")"));
    sec("Na webu, ale v obchodě Printfulu chybí (na webu je skrýt):", snap.store.missing.map(name));
  }
  if (!kv) L.push("", "Poznámka: chybí úložiště MERCH_STOCK (KV), proto report nezná, odkdy je co mimo sklad.");
  if (!found && snap.ok) L.push("", "Vše skladem, beze změn.");
  return L.join("\n");
}

export async function weeklyReport(env, snap) {
  const text = stockReport(snap, !!env.MERCH_STOCK);
  if (!env.CONTACT_MAIL) { console.log(text); return; }
  await env.CONTACT_MAIL.send({
    from: { email: env.CONTACT_FROM || "web@redboxrecords.com", name: "Red Box web" },
    to: env.CONTACT_TO,
    subject: "[Merch] Týdenní přehled skladu " + day(snap.updatedAt),
    text,
  });
}

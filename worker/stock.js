// Sklad merche: web ukazuje jen varianty, které Printful právě umí vyrobit, a jednou týdně pošle e-mail, když je o čem rozhodnout.
//
// Zdroj pravdy je Printful (API v1):
//   /store/products/{id}            -> naše varianty v obchodě Printfulu, pole availability_status
//                                      (active | discontinued | out_of_stock | temporary_out_of_stock)
//   /products/{product_id}          -> katalog výrobce: všechny barvy a velikosti, in_stock a stav po regionech
//   /store/products                 -> seznam produktů v obchodě (hlídání nových a vyřazených)
//
// Snímek skladu se ukládá do KV (binding MERCH_STOCK). U varianty mimo sklad si pamatuje, odkdy chybí,
// aby report poznal „dlouho mimo sklad“. Bez KV vše funguje, jen se snímek drží v mezipaměti a délka výpadku se neví.
// Částečný výpadek Printfulu nikdy nevymaže nabídku: u produktu, který se nepodařilo načíst, zůstane poslední známý stav.
import { STOCK_WATCH, STOCK_REGION, LONG_OUT_DAYS, STOCK_CHUNK } from "./catalog.js";
import { PRODUCTS } from "./products.js";
import { PF_IDS, PF_SKIP, PF_IGNORE } from "./printful-ids.js";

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
// Web a Printful se párují přes číselné ID produktu v Printfulu (worker/printful-ids.js, píše build.py).
// Podle external_id to nejde: produkty založené ručně v Printfulu tam mají náhodný kód, ne slug webu.
// Jeden produkt webu může být složený ze dvou produktů v Printfulu (každý má jiné barvy).
const pfIds = (slug) => PF_IDS[slug] || [];
const STORE_V = 2; // podoba snap.store; starší snímek se načte znovu

// Katalogová varianta je k dispozici, když ji výrobce má v našem regionu (nebo obecně in_stock, když region chybí)
function catalogOk(v) {
  const reg = (v.availability_status || []).find((x) => x.region === STOCK_REGION);
  return reg ? OK_REGION.includes(reg.status) : v.in_stock !== false;
}

// Živý stav jednoho produktu: { variants: { "Barva|Velikost": status }, unknown: [...] }
// cat = mezipaměť katalogu výrobce v rámci jednoho běhu (víc našich produktů sdílí stejný výrobek)
export async function productStock(env, slug, cat = {}) {
  const known = (PRODUCTS[slug] && PRODUCTS[slug].v) || {};
  const bySync = {};
  for (const [k, v] of Object.entries(known)) bySync[v[0]] = k;
  const ids = pfIds(slug);
  if (!ids.length) throw new Error("chybí ID v worker/printful-ids.js");
  const sv = [];
  for (const id of ids) for (const v of (await pf(env, "/store/products/" + id)).result.sync_variants || []) sv.push({ ...v, from: id });
  const vars = [];
  for (const id of new Set(sv.map((v) => v.product && v.product.product_id).filter(Boolean))) {
    if (!cat[id]) cat[id] = pf(env, "/products/" + id).then((d) => d.result.variants || []);
    vars.push(...(await cat[id]));
  }
  const catById = Object.fromEntries(vars.map((v) => [v.id, v]));
  const variants = {}, unknown = [];
  for (const v of sv) {
    const key = bySync[v.id];
    const c = catById[v.variant_id];
    let st = v.availability_status || "active";
    if (st === "active" && c && !catalogOk(c)) st = "out_of_stock";
    if (key) variants[key] = st;
    else {
      const k = (v.color || "") + "|" + (v.size || "");
      // přidaná v Printfulu po posledním buildu; barvy vynechané schválně (SKIP v meta.py) a stejná varianta z druhé kopie se nehlásí
      if (!known[k] && !(PF_SKIP[v.from] || []).includes(v.color || "")) unknown.push({ key: k, status: st });
    }
  }
  // co web zná, ale v obchodě Printfulu už není
  for (const k of Object.keys(known)) if (!(k in variants)) variants[k] = "removed";
  return { variants, unknown };
}

const isOut = (st) => st !== "active";
export const watched = () => (STOCK_WATCH === "all" ? Object.keys(PRODUCTS) : STOCK_WATCH);

// Další dávka snímku. Cloudflare dovolí workeru jen omezený počet dotazů na jedno spuštění, proto se produkty
// procházejí po STOCK_CHUNK kusech dokola (cron každých 10 minut). prev = předchozí snímek: produkty mimo dávku
// i ty, které se teď nepodařilo načíst, si ponechají poslední známý stav a datum „mimo sklad od“.
export async function refreshStock(env, prev) {
  const now = new Date().toISOString();
  const old = (prev && prev.products) || {};
  const all = watched();
  const snap = { ...(prev || {}), updatedAt: now, products: {} };
  for (const s of all) if (old[s]) snap.products[s] = old[s];
  let cursor = prev && prev.cursor < all.length ? prev.cursor : 0;
  const cat = {};
  // na začátku každého kola i seznam produktů v obchodě Printfulu (nové a vyřazené produkty)
  if (cursor === 0 || !snap.store || snap.store.v !== STORE_V) {
    try {
      const ids = [];
      for (let off = 0; ; off += 100) {
        const d = await pf(env, "/store/products?limit=100&offset=" + off);
        ids.push(...d.result.map((p) => ({ id: p.id, name: p.name })));
        if (!d.paging || off + 100 >= d.paging.total) break;
      }
      if (!ids.length) throw new Error("empty store list");
      const inStore = new Set(ids.map((x) => x.id)), onWeb = new Set([...Object.values(PF_IDS).flat(), ...PF_IGNORE]);
      snap.store = { v: STORE_V, checkedAt: now, notOnWeb: ids.filter((x) => !onWeb.has(x.id)), missing: Object.keys(PRODUCTS).filter((s) => !pfIds(s).some((id) => inStore.has(id))) };
    } catch (e) {
      snap.store = { ...(snap.store && snap.store.v === STORE_V ? snap.store : { notOnWeb: [], missing: [] }), error: e.message };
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
      snap.products[slug] = { variants, unknown: s.unknown, checkedAt: now };
    } catch (e) {
      snap.products[slug] = { ...(old[slug] || { variants: {}, unknown: [] }), error: e.message }; // poslední platný stav zůstává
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
  // nejvýš 10 různých produktů (limit dotazů workeru); zbytek hlídá průběžná obnova skladu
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

// Přehled má dvě části: k rozhodnutí (jen ta chodí e-mailem) a zbytek, který se řeší sám nebo ho vyřídí správce (/api/stock-report).
function reportParts(snap, kv) {
  const name = (s) => (PRODUCTS[s] ? PRODUCTS[s].name : s);
  const gone = [], long = [], short = [], unknown = [];
  const group = (slug, list) => name(slug) + ": " + list.map(([k, v]) => label(k) + " (" + (ST[v.st] || v.st) + (kv ? ", od " + day(v.since) : "") + ")").join(", ");
  for (const [slug, p] of Object.entries(snap.products || {})) {
    const out = Object.entries(p.variants).filter(([, v]) => isOut(v.st));
    const dead = ([, v]) => v.st === "discontinued" || v.st === "removed";
    const old = ([, v]) => kv && daysSince(v.since) >= LONG_OUT_DAYS;
    const g = out.filter(dead), l = out.filter((x) => !dead(x) && old(x)), s = out.filter((x) => !dead(x) && !old(x));
    if (g.length) gone.push(group(slug, g));
    if (l.length) long.push(group(slug, l));
    if (s.length) short.push(group(slug, s));
    if (p.unknown.length) unknown.push(name(slug) + ": " + p.unknown.map((u) => label(u.key)).join(", "));
  }
  const store = snap.store && snap.store.v === STORE_V ? snap.store : { notOnWeb: [], missing: [] };
  const stale = !snap.ok && (!snap.lastOk || daysSince(snap.lastOk) >= 3);
  return {
    decide: [
      ["Vyřazeno výrobcem nebo smazáno v Printfulu (na webu skryto) – nahradit, nebo zrušit?", gone],
      ["Mimo sklad " + LONG_OUT_DAYS + " a více dní (na webu skryto) – nahradit, nebo počkat?", long],
      ["Nové produkty v Printfulu, které nejsou na webu – přidat?", store.notOnWeb.map((x) => x.name + " (" + x.id + ")")],
      ["Produkty na webu, které v Printfulu už nejsou – skrýt?", store.missing.map(name)],
      ["Kontrola skladu má déle než 3 dny chyby – předej tento e-mail Claudovi:", stale ? snap.errors.slice(0, 10).concat(snap.errors.length > 10 ? ["… a dalších " + (snap.errors.length - 10)] : []) : []],
    ],
    info: [
      ["Krátce mimo sklad (na webu skryto, vrátí se samo):", short],
      ["Přidáno v Printfulu, web to ještě nezná (spustit tools/merch/build.py):", unknown],
      ["Nepodařilo se načíst, platí poslední známý stav (vše v pořádku naposledy " + day(snap.lastOk) + "):", snap.errors || []],
    ],
  };
}
const lines = (secs) => secs.filter(([, rows]) => rows.length).flatMap(([title, rows]) => ["", title, ...rows.map((r) => "  • " + r)]);
const head = (snap) => "Hlídané produkty: " + watched().length + ", celé kolo kontroly naposledy dokončeno " + day(snap.cycleAt) + ".";

export function stockReport(snap, kv) {
  const p = reportParts(snap, kv), decide = lines(p.decide), info = lines(p.info);
  return [
    "Merch – přehled skladu (" + day(snap.updatedAt) + ")", head(snap),
    "", "K ROZHODNUTÍ", ...(decide.length ? decide : ["", "Nic."]),
    ...(info.length ? ["", "OSTATNÍ (řeší se bez tebe)", ...info] : []),
    ...(kv ? [] : ["", "Poznámka: chybí úložiště MERCH_STOCK (KV), proto report nezná, odkdy je co mimo sklad."]),
  ].join("\n");
}
// Text e-mailu, nebo null, když není o čem rozhodovat
export function decisionMail(snap, kv) {
  const decide = lines(reportParts(snap, kv).decide);
  return decide.length ? ["Merch – potřebuje tvoje rozhodnutí (" + day(snap.updatedAt) + ")", head(snap), ...decide, "", "Celý přehled: https://redboxrecords.com/api/stock-report"].join("\n") : null;
}

export async function weeklyReport(env, snap) {
  const text = decisionMail(snap, !!env.MERCH_STOCK);
  if (!text) { console.log("merch: nic k rozhodnutí, e-mail se neposílá"); return; }
  if (!env.CONTACT_MAIL) { console.log(text); return; }
  await env.CONTACT_MAIL.send({
    from: { email: env.CONTACT_FROM || "web@redboxrecords.com", name: "Red Box web" },
    to: env.CONTACT_TO,
    subject: "[Merch] K rozhodnutí " + day(snap.updatedAt),
    text,
  });
}

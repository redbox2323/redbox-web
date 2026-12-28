// Kontrola stránek pro vyhledávače (worker/seo.js) bez nasazení: node tools/seo/check.mjs
// 3) obchod: ceny v JSON-LD sedí s pokladnou (worker/products.js), nezveřejněné produkty = 404, nahrazené = přesměrování.
// 1) datové soubory js/*.js obsahují jen data (žádné funkce a výpočty z prohlížeče), 2) každá adresa ze sitemap.xml vrátí stránku s textem.
import fs from "fs"; import vm from "vm"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const { seo } = await import(pathToFileURL(path.join(root, "worker/seo.js")).href);
let fail = 0;
for (const f of ["data", "lyrics", "about", "cz", "returns", "mezi-radky", "merch", "merch-editorial", "merch-media"]) {
  const src = fs.readFileSync(path.join(root, "js", f + ".js"), "utf8");
  const c = { window: {} }; vm.createContext(c); vm.runInContext(src, c);
  const pure = (v) => v === null || ["string", "number", "boolean"].includes(typeof v) || (typeof v === "object" && Object.values(v).every(pure));
  for (const k of Object.keys(c.window)) if (!pure(c.window[k])) { fail++; console.log("NEJSOU JEN DATA:", f + ".js", k); }
}
const env = { ASSETS: { fetch: async (req) => { let p = new URL(req.url).pathname; if (p === "/") p = "/index.html"; try { return new Response(fs.readFileSync(path.join(root, p))); } catch { return new Response("", { status: 404 }); } } } };
const get = async (u) => { const r = await seo(new Request("https://redboxrecords.com" + u), env); return r ? [r.status, await r.text()] : [0, ""]; };
const urls = [...(await get("/sitemap.xml"))[1].matchAll(/<loc>https:\/\/redboxrecords.com([^<]*)<\/loc>/g)].map((m) => m[1]);
for (const u of urls) { const [s, t] = await get(u); if (s !== 200 || !t.includes('class="seo-static"')) { fail++; console.log("CHYBA", u, s); } }
// desky: popisy se vejdou do výsledku hledání, česká a anglická verze na sebe odkazují
const d = {}; new Function("window", fs.readFileSync(path.join(root, "js/data.js"), "utf8"))(d);
const bad = (...x) => { fail++; console.log("CHYBA deska", ...x); };
for (const r of d.RELEASES) {
  for (const x of [r, r.cs].filter(Boolean)) { if ((x.about || "").length > 240) bad(r.slug, "about přes 240 znaků"); if ((x.about || "").length > 160 && !x.metaDesc) bad(r.slug, "delší about potřebuje metaDesc"); if ((x.metaDesc || "").length > 158) bad(r.slug, "metaDesc přes 158 znaků"); }
  const en = (await get("/release/" + r.slug))[1], [cst, cs] = await get("/cs/release/" + r.slug);
  if ((cst === 200) !== !!(r.lang === "cs" && r.cs)) bad(r.slug, "česká verze", cst);
  if (cst === 200) for (const h of [en, cs]) if (!h.includes('hreflang="cs" href="https://redboxrecords.com/cs/release/' + r.slug + '"') || !h.includes('hreflang="en" href="https://redboxrecords.com/release/' + r.slug + '"')) bad(r.slug, "hreflang");
}
for (const n of d.NEWS) if (n.release && !d.RELEASES.some((r) => r.slug === n.release)) bad("novinka", n.slug, "neznámá deska");
if ((await get("/news/r-connections"))[0] !== 301) bad("/news/r-… nepřesměruje");
// autoři skladeb: výjimky z CREDITS musí odpovídat skutečným skladbám a každá píseň má skladatele
const graph = (t) => JSON.parse(t.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
for (const [slug, m] of Object.entries(d.CREDITS.lyricsByTrack)) for (const t of Object.keys(m)) if (!d.RELEASES.some((r) => r.slug === slug && r.tracks.some((x) => x.title === t))) bad("CREDITS neznámá skladba", slug, t);
for (const slug of Object.keys(d.CREDITS.lyricsByRelease || {})) if (!d.RELEASES.some((r) => r.slug === slug)) bad("CREDITS neznámá deska", slug);
const sum = {};
for (const r of d.RELEASES) {
  const g = graph((await get("/release/" + r.slug))[1]), ids = new Set(g.map((x) => x["@id"]).filter(Boolean));
  for (const t of g[0].track) { const c = t.recordingOf, k = c.composer?.name + " / " + ([].concat(c.lyricist || []).map((p) => p.name).join(" + ") || (t.url ? "text neuveden" : "bez textu")); sum[k] = (sum[k] || 0) + 1; if (!c.composer || [c.composer].concat(c.lyricist || []).some((p) => p && !ids.has(p["@id"]))) bad(r.slug, t.name, "autor"); }
}
for (const u of urls.filter((u) => /^\/lyrics\/album\/[^/]+\/./.test(u))) { const c = graph((await get(u))[1])[0]; if (c["@type"] !== "MusicComposition" || !c.composer || c["@id"] !== "https://redboxrecords.com" + u + "#composition") bad(u, "autor písně"); }
console.log("autoři (hudba / text):", sum);
const { PRODUCTS } = await import(pathToFileURL(path.join(root, "worker/products.js")).href);
const w = {}; for (const f of ["merch", "merch-editorial"]) new Function("window", fs.readFileSync(path.join(root, "js", f + ".js"), "utf8"))(w);
let offers = 0;
for (const p of w.PRODUCTS) {
  const e = w.MERCH_EDITORIAL.products[p.slug] || {}, u = "/shop/product/" + p.slug, want = e.replacedBy ? 301 : e.published === false ? 404 : 200;
  const [s, t] = await get(u);
  if (s !== want || urls.includes(u) !== (want === 200)) { fail++; console.log("CHYBA produkt", p.slug, s, "má být", want); }
  if (want !== 200 || s !== 200) continue;
  const ld = JSON.parse(t.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"][0];
  const cents = new Map(Object.values(PRODUCTS[p.slug].v).map((v) => [String(v[0]), v[1].toFixed(2)]));
  for (const v of ld.hasVariant || [ld]) { offers++; if (cents.get(v.sku) !== v.offers.price) { fail++; console.log("CENA NESEDÍ", p.slug, v.name, v.offers.price); } }
}
if ((await get("/shop/product/neexistuje"))[0] !== 404) { fail++; console.log("CHYBA: neznámý produkt nevrací 404"); }
console.log(w.PRODUCTS.length + " produktů, " + offers + " cen porovnáno s pokladnou");
// vrácení: obě verze existují, mají stejnou stavbu a vyplněného prodávajícího
const x = {}; new Function("window", fs.readFileSync(path.join(root, "js/returns.js"), "utf8"))(x);
const { seller, en, cs } = x.RETURNS, shape = (l) => l.sections.map((s) => [(s.p || []).length, (s.ol || []).length, !!s.quote].join()).join("|");
for (const [u, l] of [["/returns", en], ["/cz/vraceni", cs]]) { const [s, t] = await get(u); if (s !== 200 || !t.includes("<h1>")) { fail++; console.log("CHYBA", u, s); } if (l.desc.length > 158) { fail++; console.log("CHYBA", u, "desc přes 158 znaků"); } }
if (shape(en) !== shape(cs)) { fail++; console.log("CHYBA vrácení: anglická a česká verze se liší stavbou"); }
for (const k of ["name", "id", "address"]) if (!seller[k]) { fail++; console.log("NEZVEŘEJŇOVAT: v js/returns.js chybí seller." + k); }
console.log(urls.length + " adres v sitemap.xml, chyb: " + fail);
process.exit(fail ? 1 : 0);

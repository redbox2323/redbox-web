// Kontrola skupin „stejný kus, jiná barva potisku / nitě“ (js/merch-editorial.js → printColors): node tools/merch/check-print-colors.mjs
// 1) chyby ve skupinách, 2) produkty, které vypadají jako další kandidáti (stejný název bez koncovky „– barva“).
import fs from "fs"; import vm from "vm"; import path from "path"; import { fileURLToPath } from "url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const c = { window: {} }; vm.createContext(c);
for (const f of ["merch", "merch-editorial"]) vm.runInContext(fs.readFileSync(path.join(root, "js", f + ".js"), "utf8"), c);
const P = c.window.PRODUCTS, E = c.window.MERCH_EDITORIAL, by = (s) => P.find((p) => p.slug === s);
const shown = (p) => { const e = E.products[p.slug] || {}, v = (e.presentation || {}).visibleColors; return e.published === false ? null : p.colors.map((x) => x.n).filter((n) => !v || v.includes(n)); };
const same = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
let fail = 0; const bad = (...a) => { fail++; console.log("CHYBA", ...a); }, used = new Set();
for (const g of E.printColors) {
  const ps = g.items.map((x) => by(x.slug) || bad(g.title, "neznámý slug", x.slug)).filter(Boolean);
  if (ps.length < 2) bad(g.title, "skupina potřebuje aspoň dva produkty");
  if (!g.title || !g.label || g.items.some((x) => !x.name || !x.hex) || new Set(g.items.map((x) => x.name)).size < g.items.length) bad(g.title, "chybí title, label, name nebo hex, nebo se name opakuje");
  for (const p of ps) {
    if (used.has(p.slug)) bad(p.slug, "je ve dvou skupinách"); used.add(p.slug);
    if (!shown(p)) bad(p.slug, "není zveřejněný");
    if (["artist", "aud", "kind"].some((k) => p[k] !== ps[0][k])) bad(p.slug, "je jiný druh výrobku než", ps[0].slug);
    if (shown(p) && shown(ps[0]) && !same(shown(p), shown(ps[0]))) console.log("POZOR jiné barvy látky:", ps[0].slug, "×", p.slug);
  }
}
const cand = {};
for (const p of P) if (shown(p)) (cand[[p.artist, p.aud, p.kind, p.title.replace(/ – .*$/, "")].join(" | ")] ||= []).push(p);
for (const [k, l] of Object.entries(cand)) if (l.length > 1 && l.some((p) => !used.has(p.slug))) console.log("KANDIDÁTI", k + ":\n    " + l.map((p) => p.slug + (used.has(p.slug) ? " (už ve skupině)" : "") + " [" + shown(p).join(", ") + "]").join("\n    "));
console.log(E.printColors.length + " skupin, chyb: " + fail);
process.exit(fail ? 1 : 0);

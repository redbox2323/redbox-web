// Kontrola stránek pro vyhledávače (worker/seo.js) bez nasazení: node tools/seo/check.mjs
// 1) data z js/*.js se načtou stejně jako v prohlížeči, 2) každá adresa ze sitemap.xml vrátí stránku s textem.
import fs from "fs"; import vm from "vm"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const { seo, parseGlobals } = await import(pathToFileURL(path.join(root, "worker/seo.js")).href);
let fail = 0;
for (const f of ["data", "lyrics", "about", "cz"]) {
  const src = fs.readFileSync(path.join(root, "js", f + ".js"), "utf8");
  const c = { window: {} }; vm.createContext(c); vm.runInContext(src, c);
  const got = parseGlobals(src);
  for (const k of Object.keys(c.window)) if (JSON.stringify(got[k]) !== JSON.stringify(c.window[k])) { fail++; console.log("NEČITELNÉ pro worker:", f + ".js", k); }
}
const env = { ASSETS: { fetch: async (req) => { let p = new URL(req.url).pathname; if (p === "/") p = "/index.html"; try { return new Response(fs.readFileSync(path.join(root, p))); } catch { return new Response("", { status: 404 }); } } } };
const get = async (u) => { const r = await seo(new Request("https://redboxrecords.com" + u), env); return r ? [r.status, await r.text()] : [0, ""]; };
const urls = [...(await get("/sitemap.xml"))[1].matchAll(/<loc>https:\/\/redboxrecords.com([^<]*)<\/loc>/g)].map((m) => m[1]);
for (const u of urls) { const [s, t] = await get(u); if (s !== 200 || !t.includes('class="seo-static"')) { fail++; console.log("CHYBA", u, s); } }
console.log(urls.length + " adres v sitemap.xml, chyb: " + fail);
process.exit(fail ? 1 : 0);

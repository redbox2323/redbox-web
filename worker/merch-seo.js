// Obchod pro vyhledávače a AI: /shop a /shop/product/<slug> jako obyčejné HTML + JSON-LD (volá worker/seo.js).
// Data jsou stejná jako na webu: js/merch.js (varianty, ceny), js/merch-editorial.js (texty, barvy, zveřejnění),
// js/merch-media.js (fotky), assets/merch/specs.json (parametry) a snímek skladu z worker/stock.js.
// Výběr barev, první fotka a ceny se řídí stejnými pravidly jako js/app-v2.js (colorList, startColor, gallery) – měnit na obou místech.
import { DATA, SPECS } from "./site-data.js";
import { PRODUCTS as CHECKOUT } from "./products.js";
import { loadSnap, publicStock } from "./stock.js";

// Bez redakční vrstvy by se ukázaly i nezveřejněné produkty, proto pak obchod zůstane bez předrenderovaného textu.
const E = DATA.MERCH_EDITORIAL;
export const MERCH = DATA.PRODUCTS && E && E.products ? { P: DATA.PRODUCTS, E, MEDIA: DATA.MERCH_MEDIA || {}, SPECS } : null;

// Varianty mimo sklad: Set "slug|Barva|Velikost". Když sklad není k dispozici, platí celá nabídka (stejně jako na webu).
export async function outSet(env) {
  const out = new Set();
  try {
    const snap = await loadSnap(env);
    if (snap) Object.entries(publicStock(snap).products).forEach(([s, ks]) => ks.forEach((k) => out.add(s + "|" + k)));
  } catch (e) { console.log("merch seo stock", e.message); }
  return out;
}

// €1,234.50; ručně místo toLocaleString, které je na stovky cen v jedné stránce moc pomalé (limit CPU workeru)
const money = (v) => {
  const c = Math.round(v * 100), e = String(Math.floor(c / 100)).replace(/\B(?=(\d{3})+$)/g, ",");
  return "€" + e + (c % 100 ? "." + String(c % 100).padStart(2, "0") : "");
};
const each = (v, f) => String(v).split("–").map((x) => (isFinite(x) ? f(Number(x)) : x)).join("–");

// Neměnné části obchodu, naplní se při startu workeru (viz konec worker/seo.js)
const ALL = new Map(), LINES = new Map();

// h = pomocné funkce ze seo.js, artists = js/data.js ARTISTS
export function merchPages(M, OUT, base, artists, h) {
  const { esc, clip, TITLES, crumbs, LABEL } = h;
  const { P, E, MEDIA, SPECS } = M;
  const ed = (p) => E.products[p.slug] || {};
  const pres = (p) => ed(p).presentation || {};
  const by = (slug) => P.find((p) => p.slug === slug);
  const artName = (slug) => (artists.find((a) => a.slug === slug) || {}).name || LABEL;
  const published = (p) => ed(p).published !== false;
  const url = (p, c) => "/shop/product/" + p.slug + (c && p.colors.length > 1 ? "?c=" + encodeURIComponent(c) : "");
  const abs = (src) => base + "/" + src;
  const desc = (p) => ed(p).description || p.description || "";

  // Barvy povolené redakcí ve správném pořadí a jejich velikosti s cenou; all = i to, co je právě mimo sklad
  // Celá nabídka se počítá jednou (ALL), v požadavku se jen vynechá, co je právě mimo sklad
  const outSlugs = new Set([...OUT].map((k) => k.slice(0, k.indexOf("|"))));
  const memo = new Map(); // na jedné stránce se ptáme na stejný produkt víckrát
  function colors(p, all) {
    if (!ALL.has(p.slug)) ALL.set(p.slug, colorList(p));
    const list = ALL.get(p.slug);
    if (all || !outSlugs.has(p.slug)) return list;
    if (!memo.has(p.slug)) memo.set(p.slug, list.map((c) => ({ ...c, sizes: c.sizes.filter((x) => !OUT.has(p.slug + "|" + x.k)) })).filter((c) => c.sizes.length));
    return memo.get(p.slug);
  }
  // Text produktu v seznamu; dokud je všechno skladem, je pořád stejný
  function line(kind, p, make) {
    if (outSlugs.has(p.slug)) return make();
    const key = kind + "|" + base + "|" + p.slug;
    if (!LINES.has(key)) LINES.set(key, make());
    return LINES.get(key);
  }
  function colorList(p) {
    const e = pres(p), order = e.colorOrder || [];
    const rank = (c) => { const i = order.indexOf(c.n); return i < 0 ? 1000 + p.colors.indexOf(c) : i; };
    return p.colors
      .filter((c) => !Array.isArray(e.visibleColors) || e.visibleColors.includes(c.n))
      .map((c) => ({ ...c, sizes: p.sizes.map((z) => ({ z, k: c.n + "|" + z, v: p.prices[c.n + "|" + z] })).filter((x) => x.v != null) }))
      .filter((c) => c.sizes.length).sort((a, b) => rank(a) - rank(b));
  }
  const start = (p, list) => [pres(p).defaultColor, pres(p).fallbackColor].map((n) => list.find((c) => n && c.n === n)).find(Boolean) || list[0];
  function photo(p, c) {
    const media = ed(p).media || {}, b = (pres(p).byColor || {})[c.n] || {}, auto = (MEDIA[p.slug] || {})[c.n] || {};
    const get = (id) => (id === "mockup" ? c.img : media[id] && media[id].src && (!media[id].color || media[id].color === c.n) ? media[id].src : null);
    return [b.primary, ...(b.gallery || [])].filter(Boolean).map(get).find(Boolean) || (!b.gallery && auto.main ? "assets/merch/" + auto.main : c.img);
  }
  const range = (list) => { const v = list.flatMap((c) => c.sizes.map((s) => s.v)), lo = Math.min(...v); return (lo !== Math.max(...v) ? "from " : "") + money(lo); };
  const img = (src, alt, size, cls) => '<img src="/' + esc(src) + '" alt="' + esc(alt) + '" width="' + size + '" height="' + size + '" loading="lazy"' + (cls ? ' class="' + cls + '"' : "") + ">";
  const listed = () => P.filter((p) => published(p) && colors(p).length);
  const groups = (l) => [...new Set([...artists.map((a) => a.slug), ...l.map((p) => p.artist)])].map((a) => [a, l.filter((p) => p.artist === a)]).filter(([, x]) => x.length);

  function shop() {
    const l = listed(), sub = (E.shop && E.shop.subtitle) || "";
    return {
      title: TITLES.shop(),
      desc: clip(sub + " T-shirts, hoodies, sweatshirts, caps, posters and more by " + groups(l).map(([a]) => artName(a)).filter((x, i, y) => y.indexOf(x) === i).join(", ") + "."),
      hash: "#/shop", canonical: "/shop",
      image: l[0] && abs(photo(l[0], start(l[0], colors(l[0])))),
      ld: [{ "@type": "ItemList", name: "Merch — " + LABEL, numberOfItems: l.length, itemListElement: l.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: base + url(p), name: p.title })) }, crumbs([["Home", "/"], ["Merch", "/shop"]])],
      html: "<h1>Merch</h1><p>" + esc(sub) + "</p>" + groups(l).map(([a, x]) => "<h2>" + esc(a === "red-box-records" ? LABEL : artName(a)) + "</h2><ul>" + x.map((p) => line("li", p, () => {
        const cs = colors(p), c = start(p, cs);
        return '<li class="seo-rel"><a href="' + url(p) + '">' + img(photo(p, c), p.title + (c.n ? " in " + c.n : ""), 120) + esc(p.title) + "</a> — " + range(cs) + "</li>";
      })).join("") + "</ul>").join(""),
    };
  }

  function sizeTable(p, t) {
    if (!t || !t.rows) return "";
    const zs = p.sizes.filter((z) => t.rows.some((r) => r.values[z] != null)); if (!zs.length) return "";
    const inch = t.unit === "inches";
    return "<h2>Size &amp; Fit</h2><table><caption>Garment measurements" + (inch ? " in centimetres" : "") + "</caption><thead><tr><th>Size</th>" + zs.map((z) => "<th>" + esc(z) + "</th>").join("") + "</tr></thead><tbody>" +
      t.rows.map((r) => "<tr><th>" + esc(r.label) + "</th>" + zs.map((z) => "<td>" + (r.values[z] == null ? "–" : esc(inch ? each(r.values[z], (n) => Math.round(n * 2.54)) : r.values[z])) + "</td>").join("") + "</tr>").join("") + "</tbody></table>";
  }

  // null = neexistuje nebo není zveřejněný (404)
  function product(slug) {
    const p = by(slug); if (!p || !published(p)) return null;
    const inStock = colors(p), any = inStock.length > 0, list = any ? inStock : colors(p, true);
    if (!list.length) return null;
    const c0 = start(p, list), an = artName(p.artist), sp = SPECS[slug], pr = ed(p).print || (E.prints || {})[slug] || {}, ids = (CHECKOUT[slug] || {}).v || {};
    const named = list.filter((c) => c.n);
    const care = sp ? (sp.details || []).filter((x) => /wash|dry|iron|bleach|clean|dishwasher|microwave/i.test(x)).concat(sp.notes || []) : [];
    const details = sp ? (sp.details || []).filter((x) => !care.includes(x)) : [];
    const ul = (l) => "<ul>" + l.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>";
    // velikosti se stejnou cenou v jednom řádku
    const prices = list.map((c) => {
      const g = new Map(); c.sizes.forEach((s) => g.set(s.v, [...(g.get(s.v) || []), s.z]));
      return "<li>" + (c.n ? "<strong>" + esc(c.n) + "</strong>: " : "") + [...g].map(([v, z]) => esc(z.join(", ")) + " – " + money(v)).join("; ") + "</li>";
    }).join("");
    const brand = { "@type": "Brand", name: LABEL };
    const audience = { women: "female", unisex: "unisex" }[p.aud];
    const variants = list.flatMap((c) => c.sizes.map((s) => ({
      "@type": "Product", sku: ids[s.k] ? String(ids[s.k][0]) : undefined,
      name: p.title + [c.n, s.z === "One size" ? "" : s.z].filter(Boolean).map((x) => " – " + x).join(""),
      image: abs(photo(p, c)), color: c.n || undefined, size: s.z,
      offers: { "@type": "Offer", url: base + url(p, c.n), price: s.v.toFixed(2), priceCurrency: "EUR", availability: "https://schema.org/" + (any ? "InStock" : "OutOfStock"), itemCondition: "https://schema.org/NewCondition" },
    })));
    const common = { description: desc(p), brand, audience: audience ? { "@type": "PeopleAudience", suggestedGender: audience } : undefined };
    const varies = [new Set(variants.map((v) => v.color)).size > 1 && "https://schema.org/color", new Set(variants.map((v) => v.size)).size > 1 && "https://schema.org/size"].filter(Boolean);
    const ld = variants.length === 1
      ? { ...variants[0], ...common, name: p.title, "@id": base + url(p) + "#product" }
      : { "@type": "ProductGroup", "@id": base + url(p) + "#product", name: p.title, url: base + url(p), image: abs(photo(p, c0)), ...common, productGroupID: slug, variesBy: varies, hasVariant: variants };
    return {
      title: TITLES.product(p.title, an),
      desc: clip(desc(p) + " " + (any ? range(list).replace(/^f/, "F") + "." : "Currently unavailable.") + (named.length > 1 ? " Colours: " + named.map((c) => c.n).join(", ") + "." : "")),
      hash: "#/shop/product/" + slug, canonical: url(p), image: abs(photo(p, c0)),
      ld: [ld, crumbs([["Home", "/"], ["Merch", "/shop"], [p.title, url(p)]])],
      html: '<article><p><a href="/shop">Merch</a> / ' + (artists.some((a) => a.slug === p.artist) ? '<a href="/artist/' + p.artist + '">' + esc(an) + "</a>" : esc(an)) + "</p><h1>" + esc(p.title) + "</h1>" +
        img(photo(p, c0), p.title + (c0.n ? " in " + c0.n : ""), 480, "seo-hero") + "<p>" + esc(desc(p)) + "</p>" +
        (any ? "<p><strong>" + range(list) + "</strong> · In stock, made to order</p><h2>" + (named.length ? "Colours, sizes and prices" : "Sizes and prices") + "</h2><ul>" + prices + "</ul>" : "<p>Currently unavailable.</p>") +
        (ed(p).idea || pr.front || pr.back ? "<h2>The Design</h2>" + (ed(p).idea ? "<p>" + esc(ed(p).idea) + "</p>" : "") + (pr.front || pr.back ? "<dl>" + (pr.front ? "<dt>Front</dt><dd>" + esc(pr.front) + "</dd>" : "") + (pr.back ? "<dt>Back</dt><dd>" + esc(pr.back) + "</dd>" : "") + "</dl>" : "") : "") +
        (sp ? "<h2>Product Details</h2>" + (sp.model ? "<p>" + esc(sp.model) + "</p>" : "") + (details.length ? ul(details) : "") + sizeTable(p, sp.sizes) + (care.length ? "<h2>Care</h2>" + ul(care) : "") : "") +
        "<h2>Shipping &amp; Returns</h2><p>Made to order: each piece is printed for you after you order, which usually takes 2–5 business days. Shipping is calculated by destination and shown in the cart before you pay.</p>" +
        '<p>Damaged, misprinted or wrong item? <a href="/contact">Contact us</a> and we\'ll replace or refund it. Please check the size table first: a wrong size can only be returned <a href="/legal?s=returns">where the law requires it</a>.</p></article>',
    };
  }

  return {
    shop, product,
    // starý odkaz na nahrazený produkt -> adresa nástupce
    replaced: (slug, c) => { const p = by(slug), n = p && by(ed(p).replacedBy); return n ? "/shop/product/" + n.slug + (c ? "?c=" + encodeURIComponent(c) : "") : null; },
    // zveřejněné produkty do sitemap.xml (i dočasně vyprodané, ať adresa z vyhledávače nemizí)
    paths: () => P.filter((p) => published(p) && colors(p, true).length).map((p) => url(p)),
    llms: () => groups(listed()).map(([a, x]) => "### " + (a === "red-box-records" ? LABEL : artName(a)) + "\n\n" + x.map((p) => line("md", p, () => "- [" + p.title + "](" + base + url(p) + "): " + desc(p) + " " + range(colors(p)) + ".")).join("\n")).join("\n\n"),
  };
}

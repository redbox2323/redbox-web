// Stránky pro vyhledávače a AI roboty.
// Web je SPA s hash adresami (#/artist/...), které roboti bez JavaScriptu nevidí. Worker proto na skutečných
// adresách (/artist/<slug>, /release/<slug>, /lyrics/album/<slug>, ...) vrátí index.html, do kterého rovnou
// vloží texty (bio, tracklist, texty písní) jako obyčejné HTML + titulek, popis, canonical a JSON-LD.
// Návštěvník s JavaScriptem dostane hned normální web; js/app-v2.js používá stejné čisté adresy (History API).
// Data se berou přímo z js/data.js, js/lyrics.js, js/about.js a js/cz.js, takže se nic negeneruje ručně.
// Navíc: /sitemap.xml, /robots.txt, /llms.txt (přehled pro AI) a /llms-full.txt (všechny texty v jednom).

import "../js/titles.js"; // titulky společné s webem (globalThis.RB_TITLES)
import { DATA } from "./site-data.js";
import { MERCH, merchPages, outSet } from "./merch-seo.js"; // obchod: /shop a /shop/product/<slug>
const TITLES = globalThis.RB_TITLES;

const SITE_HOST = "redboxrecords.com";
const LABEL = "Red Box Records";

// ---------- data z js/*.js (worker/site-data.js) ----------
function loadData(d) {
  if (!Array.isArray(d.ARTISTS) || !Array.isArray(d.RELEASES)) return null;
  const data = { S: d.SITE || {}, A: d.ARTISTS, R: d.RELEASES, N: d.NEWS || [], ABOUT: d.ABOUT || null, CZ: d.CZ || null, WD: d.WITHDRAW || null, PV: d.PRIVACY || null, MR: (d.MEZI && d.MEZI.clanky) || [], MEZI: d.MEZI || null, C: d.CREDITS || {} };
  const L = d.LYRICS || {};
  data.R.forEach((r) => (r.tracks || []).forEach((t) => {
    t.feat = t.feat || [];
    if (!t.lyrics && L[t.spotify]) t.lyrics = L[t.spotify];
  }));
  data.R.sort((a, b) => (a.date < b.date ? 1 : -1));
  // adresa písně: /lyrics/album/<deska>/<název-písně>
  data.R.forEach((r) => {
    const used = {};
    (r.tracks || []).forEach((t) => {
      let s = slugify(t.title) || "song";
      used[s] = (used[s] || 0) + 1;
      if (used[s] > 1) s += "-" + used[s];
      t.slug = s;
    });
  });
  // Stejný text písně na víc místech (singl + album, remix, bonus): jen jedna adresa je hlavní (canonical),
  // ostatní na ni odkazují a do sitemap.xml nejdou – jinak je Google hlásí jako duplicity.
  // Hlavní = verze na albu, pak ta nejstarší, pak dřívější skladba v pořadí.
  const songPath = (r, t) => "/lyrics/album/" + r.slug + "/" + t.slug;
  const groups = {};
  data.R.forEach((r) => (r.tracks || []).forEach((t, i) => {
    if (!t.lyrics) return;
    const k = t.lyrics.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    (groups[k] = groups[k] || []).push({ r, t, i });
  }));
  Object.values(groups).forEach((g) => {
    g.sort((x, y) => (x.r.type === "Album" ? 0 : 1) - (y.r.type === "Album" ? 0 : 1) || (x.r.date < y.r.date ? -1 : x.r.date > y.r.date ? 1 : 0) || x.i - y.i);
    const main = songPath(g[0].r, g[0].t);
    g.forEach((x) => { x.t.canon = main; });
  });
  return data;
}

// ---------- pomocné ----------
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const slugify = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’`]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const dur = (s) => (s ? Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") : "");
const isoDur = (s) => (s ? "PT" + Math.floor(s / 60) + "M" + (s % 60) + "S" : undefined);
const fmtDate = (d) => { const [y, m, day] = d.split("-").map(Number); return day + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1] + " " + y; };
const relYear = (r) => String(r.originalYear || r.date.slice(0, 4));
const clip = (s, n = 158) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };
const paras = (arr) => (arr || []).filter(Boolean).map((p) => "<p>" + esc(p) + "</p>").join("");
const lyrHtml = (text) => text.split(/\n\s*\n/).map((s) => "<p>" + esc(s.trim()).replace(/\n/g, "<br>\n") + "</p>").join("\n");
const isCz = (r) => r.lang === "cs";
const relUrl = (r) => (isCz(r) && r.cs ? "/cs" : "") + "/release/" + r.slug; // z českých stránek a textů na český detail
const hasLyr = (r) => (r.tracks || []).some((t) => t.lyrics);

// Jedna věta o labelu – stejná pro popis na webu, JSON-LD i llms.txt (AI ji pak cituje stejně)
function summary(D) {
  return LABEL + " is an independent record label and music production team of songwriters, musicians and producers based in Europe and the United States. " +
    "It releases music by " + D.A.map((a) => a.name).join(", ").replace(/, ([^,]*)$/, " and $1") + " in English and Czech, and offers " + String(D.S.services || "").replace(/\.$/, "").toLowerCase().replace(/, ([^,]*)$/, " and $1") + ".";
}

// Autoři skladby podle window.CREDITS v js/data.js. Text se uvádí jen u skladeb s textem a s potvrzeným autorem.
function credits(D, r, t) {
  const C = D.C, own = ((C.lyricsByTrack || {})[r.slug] || {})[t.title], rel = (C.lyricsByRelease || {})[r.slug];
  return { music: C.music || "", lyrics: t.lyrics ? [].concat(own ?? rel ?? C.lyrics ?? []).filter(Boolean) : [] };
}
// Stejná skladba na víc deskách (singl, remix) = jedno dílo. Stejný text s jiným názvem na téže desce = jiná melodie, tedy jiné dílo (Veselá rybička / Smutná rybka).
function workPath(r, t) {
  const own = "/lyrics/album/" + r.slug + "/", c = (t.canon || "").startsWith(own) ? t.canon.slice(own.length) : "";
  return c && !t.slug.startsWith(c) && !c.startsWith(t.slug) ? own + t.slug : t.canon;
}

const privacyReady = (V) => !!V && ["name", "id", "address"].every((k) => V.seller[k]);

// ---------- stránky ----------
// Každá stránka vrací { title, desc, html, hash (adresa v SPA), image?, lang?, ld? (JSON-LD), type? }
function pages(D, base) {
  const { A, R, N } = D;
  const artist = (s) => A.find((a) => a.slug === s);
  const release = (s) => R.find((r) => r.slug === s);
  const aName = (r) => (artist(r.artist) || {}).name || "";
  const abs = (p) => (p ? (/^https?:/.test(p) ? p : base + "/" + p.replace(/^\/+/, "")) : undefined);
  // obrázky jsou obyčejné <img> s popisem (alt), aby je vyhledávače a AI viděly i bez JavaScriptu
  const img = (src, alt, size, cls) => src ? '<img src="/' + esc(src.replace(/^\/+/, "")) + '" alt="' + esc(alt) + '" width="' + size + '" height="' + size + '" loading="lazy"' + (cls ? ' class="' + cls + '"' : "") + ">" : "";
  const coverAlt = (r) => r.title + " — " + aName(r) + " " + r.type.toLowerCase() + " cover (" + relYear(r) + ")";
  const relLi = (r) => '<li class="seo-rel"><a href="/release/' + r.slug + '">' + img(r.cover, coverAlt(r), 120) + esc(r.title) + "</a> — " + esc(aName(r)) + " · " + esc(r.type) + " · " + relYear(r) + (isCz(r) ? " · In Czech" : "") + "</li>";
  const team = (D.ABOUT && D.ABOUT.people) || [];
  // Autor je všude jedna a tatáž osoba (stejné @id): kdo má na webu profil umělce, má @id svého profilu
  const personId = (name) => { const a = A.find((x) => x.name === name); return a ? base + "/artist/" + a.slug + "#artist" : base + "/#" + slugify(name); };
  const sameAs = (a) => { const l = [...Object.values(a.socials || {}), ...(a.profiles || [])].filter(Boolean); return l.length ? l : undefined; };
  const isAuthor = (name) => !!name && (name === D.C.music || name === D.C.lyrics);
  const personLd = (name) => {
    const a = A.find((x) => x.name === name), author = isAuthor(name);
    return { "@type": a ? ["Person", "MusicGroup"] : "Person", "@id": personId(name), name, url: a ? base + "/artist/" + a.slug : undefined,
      jobTitle: author ? ["Composer", "Lyricist", "Songwriter", "Producer"] : "Lyricist", sameAs: a ? sameAs(a) : undefined };
  };
  const artistLd = (a) => ({ "@type": isAuthor(a.name) ? ["Person", "MusicGroup"] : "MusicGroup", "@id": base + "/artist/" + a.slug + "#artist", name: a.name, url: base + "/artist/" + a.slug });
  const songId = (r, t) => base + (workPath(r, t) || "/release/" + r.slug) + (t.canon ? "#composition" : "#composition-" + t.slug);
  const compLd = (r, t) => {
    const c = credits(D, r, t);
    return { "@type": "MusicComposition", "@id": songId(r, t), name: t.title, inLanguage: t.lyrics ? r.lang || "en" : undefined,
      composer: c.music ? { "@type": "Person", "@id": personId(c.music), name: c.music } : undefined, lyricist: c.lyrics.length ? ((l) => (l.length > 1 ? l : l[0]))(c.lyrics.map((x) => ({ "@type": "Person", "@id": personId(x), name: x }))) : undefined };
  };
  const authorsLd = (list) => [...new Set(list.flatMap(([r, t]) => ((c) => [c.music, ...c.lyrics])(credits(D, r, t))).filter(Boolean))].map(personLd);
  const orgLd = {
    "@type": ["Organization", "MusicGroup"], "@id": base + "/#label", name: LABEL, alternateName: ["Red Box", "Red Box Music"], url: base + "/",
    logo: base + "/assets/artists/red-box-music-avatar.jpg", slogan: D.S.claim || undefined,
    description: summary(D),
    knowsAbout: ["Music production", "Songwriting", "Lyrics", "Arrangement", "Dramaturgy", "Remastering", "Music for brands", "Children's songs"],
    knowsLanguage: ["en", "cs"], areaServed: "Worldwide",
    member: team.map((p) => ({ "@type": "Person", "@id": isAuthor(p.name) ? personId(p.name) : undefined, name: p.name, jobTitle: p.role, homeLocation: p.place ? { "@type": "Place", name: p.place } : undefined })),
    subOrganization: A.map(artistLd),
    contactPoint: { "@type": "ContactPoint", contactType: "customer support", url: base + "/contact", availableLanguage: ["English", "Czech"] },
    sameAs: Object.values(D.S.socials || {}).filter(Boolean),
  };
  const crumbs = (list) => ({ "@type": "BreadcrumbList", itemListElement: list.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: base + p })) });
  const nav = '<nav aria-label="Site"><a href="/">Home</a> · <a href="/releases">Releases</a> · <a href="/artists">Artists</a> · <a href="/lyrics">Lyrics</a> · <a href="/news">News</a> · <a href="/shop">Merch</a> · <a href="/contact">Contact</a> · <a href="/about">About us</a> · <a href="/cz" hreflang="cs">Česky</a></nav>';

  const P = {};

  P.home = () => ({
    title: TITLES.home(),
    desc: clip(summary(D), 300),
    hash: "#/",
    alt: { en: "/", cs: "/cz" },
    image: abs(R[0] && R[0].cover),
    ld: [orgLd, { "@type": "WebSite", name: LABEL, url: base + "/", publisher: { "@id": base + "/#label" } }],
    html: "<h1>" + LABEL + "</h1><p>" + esc(summary(D)) + "</p>" + (D.S.claim ? "<p>" + esc(D.S.claim) + "</p>" : "") +
      "<h2>Artists</h2><ul>" + A.map((a) => '<li class="seo-rel"><a href="/artist/' + a.slug + '">' + img(a.avatar || a.photo, a.name, 120) + esc(a.name) + "</a> — " + esc(a.tagline || a.genres.join(", ")) + "</li>").join("") + "</ul>" +
      "<h2>Latest releases</h2><ul>" + R.filter((r) => !isCz(r)).slice(0, 12).map(relLi).join("") + '</ul><p><a href="/releases">All releases</a> · <a href="/lyrics">Lyrics</a></p>' +
      (N.length ? "<h2>News</h2><ul>" + N.slice(0, 5).map((n) => '<li><a href="/news/' + n.slug + '">' + esc(n.title) + "</a> (" + fmtDate(n.date) + ")</li>").join("") + "</ul>" : ""),
  });

  P.artists = () => ({
    title: TITLES.artists(),
    desc: clip("The artists of " + LABEL + ": " + A.map((a) => a.name + " (" + a.genres.slice(0, 3).join(", ") + ")").join(", ") + "."),
    hash: "#/artists",
    ld: [crumbs([["Home", "/"], ["Artists", "/artists"]])],
    html: "<h1>Artists</h1>" + A.map((a) => '<section><h2><a href="/artist/' + a.slug + '">' + esc(a.name) + "</a></h2>" + img(a.photo, a.name, 240) + "<p>" + esc(a.tagline || "") + "</p><p>" + esc(a.intro || "") + "</p><p>Genres: " + esc(a.genres.join(", ")) + "</p></section>").join(""),
  });

  P.artist = (slug) => {
    const a = artist(slug); if (!a) return null;
    const own = R.filter((r) => r.artist === slug);
    const collab = R.filter((r) => r.artist !== slug && r.tracks.some((t) => t.feat.includes(a.name)));
    const findTrack = (id) => { for (const r of R) { const t = r.tracks.find((x) => x.spotify === id); if (t) return { r, t }; } return null; };
    const pop = (a.popular || []).map(findTrack).filter(Boolean);
    const socials = Object.values(a.socials || {}).filter(Boolean);
    const facts = (a.backstage || []).filter((b) => b.v).map((b) => "<dt>" + esc(b.k) + "</dt><dd>" + esc(b.v) + "</dd>").join("");
    return {
      title: TITLES.artist(a),
      desc: clip(a.intro || a.tagline || (a.bio || [])[0]),
      hash: "#/artist/" + slug,
      image: abs(a.hero || a.header || a.photo),
      type: "profile",
      ld: [{
        ...artistLd(a), ...(isAuthor(a.name) ? { jobTitle: personLd(a.name).jobTitle, worksFor: { "@id": base + "/#label" }, knowsAbout: ["Music composition", "Songwriting", "Lyrics", "Music production"] } : {}),
        description: a.intro || a.tagline, genre: a.genres, image: abs(a.photo || a.hero), foundingDate: a.activeSince ? String(a.activeSince) : undefined,
        foundingLocation: a.origin ? { "@type": "Place", name: a.origin } : undefined,
        sameAs: sameAs(a), recordLabel: { "@id": base + "/#label" },
        album: own.map((r) => ({ "@type": "MusicAlbum", name: r.title, url: base + "/release/" + r.slug })),
      }, crumbs([["Home", "/"], ["Artists", "/artists"], [a.name, "/artist/" + slug]])],
      html: "<article><h1>" + esc(a.profileName || a.name) + "</h1>" + img(a.photo || a.hero, a.name + " — " + a.genres.slice(0, 3).join(", ") + " artist on " + LABEL, 480, "seo-hero") + (a.claim ? "<p><strong>" + esc(a.claim) + "</strong></p>" : "") +
        (a.tagline ? "<p>" + esc(a.tagline) + "</p>" : "") + (a.intro ? "<p>" + esc(a.intro) + "</p>" : "") +
        ((a.story || a.bio || []).length ? "<h2>The story</h2>" + paras(a.story || a.bio) : "") +
        "<h2>Backstage</h2><dl>" + facts + "<dt>Genres</dt><dd>" + esc(a.genres.join(", ")) + "</dd>" + (a.origin ? "<dt>From</dt><dd>" + esc(a.origin) + "</dd>" : "") + (a.activeSince ? "<dt>Active since</dt><dd>" + a.activeSince + "</dd>" : "") + "</dl>" +
        (a.line ? "<blockquote>“" + esc(a.line.text) + "”</blockquote>" : "") +
        (pop.length ? "<h2>Popular songs</h2><ol>" + pop.map((f) => "<li>" + (f.t.lyrics ? '<a href="/lyrics/album/' + f.r.slug + "/" + f.t.slug + '">' + esc(f.t.title) + "</a>" : esc(f.t.title)) + " — " + esc(f.r.title) + "</li>").join("") + "</ol>" : "") +
        "<h2>Discography</h2><ul>" + own.map(relLi).join("") + "</ul>" +
        (collab.length ? "<h2>Appears on</h2><ul>" + collab.map(relLi).join("") + "</ul>" : "") +
        (own.some(hasLyr) ? '<p><a href="/lyrics?artist=' + slug + '">Lyrics by ' + esc(a.name) + "</a></p>" : "") +
        (socials.length ? "<h2>Listen &amp; follow</h2><ul>" + socials.map((u) => '<li><a href="' + esc(u) + '" rel="noopener">' + esc(u.replace(/^https?:\/\/(www\.)?/, "")) + "</a></li>").join("") + "</ul>" : "") + "</article>",
    };
  };

  P.releases = (q) => {
    const fa = artist(q.get("artist") || ""), ft = q.get("type") || "all";
    const pick = (r) => ft === "albums" ? r.type === "Album" : ft === "singles" ? r.type !== "Album" : true;
    if (!fa) return P.releasesAll();
    const l = R.filter((r) => r.artist === fa.slug && pick(r));
    const kind = ft === "albums" ? "Albums" : ft === "singles" ? "Singles & EPs" : "Releases";
    return {
      title: TITLES.releases(fa, ft),
      desc: clip(fa.name + " discography: " + l.map((r) => r.title + " (" + relYear(r) + ")").join(", ") + "."),
      hash: "#/releases?artist=" + fa.slug + "&type=" + ft,
      // seznam desek umělce je podmnožina jeho profilu (Discography) – hlavní adresa je profil
      canonical: "/artist/" + fa.slug,
      image: abs(l[0] && l[0].cover),
      ld: [{ "@type": "ItemList", name: fa.name + " discography", itemListElement: l.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: base + "/release/" + r.slug, name: r.title, image: abs(r.cover) })) },
        crumbs([["Home", "/"], ["Releases", "/releases"], [fa.name, "/releases?artist=" + fa.slug]])],
      html: "<h1>" + esc(fa.name) + " — " + kind + '</h1><p><a href="/artist/' + fa.slug + '">About ' + esc(fa.name) + "</a></p><ul>" + l.map(relLi).join("") + "</ul>",
    };
  };
  P.releasesAll = () => ({
    title: TITLES.releases(),
    desc: clip("All albums, EPs and singles released by " + LABEL + " — " + R.length + " releases by " + A.map((a) => a.name).join(", ") + "."),
    hash: "#/releases",
    ld: [{ "@type": "ItemList", name: LABEL + " releases", itemListElement: R.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: base + "/release/" + r.slug, name: r.title, image: abs(r.cover) })) }, crumbs([["Home", "/"], ["Releases", "/releases"]])],
    html: "<h1>Releases</h1>" + A.map((a) => { const l = R.filter((r) => r.artist === a.slug); return l.length ? '<h2><a href="/releases?artist=' + a.slug + '">' + esc(a.name) + "</a></h2><ul>" + l.map(relLi).join("") + "</ul>" : ""; }).join(""),
  });

  // Česká deska má dvě adresy: /release/x anglicky a /cs/release/x česky (hreflang je spojuje). Stejně jako pages.release v js/app-v2.js.
  P.release = (slug, lang) => {
    const r = release(slug); if (!r || (lang === "cs" && !(isCz(r) && r.cs))) return null;
    const a = artist(r.artist) || { name: "", slug: "" };
    const lyr = hasLyr(r), cs = lang === "cs", tx = cs ? r.cs : r, tl = (en, cz) => (cs ? cz : en), self = (cs ? "/cs" : "") + "/release/" + slug;
    const typ = cs ? { Album: "Album", EP: "EP", Single: "Singl" }[r.type] : r.type, first = r.originalYear && String(r.originalYear) !== r.date.slice(0, 4), n = r.tracks.length;
    return {
      title: TITLES.release(r, a, lang),
      desc: clip(tx.metaDesc || tx.about || (r.type + " by " + a.name + ", " + relYear(r) + ". " + r.tracks.length + " tracks: " + r.tracks.map((t) => t.title).join(", ") + ".")),
      hash: "#/release/" + slug,
      image: abs(r.cover),
      type: "music.album",
      lang: cs ? "cs" : undefined,
      alt: isCz(r) && r.cs ? { en: "/release/" + slug, cs: "/cs/release/" + slug } : undefined,
      ld: [{
        "@type": "MusicAlbum", "@id": base + "/release/" + slug + "#album", name: r.title, url: base + self, image: abs(r.cover),
        description: tx.aboutLong || tx.about || undefined, genre: r.genres, datePublished: r.date, inLanguage: r.lang || "en",
        albumReleaseType: { Album: "AlbumRelease", EP: "EPRelease", Single: "SingleRelease" }[r.type],
        byArtist: artistLd(a), recordLabel: { "@id": base + "/#label" },
        numTracks: r.tracks.length,
        track: r.tracks.map((t, i) => ({ "@type": "MusicRecording", position: i + 1, name: t.title, duration: isoDur(t.duration), url: t.lyrics ? base + "/lyrics/album/" + slug + "/" + t.slug : undefined, recordingOf: compLd(r, t) })),
        sameAs: [r.spotify ? "https://open.spotify.com/album/" + r.spotify : null, ...Object.values(r.links || {})].filter(Boolean),
      }, ...authorsLd(r.tracks.map((t) => [r, t])), crumbs([["Home", "/"], cs ? ["Česky", "/cz"] : ["Releases", "/releases"], [r.title, self]])],
      html: "<article><h1>" + esc(r.title) + "</h1>" + img(r.cover, coverAlt(r), 480, "seo-hero") + '<p>' + esc(typ) + tl(" by ", " · ") + '<a href="/artist/' + a.slug + '">' + esc(a.name) + "</a> · " + tl("released " + fmtDate(r.date), "vyšlo " + r.date.split("-").reverse().map(Number).join(". ")) +
        (first ? tl(" (first released " + r.originalYear + ")", " (poprvé " + r.originalYear + ")") : "") + " · " + (cs ? n + (n === 1 ? " skladba" : n < 5 ? " skladby" : " skladeb") : n + (n === 1 ? " track" : " tracks") + (isCz(r) ? " · In Czech" : "")) + "</p>" +
        (tx.about ? "<p>" + esc(tx.about) + "</p>" : "") +
        (isCz(r) && r.cs ? '<p><a href="/cs/release/' + slug + '" hreflang="cs" lang="cs">Česky</a> · <a href="/release/' + slug + '" hreflang="en" lang="en">English</a></p>' : "") +
        "<h2>" + tl("Tracklist", "Skladby") + "</h2><ol>" + r.tracks.map((t) => "<li>" + (t.lyrics ? '<a href="/lyrics/album/' + slug + "/" + t.slug + '">' + esc(t.title) + "</a>" : esc(t.title)) +
          (t.feat.length ? " (feat. " + esc(t.feat.join(", ")) + ")" : "") + (t.duration ? " — " + dur(t.duration) : "") + "</li>").join("") + "</ol>" +
        (cs ? D.MR.filter((c) => c.release === r.slug).map((c) => "<p>" + esc(D.MEZI.title) + ': <a href="/cz/mezi-radky/' + c.slug + '">' + esc(c.title) + "</a></p>").join("") : "") +
        (tx.aboutLong ? "<h2>" + tl("About the " + r.type.toLowerCase(), r.type === "Album" ? "O albu" : "O desce") + "</h2><p>" + esc(tx.aboutLong) + "</p>" : "") +
        (lyr ? '<p><a href="/lyrics/album/' + slug + '">' + tl("All lyrics from ", "Texty písní: ") + esc(r.title) + "</a></p>" : "") +
        (r.spotify ? '<p><a href="https://open.spotify.com/album/' + esc(r.spotify) + '" rel="noopener">' + tl("Listen on Spotify", "Poslechnout na Spotify") + '</a></p>' : "") + "</article>",
    };
  };

  P.lyrics = () => {
    const albums = R.filter(hasLyr);
    return {
      title: TITLES.lyrics(),
      desc: clip("Song lyrics from " + albums.length + " albums by " + A.map((a) => a.name).join(", ") + ". Full texts of every song."),
      hash: "#/lyrics",
      ld: [crumbs([["Home", "/"], ["Lyrics", "/lyrics"]])],
      html: "<h1>Lyrics</h1>" + A.map((a) => { const l = albums.filter((r) => r.artist === a.slug); return l.length ? "<h2>" + esc(a.name) + "</h2><ul>" + l.map((r) => '<li><a href="/lyrics/album/' + r.slug + '">' + esc(r.title) + "</a> (" + relYear(r) + ")<ul>" +
        r.tracks.filter((t) => t.lyrics).map((t) => '<li><a href="/lyrics/album/' + r.slug + "/" + t.slug + '">' + esc(t.title) + "</a></li>").join("") + "</ul></li>").join("") + "</ul>" : ""; }).join(""),
    };
  };

  P.lyricsAlbum = (slug) => {
    const r = release(slug); if (!r || !hasLyr(r)) return null;
    const a = artist(r.artist) || { name: "", slug: "" };
    return {
      title: TITLES.lyricsAlbum(r, a),
      desc: clip(isCz(r) ? "Texty písní z desky " + r.title + " (" + a.name + ", " + relYear(r) + "): " + r.tracks.filter((t) => t.lyrics).map((t) => t.title).join(", ") + "." : "Lyrics to all songs from " + r.title + " by " + a.name + ": " + r.tracks.map((t) => t.title).join(", ") + "."),
      hash: "#/lyrics/album/" + slug,
      // Stránka obsahuje celé texty všech písní, takže každá stránka písně je jen její výřez. Google proto bral za hlavní
      // album a písně vyřazoval jako duplicity. Indexují se stránky písní; tahle zůstává ke čtení a jako rozcestník.
      noindex: true,
      image: abs(r.cover),
      lang: isCz(r) ? "cs" : undefined,
      ld: [crumbs([["Home", "/"], ["Lyrics", "/lyrics"], [r.title, "/lyrics/album/" + slug]])],
      html: "<article><h1>" + esc(r.title) + (isCz(r) ? " – texty písní" : " — lyrics") + "</h1>" + img(r.cover, coverAlt(r), 240) + '<p><a href="/artist/' + a.slug + '">' + esc(a.name) + '</a> · <a href="' + relUrl(r) + '">' + esc(r.type) + " (" + relYear(r) + ")</a></p>" +
        r.tracks.map((t, i) => '<section><h2><a href="/lyrics/album/' + slug + "/" + t.slug + '">' + (i + 1) + ". " + esc(t.title) + "</a></h2>" +
          (t.feat.length ? "<p>feat. " + esc(t.feat.join(", ")) + "</p>" : "") + (t.lyrics ? lyrHtml(t.lyrics) : "<p>" + (/instrumental/i.test(t.title) || t.instrumental ? "Instrumental" : "Lyrics coming soon.") + "</p>") + "</section>").join("") + "</article>",
    };
  };

  P.song = (slug, tslug) => {
    const r = release(slug); if (!r) return null;
    const t = r.tracks.find((x) => x.slug === tslug); if (!t || !t.lyrics) return null;
    const a = artist(r.artist) || { name: "", slug: "" };
    const i = r.tracks.indexOf(t);
    return {
      title: TITLES.song(t, r, a),
      desc: clip(isCz(r) ? "Text písně " + t.title + " – " + a.name + " (" + r.title + ", " + relYear(r) + "): " + t.lyrics.replace(/\n+/g, " / ") : "“" + t.title + "” by " + a.name + " (" + r.title + ", " + relYear(r) + "). Lyrics: " + t.lyrics.replace(/\n+/g, " / ")),
      hash: "#/lyrics/album/" + slug + "?t=" + t.spotify,
      canonical: t.canon,
      image: abs(r.cover),
      lang: isCz(r) ? "cs" : undefined,
      ld: [{
        ...compLd(r, t), url: base + "/lyrics/album/" + slug + "/" + t.slug,
        lyrics: { "@type": "CreativeWork", text: t.lyrics },
        recordedAs: { "@type": "MusicRecording", name: t.title, duration: isoDur(t.duration), byArtist: artistLd(a), inAlbum: { "@type": "MusicAlbum", name: r.title, url: base + "/release/" + slug } },
      }, ...authorsLd([[r, t]]), crumbs([["Home", "/"], ["Lyrics", "/lyrics"], [r.title, "/lyrics/album/" + slug], [t.title, "/lyrics/album/" + slug + "/" + t.slug]])],
      html: "<article><h1>" + esc(t.title) + (isCz(r) ? " – text písně" : " — lyrics") + "</h1>" + img(r.cover, coverAlt(r), 240) + '<p><a href="/artist/' + a.slug + '">' + esc(a.name) + "</a>" + (t.feat.length ? " feat. " + esc(t.feat.join(", ")) : "") +
        ' · track ' + (i + 1) + ' on <a href="' + relUrl(r) + '">' + esc(r.title) + "</a> (" + relYear(r) + ")" + (t.duration ? " · " + dur(t.duration) : "") + "</p>" +
        lyrHtml(t.lyrics) + '<p><a href="/lyrics/album/' + slug + '">All lyrics from ' + esc(r.title) + "</a></p></article>",
    };
  };

  P.news = () => ({
    title: TITLES.news(),
    desc: clip("News from " + LABEL + ": " + N.slice(0, 4).map((n) => n.title).join(" · ")),
    hash: "#/news",
    html: "<h1>News</h1><ul>" + N.map((n) => '<li><a href="/news/' + n.slug + '">' + esc(n.title) + "</a> (" + fmtDate(n.date) + ") — " + esc(clip(n.text[0], 200)) + "</li>").join("") + "</ul><h2>More releases</h2><ul>" +
      R.filter((r) => !N.some((n) => n.release === r.slug)).map((r) => '<li><a href="/release/' + r.slug + '">' + esc(TITLES.newsTitle(r)) + "</a> (" + fmtDate(r.date) + ") — " + esc(r.about || TITLES.releaseLine(r, artist(r.artist) || { name: "" })) + "</li>").join("") + "</ul>",
  });

  P.post = (slug) => {
    const n = N.find((x) => x.slug === slug); if (!n) return null;
    const r = n.release && release(n.release);
    return {
      title: TITLES.post(n),
      desc: clip(n.text.join(" ")),
      hash: "#/news/" + slug,
      image: abs(n.image || (r && r.cover)),
      type: "article",
      ld: [{ "@type": "NewsArticle", headline: n.title, datePublished: n.date, image: abs(n.image || (r && r.cover)), publisher: { "@id": base + "/#label" }, articleBody: n.text.join("\n\n") }],
      html: "<article><h1>" + esc(n.title) + "</h1><p><time datetime=\"" + n.date + "\">" + fmtDate(n.date) + "</time></p>" + paras(n.text) +
        (r ? '<p><a href="/release/' + r.slug + '">' + esc(r.title) + '</a> by <a href="/artist/' + r.artist + '">' + esc(aName(r)) + "</a></p>" : "") + "</article>",
    };
  };

  P.about = (asContact) => {
    const B = D.ABOUT;
    const body = B ? "<h2>" + esc(B.title || "About us") + "</h2>" + (B.hero ? paras([(B.hero.lines || []).join(" ")]) + paras(B.hero.lead) : "") +
      (B.team ? "<h3>" + esc(B.team.title) + "</h3>" + paras([B.team.lead]) : "") +
      (B.people || []).map((p) => "<section><h3>" + esc(p.name) + "</h3><p>" + esc([p.role, p.place].filter(Boolean).join(" · ")) + "</p>" + paras(p.text) + (p.kicker ? paras([p.kicker]) : "") +
        (p.link && /^#\/artist\//.test(p.link.href) ? '<p><a href="/' + esc(p.link.href.slice(2)) + '">' + esc(p.link.label) + "</a></p>" : "") + "</section>").join("") +
      (B.rbm ? "<h3>" + esc(B.rbm.title) + "</h3>" + paras(B.rbm.text) : "") +
      (B.limits ? "<h3>" + esc(B.limits.title) + "</h3>" + paras(B.limits.lines) + (B.limits.cols || []).map((c) => "<h4>" + esc(c.h) + "</h4>" + paras([c.t])).join("") + paras(B.limits.questions) : "") : "";
    const contact = "<p>" + esc(D.S.tagline) + " " + esc(D.S.services) + "</p><p>Get in touch through the contact form on this page.</p>";
    return {
      title: asContact ? TITLES.contact() : TITLES.about(),
      desc: clip(asContact ? "Contact " + LABEL + ": " + (D.S.services || "") + " " + ((B && B.hero && B.hero.lead && B.hero.lead[0]) || "") : (B && B.hero && B.hero.lead && B.hero.lead.join(" ")) || LABEL),
      hash: asContact ? "#/contact" : "#/contact/about",
      image: abs(B && B.studio),
      ld: [orgLd],
      // Contact má vlastní krátký text a odkaz na About us; celé About us je jen na /about (jinak duplicita)
      html: asContact ? "<h1>Contact</h1>" + contact + '<p><a href="/about">About ' + LABEL + "</a></p>" : "<h1>About " + LABEL + "</h1>" + body,
    };
  };

  P.cz = () => {
    const C = D.CZ; if (!C) return null;
    const pairs = (l) => (l || []).map(([h, t]) => "<h3>" + esc(h) + "</h3><p>" + esc(t) + "</p>").join("");
    const cs = R.filter(isCz);
    return {
      title: TITLES.cz(C),
      desc: clip([(C.hero && C.hero.headline || []).join(" "), C.hero && C.hero.lead].filter(Boolean).join(" ")),
      hash: "#/cz",
      alt: { en: "/", cs: "/cz" },
      image: abs(C.hero && C.hero.image),
      lang: "cs",
      ld: [orgLd],
      html: "<h1>" + esc((C.hero && C.hero.headline || [C.title]).join(" ")) + "</h1>" + (C.hero ? paras([C.hero.sub, C.hero.lead]) : "") +
        (C.intro ? paras(C.intro.statement) : "") +
        (C.czech ? "<h2>" + esc(C.czech.title) + "</h2>" + paras(C.czech.text) + paras([C.czech.punch]) : "") +
        (C.world ? "<h2>" + esc(C.world.title) + "</h2>" + paras(C.world.text) + pairs(C.world.who) : "") +
        (C.services ? "<h2>" + esc(C.services.title) + "</h2>" + pairs(C.services.items) : "") +
        (C.samples ? "<h2>" + esc(C.samples.title) + "</h2>" + paras([C.samples.text]) : "") +
        (cs.length ? "<h2>Česká alba</h2><ul>" + cs.map((r) => { const x = (C.albums || {})[r.slug]; return '<li><a href="' + relUrl(r) + '">' + esc(r.title) + "</a> (" + relYear(r) + ")" + (x ? " — " + esc(x.join(": ")) : "") + (hasLyr(r) ? ' · <a href="/lyrics/album/' + r.slug + '">texty</a>' : "") + "</li>"; }).join("") + "</ul>" : "") +
        (D.MR.length ? "<h2>" + esc(D.MEZI.title) + "</h2><ul>" + D.MR.slice(0, 3).map(meziLi).join("") + "</ul>" : "") +
        (C.about ? "<h2>" + esc(C.about.title) + "</h2>" + paras(C.about.text) : ""),
    };
  };

  // Osobní údaje (js/privacy.js); bez vyplněného správce noindex
  P.privacy = () => {
    const V = D.PV; if (!V) return null;
    const v = V.seller, val = (x) => (x ? esc(x) : "<mark>" + esc(V.todo) + "</mark>");
    return {
      title: TITLES.privacy(), desc: clip(V.desc), hash: "#/privacy", noindex: !privacyReady(V),
      html: "<h1>" + esc(V.title) + "</h1>" + paras([V.lead]) + "<h2>" + esc(V.sellerTitle) + "</h2>" + paras([V.sellerText]) + "<p>" + val(v.name) + "<br>" + esc(V.idLabel) + ": " + val(v.id) + "<br>" + val(v.address) + '</p><p><a href="/contact">' + esc(V.contactLabel) + "</a></p>" +
        V.sections.map((x) => "<h2>" + esc(x.h) + "</h2>" + paras(x.p) + (x.links ? "<ul>" + x.links.map(([n, t, u]) => '<li><a href="' + esc(u) + '">' + esc(n) + "</a>: " + esc(t) + "</li>").join("") + "</ul>" : "") + paras(x.after)).join("") + paras([V.updated]),
    };
  };

  // Odstoupení od smlouvy (js/withdraw.js); samotný formulář potřebuje JavaScript, bez něj zůstává kontakt
  P.withdraw = () => {
    const L = D.WD; if (!L) return null;
    return { title: TITLES.withdraw(L), desc: clip(L.desc), hash: "#/withdraw", html: "<h1>" + esc(L.title) + "</h1>" + paras([L.lead, L.orderHint]) + '<p><a href="/contact">Contact</a></p>' };
  };

  // Mezi řádky: české články (js/mezi-radky.js)
  const meziLi = (c) => '<li><a href="/cz/mezi-radky/' + c.slug + '">' + esc(c.title) + "</a> — " + esc(c.perex) + " " + esc(c.author) + "</li>";
  P.meziList = () => (!D.MR.length ? null : {
    title: TITLES.mezi(),
    desc: clip(D.MEZI.title + ". " + D.MEZI.sub + " " + D.MR.map((c) => c.title + " " + c.perex).join(" ")),
    hash: "#/cz/mezi-radky",
    lang: "cs",
    ld: [{ "@type": "Blog", "@id": base + "/cz/mezi-radky#blog", name: D.MEZI.title, description: D.MEZI.sub, url: base + "/cz/mezi-radky", inLanguage: "cs", publisher: { "@id": base + "/#label" } }, crumbs([["Česky", "/cz"], [D.MEZI.title, "/cz/mezi-radky"]])],
    html: "<h1>" + esc(D.MEZI.title) + "</h1>" + paras([D.MEZI.sub]) + "<ul>" + D.MR.map(meziLi).join("") + "</ul>",
  });
  P.mezi = (slug) => {
    const c = D.MR.find((x) => x.slug === slug); if (!c) return null;
    const r = release(c.release), self = "/cz/mezi-radky/" + slug;
    const find = (id) => { for (const x of R) { const t = x.tracks.find((y) => y.spotify === id); if (t) return { r: x, t }; } return null; };
    const quote = (x) => { const f = find(x[2]); return "<blockquote><p>" + esc(x[1]).replace(/\n/g, "<br>") + "</p>" + (f ? '<p>— <a href="/lyrics/album/' + f.r.slug + "/" + f.t.slug + '">' + esc(f.t.title) + "</a></p>" : "") + "</blockquote>"; };
    return {
      title: TITLES.mezi(c),
      desc: clip(c.perex + (r ? " " + c.author + " o albu " + r.title + " (" + relYear(r) + ")." : "")),
      hash: "#" + self,
      image: abs(r && r.cover),
      type: "article",
      lang: "cs",
      ld: [{
        "@type": "BlogPosting", "@id": base + self + "#article", headline: c.title, description: c.perex, abstract: (c.zkratka || []).join(" ") || undefined, datePublished: c.date, inLanguage: "cs", url: base + self, mainEntityOfPage: base + self,
        image: abs(r && r.cover), author: { "@id": personId(c.author) }, publisher: { "@id": base + "/#label" }, isPartOf: { "@id": base + "/cz/mezi-radky#blog" },
        about: r ? { "@type": "MusicAlbum", "@id": base + "/release/" + r.slug + "#album", name: r.title, url: base + relUrl(r) } : undefined,
        articleBody: c.text.map((x) => (typeof x === "string" ? x : x[0] === "q" ? x[1] : x[2])).join("\n\n"),
      }, personLd(c.author), crumbs([["Česky", "/cz"], [D.MEZI.title, "/cz/mezi-radky"], [c.title, self]])],
      html: "<article><h1>" + esc(c.title) + "</h1>" + paras([c.perex]) + '<p><a href="/artist/' + c.authorSlug + '">' + esc(c.author) + "</a>" + (r ? ' · <a href="' + relUrl(r) + '">' + esc(r.title) + "</a> (" + relYear(r) + ")" : "") + "</p>" +
        (r ? img(r.cover, "Obal alba " + r.title, 480, "seo-hero") : "") + (c.zkratka ? "<h2>Ve zkratce</h2><ul>" + c.zkratka.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>" : "") +
        c.text.map((x) => (typeof x === "string" ? "<p>" + esc(x) + "</p>" : x[0] === "h" ? "<h2>" + esc(x[2]) + "</h2>" : quote(x))).join("") + "<p>" + esc(c.sign) + "</p>" +
        (r ? '<p><a href="/lyrics/album/' + r.slug + '">Texty písní z alba ' + esc(r.title) + "</a></p>" : "") + '<p><a href="/cz/mezi-radky">' + esc(D.MEZI.title) + "</a></p></article>",
    };
  };

  return { P, nav, crumbs };
}
const merchFor = (M, OUT, D, base) => merchPages(M, OUT, base, D.A, { esc, clip, TITLES, LABEL, crumbs: pages(D, base).crumbs });

// adresa -> stránka
function pageFor(D, base, path, query = new URLSearchParams()) {
  const { P } = pages(D, base);
  const s = path.split("/").filter(Boolean).map((x) => { try { return decodeURIComponent(x); } catch (_) { return x; } });
  if (!s.length) return P.home();
  const [p, a, b, c] = s;
  if (p === "artists" && !a) return P.artists();
  if (p === "artist" && a && !b) return P.artist(a);
  if (p === "releases" && !a) return P.releases(query);
  if (p === "release" && a && !b) return P.release(a);
  if (p === "cs" && a === "release" && b && !c) return P.release(b, "cs");
  if (p === "lyrics" && !a) return P.lyrics();
  if (p === "lyrics" && a === "album" && b && !c) return P.lyricsAlbum(b);
  if (p === "lyrics" && a === "album" && b && c && s.length === 4) return P.song(b, c);
  if (p === "news" && !a) return P.news();
  if (p === "news" && a && !b) return P.post(a);
  if (p === "contact" && !a) return P.about(true);
  if (p === "contact" && a === "about" && !b) return Object.assign(P.about(false), { canonical: "/about" });
  if (p === "about" && !a) return P.about(false);
  if (p === "cz" && !a) return P.cz();
  if (p === "privacy" && !a) return P.privacy();
  if (p === "withdraw" && !a) return P.withdraw();
  if (p === "cz" && a === "mezi-radky" && !b) return P.meziList();
  if (p === "cz" && a === "mezi-radky" && b && !c) return P.mezi(b);
  return null;
}

const NAV_PATHS = /^\/(artists?|releases?|lyrics|news|contact|about|cz|cs|shop|merch|withdraw|privacy|links|team)(\/|$)/;

// ---------- vložení do index.html ----------
function inject(shell, pg, D, base, path) {
  const { nav } = pages(D, base);
  const url = base + (pg.canonical || (path === "/" ? "/" : path));
  const ld = pg.ld && pg.ld.length ? '<script type="application/ld+json">' + JSON.stringify({ "@context": "https://schema.org", "@graph": pg.ld }).replace(/</g, "\\u003c") + "</script>" : "";
  const head = (/<base /.test(shell) ? "" : '<base href="/">\n') +
    '<link rel="canonical" href="' + esc(url) + '">\n' +
    '<meta property="og:site_name" content="' + LABEL + '">\n<meta property="og:type" content="' + (pg.type || "website") + '">\n' +
    '<meta property="og:title" content="' + esc(pg.title) + '">\n<meta property="og:description" content="' + esc(pg.desc) + '">\n<meta property="og:url" content="' + esc(url) + '">\n' +
    (pg.image ? '<meta property="og:image" content="' + esc(pg.image) + '">\n<meta name="twitter:card" content="summary_large_image">\n' : "") +
    '<meta property="og:locale" content="' + (pg.lang === "cs" ? "cs_CZ" : "en_US") + '">\n' +
    '<meta name="robots" content="' + (pg.noindex ? "noindex, follow" : "index, follow, max-snippet:-1, max-image-preview:large") + '">\n' +
    (pg.alt ? '<link rel="alternate" hreflang="en" href="' + base + pg.alt.en + '">\n<link rel="alternate" hreflang="cs" href="' + base + pg.alt.cs + '">\n<link rel="alternate" hreflang="x-default" href="' + base + pg.alt.en + '">\n' : "") +
    '<link rel="alternate" type="text/markdown" title="LLM-friendly overview" href="/llms.txt">\n' + ld + "\n" +
    // s JavaScriptem se statický text schová hned (SPA ho vzápětí nahradí stejným obsahem); bez JS zůstane vidět
    '<script>document.documentElement.classList.add("js")</script><style>.js .seo-static{display:none}.seo-static{max-width:760px;margin:0 auto;padding:110px 20px 80px;line-height:1.6}.seo-static img{max-width:100%;height:auto;display:block;margin:12px 0}.seo-rel img{width:60px;height:60px;display:inline-block;vertical-align:middle;margin:4px 12px 4px 0;object-fit:cover}.seo-static ul{list-style:none;padding:0}.seo-static th,.seo-static td{padding:4px 10px 4px 0;text-align:left}</style>\n';
  const body = '<div class="seo-static"' + (pg.lang ? ' lang="' + pg.lang + '"' : "") + ">" + nav + pg.html + "</div>";
  let out = shell
    .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(pg.title) + "</title>")
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="' + esc(pg.desc) + '">')
    .replace(/<link rel="canonical"[^>]*>\s*/g, "")
    .replace(/<\/head>/, head + "</head>")
    .replace(/<main id="main"([^>]*)><\/main>/, '<main id="main"$1>' + body + "</main>");
  if (pg.lang) out = out.replace(/<html lang="[^"]*"/, '<html lang="' + pg.lang + '"');
  return out;
}

// ---------- sitemap, robots, llms ----------
function allPaths(D, shop) {
  const out = [["/", D.R[0] && D.R[0].date], ["/artists"], ["/releases", D.R[0] && D.R[0].date], ["/lyrics"], ["/news", D.N[0] && D.N[0].date], ["/contact"], ["/about"]];
  if (D.CZ) out.push(["/cz"]);
  if (D.WD) out.push(["/withdraw"]);
  if (privacyReady(D.PV)) out.push(["/privacy"]);
  if (D.MR.length) { out.push(["/cz/mezi-radky", D.MR[0].date]); D.MR.forEach((c) => out.push(["/cz/mezi-radky/" + c.slug, c.date])); }
  // jen hlavní (canonical) adresy: /releases?artist=x -> /artist/x, duplicitní texty a stránky „všechny texty z desky“ (noindex) ne
  D.A.forEach((a) => out.push(["/artist/" + a.slug]));
  D.R.forEach((r) => {
    out.push(["/release/" + r.slug, r.date]);
    if (isCz(r) && r.cs) out.push(["/cs/release/" + r.slug, r.date]);
    if (hasLyr(r)) {
      r.tracks.filter((t) => t.lyrics).forEach((t) => { const p = "/lyrics/album/" + r.slug + "/" + t.slug; if (!t.canon || t.canon === p) out.push([p, r.date]); });
    }
  });
  D.N.forEach((n) => out.push(["/news/" + n.slug, n.date]));
  if (shop) ["/shop", ...shop.paths()].forEach((p) => out.push([p]));
  return out;
}

function sitemap(D, base, shop) {
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    allPaths(D, shop).map(([p, d]) => "<url><loc>" + esc(base + p) + "</loc>" + (d ? "<lastmod>" + d + "</lastmod>" : "") + "</url>").join("\n") + "\n</urlset>\n";
}

function robots(base) {
  return "User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: " + base + "/sitemap.xml\n";
}

// Souhrn autorství pro AI. Počty se počítají z dat, stejná píseň na více deskách se počítá jednou.
function songwriting(D, base) {
  const C = D.C, music = new Set(), words = new Set(), others = {};
  D.R.forEach((r) => r.tracks.forEach((t) => {
    const c = credits(D, r, t), k = workPath(r, t) || r.slug + "/" + t.slug;
    if (c.music === C.music) music.add(k);
    c.lyrics.forEach((x) => { if (x === C.lyrics) words.add(k); else (others[x] = others[x] || []).push(t.title + (c.lyrics.length > 1 ? " (co-written with " + c.lyrics.filter((y) => y !== x).join(", ") + ")" : "")); });
  }));
  const a = D.A.find((x) => x.name === C.music);
  return "Songwriting: " + (a ? "[" + a.name + "](" + base + "/artist/" + a.slug + ")" : C.music) + " is the composer of " + music.size + " tracks in this catalogue, performed by " + D.A.map((x) => x.name).join(", ") + ", and the lyricist of " + words.size + " of them." +
    Object.entries(others).map(([n, l]) => " " + n + " wrote the lyrics to " + l.join(", ") + ".").join("");
}

// Přehled bez obchodu se mění jen s nasazením, proto se skládá jednou; obchod závisí na skladu
const llmsMemo = new Map();
function llms(D, base, full, shop) {
  const key = base + "|" + !!full;
  if (!llmsMemo.has(key)) {
    if (llmsMemo.size > 3) llmsMemo.clear();
    llmsMemo.set(key, llmsText(D, base, full));
  }
  return llmsMemo.get(key) + (full && shop ? "\n\n# Merch\n\n" + shop.llms() + "\n" : "");
}
function llmsText(D, base, full) {
  const md = (s) => String(s || "").trim();
  const A = D.A, R = D.R;
  const team = (D.ABOUT && D.ABOUT.people) || [];
  let o = "# " + LABEL + "\n\n> " + summary(D) + "\n\n" +
    "Key facts:\n\n" +
    "- Name: " + LABEL + " (also \"Red Box\"; its collective project is Red Box Music)\n" +
    "- Type: independent record label and music production / songwriting team\n" +
    "- Motto: " + md(D.S.claim) + "\n" +
    "- Services: " + md(D.S.services) + "\n" +
    "- Languages: English and Czech (Czech page: " + base + "/cz)\n" +
    "- Artists: " + A.map((a) => a.name).join(", ") + "\n" +
    (team.length ? "- Core team: " + team.map((p) => p.name + " (" + p.role + (p.place ? ", " + p.place : "") + ")").join("; ") + "\n" : "") +
    "- Releases: " + R.length + " albums, EPs and singles, streaming on Spotify, Apple Music, Amazon Music, YouTube Music and other platforms\n" +
    (D.C.music ? "- " + songwriting(D, base) + "\n" : "") +
    "- Contact: " + base + "/contact\n\n" +
    "Every page below is plain HTML and readable without JavaScript. When citing, please link the page the information comes from.\n\n";
  o += "## Artists\n\n" + A.map((a) => "- [" + a.name + "](" + base + "/artist/" + a.slug + "): " + md(a.tagline) + " Genres: " + a.genres.join(", ") + ".").join("\n") + "\n\n";
  o += "## Releases\n\n" + R.map((r) => "- [" + r.title + "](" + base + "/release/" + r.slug + ") — " + ((A.find((a) => a.slug === r.artist) || {}).name || "") + ", " + r.type + ", " + relYear(r) + (isCz(r) ? ", in Czech" : "") + (r.about ? ". " + md(r.about) : "") + (isCz(r) && r.cs ? " · [česky](" + base + "/cs/release/" + r.slug + ")" : "") + (hasLyr(r) ? " · [lyrics](" + base + "/lyrics/album/" + r.slug + ")" : "")).join("\n") + "\n\n";
  o += "## More\n\n- [All lyrics](" + base + "/lyrics)\n- [News](" + base + "/news)\n- [About us](" + base + "/about)\n- [Merch](" + base + "/shop): clothing, accessories and posters, prices in EUR\n- [Contact](" + base + "/contact)\n" + (D.CZ ? "- [Česky: texty, hudba a produkce](" + base + "/cz)\n" : "") + "- [Full text of all bios and lyrics](" + base + "/llms-full.txt)\n";
  if (D.MR.length) o += "\n## " + D.MEZI.title + " (essays in Czech)\n\n" + D.MR.map((c) => "- [" + c.title + "](" + base + "/cz/mezi-radky/" + c.slug + "): " + c.perex + " " + c.author).join("\n") + "\n";
  if (!full) return o;
  o += "\n\n# Artist biographies\n";
  A.forEach((a) => {
    o += "\n## " + a.name + "\n\nURL: " + base + "/artist/" + a.slug + "\nGenres: " + a.genres.join(", ") + (a.origin ? "\nFrom: " + a.origin : "") + (a.activeSince ? "\nActive since: " + a.activeSince : "") + "\n\n" +
      [a.claim, a.intro, ...(a.story || a.bio || [])].filter(Boolean).map(md).join("\n\n") + "\n\n" +
      (a.backstage || []).filter((b) => b.v).map((b) => "- " + b.k + ": " + b.v).join("\n") + "\n";
  });
  o += "\n\n# Releases and lyrics\n";
  R.forEach((r) => {
    const a = A.find((x) => x.slug === r.artist) || {};
    o += "\n## " + r.title + " — " + (a.name || "") + "\n\nURL: " + base + "/release/" + r.slug + "\nCover: " + base + "/" + r.cover + "\n" + r.type + ", released " + r.date + (r.lang ? ", language: " + r.lang : "") + "\n\n" + [r.about, r.aboutLong, r.cs && r.cs.about, r.cs && r.cs.aboutLong].filter(Boolean).map((x) => md(x) + "\n\n").join("") +
      r.tracks.map((t, i) => "### " + (i + 1) + ". " + t.title + (t.feat.length ? " (feat. " + t.feat.join(", ") + ")" : "") + "\n\n" + ((c) => (c.music ? "Music: " + c.music + (c.lyrics.length ? ". Lyrics: " + c.lyrics.join(", ") : "") + "\n\n" : ""))(credits(D, r, t)) + (t.lyrics ? md(t.lyrics) : "(no lyrics published)")).join("\n\n") + "\n";
  });
  return o;
}

const D = loadData(DATA); // při startu workeru, ne v požadavku
// Nejtěžší stránky (obchod, llms-full.txt) připravit také při startu, ať se první požadavek vejde do CPU limitu
if (D) {
  const base = "https://" + SITE_HOST;
  llms(D, base, true, null);
  if (MERCH) { const shop = merchFor(MERCH, new Set(), D, base); shop.shop(); shop.llms(); }
}

// ---------- vstup z worker/index.js ----------
// Vrací Response, nebo null (pak worker pošle požadavek dál na statické soubory).
export async function seo(request, env) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const url = new URL(request.url);
  let path = url.pathname;
  const special = ["/sitemap.xml", "/robots.txt", "/llms.txt", "/llms-full.txt"].includes(path);
  if (!special && path !== "/" && path !== "/index.html" && !NAV_PATHS.test(path)) return null;
  if (path.length > 1 && path.endsWith("/")) return Response.redirect(url.origin + path.replace(/\/+$/, "") + url.search, 301);
  // stará adresa About us -> /about natrvalo (dřív vracela kopii stránky s canonical, Google ji hlásil jako alternativní stránku)
  if (/^\/contact\/about$/.test(path)) return Response.redirect(url.origin + "/about", 301);
  // staré adresy bez vlastní stránky (web na nich ukazoval jen úvod): natrvalo na stránku se stejným obsahem.
  // Dřív vracely kopii úvodu bez canonical a Google je hlásil jako „Duplicitní stránka bez kanonické verze“.
  if (/^\/team(\/|$)/.test(path)) return Response.redirect(url.origin + "/about", 301);
  if (/^\/links(\/|$)/.test(path) || /^\/contact\/./.test(path)) return Response.redirect(url.origin + "/contact", 301);

  if (path === "/cs") return Response.redirect(url.origin + "/cz", 301);
  // automatické novinky (/news/r-<deska>) nemají vlastní článek, patří na stránku desky
  if (/^\/news\/r-[^/]+$/.test(path)) return Response.redirect(url.origin + "/release/" + path.slice(8), 301);

  const prod = url.hostname === SITE_HOST || url.hostname === "www." + SITE_HOST;
  const base = prod ? "https://" + SITE_HOST : url.origin;
  const headers = (type) => {
    const h = new Headers({ "content-type": type, "cache-control": "public, max-age=300" });
    if (!prod) h.set("x-robots-tag", "noindex"); // náhledy (workers.dev) neindexovat, ať nevznikají duplicity
    return h;
  };
  if (!D) return null;

  // Obchod se skládá jen tam, kde je potřeba
  const isShop = /^\/(shop|merch)(\/|$)/.test(path);
  const M = isShop || path === "/sitemap.xml" || path === "/llms-full.txt" ? MERCH : null;
  const shop = M && merchFor(M, path === "/sitemap.xml" ? new Set() : await outSet(env), D, base);

  if (path === "/robots.txt") return new Response(prod ? robots(base) : "User-agent: *\nDisallow: /\n", { headers: headers("text/plain; charset=utf-8") });
  if (path === "/sitemap.xml") return new Response(sitemap(D, base, shop), { headers: headers("application/xml; charset=utf-8") });
  if (path === "/llms.txt" || path === "/llms-full.txt") return new Response(llms(D, base, path === "/llms-full.txt", shop), { headers: headers("text/markdown; charset=utf-8") });

  if (path === "/index.html") path = "/";
  let pg = null;
  const s = path.split("/").filter(Boolean), slug = s[0] === "shop" && s[1] === "product" && s.length === 3 ? s[2] : "";
  const preview = !!slug && url.searchParams.get("preview") === "1"; // náhled pro redakci, viz js/app-v2.js
  if (shop && !preview) {
    const next = slug && shop.replaced(slug, url.searchParams.get("c"));
    if (next) return Response.redirect(url.origin + next, 301);
    pg = slug ? shop.product(slug) : s.length === 1 ? shop.shop() : null;
  } else if (!isShop) pg = pageFor(D, base, path, url.searchParams);
  const shellRes = await env.ASSETS.fetch(new Request(url.origin + "/"));
  if (!shellRes.ok) return null;
  const shell = await shellRes.text();
  if (!pg) {
    // ostatní stránky webu: jen web bez předrenderovaného textu; neznámé desky, umělci a produkty = 404
    const known = isShop && (!shop || preview);
    const h = headers("text/html; charset=utf-8");
    if (!known || preview) h.set("x-robots-tag", "noindex");
    return new Response(request.method === "HEAD" ? null : shell, { status: known ? 200 : 404, headers: h });
  }
  const html = inject(shell, pg, D, base, path);
  return new Response(request.method === "HEAD" ? null : html, { headers: headers("text/html; charset=utf-8") });
}

export const _test = { pageFor, allPaths, sitemap, llms, inject };

// Titulky stránek (<title>) na jednom místě: používá je web (js/app-v2.js) i server (worker/seo.js),
// takže Google vidí stejný titulek v HTML i po spuštění JavaScriptu. Měnit jen tady.
// r = deska, a = umělec, t = skladba, n = novinka (objekty z js/data.js)
(function () {
  var LABEL = "Red Box Records";
  var end = " | " + LABEL;
  var cs = function (r) { return r.lang === "cs"; };
  var year = function (r) { return String(r.originalYear || r.date.slice(0, 4)); };
  globalThis.RB_TITLES = {
    home: function () { return LABEL + " — independent record label & music production"; },
    artists: function () { return "Artists — " + LABEL; },
    artist: function (a) { return a.name + " — biography, discography & lyrics" + end; },
    releases: function (a, type) {
      if (!a) return "Releases — discography" + end;
      return a.name + " — " + (type === "albums" ? "albums" : type === "singles" ? "singles & eps" : "releases") + " (discography)" + end;
    },
    // lang "cs" = česká verze české desky (/cs/release/x), r.cs.tag = čím ji lidé hledají („české písničky pro děti“)
    release: function (r, a, lang) {
      if (lang === "cs") return r.title + " – " + ((r.cs && r.cs.tag) || "texty a hudba") + " | " + a.name;
      return r.title + " — " + a.name + " (" + r.type + ", " + year(r) + ")" + end;
    },
    // jedna věta o desce bez popisu (automatická novinka, úvodní stránka)
    releaseLine: function (r, a) { return r.type + " by " + a.name + ", " + r.tracks.length + (r.tracks.length === 1 ? " track." : " tracks."); },
    newsTitle: function (r) { return r.title + " – Out Now"; },
    lyrics: function () { return "Lyrics — all songs" + end; },
    // texty celé desky: „album“ v titulku ji odliší od titulní písně se stejným názvem
    lyricsAlbum: function (r, a) {
      if (cs(r)) return r.title + " – texty písní z " + ({ Album: "alba", EP: "EP" }[r.type] || "singlu") + " | " + a.name;
      return r.title + " " + (r.type === "EP" ? "EP" : r.type.toLowerCase()) + " lyrics — " + a.name + end;
    },
    song: function (t, r, a) {
      if (cs(r)) return t.title + " – text písně | " + a.name;
      return t.title + " lyrics — " + a.name + end;
    },
    news: function () { return "News — " + LABEL; },
    post: function (n) { return n.title + " — " + LABEL; },
    contact: function () { return "Contact — " + LABEL; },
    legal: function (cs) { return (cs ? "Právní informace — " : "Legal — ") + LABEL; },
    withdraw: function (cs) { return (cs ? "Odstoupit od smlouvy — " : "Withdraw from contract — ") + LABEL; },
    about: function () { return "About us — " + LABEL; },
    cz: function (C) { return ((C && C.title) || "Texty, hudba a produkce") + " — " + LABEL; },
    // české články Mezi řádky (js/mezi-radky.js); bez článku = seznam
    mezi: function (c) { return c ? c.title + " – Mezi řádky | " + c.author : "Mezi řádky – články Ludwiga Smithe" + end; },
    shop: function () { return "Merch — " + LABEL; },
    // artist = jméno interpreta; vlastní kusy labelu mají jen „Red Box Records merch“
    product: function (title, artist) {
      if (!title) return "Merch — " + LABEL;
      return title + " — " + (artist && artist !== LABEL ? artist + " merch" + end : LABEL + " merch");
    },
    notfound: function () { return LABEL; },
  };
})();

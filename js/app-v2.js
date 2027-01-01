/* Red Box Records — logika webu (v2: tři varianty designu, viz data-v na <html>) (obsah se needituje tady, ale v js/data.js) */
(function () {
  "use strict";
  const S = window.SITE, A = window.ARTISTS, R = window.RELEASES, N = window.NEWS, P = window.PRODUCTS;
  const $ = (s, el = document) => el.querySelector(s);
  const V = document.documentElement.dataset.v || "modern"; // varianta designu: modern | clean | media
  const main = $("#main");

  // ---------- pomocné ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // česká typografie: jednopísmenná slova (v, k, s, z, o, u, i, a) nezůstanou na konci řádku
  const nbsp = (h) => h.replace(/(?<=^|[\s>(]|&nbsp;)([aikosuvzAIKOSUVZ])\s+/g, "$1&nbsp;");
  // nadpis: každá věta na nový řádek + nbsp
  const hl = (s) => nbsp(esc(s).replace(/([.!?…])\s+(?=\S)/g, "$1<br>"));
  const artist = (slug) => A.find((a) => a.slug === slug);
  const release = (slug) => R.find((r) => r.slug === slug);
  const byDate = (a, b) => (a.date < b.date ? 1 : -1);
  const releases = () => [...R].sort(byDate);
  // České desky (release.lang = "cs") nejsou na úvodní stránce, mají vlastní stránku #/cz
  const isCz = (r) => r && r.lang === "cs";
  const homeRel = () => releases().filter((r) => !isCz(r));
  // detail desky: anglicky /release/x, české desky mají navíc českou verzi /cs/release/x (vede na ni stránka CZ a české texty)
  const relHref = (r, cs) => (cs && isCz(r) && r.cs ? "#/cs/release/" : "#/release/") + r.slug;
  const TYPE_CS = { Album: "Album", EP: "EP", Single: "Singl" };
  const csCount = (n, one, few, many) => n + " " + (n === 1 ? one : n < 5 ? few : many);
  const fmtDate = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const year = (d) => d.slice(0, 4);
  // Roky alb: řazení vždy podle r.date (digitální vydání = releaseDate); historické roky jsou jen zobrazení
  const relYear = (r) => String(r.originalYear || year(r.date));
  // detail alba: rok prvního vydání; když sedí s rokem digitálního vydání, přesné datum
  const relWhen = (r) => (relYear(r) === year(r.date) ? fmtDate(r.date) : relYear(r));
  const dur = (s) => (s ? Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") : "");
  const totalMin = (r) => Math.round(r.tracks.reduce((t, x) => t + (x.duration || 0), 0) / 60);
  const isNew = (r) => (Date.now() - new Date(r.date)) / 864e5 < 60;
  // Ceny merche jsou v EUR (prodejní cena z Printfulu); místní měnu ukáže až Stripe v pokladně
  const price = (v) => (typeof v === "number" ? "€" + v.toLocaleString("en-US", { minimumFractionDigits: Math.round(v * 100) % 100 ? 2 : 0, maximumFractionDigits: 2 }) : esc(v));
  const findTrack = (id) => { for (const r of R) { const t = r.tracks.find((t) => t.spotify === id); if (t) return { r, t }; } return null; };
  const q = (s) => encodeURIComponent(s);

  // ---------- adresy bez # ----------
  // Stránky mají čisté adresy (/artist/x, /release/x, /releases?artist=x, /lyrics/album/x/pisen …), které worker/seo.js
  // vrací i s textem pro vyhledávače. Uvnitř kódu se dál pracuje s "logickou" adresou ve tvaru "#/artist/x?…" (H()),
  // odkazy v HTML mohou zůstat "#/…" – klik se zachytí a do adresního řádku jde čistá adresa (pushState).
  const slugify = (t) => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’`]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "song";
  const trackSlugs = (r) => { const seen = {}; return r.tracks.map((x) => { const k = slugify(x.title); seen[k] = (seen[k] || 0) + 1; return seen[k] > 1 ? k + "-" + seen[k] : k; }); };
  const SPA_PATH = /^\/(artists?|releases?|lyrics|news|contact|about|cz|cs|shop|merch|links|team|legal|withdraw)(\/|$)/;
  // "#/x?y" -> "/x?y"
  const toUrl = (h) => {
    const [path, qs] = String(h).replace(/^#?\/?/, "").split("?");
    const seg = path.split("/"), prm = new URLSearchParams(qs || "");
    if (seg[0] === "contact" && seg[1] === "about") return "/about";
    if (seg[0] === "lyrics" && seg[1] === "album" && seg[2] && prm.get("t")) {
      const r = release(seg[2]), i = r ? r.tracks.findIndex((t) => t.spotify === prm.get("t")) : -1;
      if (i >= 0) { prm.delete("t"); const rest = prm.toString(); return "/lyrics/album/" + r.slug + "/" + trackSlugs(r)[i] + (rest ? "?" + rest : ""); }
    }
    return "/" + path + (qs ? "?" + qs : "");
  };
  // aktuální logická adresa "#/x?y"
  const H = () => (location.hash.startsWith("#/") ? location.hash : hashOf(location.pathname, location.search));
  const hashOf = (pathname, search) => {
    const seg = pathname.split("/").filter(Boolean).map((x) => { try { return decodeURIComponent(x); } catch (_) { return x; } });
    if (seg[0] === "index.html") seg.shift();
    if (seg[0] === "about") return "#/contact/about";
    if (seg[0] === "lyrics" && seg[1] === "album" && seg[2] && seg[3]) {
      const r = release(seg[2]), i = r ? trackSlugs(r).indexOf(seg[3]) : -1;
      const prm = new URLSearchParams(search); if (i >= 0) prm.set("t", r.tracks[i].spotify);
      return "#/lyrics/album/" + seg[2] + (prm.toString() ? "?" + prm : "");
    }
    return "#/" + seg.join("/") + search;
  };
  // přechod na stránku (bez znovunačtení); route() až po dokončení aktuálního kódu
  const go = (h, replace) => {
    history[replace ? "replaceState" : "pushState"](null, "", toUrl(h));
    Promise.resolve().then(() => route());
  };
  // replaceState pro logickou adresu (filtry, ?t= u textů …)
  const setUrl = (h, state = null) => history.replaceState(state, "", toUrl(h));
  // hosté: na webu jen umělci labelu (odkaz na profil); ostatní jména byla nutná jen pro Apple Music
  const feats = (t) => t.feat.filter((f) => A.some((a) => a.name === f));

  // Streamovací služby: přímý odkaz z data.js, jinak hledání na dané službě
  // Jednobarevné ikony platforem (vlastní zjednodušené tvary, barvu bere z currentColor)
  const SVC_ICON = {
    spotify: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M6.5 9.2c3.8-1.1 8.2-.7 11.2 1.1M7.2 12.4c3.1-.9 6.6-.5 9.2 1M7.9 15.4c2.4-.6 4.9-.3 6.9.8" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linecap="round"/></svg>',
    apple: '<svg viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6" fill="currentColor"/><path d="M15.8 5.5 9.6 6.8v7.6a2.2 2.2 0 1 0 1.3 2V9.9l4.9-1v4.2a2.2 2.2 0 1 0 1.3 2V5.5z" fill="var(--ink)"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="currentColor"/><path d="M10 8.7v6.6l5.6-3.3z" fill="var(--ink)"/></svg>',
    amazon: '<svg viewBox="0 0 24 24"><path d="M3 14.5c5 3.4 12.5 3.6 18 .3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M17.6 13.4l3.6 1.1-1 3.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="12.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="13" fill="currentColor">a</text></svg>',
    deezer: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="1" y="16" width="4.5" height="3"/><rect x="6.8" y="16" width="4.5" height="3"/><rect x="6.8" y="12" width="4.5" height="3"/><rect x="12.6" y="16" width="4.5" height="3"/><rect x="12.6" y="12" width="4.5" height="3"/><rect x="12.6" y="8" width="4.5" height="3"/><rect x="18.4" y="16" width="4.5" height="3"/><rect x="18.4" y="12" width="4.5" height="3"/><rect x="18.4" y="8" width="4.5" height="3"/><rect x="18.4" y="4" width="4.5" height="3"/></svg>',
    tidal: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 8l4-4 4 4-4 4zM12 8l4-4 4 4-4 4zM8 12l4-4 4 4-4 4zM12 16l4-4 4 4-4 4z"/></svg>',
    more: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.5v9M7.5 12h9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  };
  const SERVICES = [
    ["spotify", "Spotify", "#1ed760", (r, a) => r.spotify ? "https://open.spotify.com/album/" + r.spotify : "https://open.spotify.com/search/" + q(a.name + " " + r.title)],
    ["apple", "Apple Music", "#fa2d48", (r, a) => "https://music.apple.com/search?term=" + q(a.name + " " + r.title)],
    ["youtube", "YouTube Music", "#ff0000", (r, a) => r.links && r.links.youtube ? r.links.youtube : "https://music.youtube.com/search?q=" + q(a.name + " " + r.title)],
    ["amazon", "Amazon Music", "#25d1da", (r, a) => "https://music.amazon.com/search/" + q(a.name + " " + r.title)],
    ["deezer", "Deezer", "#a238ff", (r, a) => "https://www.deezer.com/search/" + q(a.name + " " + r.title)],
    ["tidal", "Tidal", "#ffffff", (r, a) => "https://tidal.com/search?q=" + q(a.name + " " + r.title)],
    ["bandcamp", "Bandcamp", "#1da0c3", null],
  ];
  const SOCIAL_NAMES = { instagram: "Instagram", spotify: "Spotify", apple: "Apple Music", youtube: "YouTube", facebook: "Facebook", tiktok: "TikTok", bandcamp: "Bandcamp", amazon: "Amazon Music" };

  // ---------- přehrávač ----------
  const player = $("#player");
  // přehrávač: šedé tlačítko Lyrics → text právě hrající písně (u celého alba texty alba), bez textu se skryje
  function setLyr(id) {
    const el = $(".pl-lyr", player); if (!el) return;
    const f = id && findTrack(id), r = !f && id && R.find((x) => x.spotify === id);
    const url = f && f.t.lyrics ? "#/lyrics/album/" + f.r.slug + "?t=" + encodeURIComponent(id) : r && r.tracks.some((t) => t.lyrics) ? "#/lyrics/album/" + r.slug : "";
    if (url) { el.href = url; el.hidden = false; } else { el.removeAttribute("href"); el.hidden = true; }
  }
  let nowPlaying = null;
  // YouTube Music playlist alba: r.ytList nebo odkaz v r.links.youtube (…?list=OLAK5uy_…)
  function ytList(r) {
    if (r.ytList) return r.ytList;
    const m = String((r.links && r.links.youtube) || "").match(/[?&]list=([\w-]+)/);
    return m ? m[1] : "";
  }
  // singl bez playlistu: odkaz music.youtube.com/watch?v=…
  function ytVideo(r) {
    const m = String((r.links && r.links.youtube) || "").match(/[?&]v=([\w-]{11})/);
    return m ? m[1] : "";
  }
  // ---------- vlastní přehrávač: celé skladby z R2 (js/audio.js) ----------
  // Fronta = celá deska; Spotify a YouTube Music jsou tlačítka vedle. Deska bez MP3 → starý embed (YouTube / Spotify).
  const AU = window.AUDIO || {}, AU_BASE = window.AUDIO_BASE || "";
  const audio = $(".pl-audio", player), seek = $(".pl-seek", player), btnPlay = $(".pl-play", player);
  let queue = [], qi = 0;
  // hraní na pozadí (zhasnutá obrazovka): další skladba se stáhne dopředu celá (blob), přepíná se přímo v "ended" bez časovačů,
  // po výpadku sítě 3 pokusy od stejného místa, pak další skladba; pauzu od posluchače nebo systému (telefonát) nepřebíjíme
  let want = false, switchAt = 0, tries = 0, lastPos = 0;
  // deník přehrávače (posledních 300 událostí), zobrazí se na adrese #/debug
  const LOG_KEY = "rbPlayerLog";
  function plog(ev, extra) {
    try {
      const l = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
      l.push([new Date().toISOString().slice(5, 19).replace("T", " "), ev, document.visibilityState[0], navigator.onLine ? "" : "offline",
        queue[qi] ? queue[qi].src.split("/").pop().split("?")[0].slice(0, 30) : "", Math.round(audio.currentTime || 0), extra || ""].join(" "));
      localStorage.setItem(LOG_KEY, JSON.stringify(l.slice(-300)));
    } catch (e) {}
  }
  ["play", "pause", "ended", "stalled", "waiting", "emptied", "abort"].forEach((e) => audio.addEventListener(e, () => plog(e)));
  audio.addEventListener("error", () => plog("error", audio.error ? "code " + audio.error.code : ""));
  document.addEventListener("visibilitychange", () => plog("visibility"));
  ["online", "offline", "pagehide", "pageshow"].forEach((e) => window.addEventListener(e, () => plog(e)));
  document.addEventListener("freeze", () => plog("freeze"));
  document.addEventListener("resume", () => plog("resume"));
  function showLog() {
    let box = document.getElementById("plLog");
    if (!box) {
      box = document.createElement("div"); box.id = "plLog";
      box.style.cssText = "position:fixed;inset:0;z-index:9999;background:#111;color:#ddd;font:12px/1.4 monospace;overflow:auto;padding:12px";
      document.body.appendChild(box);
    }
    const l = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
    box.innerHTML = '<p><button id="plLogClose">Zavřít</button> <button id="plLogCopy">Kopírovat</button> <button id="plLogClear">Smazat</button> ' +
      esc(navigator.userAgent) + "</p><pre>" + esc(l.slice().reverse().join("\n")) + "</pre>";
    $("#plLogClose").onclick = () => { box.remove(); go("#/"); };
    $("#plLogCopy").onclick = () => navigator.clipboard && navigator.clipboard.writeText(navigator.userAgent + "\n" + l.join("\n"));
    $("#plLogClear").onclick = () => { localStorage.removeItem(LOG_KEY); showLog(); };
  }
  window.addEventListener("hashchange", () => { if (location.hash === "#/debug") showLog(); });
  if (location.hash === "#/debug") setTimeout(showLog, 0);
  // tablet jako reproduktor: ikona "Nezhasínat" drží obrazovku zapnutou, dokud hraje (Screen Wake Lock)
  let wakeOn = false, wakeLock = null;
  async function wakeSync() {
    const need = wakeOn && !audio.paused && document.visibilityState === "visible";
    try {
      if (need && !wakeLock) { wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release", () => { wakeLock = null; }); }
      else if (!need && wakeLock) { await wakeLock.release(); wakeLock = null; }
    } catch (e) { wakeLock = null; }
  }
  if ("wakeLock" in navigator) {
    // malá ikona (sluníčko) vedle Lyrics: vypnuto = obrazovka se chová normálně, zapnuto = sluníčko svítí červeně
    const cs = document.documentElement.lang === "cs";
    const lyr = $(".pl-lyr", player), wb = document.createElement("button");
    wb.type = "button"; wb.className = "pl-wake";
    wb.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>';
    const wSet = (on) => {
      wakeOn = on; wb.setAttribute("aria-pressed", String(on));
      const t = cs ? (on ? "Obrazovka při hraní nezhasne (zapnuto)" : "Nechat obrazovku při hraní svítit (vypnuto)")
                   : (on ? "Screen stays on while playing (on)" : "Keep screen on while playing (off)");
      wb.title = t; wb.setAttribute("aria-label", t);
    };
    wSet(false);
    wb.addEventListener("click", () => {
      wSet(!wakeOn);
      try { localStorage.setItem("rbWake", wakeOn ? "1" : ""); } catch (e) {}
      wakeSync();
    });
    try { if (localStorage.getItem("rbWake")) wSet(true); } catch (e) {}
    (lyr ? lyr.parentNode : player).appendChild(wb);
    ["play", "pause", "ended"].forEach((e) => audio.addEventListener(e, wakeSync));
    document.addEventListener("visibilitychange", wakeSync);
  }
  const pre = { src: "", url: "", ctl: null };
  function dropPre() {
    if (pre.ctl) pre.ctl.abort();
    if (pre.url) URL.revokeObjectURL(pre.url);
    pre.src = pre.url = ""; pre.ctl = null;
  }
  function preloadNext() {
    const nx = queue[qi + 1]; if (!nx || pre.src === nx.src) return;
    dropPre(); pre.src = nx.src; const ctl = (pre.ctl = new AbortController());
    fetch(nx.src, { signal: ctl.signal }).then((r) => (r.ok ? r.blob() : null)).then((b) => {
      if (b && pre.src === nx.src && pre.ctl === ctl) { pre.url = URL.createObjectURL(b); pre.ctl = null; }
    }).catch(() => {});
  }
  function srcFor(it) {
    if (pre.url && pre.src === it.src) { const u = pre.url; pre.url = ""; pre.src = ""; return u; }
    if (pre.src !== it.src) dropPre();
    return it.src;
  }
  function startPlay() { want = true; audio.play().catch((e) => plog("play-fail", e && e.name)); }
  // Chrome na Androidu při skryté stránce (zhasnutá obrazovka) pozastaví novou skladbu hned po přepnutí, dokud neví,
  // že jde jen o zvuk (bez videa). Jakmile má metadata, smí hrát i na pozadí → pustit znovu, max. 3× na skladbu.
  function stopPlay() { want = false; audio.pause(); }
  let kicks = 0;
  function kick(why) {
    if (!want || !audio.paused || audio.ended || !queue[qi] || kicks >= 3) return;
    kicks++; plog("kick", why + " " + kicks);
    audio.play().catch((e) => plog("play-fail", e && e.name));
  }
  // fronta desky: skladby z data.js v pořadí + bonusy, které jsou jen na webu (např. 09b)
  function audioQueue(r) {
    const m = AU[r.slug]; if (!m) return null;
    const a = artist(r.artist); let ti = 0;
    return m.f.map((file) => {
      const bonus = m.bonus && m.bonus[file], t = bonus ? null : r.tracks[ti++];
      return { src: AU_BASE + m.a + "/" + r.slug + "/" + file + (m.v ? "?v=" + m.v : ""), id: t ? t.spotify : file, title: bonus ? bonus.t || bonus : (t && t.title) || file,
        sub: a.name + " — " + r.title, cover: r.cover, r, a, spotify: t && /^[A-Za-z0-9]{22}$/.test(t.spotify) ? "https://open.spotify.com/track/" + t.spotify : r.spotify ? "https://open.spotify.com/album/" + r.spotify : "https://open.spotify.com/search/" + encodeURIComponent(a.name + " " + r.title) };
    });
  }
  // tracklist desky včetně bonusů jen na webu (z js/audio.js), čísla podle souborů (např. 9b)
  function webTracks(r) {
    const m = AU[r.slug]; if (!m || !m.bonus) return null;
    let ti = 0; const num = [], tracks = m.f.map((file) => {
      const b = m.bonus[file]; num.push(b ? ti + ",5" : String(++ti));
      return b ? { title: b.t || b, spotify: file, duration: b.d || 0, feat: [], lyrics: "", bonus: true } : r.tracks[ti - 1];
    });
    return { tracks, num };
  }
  function showPlayer() {
    player.hidden = false;
    document.body.style.setProperty("--player-h", player.offsetHeight + "px");
  }
  // obal → album, název → skladba v tracklistu alba, interpret → profil, album → album
  function setMeta(title, sub, cover, r, id) {
    $(".player-cover", player).src = cover || "";
    const ttl = $(".player-title", player), subEl = $(".player-sub", player), rel = $(".pl-rel", player);
    ttl.textContent = title;
    setLyr(id);
    if (r) {
      const a = artist(r.artist), relUrl = "#/release/" + r.slug;
      rel.href = relUrl; ttl.href = relUrl + (id ? "?t=" + encodeURIComponent(id) : "");
      subEl.innerHTML = '<a href="#/artist/' + a.slug + '">' + esc(a.name) + '</a> — <a href="' + relUrl + '">' + esc(r.title) + "</a>";
    } else { rel.removeAttribute("href"); ttl.removeAttribute("href"); subEl.textContent = sub; }
  }
  function loadItem(i, autoplay = true) {
    const it = queue[i]; if (!it) return;
    qi = i; nowPlaying = it.id;
    player.classList.add("own"); player.classList.remove("yt", "emb");
    $(".player-embed", player).innerHTML = "";
    setMeta(it.title, it.sub, it.cover, it.r, it.id);
    $(".pl-prev", player).disabled = i === 0;
    $(".pl-next", player).disabled = i === queue.length - 1;
    tries = 0; lastPos = 0; kicks = 0; plog("load", i + 1 + "/" + queue.length + (pre.url && pre.src === it.src ? " predem" : ""));
    const old = audio.src; switchAt = Date.now();
    audio.src = srcFor(it);
    if (old && old.startsWith("blob:")) URL.revokeObjectURL(old);
    seek.value = 0; $(".pl-t", player).textContent = "0:00"; $(".pl-d", player).textContent = "";
    if (autoplay) startPlay();
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: it.title, artist: it.a.name, album: it.r.title,
        artwork: it.cover ? [{ src: new URL(it.cover, location.href).href }] : [] });
    }
    showPlayer(); markPlaying();
  }
  function playQueue(r, start) {
    const qu = audioQueue(r); if (!qu) return false;
    queue = qu; loadItem(Math.max(0, start)); return true;
  }
  const clock = (s) => (isFinite(s) ? dur(Math.floor(s)) || "0:00" : "");
  audio.addEventListener("timeupdate", () => {
    if (audio.currentTime > 0) lastPos = audio.currentTime;
    if (audio.currentTime > 15 && !audio.paused) preloadNext();
    if (!seek.matches(":active")) seek.value = audio.duration ? (audio.currentTime / audio.duration) * 1000 : 0;
    $(".pl-t", player).textContent = clock(audio.currentTime);
    seek.style.setProperty("--p", seek.value / 10 + "%");
  });
  const ms = "mediaSession" in navigator ? navigator.mediaSession : null;
  function posState() {
    if (!ms || !ms.setPositionState || !isFinite(audio.duration) || !audio.duration) return;
    try { ms.setPositionState({ duration: audio.duration, playbackRate: audio.playbackRate || 1, position: Math.min(audio.currentTime, audio.duration) }); } catch (e) {}
  }
  audio.addEventListener("loadedmetadata", () => {
    $(".pl-d", player).textContent = clock(audio.duration);
    if (tries && lastPos) { try { audio.currentTime = lastPos; } catch (e) {} }
    posState();
    if (want && audio.paused && Date.now() - switchAt < 15000) kick("metadata");
  });
  audio.addEventListener("canplay", () => { if (want && audio.paused && Date.now() - switchAt < 15000) kick("canplay"); });
  audio.addEventListener("playing", () => { tries = 0; posState(); });
  audio.addEventListener("seeked", posState);
  audio.addEventListener("play", () => { player.classList.add("on"); if (ms) ms.playbackState = "playing"; });
  audio.addEventListener("pause", () => {
    player.classList.remove("on");
    if (ms) ms.playbackState = "paused";
    if (Date.now() - switchAt > (document.hidden ? 5000 : 1000) && !audio.ended && !audio.error) want = false; // posluchač nebo systém (telefonát) → nepřebíjet
    else if (want && !audio.ended && audio.readyState >= 1) setTimeout(() => kick("pause"), 0); // pauza těsně po přepnutí skladby = prohlížeč, ne posluchač
  });
  // návrat na stránku: když se skladba po přepnutí zasekla, rozjet ji
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && want && audio.paused && Date.now() - switchAt < 600000) { kicks = 0; kick("visible"); } });
  // výpadek sítě: zkusit stejnou skladbu znovu od stejného místa, po 3 pokusech další skladba
  function recover() {
    const it = queue[qi]; if (!it || !want) return;
    if (!navigator.onLine) return; // počká na "online"
    if (tries >= 3) { if (qi < queue.length - 1) loadItem(qi + 1); else want = false; return; }
    tries++; switchAt = Date.now(); plog("recover", "pokus " + tries);
    audio.src = it.src; // blob už neplatí, znovu ze sítě
    audio.play().catch(() => {});
  }
  audio.addEventListener("error", () => { player.classList.remove("on"); if (queue.length) recover(); });
  window.addEventListener("online", () => {
    if (want && queue.length && (audio.paused || audio.error || audio.readyState < 3)) { tries = Math.min(tries, 2); recover(); }
  });
  audio.addEventListener("ended", () => {
    if (qi < queue.length - 1) loadItem(qi + 1);
    else { want = false; if (ms) ms.playbackState = "none"; }
  });
  seek.addEventListener("input", () => { if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration; seek.style.setProperty("--p", seek.value / 10 + "%"); });
  btnPlay.addEventListener("click", () => (audio.paused ? startPlay() : stopPlay()));
  $(".pl-prev", player).addEventListener("click", () => (audio.currentTime > 3 ? (audio.currentTime = 0) : loadItem(qi - 1)));
  $(".pl-next", player).addEventListener("click", () => loadItem(qi + 1));
  if (ms) {
    const on = (a, f) => { try { ms.setActionHandler(a, f); } catch (e) {} };
    on("play", () => { if (queue.length) startPlay(); });
    on("pause", stopPlay);
    on("previoustrack", () => (audio.currentTime > 3 ? (audio.currentTime = 0) : loadItem(qi - 1)));
    on("nexttrack", () => loadItem(qi + 1));
    on("seekto", (d) => { if (d.seekTime != null) { audio.currentTime = d.seekTime; posState(); } });
  }

  // záloha bez MP3: YouTube (hraje všem), jinak Spotify embed (bez přihlášení jen ukázky)
  function play(kind, id, title, sub, cover, sp) {
    want = false; audio.pause(); audio.removeAttribute("src"); queue = []; dropPre();
    nowPlaying = id;
    setMeta(title, sub, cover, null, id);
    const box = $(".player-embed", player);
    player.classList.remove("own"); player.classList.add("emb");
    player.classList.toggle("yt", kind === "yt");
    if (kind === "yt") {
      const src = sp.video ? "embed/" + sp.video + "?" : "embed?listType=playlist&list=" + encodeURIComponent(sp.list) + (sp.index ? "&index=" + sp.index : "") + "&"; // index = pořadí skladby od 1
      box.innerHTML = '<iframe title="YouTube player" src="https://www.youtube-nocookie.com/' + src + 'autoplay=1&playsinline=1&rel=0" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    } else {
      box.innerHTML = '<iframe title="Spotify player" src="https://open.spotify.com/embed/' + kind + "/" + id +
        '?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>';
    }
    showPlayer(); markPlaying();
  }
  function playRelease(slug) {
    const r = release(slug); if (!r) return;
    if (playQueue(r, 0)) return;
    const sub = artist(r.artist).name + " · " + r.type, list = ytList(r), video = ytVideo(r);
    if (list || video) play("yt", r.spotify, r.title, sub, r.cover, { list, video, kind: "album", id: r.spotify });
    else play("album", r.spotify, r.title, sub, r.cover);
  }
  function playTrack(id) {
    if (nowPlaying === id && queue.length) { audio.paused ? startPlay() : stopPlay(); return; }
    const bonusRel = !findTrack(id) && R.find((r) => AU[r.slug] && AU[r.slug].bonus && AU[r.slug].bonus[id]);
    if (bonusRel) { queue = audioQueue(bonusRel); loadItem(Math.max(0, queue.findIndex((x) => x.id === id))); return; }
    const f = findTrack(id); if (!f) return;
    if (nowPlaying === id && queue.length) { audio.paused ? startPlay() : stopPlay(); return; }
    const qu = audioQueue(f.r);
    if (qu) { queue = qu; loadItem(Math.max(0, qu.findIndex((x) => x.id === id))); return; }
    const a = artist(f.r.artist), list = ytList(f.r), video = f.r.tracks.length === 1 && ytVideo(f.r), sub = a.name + " — " + f.r.title;
    if (list || video) play("yt", id, f.t.title, sub, f.r.cover, { list, video, index: f.r.tracks.indexOf(f.t) + 1, kind: "track", id });
    else play("track", id, f.t.title, sub, f.r.cover);
  }
  function markPlaying() {
    document.querySelectorAll(".tr").forEach((el) => el.classList.toggle("playing", el.dataset.id === nowPlaying));
  }
  $(".player-close", player).addEventListener("click", () => {
    want = false; audio.pause(); audio.removeAttribute("src"); queue = []; dropPre();
    player.hidden = true; $(".player-embed", player).innerHTML = ""; nowPlaying = null;
    document.body.style.setProperty("--player-h", "0px"); markPlaying();
  });

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-play-release],[data-play-track]");
    if (b) {
      e.preventDefault(); e.stopPropagation();
      if (b.dataset.playRelease) playRelease(b.dataset.playRelease);
      else playTrack(b.dataset.playTrack);
    }
  });

  // e-mail schovaný před roboty: v HTML není adresa ani zavináč, mailto se složí až po kliknutí
  const EMAIL = (() => { try { return atob(S.emailCode || "").split("").reverse().join(""); } catch (_) { return ""; } })();
  const mailLink = (cls) => { const [u, d] = EMAIL.split("@"); return '<a class="mx' + (cls ? " " + cls : "") + '" href="#/contact" data-mx="1"><span>' + esc(u) + '</span><span class="mx-at" aria-hidden="true"></span><span class="sr"> (at) </span><span>' + esc(d) + "</span></a>"; };
  document.addEventListener("click", (e) => { const a = e.target.closest("[data-mx]"); if (a) { e.preventDefault(); location.href = "mailto:" + EMAIL; } });
  // tlačítko Kopírovat: adresa se složí až v prohlížeči, v HTML pořád není
  const copyBtn = (label) => '<button type="button" class="copy-mail" data-copy-mail aria-label="Copy e-mail address">' + (label || "Copy") + "</button>";
  const copyText = async (t) => {
    try { await navigator.clipboard.writeText(t); return true; } catch (_) {
      const ta = document.createElement("textarea"); ta.value = t; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (_) {} ta.remove(); return ok;
    }
  };
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy-mail]"); if (!b) return;
    const cs = document.documentElement.lang === "cs" || !!b.closest("[lang=cs]"), label = b.textContent;
    b.textContent = (await copyText(EMAIL)) ? (cs ? "Zkopírováno ✓" : "Copied ✓") : EMAIL;
    b.classList.add("done"); clearTimeout(b._t); b._t = setTimeout(() => { b.textContent = label; b.classList.remove("done"); }, 2200);
  });
  // ochrana formulářů proti robotům: skryté pole (člověk ho nevidí) + čas vykreslení
  const trap = () => '<div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div><input type="hidden" name="ts" value="' + Date.now() + '">';

  // ---------- komponenty ----------
  const card = (r, showArtist = true, cs = false) => {
    const a = artist(r.artist);
    return '<a class="card" href="' + relHref(r, cs) + '">' +
      '<div class="art"><img loading="lazy" src="' + r.cover + '" alt="' + esc(r.title) + ' cover">' +
      (isNew(r) ? '<span class="badge-new">' + (cs ? "Nové" : "New") + "</span>" : "") +
      '<button class="play" data-play-release="' + r.slug + '" aria-label="Play ' + esc(r.title) + '"></button></div>' +
      '<div class="t">' + esc(r.title) + "</div>" +
      '<div class="s">' + (showArtist ? esc(a.name) + '<span class="dot"></span>' : "") + (cs ? TYPE_CS[r.type] : r.type) + '<span class="dot"></span>' + relYear(r) + "</div>" + (isCz(r) && !cs ? '<div class="s">In Czech</div>' : "") + "</a>";
  };
  const acard = (a) =>
    '<a class="acard" href="#/artist/' + a.slug + '"><img loading="lazy" src="' + a.photo + '" alt="' + esc(a.name) + '">' +
    '<div class="lbl"><h3 class="display">' + esc(a.profileName || a.name) + '</h3><div class="g">' + a.genres.slice(0, 4).join(" · ") + "</div></div></a>";

  // ---------- prodej: MP3 na Amazonu (DistroKid) ----------
  // Album: r.links.amazon (přímý odkaz), jinak hledání v Digital Music. Píseň: tracks[].amazon, jinak hledání.
  const amzSearch = (s) => "https://www.amazon.com/s?k=" + q(s) + "&i=digital-music";
  const amzAlbum = (r, a) => (r.links && r.links.amazon) || amzSearch(a.name + " " + r.title);
  const amzTrack = (t, r, a) => t.amazon || amzSearch(a.name + " " + t.title);
  const amzBtn = (url, label, cls) => '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + label + "</a>";

  const trackList = (r, opts = {}) =>
    '<ol class="tracks">' + r.tracks.map((t, i) => {
      const lyrR = R.find((x) => x.tracks.includes(t)) || (findTrack(t.spotify) || {}).r;
      const lyr = t.lyrics && lyrR ? '<a class="lyr" href="#/lyrics/album/' + lyrR.slug + "?t=" + t.spotify + '">' + (opts.cs ? "Text" : "Lyrics") + "</a>" : "<span></span>";
      const sub = opts.sub ? opts.sub(t) : t.bonus ? "Bonus · only here" : (feats(t).length ? "feat. " + esc(feats(t).join(", ")) : "");
      return '<li class="tr" data-id="' + t.spotify + '"><div class="n"><span>' + (opts.num ? opts.num[i] : i + 1) +
        '</span><button class="pbtn" data-play-track="' + t.spotify + '" aria-label="Play ' + esc(t.title) + '"></button></div>' +
        '<div class="tt">' + esc(t.title) + (sub ? "<small>" + sub + "</small>" : "") + "</div>" + lyr + (opts.buy ? (t.bonus ? "<span></span>" : amzBtn(amzTrack(t, r, artist(r.artist)), "Buy", "tbuy")) : "") + '<div class="d">' + dur(t.duration) + "</div></li>";
    }).join("") + "</ol>";

  const newsItems = () => {
    // Novinky = ručně psané posty + automaticky každé vydání („Out now“)
    const posted = new Set(N.map((n) => n.release).filter(Boolean));
    const auto = R.filter((r) => !posted.has(r.slug)).map((r) => ({
      slug: "r-" + r.slug, date: r.date, auto: true, release: r.slug,
      title: window.RB_TITLES ? RB_TITLES.newsTitle(r) : r.title,
      text: [about(r)],
    }));
    return [...N, ...auto].sort(byDate);
  };
  const nitem = (n) => {
    const r = n.release && release(n.release);
    const img = n.image || (r && r.cover) || "assets/merch-banner.jpg";
    // automatická novinka nemá vlastní článek, vede rovnou na desku
    return '<a class="nitem" href="' + (n.auto ? "#/release/" + n.release : "#/news/" + n.slug) + '"><div class="date">' + fmtDate(n.date) + '</div><img loading="lazy" src="' + img + '" alt="">' +
      '<div><div class="ttl">' + esc(n.title) + '</div><div class="ex">' + esc((n.text[0] || "").slice(0, 140)) + (n.text[0] && n.text[0].length > 140 ? "…" : "") + "</div></div>" +
      '<div class="arrow">→</div></a>';
  };
  const socialLinks = (soc) => Object.entries(soc).filter(([, v]) => v).map(([k, v]) => '<a href="' + esc(v) + '" target="_blank" rel="noopener">' + (SOCIAL_NAMES[k] || k) + "</a>");

  // ---------- stránky ----------
  const pages = {};

  // ---------- hero: výběr desek a barva z obalu ----------
  // Hero ukazuje desky z SITE.featured (pole slugů). Když je prázdné, vezme nejnovější desku od každého umělce.
  // Barva pozadí: release.color z data.js > barva vytažená z obalu > červená labelu (u bledých obalů).
  const featured = () => {
    const f = (S.featured || []).map(release).filter(Boolean);
    if (f.length) return f;
    // výchozí: nejnovější deska od každého umělce (pestřejší než 5 desek jednoho umělce)
    const seen = new Set();
    return homeRel().filter((r) => !seen.has(r.artist) && seen.add(r.artist)).slice(0, 5);
  };
  const ACCENT = "#e3241b";
  const colorCache = {};
  function coverColor(src) {
    return new Promise((done) => {
      if (src in colorCache) return done(colorCache[src]);
      const img = new Image();
      img.onload = () => {
        let out = null;
        try {
          const c = document.createElement("canvas"); c.width = c.height = 28;
          const x = c.getContext("2d"); x.drawImage(img, 0, 0, 28, 28);
          const d = x.getImageData(0, 0, 28, 28).data, bins = {};
          let vivid = 0;
          for (let i = 0; i < d.length; i += 4) {
            const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
            const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, dd = mx - mn;
            if (!dd) continue;
            const s = dd / (1 - Math.abs(2 * l - 1));
            if (s < 0.35 || l < 0.12 || l > 0.85) continue;
            vivid++;
            let h = mx === r ? ((g - b) / dd) % 6 : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4;
            h = (h * 60 + 360) % 360;
            const k = Math.round(h / 24) % 15;
            (bins[k] = bins[k] || { w: 0, h: 0, s: 0 });
            bins[k].w += s; bins[k].h += h * s; bins[k].s += s * s;
          }
          const best = Object.values(bins).sort((a, b) => b.w - a.w)[0];
          if (best && vivid > 784 * 0.08) out = { h: Math.round(best.h / best.w), s: Math.min(0.85, best.s / best.w) };
        } catch (_) { out = null; }
        colorCache[src] = out; done(out);
      };
      img.onerror = () => { colorCache[src] = null; done(null); };
      img.src = src;
    });
  }
  // vrátí barvu, na které je bílý text čitelný
  async function heroColor(r, light) {
    if (r.color) return r.color;
    const c = await coverColor(r.cover);
    if (!c) return ACCENT;
    return "hsl(" + c.h + " " + Math.round(c.s * 100) + "% " + (light ? 42 : 30) + "%)";
  }
  const relMeta = (r) => '<span class="tag">' + r.type + '</span><span class="tag">' + r.tracks.length + (r.tracks.length === 1 ? " track" : " tracks") + '</span><span class="tag">' + totalMin(r) + " min</span>";
  const about = (r) => r.about || (window.RB_TITLES ? RB_TITLES.releaseLine(r, artist(r.artist)) : "");

  const sectionReleases = (all) => '<section class="section"><div class="wrap"><div class="sec-head"><h2 class="display h2">New releases</h2><a class="more" href="#/releases">All ' + R.length + " releases →</a></div>" +
    '<div class="grid rel row">' + all.slice(0, 12).map((r) => card(r)).join("") + "</div></div></section>";
  const sectionArtists = () => '<section class="section"><div class="wrap"><div class="sec-head"><h2 class="display h2">Artists</h2><a class="more" href="#/artists">Roster →</a></div>' +
    '<div class="grid artists">' + A.map(acard).join("") + "</div></div></section>";
  const sectionNews = () => '<section class="section" id="news"><div class="wrap"><div class="sec-head"><h2 class="display h2">News</h2><a class="more" href="#/news">All news →</a></div>' +
    '<div class="news-list">' + newsItems().filter((n) => !isCz(n.release && release(n.release))).slice(0, 4).map(nitem).join("") + "</div></div></section>";
  // Merch na úvodu: redakce v merch-editorial.js (shop.home), jinak Editor's Picks; jen produkty skladem, první tři
  const homeMerch = () => { const sh = (window.MERCH_EDITORIAL || {}).shop || {}; return oneEach([...(sh.home || []), ...(sh.picks || [])].map(prodBy).filter((p, i, l) => p && isListed(p) && l.indexOf(p) === i)).slice(0, 3); };
  // Popisek pod fotkou: interpret; když jsou všechny tři kusy od jednoho, název kolekce
  const homeCap = (p, i, l) => { const c = l.every((x) => x.artist === p.artist) && COLLS.find((x) => x.products.includes(p.slug)); return c ? c.title : artName(p.artist); };
  const sectionMerch = () => '<section class="section merch-sec"><div class="wrap merch-band"><div><span class="kicker red">Merch</span><h2 class="display h2" style="margin:16px 0 20px">Wear the music.</h2>' +
    '<p class="lead muted">Tees, hoodies, caps, posters and mugs with the artwork of our records. For adults and kids, printed on demand and shipped worldwide.</p>' +
    '<div class="row"><a class="btn red" href="#/shop">Shop merch</a></div></div>' +
    '<div class="merch-soon">' + homeMerch().map((p, i, l) => '<a href="' + prodUrl(p, startColor(p)) + '"><figure><img loading="lazy" src="' + gallery(p, startColor(p)).primary.src + '" alt="' + esc(p.title) + '"><figcaption>' + esc(homeCap(p, i, l)) + "</figcaption></figure></a>").join("") + "</div></div></section>";

  const HOME = {};

  // A — MODERNÍ: celoplošný slider vybraných desek, pozadí v barvě obalu
  HOME.modern = () => {
    const f = featured();
    return '<section class="hx" id="hx"><div class="hx-bg"></div><div class="hx-grain"></div>' +
      f.map((r, i) => {
        const a = artist(r.artist);
        return '<article class="hx-slide' + (i ? "" : " on") + '" data-i="' + i + '" data-cover="' + r.cover + '"' + (r.color ? ' data-color="' + esc(r.color) + '"' : "") + ">" +
          '<div class="hx-photo" style="background-image:url(\'' + (r.heroImage || a.hero || a.header) + '\')"></div><div class="hx-shade"></div>' +
          '<div class="wrap hx-in"><div class="hx-txt"><span class="kicker">' + (isNew(r) ? "New " : "") + r.type + " · " + relWhen(r) + "</span>" +
          '<h1 class="display hx-title" style="--w:' + Math.max(...r.title.split(/\s+/).map((w) => w.length)) + '">' + esc(r.title) + "</h1>" +
          '<a class="hx-artist" href="#/artist/' + a.slug + '">' + esc(a.name) + " →</a>" +
          '<div class="hx-actions"><button class="btn white" data-play-release="' + r.slug + '"><span class="tri"></span>Play now</button><a class="btn" href="#/release/' + r.slug + '">Tracklist & links</a></div></div>' +
          '<a class="hx-cover" href="#/release/' + r.slug + '"><img src="' + r.cover + '" alt="' + esc(r.title) + ' cover"></a></div></article>';
      }).join("") +
      '<div class="wrap hx-dots" role="tablist" aria-label="Featured releases">' + f.map((r, i) =>
        '<button role="tab" data-go="' + i + '" aria-label="' + esc(r.title) + '"' + (i ? "" : ' class="on"') + '><img src="' + r.cover + '" alt=""><span><b>' + esc(r.title) + "</b><i>" + esc(artist(r.artist).name) + '</i></span><em></em></button>').join("") +
      "</div></section>" +
      sectionReleases(homeRel()) + sectionArtists() + sectionNews() + sectionMerch();
  };

  // B — ČISTÁ: světlá, přehledná; hero s barevným panelem, náhledy přepínají desku
  HOME.clean = () => {
    const f = featured(), r = f[0], a = artist(r.artist);
    return '<section class="ch"><div class="wrap ch-in"><div class="ch-txt" id="chTxt">' + cleanHeroText(r, a) + "</div>" +
      '<div class="ch-art" id="chArt"><a href="#/release/' + r.slug + '" class="ch-cover"><img src="' + r.cover + '" alt="' + esc(r.title) + ' cover"></a></div></div>' +
      '<div class="wrap ch-thumbs" aria-label="Featured releases">' + f.map((x, i) =>
        '<button data-pick="' + x.slug + '"' + (i ? "" : ' class="on"') + '><img src="' + x.cover + '" alt=""><span><b>' + esc(x.title) + "</b><i>" + esc(artist(x.artist).name) + "</i></span></button>").join("") + "</div></section>" +
      sectionReleases(homeRel()) + sectionArtists() + sectionNews() + sectionMerch();
  };
  const cleanHeroText = (r, a) => '<span class="kicker red">' + (isNew(r) ? "New release" : "Featured") + " · " + relWhen(r) + "</span>" +
    '<h1 class="display h1">' + esc(r.title) + "</h1>" +
    '<a class="hero-artist" href="#/artist/' + a.slug + '">' + esc(a.name) + " →</a>" +
    '<p class="lead">' + esc(about(r)) + "</p>" +
    '<div class="meta">' + relMeta(r) + "</div>" +
    '<div class="actions"><button class="btn red" data-play-release="' + r.slug + '"><span class="tri"></span>Play now</button><a class="btn" href="#/release/' + r.slug + '">Tracklist & links</a></div>';

  // C — INTERAKTIVNÍ: celoplošné video / fotky umělců, zeď obalů, rozbalovací umělci
  HOME.media = () => {
    const f = featured(), all = homeRel();
    const slides = A.map((a) => ({ img: a.header, a }));
    const media = S.heroVideo
      ? '<video class="mh-video" autoplay muted loop playsinline' + (S.heroPoster ? ' poster="' + esc(S.heroPoster) + '"' : "") + ' src="' + esc(S.heroVideo) + '"></video>'
      : slides.map((s, i) => '<div class="mh-slide' + (i ? "" : " on") + '" style="background-image:url(\'' + s.img + '\')" data-artist="' + s.a.slug + '"></div>').join("");
    const half = Math.ceil(all.length / 2);
    const row = (list, dir) => '<div class="wall-row ' + dir + '"><div class="wall-track">' + [...list, ...list].map((r) =>
      '<a class="wall-tile" href="#/release/' + r.slug + '" tabindex="-1"><img loading="lazy" src="' + r.cover + '" alt="' + esc(r.title) + '"><span>' + esc(r.title) + "<i>" + esc(artist(r.artist).name) + "</i></span></a>").join("") + "</div></div>";
    const r0 = f[0], a0 = artist(r0.artist);
    return '<section class="mh" id="mh">' + media + '<div class="mh-shade"></div><div class="mh-glow"></div>' +
      '<div class="wrap mh-in"><span class="kicker">' + esc(S.tagline) + '</span><h1 class="display mh-title">RED BOX<i></i></h1>' +
      '<p class="mh-claim">' + esc(S.claim) + "</p>" +
      (S.heroVideo ? "" : '<div class="mh-now">Now: <a id="mhArtist" href="#/artist/' + A[0].slug + '">' + esc(A[0].name) + "</a></div>") +
      '<a class="mh-feat" href="#/release/' + r0.slug + '"><img src="' + r0.cover + '" alt=""><span><small>' + (isNew(r0) ? "New " : "") + r0.type.toLowerCase() + "</small><b>" + esc(r0.title) + "</b><i>" + esc(a0.name) + '</i></span><button class="play-dot" data-play-release="' + r0.slug + '" aria-label="Play ' + esc(r0.title) + '"></button></a>' +
      '</div><a class="mh-down" href="#wall" aria-label="Scroll down"><span></span></a></section>' +

      '<section class="wall" id="wall" aria-label="All releases"><div class="wrap wall-head" data-reveal><h2 class="display h2">' + R.length + ' releases.<br><span class="muted">Five artists.</span></h2><a class="more" href="#/releases">Browse all →</a></div>' +
      row(all.slice(0, half), "l") + row(all.slice(half), "r") + "</section>" +

      '<section class="feat-band" id="featBand">' + f.slice(0, 3).map((r) => {
        const a = artist(r.artist);
        return '<article class="fb" data-cover="' + r.cover + '"' + (r.color ? ' data-color="' + esc(r.color) + '"' : "") + '><div class="wrap fb-in" data-reveal><a class="fb-cover" href="#/release/' + r.slug + '"><img loading="lazy" src="' + r.cover + '" alt=""></a><div>' +
          '<span class="kicker">' + r.type + " · " + relWhen(r) + '</span><h2 class="display h2">' + esc(r.title) + '</h2><a class="hero-artist" href="#/artist/' + a.slug + '">' + esc(a.name) + " →</a>" +
          '<p class="lead">' + esc(about(r)) + '</p><div class="actions"><button class="btn white" data-play-release="' + r.slug + '"><span class="tri"></span>Play</button><a class="btn" href="#/release/' + r.slug + '">Tracklist</a></div></div></div></article>';
      }).join("") + "</section>" +

      '<section class="section"><div class="wrap"><div class="sec-head" data-reveal><h2 class="display h2">Artists</h2><a class="more" href="#/artists">Roster →</a></div>' +
      '<div class="accord">' + A.map((a, i) => '<a class="acc' + (i ? "" : " on") + '" href="#/artist/' + a.slug + '" style="background-image:url(\'' + a.photo + '\')"><span class="acc-in"><b class="display">' + esc(a.name) + "</b><i>" + a.genres.slice(0, 3).join(" · ") + "</i></span></a>").join("") + "</div></div></section>" +
      sectionNews() + sectionMerch();
  };

  pages.home = () => HOME[V]();

  // chování hero po vykreslení
  const AFTER = {};
  let heroTimer = null;
  AFTER.modern = () => {
    const hx = $("#hx"); if (!hx) return;
    const slides = [...hx.querySelectorAll(".hx-slide")], dots = [...hx.querySelectorAll(".hx-dots button")];
    let cur = 0;
    const paint = async (i) => {
      const s = slides[i], col = s.dataset.color || (await heroColor({ cover: s.dataset.cover }));
      if (cur === i) hx.style.setProperty("--hc", col);
    };
    const go = (i) => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("on", k === cur));
      dots.forEach((d, k) => { d.classList.toggle("on", k === cur); d.setAttribute("aria-selected", k === cur); });
      paint(cur); restart();
    };
    const restart = () => {
      clearInterval(heroTimer);
      hx.classList.remove("run"); void hx.offsetWidth;
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches && slides.length > 1) { hx.classList.add("run"); heroTimer = setInterval(() => go(cur + 1), 7000); }
    };
    dots.forEach((d) => d.addEventListener("click", () => go(+d.dataset.go)));
    hx.addEventListener("mouseenter", () => { clearInterval(heroTimer); hx.classList.add("paused"); });
    hx.addEventListener("mouseleave", () => { hx.classList.remove("paused"); restart(); });
    let x0 = null;
    hx.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    hx.addEventListener("touchend", (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    hx.tabIndex = -1;
    document.onkeydown = (e) => { if (!$("#hx") || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; if (e.key === "ArrowRight") go(cur + 1); if (e.key === "ArrowLeft") go(cur - 1); };
    go(0);
  };
  AFTER.clean = () => {
    const art = $("#chArt"); if (!art) return;
    const set = async (slug) => {
      const r = release(slug), a = artist(r.artist);
      $("#chTxt").innerHTML = cleanHeroText(r, a);
      $(".ch-cover", art).href = "#/release/" + r.slug;
      $(".ch-cover img", art).src = r.cover;
      document.querySelectorAll(".ch-thumbs button").forEach((b) => b.classList.toggle("on", b.dataset.pick === slug));
      art.style.setProperty("--hc", await heroColor(r, true));
    };
    document.querySelectorAll(".ch-thumbs button").forEach((b) => b.addEventListener("click", () => set(b.dataset.pick)));
    set(featured()[0].slug);
  };
  AFTER.media = () => {
    const mh = $("#mh"); if (!mh) return;
    const slides = [...mh.querySelectorAll(".mh-slide")], name = $("#mhArtist");
    let cur = 0;
    if (slides.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      heroTimer = setInterval(() => {
        slides[cur].classList.remove("on"); cur = (cur + 1) % slides.length; slides[cur].classList.add("on");
        const a = artist(slides[cur].dataset.artist);
        if (name) { name.textContent = a.name; name.href = "#/artist/" + a.slug; }
      }, 5500);
    }
    // světlo za kurzorem
    mh.addEventListener("pointermove", (e) => {
      const b = mh.getBoundingClientRect();
      mh.style.setProperty("--mx", ((e.clientX - b.left) / b.width) * 100 + "%");
      mh.style.setProperty("--my", ((e.clientY - b.top) / b.height) * 100 + "%");
    });
    // náklon dlaždic ve zdi obalů
    document.querySelectorAll(".wall-tile").forEach((t) => {
      t.addEventListener("pointermove", (e) => {
        const b = t.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
        t.style.transform = "perspective(600px) rotateY(" + x * 16 + "deg) rotateX(" + -y * 16 + "deg) scale(1.06)";
      });
      t.addEventListener("pointerleave", () => (t.style.transform = ""));
    });
    // barva pásů z obalu
    document.querySelectorAll(".fb").forEach(async (fb) => fb.style.setProperty("--hc", fb.dataset.color || (await heroColor({ cover: fb.dataset.cover }))));
    // rozbalovací umělci
    document.querySelectorAll(".acc").forEach((el) => el.addEventListener("pointerenter", () => {
      document.querySelectorAll(".acc").forEach((x) => x.classList.toggle("on", x === el));
    }));
  };

  // ---------- česká obchodní stránka (#/cz), texty v js/cz.js ----------
  const CZ = window.CZ || {};
  const czTrack = (r, t, n) => {
    const id = t.spotify;
    return '<li class="tr czt" data-id="' + id + '"><div class="n"><span>' + n + '</span><button class="pbtn" data-play-track="' + id + '" aria-label="Přehrát ' + esc(t.title) + '"></button></div>' +
      '<div class="tt">' + esc(t.title) + "</div>" +
      (t.lyrics ? '<button class="cz-lyr" type="button" aria-expanded="false">Text</button>' : "<span></span>") + '<div class="d">' + dur(t.duration) + "</div>" +
      (t.lyrics ? '<div class="cz-text" hidden>' + t.lyrics.split(/\n\s*\n/).map((s) => "<p>" + esc(s.trim()) + "</p>").join("") +
        '<a class="more" href="#/lyrics/album/' + r.slug + '">Celý zpěvník alba →</a></div>' : "") + "</li>";
  };
  const czAlbum = (r, i) => {
    const d = (CZ.albums || {})[r.slug] || ["", ""], SHOW = 5, tr = r.tracks;
    return '<article class="cz-al" data-reveal><div class="cz-al-cover"><a href="' + relHref(r, true) + '"><img loading="lazy" src="' + r.cover + '" alt="Obal alba ' + esc(r.title) + '"></a>' +
      '<button class="play" data-play-release="' + r.slug + '" aria-label="Přehrát album ' + esc(r.title) + '"></button></div>' +
      '<div class="cz-al-body"><span class="kicker red">' + esc(d[0] || r.type) + " · " + relYear(r) + "</span>" +
      '<h3 class="display"><a href="' + relHref(r, true) + '">' + esc(r.title) + "</a></h3>" + (d[1] ? '<p class="cz-al-desc">' + esc(d[1]) + "</p>" : "") +
      '<div class="cz-al-act"><button class="btn red small" data-play-release="' + r.slug + '"><span class="tri"></span>Přehrát album</button>' +
      (lyrCount(r) ? '<a class="btn small" href="#/lyrics/album/' + r.slug + '">Texty (' + lyrCount(r) + ")</a>" : "") + '<a class="btn small" href="' + relHref(r, true) + '">O albu</a></div>' + meziLink(r) +
      '<ol class="tracks cz-tracks">' + tr.slice(0, SHOW).map((t, k) => czTrack(r, t, k + 1)).join("") + "</ol>" +
      (tr.length > SHOW ? '<details class="cz-more"><summary>Další skladby (' + (tr.length - SHOW) + ')</summary><ol class="tracks cz-tracks" start="' + (SHOW + 1) + '">' +
        tr.slice(SHOW).map((t, k) => czTrack(r, t, SHOW + k + 1)).join("") + "</ol></details>" : "") + "</div></article>";
  };

  // ---------- Mezi řádky: české články (#/cz/mezi-radky, #/cz/mezi-radky/<slug>), texty v js/mezi-radky.js ----------
  const MR = window.MEZI || {}, mrAll = MR.clanky || [];
  const meziBy = (slug) => mrAll.find((c) => c.slug === slug);
  const meziHref = (c) => "#/cz/mezi-radky" + (c ? "/" + c.slug : "");
  const meziMin = (c) => {
    const n = Math.max(1, Math.round(c.text.map((x) => (typeof x === "string" ? x : x[0] === "q" ? x[1] : x[2])).join(" ").split(/\s+/).length / 200));
    return n + (n === 1 ? " minuta" : n < 5 ? " minuty" : " minut") + " čtení";
  };
  const meziItem = (c) => { const r = release(c.release); return '<a class="mr-item" href="' + meziHref(c) + '"><span><b>' + nbsp(esc(c.title)) + "</b><p>" + nbsp(esc(c.perex)) + "</p><small>" + esc(c.author) + " · " + meziMin(c) + "</small></span>" + (r ? '<img loading="lazy" src="' + r.cover + '" alt="">' : "") + "</a>"; };
  // nenápadný odkaz u alba, ke kterému je článek
  const meziLink = (r) => mrAll.filter((c) => c.release === r.slug).map((c) => '<p class="mr-link">Mezi řádky → <a href="' + meziHref(c) + '">' + nbsp(esc(c.title)) + "</a></p>").join("");
  const meziTeaser = () => (mrAll.length ? '<section class="section" id="cz-mezi-radky"><div class="wrap mr-teaser"><div><h2 class="mr-h">' + esc(MR.title) + '</h2><p class="mr-sub">' + nbsp(esc(MR.sub)) + "</p>" +
    (mrAll.length > 1 ? '<a class="mr-all" href="' + meziHref() + '">Všechny články →</a>' : "") + '</div><div class="mr-list">' + mrAll.slice(0, 3).map(meziItem).join("") + "</div></div></section>" : "");
  // přehrání a odkaz na text jen u prvního citátu z každé písně
  const meziQuote = (x, first) => {
    const f = first && findTrack(x[2]);
    return '<figure class="mr-q"><blockquote>„' + x[1].split("\n").map((l) => nbsp(esc(l))).join("<br>") + "“</blockquote>" + (f ? '<figcaption><button class="mr-pl" type="button" data-play-track="' + x[2] + '" aria-label="Přehrát ' + esc(f.t.title) + '"></button>' +
      '<a href="#/lyrics/album/' + f.r.slug + "?t=" + x[2] + '" title="Celý text písně">' + esc(f.t.title) + "</a></figcaption>" : "") + "</figure>";
  };
  pages.mezi = (_, params, slug) => {
    const crumbs = (last) => '<nav class="mr-crumbs" aria-label="Kde jste"><a href="#/cz">Česky</a>' + (last ? '<span aria-hidden="true">/</span><a href="' + meziHref() + '">' + esc(MR.title) + "</a>" : "") + "</nav>";
    if (!slug) return '<div class="wrap mr mr-index" lang="cs"><div class="mr-in">' + crumbs() + '<h1 class="mr-h">' + esc(MR.title) + '</h1><p class="mr-sub">' + nbsp(esc(MR.sub)) + '</p><div class="mr-list">' + mrAll.map(meziItem).join("") + "</div></div></div>";
    const c = meziBy(slug); if (!c) return pages.notfound();
    const r = release(c.release), a = r && artist(r.artist), heads = c.text.filter((x) => x[0] === "h" && typeof x !== "string"), more = mrAll.filter((x) => x !== c).slice(0, 3);
    const url = "https://redboxrecords.com" + toUrl(meziHref(c)), u = encodeURIComponent(url), tt = encodeURIComponent(c.title);
    // shrnutí je na počítači vpravo pod obalem, na mobilu za druhým odstavcem
    const short = (cls) => (c.zkratka ? '<section class="mr-short ' + cls + '" aria-label="Ve zkratce"><b>Ve zkratce</b><ul>' + c.zkratka.map((x) => "<li>" + nbsp(esc(x)) + "</li>").join("") + "</ul></section>" : "");
    const cover = (cls) => (r ? '<a class="mr-cover ' + cls + '" href="' + relHref(r, true) + '"><img src="' + r.cover + '" alt="Obal alba ' + esc(r.title) + '"></a>' : "");
    const seen = new Set(); let paras = 0;
    const block = (x) => {
      if (typeof x === "string") return "<p>" + nbsp(esc(x)) + "</p>" + (++paras === 2 ? short("mr-narrow") : "");
      if (x[0] === "h") return '<h2 id="' + x[1] + '">' + nbsp(esc(x[2])) + "</h2>";
      const first = !seen.has(x[2]); seen.add(x[2]); return meziQuote(x, first);
    };
    return '<div class="wrap mr" lang="cs"><div class="mr-in">' + crumbs(true) + '<div class="mr-body"><div class="mr-main">' +
      '<header class="mr-head"><div class="mr-meta">' + (r ? esc(a.name) + " · " + esc(r.title) + " (" + relYear(r) + ") · " : "") + meziMin(c) + '</div><h1 class="mr-h">' + nbsp(esc(c.title)) + '</h1><div class="mr-lead"><p class="mr-perex">' + nbsp(esc(c.perex)) + "</p>" + cover("mr-narrow") + "</div>" +
      '<div class="mr-by"><a href="#/artist/' + c.authorSlug + '">' + esc(c.author) + "</a>" + (r ? '<span class="mr-act"><button class="btn red small" type="button" data-play-release="' + r.slug + '"><span class="tri"></span>Přehrát album</button>' + (lyrCount(r) ? '<a class="btn small" href="#/lyrics/album/' + r.slug + '">Texty</a>' : "") + "</span>" : "") + "</div></header>" +
      '<article class="mr-text">' + c.text.map(block).join("") +
      '<p class="mr-sign">' + esc(c.sign) + "</p>" +
      (r ? '<div class="mr-listen"><button class="btn red" type="button" data-play-release="' + r.slug + '"><span class="tri"></span>Poslechnout album ' + esc(r.title) + '</button><p><a href="#/artist/' + a.slug + '">' + esc(a.name) + "</a> · " + relYear(r) + ' · <a href="#/lyrics/album/' + r.slug + '">Texty písní</a> · <a href="#/releases?artist=' + a.slug + '">Diskografie</a></p></div>' : "") +
      '<div class="mr-share"><b>Poslat dál</b><a href="https://www.facebook.com/sharer/sharer.php?u=' + u + '" target="_blank" rel="noopener">Facebook</a><a href="https://wa.me/?text=' + tt + "%20" + u + '" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:?subject=' + tt + "&amp;body=" + u + '">E-mailem</a><button type="button" data-mr-copy="' + url + '" aria-live="polite">Kopírovat odkaz</button></div>' +
      '<section class="mr-reply"><h2>Napadlo vás k tomu něco?</h2><p>Napište mi. Zpráva přijde rovnou do mailu, veřejně se nic nezobrazí.</p><a class="btn" href="#/cz?napsat=1">Napsat autorovi →</a></section></article></div>' +
      '<aside class="mr-side">' + cover("") + short("") + (heads.length > 1 ? '<nav class="mr-toc" aria-label="V tomto článku"><b>V tomto článku</b><ul>' + heads.map((x) => '<li><a href="#' + x[1] + '">' + nbsp(esc(x[2])) + "</a></li>").join("") + "</ul></nav>" : "") + "</aside></div>" +
      (more.length ? '<section class="mr-more"><h2>Další články</h2><div class="mr-list">' + more.map(meziItem).join("") + '</div><a class="mr-all" href="' + meziHref() + '">Všechny články →</a></section>' : "") + "</div></div>";
  };
  let mrObs = null;
  function bindMezi() {
    const b = $("[data-mr-copy]");
    if (b) b.addEventListener("click", async () => {
      const ok = await copyText(b.dataset.mrCopy); b.textContent = ok ? "Zkopírováno ✓" : "Nepodařilo se"; setTimeout(() => (b.textContent = "Kopírovat odkaz"), 1600);
    });
    // zvýraznění části, kterou člověk právě čte
    if (mrObs) mrObs.disconnect();
    const links = [...document.querySelectorAll(".mr-toc a")]; if (!links.length || !("IntersectionObserver" in window)) return;
    mrObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((l) => l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-10% 0px -65% 0px" });
    document.querySelectorAll(".mr-text h2[id]").forEach((h) => mrObs.observe(h));
  }
  // zeď obalů napříč umělci a jazyky (střídavě po umělcích, nejnovější první)
  const czWall = (n = 9) => {
    const by = {}; releases().filter((r) => r.type === "Album").forEach((r) => (by[r.artist] = by[r.artist] || []).push(r));
    const out = [], lists = Object.values(by);
    for (let i = 0; out.length < n && lists.some((l) => l[i]); i++) lists.forEach((l) => { if (l[i] && out.length < n) out.push(l[i]); });
    return out;
  };
  pages.cz = () => {
    const h = CZ.hero || {}, list = releases().filter(isCz), c = CZ.contact || {};
    const picks = (CZ.picks || []).map(([id, g]) => Object.assign({ g }, findTrack(id))).filter((x) => x.t);
    const ctas = '<div class="hx-actions"><button class="btn white" data-scroll="cz-ukazky"><span class="tri"></span>Poslechnout ukázky</button><button class="btn" data-scroll="cz-kontakt">Pojďme něco vymyslet →</button></div>';
    return '<div lang="cs" class="cz">' +
      // hero
      '<section class="cz-hero"><div class="cz-hero-img" style="background-image:url(\'' + esc(h.image) + '\')"></div><div class="cz-hero-shade"></div>' +
      '<div class="wrap cz-hero-in"><span class="kicker">' + esc(h.kicker) + "</span>" +
      '<h1 class="display cz-h1">' + (h.headline || []).map((l, i) => "<span" + (i ? ' class="cz-red"' : "") + ">" + nbsp(esc(l)) + "</span>").join(" ") + "</h1>" +
      '<p class="cz-sub">' + nbsp(esc(h.sub)) + '</p><p class="lead">' + esc(h.lead) + "</p>" + ctas + "</div></section>" +
      // úvodní věta
      '<section class="cz-state"><div class="wrap"><p class="display" data-reveal>' + (CZ.intro.statement || []).map((l) => nbsp(esc(l))).join("<br>") + "</p></div></section>" +
      // čeština
      '<section class="section cz-cs"><div class="wrap cz-two"><h2 class="display h2" data-reveal>' + hl(CZ.czech.title) + '</h2><div data-reveal>' +
      CZ.czech.text.map((p) => '<p class="lead">' + esc(p) + "</p>").join("") + '<p class="cz-punch">' + hl(CZ.czech.punch) + "</p></div></div></section>" +
      // služby
      '<section class="section cz-svc"><div class="wrap"><div class="sec-head"><h2 class="display h2">' + hl(CZ.services.title) + '</h2></div><div class="cz-svc-grid">' +
      CZ.services.items.map(([t, d], i) => '<div class="cz-svc-i" data-reveal><span class="cz-num">' + String(i + 1).padStart(2, "0") + '</span><h3 class="display h3">' + esc(t) + "</h3><p>" + esc(d) + "</p></div>").join("") +
      '<div class="cz-svc-i cz-svc-cta" data-reveal><h3 class="display h3">Něco jiného?</h3><p>Aranž, dramaturgie, remastering, hudební dramaturgie celé desky. Zeptejte se.</p><button class="btn red small" data-scroll="cz-kontakt">Napište nám →</button></div></div></div></section>' +
      // mezinárodní tým + pro koho
      '<section class="section cz-world"><div class="wrap"><div class="cz-two"><div data-reveal><span class="kicker red">' + esc(CZ.world.kicker) + '</span><h2 class="display h2" style="margin-top:18px">' + hl(CZ.world.title) + "</h2></div><div data-reveal>" +
      CZ.world.text.map((p) => '<p class="lead">' + esc(p) + "</p>").join("") + "</div></div>" +
      '<div class="cz-stats" data-reveal><div><b class="display">' + A.length + "</b><span>umělců a projektů</span></div><div><b class=\"display\">" + R.length + "</b><span>vydaných desek</span></div><div><b class=\"display\">" + R.reduce((s, r) => s + r.tracks.length, 0) + '</b><span>skladeb ve světě</span></div><div><b class="display">CZ · EN</b><span>texty ve dvou jazycích</span></div></div>' +
      '<div class="cz-who">' + CZ.world.who.map(([t, d]) => '<div data-reveal><h3>' + esc(t) + "</h3><p>" + esc(d) + "</p></div>").join("") + "</div></div></section>" +
      // ukázky
      '<section class="section cz-samples" id="cz-ukazky"><div class="wrap"><div class="cz-two cz-samples-head"><h2 class="display h2">' + hl(CZ.samples.title) + '</h2><p class="lead">' + esc(CZ.samples.text) + "</p></div>" +
      '<div class="cz-albums">' + list.map(czAlbum).join("") + "</div>" +
      (picks.length ? '<div class="cz-picks" data-reveal><div class="sec-head"><h3 class="display h3">Šest skladeb napříč žánry</h3><span class="kicker">Česky i anglicky, od dětské písničky po soul</span></div><ol class="cz-pick-list">' +
        picks.map(({ r, t, g }) => '<li class="tr" data-id="' + t.spotify + '"><button class="cz-pick" data-play-track="' + t.spotify + '" aria-label="Přehrát ' + esc(t.title) + '"><img loading="lazy" src="' + r.cover + '" alt=""><span class="pbtn" aria-hidden="true"></span></button>' +
          '<div><b>' + esc(t.title) + '</b><i>' + esc(artist(r.artist).name) + "</i><small>" + esc(g) + "</small></div></li>").join("") + "</ol></div>" : "") +
      '<div class="cz-all"><a class="btn" href="#/lyrics?artist=red-box-music">Všechny české texty →</a><a class="btn" href="#/releases">Celý katalog Red Box Records →</a></div></div></section>' +
      // Mezi řádky: poslední články
      meziTeaser() +
      // kdo za tím stojí
      '<section class="section cz-about"><div class="wrap cz-two"><div class="cz-wall" data-reveal>' + czWall().map((r) => '<a href="' + relHref(r, true) + '" title="' + esc(artist(r.artist).name + " — " + r.title) + '"><img loading="lazy" src="' + r.cover + '" alt="' + esc(r.title) + '"></a>').join("") + '</div><div data-reveal>' +
      '<h2 class="display h2">' + hl(CZ.about.title) + "</h2>" + CZ.about.text.map((p, i) => '<p class="' + (i ? "" : "lead") + '">' + esc(p) + "</p>").join("") +
      '<div class="cz-roster">' + A.map((a) => '<a href="#/artist/' + a.slug + '" title="' + esc(a.name) + (a.origin ? " · " + esc(a.origin) : "") + '"><img loading="lazy" src="' + a.avatar + '" alt=""><span>' + esc(a.name) + "</span></a>").join("") + "</div>" +
      '<a class="btn" href="#/contact/about">Poznejte nás →</a></div></div></section>' +
      // kontakt
      '<section class="section cz-contact" id="cz-kontakt"><div class="wrap cz-two"><div data-reveal><h2 class="display h2">' + hl(c.title) + "</h2>" + c.text.map((p) => '<p class="lead">' + esc(p) + "</p>").join("") +
      '<p class="cz-punch">' + hl(c.punch) + '</p><p class="muted" style="margin-top:32px">Nebo rovnou na ' + mailLink() + "</p></div>" +
      '<form class="form cz-form" id="czform" data-reveal><div class="row2"><label>Jméno<input name="name" required autocomplete="name"></label><label>E-mail<input name="email" type="email" required autocomplete="email"></label></div>' +
      '<label>S čím pomůžeme<select name="topic">' + (c.topics || []).map((t) => "<option>" + esc(t) + "</option>").join("") + "</select></label>" +
      '<label>Zpráva<textarea name="message" required placeholder="Pár vět o vás a o tom, co máte v hlavě."></textarea></label>' +
      '<div class="row2"><label>Demo nebo text <small>(MP3, WAV, PDF, DOC… do 15 MB)</small><input name="file" type="file" accept="audio/*,.pdf,.doc,.docx,.txt,.rtf,.odt"></label>' +
      '<label>Nebo odkaz <small>(YouTube, Spotify, úložiště…)</small><input name="link" type="url" placeholder="https://"></label></div>' +
      trap() + '<input type="hidden" name="lang" value="cs"><div class="form-send"><button class="btn red" type="submit">Odeslat</button><p class="form-note">Údaje použijeme jen k odpovědi. <a href="#/legal?s=privacy">Jak nakládáme s údaji</a></p></div><div id="czmsg" role="status"></div></form></div></section>' +
      "</div>";
  };
  function bindCz() {
    document.querySelectorAll("[data-scroll]").forEach((b) => b.addEventListener("click", () => { const el = document.getElementById(b.dataset.scroll); if (el) el.scrollIntoView({ behavior: "smooth" }); }));
    document.querySelectorAll(".cz-lyr").forEach((b) => b.addEventListener("click", () => {
      const box = b.parentElement.querySelector(".cz-text"), open = box.hidden;
      box.hidden = !open; b.setAttribute("aria-expanded", open); b.textContent = open ? "Skrýt" : "Text";
    }));
    const f = $("#czform"); if (!f) return;
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f)), msg = $("#czmsg"), file = f.file.files[0], ep = (CZ.contact || {}).endpoint;
      if (file && file.size > 15 * 1024 * 1024) { msg.innerHTML = '<div class="ok">Soubor je větší než 15 MB. Pošlete prosím raději odkaz.</div>'; return; }
      if (ep) {
        const btn = f.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = "Odesílám…";
        try {
          const res = await fetch(ep, { method: "POST", body: new FormData(f) });
          const fail = '<div class="ok">Něco se pokazilo. Napište nám prosím přímo na ' + mailLink() + " " + copyBtn("Kopírovat") + "</div>";
          msg.innerHTML = res.ok ? '<div class="ok"><b>Díky, zpráva je odeslaná.</b><br>Ozveme se vám co nejdřív.</div>' : fail;
          if (res.ok) { f.reset(); f.ts.value = Date.now(); }
        } catch (_) { msg.innerHTML = '<div class="ok">Něco se pokazilo. Napište nám prosím přímo na ' + mailLink() + " " + copyBtn("Kopírovat") + "</div>"; }
        btn.disabled = false; btn.textContent = "Odeslat";
      } else {
        const body = "Jméno: " + d.name + "\nE-mail: " + d.email + "\nOdkaz: " + (d.link || "-") + (file ? "\nPříloha: " + file.name + " (přiložte prosím k e-mailu)" : "") + "\n\n" + d.message;
        location.href = "mailto:" + EMAIL + "?subject=" + q("[" + d.topic + "] " + d.name) + "&body=" + q(body);
        msg.innerHTML = '<div class="ok">Otevře se vám e-mail s připravenou zprávou.' + (file ? " Soubor " + esc(file.name) + " k němu prosím přiložte." : "") + "</div>";
      }
    });
  }

  pages.releases = (_, params) => {
    const fa = params.get("artist") || "all", ft = params.get("type") || "all";
    let list = releases();
    if (fa !== "all") list = list.filter((r) => r.artist === fa || r.tracks.some((t) => t.feat.includes(artist(fa).name)));
    if (ft === "albums") list = list.filter((r) => r.type === "Album");
    if (ft === "singles") list = list.filter((r) => r.type !== "Album");
    const link = (a, t) => "#/releases?artist=" + a + "&type=" + t;
    return '<div class="wrap"><header class="page-head"><span class="kicker red">Discography</span><h1 class="display h1">Releases</h1></header>' +
      '<div class="chips" style="margin-bottom:12px"><a class="chip' + (fa === "all" ? " on" : "") + '" href="' + link("all", ft) + '">All artists</a>' +
      A.map((a) => '<a class="chip' + (fa === a.slug ? " on" : "") + '" href="' + link(a.slug, ft) + '">' + esc(a.name) + "</a>").join("") + "</div>" +
      '<div class="chips" style="margin-bottom:40px">' + [["all", "Everything"], ["albums", "Albums"], ["singles", "Singles & EPs"]]
        .map(([k, l]) => '<a class="chip' + (ft === k ? " on" : "") + '" href="' + link(fa, k) + '">' + l + "</a>").join("") + "</div>" +
      (list.length ? '<div class="grid rel">' + list.map((r) => card(r)).join("") + "</div>" : '<div class="empty">Nothing here yet.</div>') +
      '<div style="height:100px"></div></div>';
  };

  // lang "cs" = česká verze (jen české desky); texty jsou v data.js: about, aboutLong a cs.about, cs.aboutLong
  pages.release = (slug, params, sub, lang) => {
    const r = release(slug); if (!r) return pages.notfound();
    const a = artist(r.artist), cs = lang === "cs", tx = cs ? r.cs || {} : r, tl = (en, cz) => (cs ? cz : en);
    const typ = cs ? TYPE_CS[r.type] : r.type, inCz = isCz(r) && !cs ? ' lang="cs"' : "";
    const when = !cs ? relWhen(r) : relYear(r) === year(r.date) ? r.date.split("-").reverse().map(Number).join(". ") : relYear(r);
    // malý přepínač jazyka v řádku s počtem skladeb a délkou, nezabírá místo navíc
    const lng = (l, on, name) => (on ? '<b aria-current="true">' : '<a href="' + relHref(r, l === "cs") + '" lang="' + l + '" hreflang="' + l + '" title="' + name + '" aria-label="' + name + '">') + (l === "cs" ? "CZ" : "EN") + (on ? "</b>" : "</a>");
    const langs = isCz(r) && r.cs ? '<span class="rel-lang" role="group" aria-label="' + tl("Language", "Jazyk") + '">' + lng("cs", cs, "Česky") + "<i>/</i>" + lng("en", !cs, "English") + "</span>" : "";
    // deska jen na webu (zatím bez Spotify ID a odkazů): sekce „Also streaming on“ a Buy on Amazon se skryjí
    const inStores = !!r.spotify || Object.values(r.links || {}).some(Boolean);
    const svc = SERVICES.map(([k, label, col, fb]) => {
      const url = (r.links && r.links[k]) || (k === "spotify" ? fb(r, a) : null) || (fb ? fb(r, a) : null);
      return url && SVC_ICON[k] ? '<a href="' + esc(url) + '" target="_blank" rel="noopener" title="' + label + '" aria-label="' + label + '">' + SVC_ICON[k] + "</a>" : "";
    }).join("");
    const others = releases().filter((x) => x.artist === r.artist && x.slug !== r.slug), more = others.slice(0, 5);
    const allRel = "#/releases?artist=" + a.slug + "&type=all";
    const fts = [...new Set(r.tracks.flatMap(feats))];
    return '<div class="wrap"' + (cs ? ' lang="cs"' : "") + '><section class="rel-top"><div class="cover"><img src="' + r.cover + '" alt="' + tl(esc(r.title) + " cover", "Obal desky " + esc(r.title)) + '"></div><div>' +
      '<span class="kicker red">' + typ + " · " + when + (inCz ? " · In Czech" : "") + "</span>" +
      '<h1 class="display h2" style="margin:16px 0 10px"' + inCz + ">" + esc(r.title) + "</h1>" +
      '<a class="hero-artist" style="margin:0" href="#/artist/' + a.slug + '">' + esc(a.name) + "</a>" +
      (fts.length ? '<div class="muted" style="margin-top:6px">feat. ' + fts.map((f) => { const fa = A.find((x) => x.name === f); return fa ? '<a href="#/artist/' + fa.slug + '">' + esc(f) + "</a>" : esc(f); }).join(", ") + "</div>" : "") +
      '<div class="meta" style="display:flex;gap:10px;flex-wrap:wrap;margin:22px 0 26px"><span class="tag">' + (cs ? csCount(r.tracks.length, "skladba", "skladby", "skladeb") : r.tracks.length + (r.tracks.length === 1 ? " track" : " tracks")) + '</span><span class="tag">' + totalMin(r) + ' min</span>' + langs + "</div>" +
      '<div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn red" data-play-release="' + r.slug + '"><span class="tri"></span>' + tl("Play ", "Přehrát ") + typ.toLowerCase() + "</button>" +
      (lyrCount(r) ? '<a class="btn" href="#/lyrics/album/' + r.slug + '">' + tl("Lyrics", "Texty") + "</a>" : "") + "</div>" +
      (tx.about ? '<p class="lead rel-about">' + (cs ? nbsp(esc(tx.about)) : esc(tx.about)) + "</p>" : "") + (cs ? meziLink(r) : "") +
      (inStores ? '<div class="listen"><span class="kicker">' + tl("Also streaming on", "Poslechnete si i na") + '</span><div class="svc">' + svc +
      // „+“ = všechny obchody: odkaz z DistroKidu (HyperFollow) v release.links.all; bez něj se nezobrazí
      (r.links && r.links.all ? '<a href="' + esc(r.links.all) + '" target="_blank" rel="noopener" title="All platforms" aria-label="All platforms">' + SVC_ICON.more + "</a>" : "") + "</div></div>" +
      '<div style="margin-top:22px">' + amzBtn(amzAlbum(r, a), tl("Buy on Amazon", "Koupit na Amazonu"), "btn") + "</div>" : "") +
      "</div></section>" +
      '<section style="padding-bottom:80px"' + (cs ? "" : inCz) + '><div class="sec-head"><h2 class="display h3"' + (inCz ? ' lang="en"' : "") + ">" + tl("Tracklist", "Skladby") + "</h2></div>" + (() => { const w = webTracks(r); return w ? trackList(Object.assign({}, r, { tracks: w.tracks }), { num: w.num, cs }) : trackList(r, { cs }); })() + "</section>" +
      (tx.aboutLong ? '<section class="rel-story"><h2 class="display h3">' + tl("About the " + r.type.toLowerCase(), cs && r.type === "Album" ? "O albu" : "O desce") + "</h2><p>" + (cs ? nbsp(esc(tx.aboutLong)) : esc(tx.aboutLong)) + "</p></section>" : "") +
      merchRow(relMerch(r), tl("Merch from this " + r.type.toLowerCase(), "Merch k této desce"), shopHref({ a: r.artist, coll: (COLLS.find((c) => c.release === r.slug) || {}).slug || "" }), tl("Shop the collection", "Celá kolekce")) +
      (more.length ? '<section class="section" style="border-top:1px solid var(--line)"><div class="sec-head"><h2 class="display h3">' + tl("More from ", "Další desky: ") + esc(a.name) + '</h2><a class="more" href="#/artist/' + a.slug + '">' + tl("Artist page", "O interpretovi") + ' →</a></div><div class="grid rel">' + more.map((x) => card(x, false, cs)).join("") + "</div>" +
        // Náhled ukazuje 5 dalších vydání; když jich je víc, tlačítko vede na Releases filtrované na interpreta
        (others.length > more.length ? '<div style="margin-top:32px;text-align:center"><a class="btn" href="' + allRel + '">' + tl("All releases by ", "Všechny desky: ") + esc(a.name) + " →</a></div>" : "") + "</section>" : "") +
      '<a class="rel-sign" href="#/artist/' + a.slug + '" title="' + esc(a.name) + '">' + alogo(a, "") + "</a>" +
      "</div>";
  };

  // Logo interpreta: bílé SVG v assets/artists/logos/<slug>.svg. Jen 3 místa: hlavička profilu, podpis pod detailem alba, řada na stránce Artists.
  const alogo = (a, cls) => '<img class="' + cls + '" src="assets/artists/logos/' + a.slug + '.svg" alt="' + esc(a.name) + '" loading="lazy">';

  // Stránka Artists: živé karty (claim + ▶ Start with), pás s verši, „One song from each“, loga, tým
  const startWith = (a) => ((a.backstage || []).find((b) => b.play) || {}).play;
  const acardLive = (a) => {
    const sw = startWith(a), f = sw && findTrack(sw);
    return '<div class="acard-live"><a class="acard" href="#/artist/' + a.slug + '"><img loading="lazy" src="' + a.photo + '" alt="' + esc(a.name) + '">' +
      '<div class="lbl"><h3 class="display">' + esc(a.profileName || a.name) + '</h3><div class="g">' + a.genres.slice(0, 4).join(" · ") + "</div></div></a>" +
      (f ? '<button class="ac-play" data-play-track="' + sw + '" aria-label="Play ' + esc(f.t.title) + " by " + esc(a.name) + '" title="Start with: ' + esc(f.t.title) + '"><span class="tri"></span></button>' : "") + "</div>";
  };
  const lyrLink = (id) => { const f = findTrack(id); return f && f.t.lyrics ? "#/lyrics/album/" + f.r.slug + "?t=" + id : ""; };

  pages.artists = () => {
    const picks = A.map((a) => a.line && findTrack(a.line.track) ? { a, f: findTrack(a.line.track) } : null).filter(Boolean);
    const sampler = { title: "One song from each", artist: "", tracks: picks.map((p) => p.f.t) };
    const lines = A.filter((a) => a.line);
    return '<div class="wrap"><header class="page-head"><span class="kicker red">Roster</span><h1 class="display h1">Artists</h1><p class="lead muted" style="margin-top:20px">Every artist hears the world a little differently. And every once in a while, they make us hear it differently too.</p></header>' +
      '<div class="grid artists live">' + A.map(acardLive).join("") + "</div>" +
      (lines.length ? '<section class="ar-lines" aria-label="Lines from the songs"><span class="kicker">Lines from the songs</span><div class="arl-stage" style="--n:' + lines.length + '">' + lines.map((a, i) => {
        const f = findTrack(a.line.track), href = lyrLink(a.line.track);
        return '<figure class="arl" style="--i:' + i + '"><blockquote>“' + esc(a.line.text.replace(/^[“"]|[”"]$/g, "")) + '”</blockquote><figcaption><b>' + esc(a.name) + "</b> · " + esc(f ? f.t.title : "") +
          (href ? ' <a href="' + href + '">Read the lyrics →</a>' : "") + "</figcaption></figure>";
      }).join("") + "</div></section>" : "") +
      (picks.length ? '<section class="ar-sampler"><div class="ars-head"><span class="kicker red">Start here</span><h2 class="display h2">One song from each</h2><p class="muted">Five artists, five very different rooms. Press play and see where you want to stay.</p></div>' +
        '<div class="ars-list">' + trackList(sampler, { sub: (t) => { const p = picks.find((x) => x.f.t === t); return p ? esc(p.a.name) + " · " + esc(p.f.r.title) : ""; } }) + "</div></section>" : "") +
      (() => { const m = A.map((a) => ({ a, v: ((a.backstage || []).find((b) => b.k === "Best heard") || {}).v })).filter((x) => x.v);
        return m.length ? '<section class="ar-mood"><span class="kicker red">Not sure where to start?</span><h2 class="display">Pick the moment. We’ll pick the artist.</h2><ul>' +
          m.map((x) => '<li><a href="#/artist/' + x.a.slug + '" style="--mood:url(/assets/artists/moods/' + x.a.slug + '.jpg)"><span class="mo">' + esc(x.v) + '</span><span class="ar">' + esc(x.a.name) + ' <i aria-hidden="true">→</i></span></a></li>').join("") + "</ul></section>" : ""; })() +
      '<div class="grid artists logo-row" aria-label="Artist logos">' + A.map((a) => '<a href="#/artist/' + a.slug + '" title="' + esc(a.name) + '">' + alogo(a, "lg-" + a.slug) + "</a>").join("") + "</div></div>";
  };

  pages.artist = (slug, params) => {
    const a = artist(slug); if (!a) return pages.notfound();
    const own = releases().filter((r) => r.artist === slug);
    const collab = releases().filter((r) => r.artist !== slug && r.tracks.some((t) => t.feat.includes(a.name)));
    const tab = params.get("tab") || "all";
    const shown = tab === "albums" ? own.filter((r) => r.type === "Album") : tab === "singles" ? own.filter((r) => r.type !== "Album") : own;
    const pop = a.popular.map(findTrack).filter(Boolean);
    const popRel = { title: "Popular", artist: a.slug, tracks: pop.map((f) => f.t) };
    const socials = socialLinks(a.socials);
    const pname = a.profileName || a.name;
    const hasLyr = lyrAlbums().some((r) => r.artist === a.slug);
    const bsVal = (b) => b.links ? b.links.map(([t, h]) => '<a href="' + esc(h) + '">' + esc(t) + "</a>").join("<br>") :
      b.play ? '<button class="bs-play" data-play-track="' + esc(b.play) + '"><span class="tri"></span>' + esc(b.v) + "</button>" : esc(b.v);
    return '<section class="ahero"><img src="' + (a.hero || a.header) + '" alt="">' + '<div class="wrap">' + alogo(a, "ahero-logo lg-" + a.slug).replace("<img ", "<img height=\"68\" ").replace('alt="' + esc(a.name) + '"', 'alt="" aria-hidden="true"') +
      '<h1 class="display h1">' + esc(pname) + "</h1>" +
      (a.claim ? '<p class="ahero-claim">' + esc(a.claim) + "</p>" : "") +
      '<div class="row"><button class="btn red" data-play-release="' + own[0].slug + '"><span class="tri"></span>Play latest</button>' +
      (hasLyr ? '<a class="btn" href="#/lyrics?artist=' + a.slug + '">Lyrics</a>' : "") + "</div></div></section>" +

      '<section class="a-sec a-top"><div class="wrap a-row a-row-top">' +
      '<div class="a-col a-lead">' +
      (pop.length ? '<div class="a-pop"><span class="kicker">Popular</span>' +
        trackList(popRel, { sub: (t) => { const f = findTrack(t.spotify); return f ? esc(f.r.title) : ""; } }) + "</div>" : "") +
      '<div class="a-teaser"><span class="kicker">About</span>' +
      (a.intro ? "<p>" + esc(a.intro) + "</p>" + '<a class="more-story" href="#/artist/' + a.slug + '" data-scroll="story">Read the full story <span aria-hidden="true">↓</span></a>' : (a.bio || []).map((p) => "<p>" + esc(p) + "</p>").join("")) + "</div></div>" +
      '<aside class="a-col facts backstage"><span class="kicker">Backstage</span><dl>' +
      (a.backstage || []).map((b) => '<div class="f"><dt>' + esc(b.k) + "</dt><dd>" + bsVal(b) + "</dd></div>").join("") +
      '<div class="f"><dt>Genres</dt><dd class="bs-tags">' + a.genres.map((g) => "<span>" + esc(g) + "</span>").join("") + "</dd></div>" +
      (socials.length ? '<div class="f"><dt>Listen on</dt><dd>' + socials.join(" · ") + "</dd></div>" : "") +
      "</dl></aside></div></section>" +

      '<section class="a-sec"><div class="wrap"><div class="a-head"><h2 class="display h2">Discography</h2><div class="tabs">' +
      [["all", "All"], ["albums", "Albums"], ["singles", "Singles & EPs"]].concat(collab.length ? [["appears", "Appears on"]] : []).map(([k, l]) => '<a class="chip' + (tab === k ? " on" : "") + '" href="#/artist/' + a.slug + "?tab=" + k + '">' + l + "</a>").join("") + "</div></div>" +
      (tab === "appears" ? '<div class="grid rel">' + collab.map((r) => card(r)).join("") + "</div>" :
        shown.length ? '<div class="grid rel">' + shown.map((r) => card(r, false)).join("") + "</div>" : '<div class="empty">No releases in this category yet.</div>') +
      "</div></section>" +

      merchRow(artistMerch(a.slug), "Merch", shopHref({ a: a.slug }), "Shop all " + a.name) +
      (a.story && a.story.length ? '<section class="a-sec a-story" id="story"><div class="wrap"><span class="kicker red">The story</span>' +
        (a.claim ? '<blockquote class="display story-claim">' + esc(a.claim) + "</blockquote>" : "") +
        '<div class="story-text">' + a.story.map((p) => "<p>" + esc(p) + "</p>").join("") + "</div></div></section>" : "");
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-scroll]"); if (!b) return;
    const el = document.getElementById(b.dataset.scroll); if (!el) return;
    e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  pages.news = () =>
    '<div class="wrap"><header class="page-head"><span class="kicker red">What\'s new</span><h1 class="display h1">News</h1></header>' +
    '<div class="news-list" style="margin-bottom:100px">' + newsItems().map(nitem).join("") + "</div></div>";

  pages.post = (slug) => {
    if (/^r-/.test(slug) && release(slug.slice(2))) { go("#/release/" + slug.slice(2), true); return ""; } // staré adresy automatických novinek
    const n = newsItems().find((x) => x.slug === slug); if (!n) return pages.notfound();
    const r = n.release && release(n.release);
    return '<div class="wrap"><header class="page-head"><span class="kicker red">' + fmtDate(n.date) + '</span><h1 class="display h2">' + esc(n.title) + "</h1></header>" +
      '<div class="two" style="padding-bottom:100px"><article class="post">' + n.text.map((p) => "<p>" + esc(p) + "</p>").join("") +
      (r ? '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px"><button class="btn red" data-play-release="' + r.slug + '"><span class="tri"></span>Play</button><a class="btn" href="#/release/' + r.slug + '">Release page</a><a class="btn" href="#/artist/' + r.artist + '">' + esc(artist(r.artist).name) + "</a></div>" : "") +
      '<p style="margin-top:48px"><a class="more mono muted" href="#/news">← All news</a></p></article>' +
      (r ? "<div>" + card(r) + "</div>" : (n.image ? '<img src="' + n.image + '" alt="">' : "")) + "</div></div>";
  };

  // ---------- texty písní ----------
  // Texty jsou v tracks[].lyrics (data.js) nebo v js/lyrics.js (window.LYRICS = { "<spotify id skladby>": "text" }).
  // Žebříček „Most popular“: SITE.topLyrics (pole spotify id), jinak populární skladby umělců.
  if (window.LYRICS) R.forEach((r) => r.tracks.forEach((t) => { if (!t.lyrics && window.LYRICS[t.spotify]) t.lyrics = window.LYRICS[t.spotify]; }));
  const fold = (s) => { let o = ""; for (const ch of String(s)) { const n = ch.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); o += n.length === 1 ? n : ch.toLowerCase().slice(0, 1) || " "; } return o; };
  const lyrAlbums = () => releases().filter((r) => r.tracks.some((t) => t.lyrics));
  const lyrCount = (r) => r.tracks.filter((t) => t.lyrics).length;
  let lyrIndex = null;
  const buildLyrIndex = () => (lyrIndex = lyrIndex || R.flatMap((r) => r.tracks.filter((t) => t.lyrics).map((t) => ({ r, t, ft: fold(t.title), fl: fold(t.lyrics) }))));
  // píseň s textem má vlastní stránku; skladba bez textu (instrumentálka) vede na texty celé desky
  const lyrUrl = (r, t) => "#/lyrics/album/" + r.slug + (t && t.lyrics ? "?t=" + t.spotify : "");
  const mark = (text, ftext, q) => {
    const i = ftext.indexOf(q); if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
  };
  const snippet = (t, fl, q) => {
    const i = fl.indexOf(q); if (i < 0) return "";
    const s = Math.max(0, t.lyrics.lastIndexOf("\n", Math.max(0, i - 1)) + 1), e0 = t.lyrics.indexOf("\n", i + q.length), e = e0 < 0 ? t.lyrics.length : e0;
    const line = t.lyrics.slice(s, e);
    return mark(line, fl.slice(s, e), q);
  };
  function lyrSearch(q) {
    const fq = fold(q.trim());
    if (fq.length < 2) return "";
    const idx = buildLyrIndex();
    const inTitle = idx.filter((x) => x.ft.includes(fq));
    const inText = idx.filter((x) => !x.ft.includes(fq) && x.fl.includes(fq));
    const all = [...inTitle, ...inText].slice(0, 60);
    if (!all.length) return '<div class="empty">Nothing found for “' + esc(q) + '”.</div>';
    return '<p class="muted lyr-count">' + (inTitle.length + inText.length) + " songs</p><ol class=\"lyr-results\">" + all.map((x) => {
      const a = artist(x.r.artist);
      return '<li><a href="' + lyrUrl(x.r, x.t) + '"><img src="' + x.r.cover + '" alt=""><span><b>' + mark(x.t.title, x.ft, fq) + "</b><i>" + esc(a.name) + " · " + esc(x.r.title) + "</i>" +
        (x.fl.includes(fq) ? "<em>" + snippet(x.t, x.fl, fq) + "</em>" : "") + "</span></a></li>";
    }).join("") + "</ol>";
  }
  const lyrTop = () => {
    let ids = S.topLyrics && S.topLyrics.length ? S.topLyrics : [];
    if (!ids.length) { const lists = A.map((a) => a.popular.slice()); for (let i = 0; i < 10 && ids.length < 30; i++) lists.forEach((l) => l[i] && ids.push(l[i])); }
    return ids.map(findTrack).filter((f) => f && f.t.lyrics).slice(0, 10);
  };
  // levé menu: umělec > alba > skladby; klik na album otevře texty celé desky, klik na skladbu její stránku (song = otevřená píseň)
  const lyrSide = (cur, song) => '<details class="lyr-side" open><summary>Artists & albums</summary><nav>' + A.map((a) => {
    const albums = lyrAlbums().filter((r) => r.artist === a.slug); if (!albums.length) return "";
    const open = cur && cur.artist === a.slug;
    return '<details class="ls-a"' + (open ? " open" : "") + "><summary>" + esc(a.name) + "<small>" + albums.length + "</small></summary><ul>" + albums.map((r) => {
      const on = cur && cur.slug === r.slug;
      return '<li class="ls-al' + (on ? " open on" : "") + '"><a class="ls-tog" href="' + lyrUrl(r) + '"' + (on && !song ? ' aria-current="page"' : "") + ">" + esc(r.title) + "<small>" + relYear(r) + "</small></a>" +
        (on ? '<ol class="ls-t">' + r.tracks.map((t) => '<li><a href="' + lyrUrl(r, t) + '" data-song="' + t.spotify + '"' + (t === song ? ' class="cur" aria-current="page"' : t.lyrics ? "" : ' class="no"') + ">" + esc(t.title) + "</a></li>").join("") + "</ol>" : "") + "</li>";
    }).join("") + "</ul></details>";
  }).join("") + "</nav></details>";

  pages.lyrics = (id, params, sub) => {
    if (id === "album") return pages.lyricsAlbum(sub, params);
    if (id) { const f = findTrack(id); if (!f) return pages.notfound(); go(lyrUrl(f.r, f.t), true); return ""; }
    const q = params.get("q") || "", fa = params.get("artist") || "";
    const albums = lyrAlbums().filter((r) => !fa || r.artist === fa);
    const total = buildLyrIndex().length, top = lyrTop();
    return '<div class="wrap"><header class="page-head lyr-head"><span class="kicker red">Words</span><h1 class="display h1">Lyrics</h1>' +
      '<div class="lyr-search"><input id="lyrQ" type="search" placeholder="Search ' + total + ' songs by title or a line from the lyrics…   ( / )" value="' + esc(q) + '" autocomplete="off" aria-label="Search lyrics"></div>' +
      '<div id="lyrRes" class="lyr-res">' + lyrSearch(q) + "</div></header>" +
      '<div class="lyr-layout">' + lyrSide(null) + '<div class="lyr-main">' +
      (top.length ? '<section class="lyr-top"><h2 class="display h3">Most popular</h2><ol>' + top.map((f, i) =>
        '<li><a href="' + lyrUrl(f.r, f.t) + '"><span class="n">' + (i + 1) + '</span><img src="' + f.r.cover + '" alt=""><span><b>' + esc(f.t.title) + "</b><i>" + esc(artist(f.r.artist).name) + "</i></span></a></li>").join("") + "</ol></section>" : "") +
      '<section><div class="sec-head"><h2 class="display h3">' + (fa ? esc(artist(fa).name) : "All albums") + '</h2>' +
      '<div class="chips"><a class="chip' + (fa ? "" : " on") + '" href="#/lyrics">All</a>' + A.filter((a) => lyrAlbums().some((r) => r.artist === a.slug)).map((a) => '<a class="chip' + (fa === a.slug ? " on" : "") + '" href="#/lyrics?artist=' + a.slug + '">' + esc(a.name) + "</a>").join("") + "</div></div>" +
      (albums.length ? '<div class="lyr-albums">' + albums.map((r) => '<a href="' + lyrUrl(r) + '"><img loading="lazy" src="' + r.cover + '" alt=""><b>' + esc(r.title) + "</b><i>" + esc(artist(r.artist).name) + " · " + lyrCount(r) + "/" + r.tracks.length + " lyrics</i></a>").join("") + "</div>"
        : '<div class="empty">Lyrics are being added — check back soon.</div>') + "</section></div></div>" +
      '<div style="height:100px"></div></div>';
  };

  const lyrText = (t) => '<div class="lyrics-text">' + t.lyrics.split(/\n\s*\n/).map((s) => "<p>" + esc(s.trim()) + "</p>").join("") + "</div>";
  // plovoucí lišta (po odscrollování hlavičky): název, výběr písně, předchozí / další, velikost písma
  const lyrBar = (r, a, tracks) => '<div class="nowbar" id="nowbar" aria-hidden="true"><div class="wrap nb-in"><img src="' + r.cover + '" alt=""><span class="nb-t"><b id="nbTitle"></b><i>' + esc(r.title) + " · " + esc(a.name) + "</i></span>" +
    '<label class="nb-sel"><span class="sr">Go to song</span><select id="nbSel">' + tracks.map((t) => '<option value="' + t.spotify + '">' + (r.tracks.indexOf(t) + 1) + ". " + esc(t.title) + "</option>").join("") + "</select></label>" +
    '<button class="ib" id="nbPrev" aria-label="Previous song">↑</button><button class="ib" id="nbNext" aria-label="Next song">↓</button>' +
    '<button class="ib" id="fsDown" aria-label="Smaller text">A−</button><button class="ib" id="fsUp" aria-label="Larger text">A+</button></div></div>';

  // jedna píseň = jedna stránka (/lyrics/album/<deska>/<píseň>), stejný obsah jako P.song ve worker/seo.js
  pages.song = (r, t) => {
    const a = artist(r.artist), l = r.tracks.filter((x) => x.lyrics), k = l.indexOf(t), p = l[k - 1], n = l[k + 1], cs = isCz(r);
    const al = lyrAlbums(), ai = al.indexOf(r), pa = al[ai - 1], na = al[ai + 1]; // na kraji alba vede šipka na sousední album
    return '<div class="wrap"><header class="lyr-album-head song-head"><a href="' + lyrUrl(r) + '" class="lah-cover"><img src="' + r.cover + '" alt="' + esc(r.title) + '"></a><div>' +
      '<span class="kicker red"><a href="#/lyrics">Lyrics</a> · <a href="#/artist/' + a.slug + '">' + esc(a.name) + "</a></span>" +
      '<h1 class="display h2"' + (cs ? ' lang="cs"' : "") + ">" + esc(t.title) + "</h1>" +
      '<p class="muted">Track ' + (r.tracks.indexOf(t) + 1) + ' on <a href="' + relHref(r, true) + '">' + esc(r.title) + "</a> (" + relYear(r) + ")" + (t.duration ? " · " + dur(t.duration) : "") + (feats(t).length ? " · feat. " + esc(feats(t).join(", ")) : "") + "</p>" +
      '<div class="row"><button class="btn red small" data-play-track="' + t.spotify + '"><span class="tri"></span>Play</button>' +
      '<button class="btn small" data-link="' + t.spotify + '">Copy link</button><button class="btn small" data-copy="' + t.spotify + '">Copy text</button>' +
      '<span class="song-step">' + (p ? '<a class="btn small" href="' + lyrUrl(r, p) + '" aria-label="Previous song: ' + esc(p.title) + '" title="' + esc(p.title) + '">←</a>' : "") +
      (n ? '<a class="btn small" href="' + lyrUrl(r, n) + '" aria-label="Next song: ' + esc(n.title) + '" title="' + esc(n.title) + '">→</a>' : "") + "</span></div></div></header>" +
      '<div class="lyr-layout">' + lyrSide(r, t) + '<div class="lyr-main">' + lyrBar(r, a, l) +
      '<article class="song solo" id="t-' + t.spotify + '"' + (cs ? ' lang="cs"' : "") + ">" + lyrText(t) + "</article>" +
      '<nav class="lyr-pn" aria-label="Songs">' + (p ? '<a href="' + lyrUrl(r, p) + '"><small>← Previous song</small><b>' + esc(p.title) + "</b></a>" : pa ? '<a href="' + lyrUrl(pa) + '"><small>← Previous album</small><b>' + esc(pa.title) + "</b></a>" : "<span></span>") +
      (n ? '<a class="nx" href="' + lyrUrl(r, n) + '"><small>Next song →</small><b>' + esc(n.title) + "</b></a>" : na ? '<a class="nx" href="' + lyrUrl(na) + '"><small>Next album →</small><b>' + esc(na.title) + "</b></a>" : "") + "</nav>" +
      (l.length > 1 ? '<p class="lyr-all"><a class="btn small" href="' + lyrUrl(r) + '">All lyrics from ' + esc(r.title) + "</a></p>" : "") +
      '</div></div><div style="height:100px"></div></div>';
  };

  pages.lyricsAlbum = (slug, params) => {
    const r = release(slug); if (!r) return pages.notfound();
    const one = params.get("t") && r.tracks.find((t) => t.spotify === params.get("t") && t.lyrics); if (one) return pages.song(r, one);
    const a = artist(r.artist), fts = [...new Set(r.tracks.flatMap(feats))];
    return '<div class="wrap"><header class="lyr-album-head"><a href="' + relHref(r, true) + '" class="lah-cover"><img src="' + r.cover + '" alt=""></a><div>' +
      '<span class="kicker red"><a href="#/lyrics">Lyrics</a> · <a href="#/lyrics?artist=' + a.slug + '">' + esc(a.name) + "</a></span>" +
      '<h1 class="display h2">' + esc(r.title) + "</h1>" +
      '<p class="muted">' + r.type + " · " + relYear(r) + " · " + lyrCount(r) + " of " + r.tracks.length + " lyrics" + (fts.length ? " · feat. " + esc(fts.join(", ")) : "") + "</p>" +
      '<div class="row"><button class="btn red small" data-play-release="' + r.slug + '"><span class="tri"></span>Play album</button><a class="btn small" href="' + relHref(r, true) + '">Release page</a></div></div></header>' +
      '<div class="lyr-layout">' + lyrSide(r) + '<div class="lyr-main">' +
      lyrBar(r, a, r.tracks) +
      r.tracks.map((t, i) => '<article class="song" id="t-' + t.spotify + '"><header><span class="sn">' + String(i + 1).padStart(2, "0") + "</span><div><h2>" + (t.lyrics ? '<a href="' + lyrUrl(r, t) + '">' + esc(t.title) + "</a>" : esc(t.title)) + "</h2>" +
        (feats(t).length ? '<small class="muted">feat. ' + esc(feats(t).join(", ")) + "</small>" : "") + "</div>" +
        '<div class="sa"><button class="ib play" data-play-track="' + t.spotify + '" aria-label="Play ' + esc(t.title) + '">▶</button>' +
        (t.lyrics ? '<button class="ib" data-copy="' + t.spotify + '">Copy text</button><button class="ib" data-link="' + t.spotify + '">Copy link</button>' : "") + "</div></header>" +
        (t.lyrics ? lyrText(t) : '<p class="soon">' + (r.instrumental || t.instrumental || /instrumental/i.test(t.title) ? "Instrumental" : "Lyrics coming soon.") + "</p>") + "</article>").join("") +
      (() => { const list = lyrAlbums(), k = list.indexOf(r), p = list[k - 1], n = list[k + 1];
        return '<nav class="lyr-pn">' + (p ? '<a href="' + lyrUrl(p) + '"><small>← Previous album</small><b>' + esc(p.title) + "</b></a>" : "<span></span>") +
          (n ? '<a class="nx" href="' + lyrUrl(n) + '"><small>Next album →</small><b>' + esc(n.title) + "</b></a>" : "") + "</nav>"; })() +
      "</div></div><div style=\"height:100px\"></div></div>";
  };

  // chování stránek s texty
  // levé menu drží při přechodu mezi písněmi pozici i rozbalené umělce
  let sideKeep = null;
  const keepSide = () => { const s = $(".lyr-side"); sideKeep = s && { top: s.scrollTop, open: [...s.querySelectorAll(".ls-a")].map((d) => d.open) }; };
  function bindLyrics(params) {
    const side = $(".lyr-side");
    if (side && matchMedia("(max-width:900px)").matches) side.open = false;
    else if (side) {
      if (sideKeep) { side.querySelectorAll(".ls-a").forEach((d, i) => { if (sideKeep.open[i]) d.open = true; }); side.scrollTop = sideKeep.top; }
      const c = side.querySelector(".ls-t .cur") || side.querySelector(".ls-al.on");
      if (c) { const b = c.getBoundingClientRect(), s = side.getBoundingClientRect(); if (b.top < s.top || b.bottom > s.bottom) side.scrollTop += b.top - s.top - s.height / 3; }
    }
    const qi = $("#lyrQ");
    if (qi) {
      let tm;
      qi.addEventListener("input", () => {
        clearTimeout(tm);
        tm = setTimeout(() => {
          $("#lyrRes").innerHTML = lyrSearch(qi.value);
          const base = H().split("?")[0], p = new URLSearchParams(H().split("?")[1] || "");
          qi.value.trim() ? p.set("q", qi.value.trim()) : p.delete("q");
          setUrl(base + (p.toString() ? "?" + p : ""));
        }, 120);
      });
      if (!params.get("q") && matchMedia("(hover:hover)").matches) qi.focus({ preventScroll: true });
    }
    const songs = [...document.querySelectorAll(".song")];
    if (!songs.length) return;
    // velikost písma textu (pamatuje si prohlížeč)
    let fs = 1; try { fs = +localStorage.getItem("rb-lyr-size") || 1; } catch (_) {}
    const setFs = (v) => { fs = Math.min(1.5, Math.max(0.8, v)); main.style.setProperty("--lyr-scale", fs); try { localStorage.setItem("rb-lyr-size", fs); } catch (_) {} };
    setFs(fs);
    $("#fsUp").addEventListener("click", () => setFs(fs + 0.1));
    $("#fsDown").addEventListener("click", () => setFs(fs - 0.1));
    // plovoucí lišta s názvem aktuální písně
    const bar = $("#nowbar"), head = $(".lyr-album-head"), sel = $("#nbSel");
    let curI = 0;
    const setCur = (i) => {
      curI = i; const s = songs[i]; if (!s) return;
      const f = findTrack(s.id.slice(2)), r = release(H().split("?")[0].split("/")[3]) || f.r, n = r.tracks.findIndex((t) => t.spotify === f.t.spotify);
      $("#nbTitle").textContent = String(n + 1).padStart(2, "0") + "  " + f.t.title;
      sel.value = f.t.spotify;
    };
    // na stránce písně lišta přepíná stránky, na stránce alba posouvá
    const solo = songs[0].classList.contains("solo"), opts = [...sel.options].map((o) => o.value);
    const open = (id) => { if (id) go(H().split("?")[0] + "?t=" + id); };
    const jumpTo = (i) => { if (songs[i]) songs[i].scrollIntoView({ behavior: "smooth", block: "start" }); };
    const step = (d) => (solo ? open(opts[sel.selectedIndex + d]) : jumpTo(curI + d));
    $("#nbPrev").addEventListener("click", () => step(-1));
    $("#nbNext").addEventListener("click", () => step(1));
    if (solo) { $("#nbPrev").textContent = "←"; $("#nbNext").textContent = "→"; $("#nbPrev").disabled = opts[0] === songs[0].id.slice(2); $("#nbNext").disabled = opts[opts.length - 1] === songs[0].id.slice(2); }
    sel.addEventListener("change", () => (solo ? open(sel.value) : jumpTo(songs.findIndex((s) => s.id === "t-" + sel.value))));
    const onBar = () => { const show = head.getBoundingClientRect().bottom < 70; bar.classList.toggle("show", show); bar.setAttribute("aria-hidden", !show); };
    window.addEventListener("scroll", onBar, { passive: true }); onBar(); setCur(0);
    // skladba bez textu nemá stránku: na stránce alba se k ní jen posune
    if (!solo) document.querySelectorAll(".ls-t a.no").forEach((l) => l.addEventListener("click", (e) => { const el = document.getElementById("t-" + l.dataset.song); if (el) { e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" }); } }));
    const flash = (b, txt) => { const o = b.textContent; b.textContent = txt; setTimeout(() => (b.textContent = o), 1400); };
    document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
      const f = findTrack(b.dataset.copy);
      try { await navigator.clipboard.writeText(f.t.title + "\n" + artist(f.r.artist).name + "\n\n" + f.t.lyrics); flash(b, "Copied ✓"); } catch (_) { flash(b, "Copy failed"); }
    }));
    document.querySelectorAll("[data-link]").forEach((b) => b.addEventListener("click", async () => {
      const url = location.origin + toUrl(H().split("?")[0] + "?t=" + b.dataset.link);
      try { await navigator.clipboard.writeText(url); flash(b, "Link copied ✓"); } catch (_) { flash(b, "Copy failed"); }
    }));
    // zvýraznění aktuální skladby v menu
    if (!solo && "IntersectionObserver" in window) {
      const navs = [...document.querySelectorAll("[data-song]")];
      const spy = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = e.target.id.slice(2);
        navs.forEach((n) => n.classList.toggle("cur", n.dataset.song === id));
        setCur(songs.indexOf(e.target));
      }), { rootMargin: "-30% 0px -60% 0px" });
      songs.forEach((s) => spy.observe(s));
    }
  }

  // ---------- Merch shop (produkty v js/merch.js, generované z Printfulu) + košík ----------
  // Výrobní data: js/merch.js (varianty, ceny). Redakce: js/merch-editorial.js (texty, barvy, fotky, hudba, doporučení).
  // Parametry výrobku: assets/merch/specs.json (tools/merch/specs.py, veřejný katalog Printfulu).
  const artName = (slug) => (artist(slug) ? artist(slug).name : "Red Box Records");
  const ED = (window.MERCH_EDITORIAL && window.MERCH_EDITORIAL.products) || {};
  const ed = (p) => ED[p.slug] || {};
  const pres = (p) => ed(p).presentation || {};
  const prodBy = (slug) => P.find((x) => x.slug === slug);
  const isPublished = (p) => ed(p).published !== false;
  // Ve výpisech jen produkty, které mají aspoň jednu variantu skladem (detail zůstává dostupný s vypnutým nákupem)
  const isListed = (p) => isPublished(p) && colorList(p).length > 0;
  // Stejný kus a motiv v jiné barvě potisku / nitě (merch-editorial.js → printColors): ve výpisech jedna karta s výběrem.
  // Každá barva potisku zůstává samostatný produkt (vlastní slug, ceny, sklad, varianty v Printfulu), takže košík i staré odkazy fungují beze změny.
  const PCG = (window.MERCH_EDITORIAL && window.MERCH_EDITORIAL.printColors) || [];
  const pcPick = new Map(); // skupina → slug naposledy zvolený zákazníkem
  const pcGroup = (p) => PCG.find((g) => g.items.some((x) => x.slug === p.slug));
  const pcSlugs = (slug) => { const g = pcGroup({ slug }); return g ? g.items.map((x) => x.slug) : [slug]; };
  // Barvy potisku, které jdou koupit; jediná zbylá = žádný výběr a plný název produktu
  const pcItems = (p, ok = isListed) => { const g = pcGroup(p), l = g ? g.items.filter((x) => prodBy(x.slug) && ok(prodBy(x.slug))) : []; return l.length > 1 && l.some((x) => x.slug === p.slug) ? l : []; };
  const pcTitle = (p, ok) => (pcItems(p, ok).length ? pcGroup(p).title : p.title);
  const pcBtns = (list, cur) => list.map((x) => '<button type="button" data-ps="' + x.slug + '" style="--c:' + x.hex + '" title="' + esc(x.name) + '" aria-label="' + esc(x.name) + '" aria-pressed="' + (x.slug === cur) + '"' + (x.slug === cur ? ' class="on"' : "") + "></button>").join("");
  // Ze skupiny nechá jeden produkt: naposledy zvolený, jinak první v pořadí skupiny
  function oneEach(list) {
    const done = new Set();
    return list.flatMap((p) => {
      const g = pcGroup(p); if (!g) return [p];
      if (done.has(g)) return []; done.add(g);
      const l = g.items.map((x) => list.find((y) => y.slug === x.slug)).filter(Boolean);
      return [l.find((y) => y.slug === pcPick.get(g)) || l[0]];
    });
  }
  const prodUrl = (p, c) => "#/shop/product/" + p.slug + (c && p.colors.length > 1 ? "?c=" + q(c) : "");
  // Sklad: /api/stock (worker/stock.js) vrací varianty, které Printful právě nevyrobí. Web je skryje, jako by neexistovaly.
  // Když stav skladu nepřijde (výpadek, web z disku), platí nabídka z buildu: výpadek dat není vyprodání.
  const OUT = new Set();
  const stockOut = (p, c, z) => OUT.has(p.slug + "|" + c + "|" + z);
  let stockReady = false;
  const stockP = (/^https?:/.test(location.protocol) ? fetch("/api/stock").then((r) => (r.ok ? r.json() : null)) : Promise.resolve(null)).catch(() => null)
    .then((d) => { if (d && d.products) Object.entries(d.products).forEach(([s, ks]) => ks.forEach((k) => OUT.add(s + "|" + k))); if (stockReady) stockApplied(); });
  const stockWait = Promise.race([stockP, new Promise((r) => setTimeout(r, 2500))]).then(() => { stockReady = true; stockApplied(); });
  const vPrice = (p, c, z) => (stockOut(p, c, z) ? undefined : p.prices[c + "|" + z]);
  const colorPrices = (p, c) => p.sizes.map((z) => vPrice(p, c, z)).filter((x) => x != null);
  const priceLabel = (list) => (list.length ? (Math.min(...list) !== Math.max(...list) ? "from " : "") + price(Math.min(...list)) : "");
  const hasColor = (p, c) => colorPrices(p, c).length > 0;
  // Barvy v redakčním pořadí: jen prodávané (aspoň jedna velikost) a povolené redakcí
  function colorList(p) {
    const e = pres(p), order = e.colorOrder || [];
    let list = p.colors.filter((c) => hasColor(p, c.n));
    if (Array.isArray(e.visibleColors)) list = list.filter((c) => e.visibleColors.includes(c.n));
    const rank = (c) => { const i = order.indexOf(c.n); return i < 0 ? 1000 + p.colors.indexOf(c) : i; };
    return list.sort((a, b) => rank(a) - rank(b));
  }
  // Výchozí barva: platná volba z odkazu > redakční výchozí > záložní > první podle pořadí
  function startColor(p, want) {
    const names = colorList(p).map((c) => c.n), e = pres(p);
    return [want, e.defaultColor, e.fallbackColor].find((c) => c && names.includes(c)) ?? names[0] ?? null; // "" = výrobek bez názvu barvy (plakát, ponožky), null = nic k prodeji
  }
  // Fotky dané barvy: redakční galerie, jinak mockup z Printfulu. Nikdy fotka jiné barvy.
  // „main“ = hlavní fotka vybraná v Printfulu; samotný výrobek (mockup) je pak hned za ní.
  const SHOTS = ["front", "back", "detail", "model", "model-back", "left", "right", "life", "life2", "fabric"];
  function gallery(p, cn) {
    const e = ed(p), media = { ...(e.media || {}) }, by = (pres(p).byColor || {})[cn] || {};
    const col = p.colors.find((c) => c.n === cn) || p.colors[0];
    const mock = { id: "mockup", src: col.img, role: "front", alt: p.title + (cn ? " in " + cn : "") + ", product photo", w: 800, h: 800 };
    const get = (id) => (id === "mockup" ? mock : media[id] && media[id].src && (!media[id].color || media[id].color === cn) ? { id, ...media[id] } : null);
    const auto = ((window.MERCH_MEDIA || {})[p.slug] || {})[cn];
    if (auto) {
      const noun = { Tee: "tee", Hoodie: "hoodie", Sweatshirt: "sweatshirt", Jersey: "jersey", Bodysuit: "bodysuit", Mug: "mug", Polo: "polo", Tank: "tank top", Cap: "cap", Beanie: "beanie", Bag: "bag", Bottle: "bottle", Pillow: "pillow", Case: "case", Sleeve: "sleeve", Sticker: "sticker", Glass: "glass" }[p.kind] || "product";
      const ALT = { main: p.title, front: "Front of the " + noun, fabric: "Detail of the " + noun, back: "Back of the " + noun, detail: "Close-up of the print", model: "Worn by a model, front", "model-back": "Worn by a model, back", left: "The " + noun + " from the left", right: "The " + noun + " from the right", life: "The " + noun + " in use", life2: "The " + noun + " in use, another view" };
      ["main", ...SHOTS].forEach((k) => { if (auto[k]) media["auto-" + k] = { src: "assets/merch/" + auto[k], color: cn, role: k, alt: ALT[k] + (cn ? " in " + cn : "") + (k === "main" ? "" : ", " + p.title), w: 800, h: 800 }; });
    }
    const autoIds = auto ? [...(auto.main ? ["auto-main"] : []), "mockup", ...SHOTS.filter((k) => auto[k]).map((k) => "auto-" + k)] : null;
    let list = (by.gallery || autoIds || ["mockup"]).map(get).filter(Boolean);
    // redakční galerie + záběry z Printfulu, které v ní ještě nejsou (podle souboru)
    if (by.gallery && autoIds) autoIds.map(get).filter((m) => m && !list.some((x) => x.src === m.src)).forEach((m) => list.push(m));
    if (!list.length) list = [mock];
    const primary = get(by.primary) || list[0];
    list = [primary, ...list.filter((m) => m !== primary && m.id !== primary.id)];
    // Druhá fotka při najetí myší: záda jen u motivu na zádech, jinak detail motivu nebo záběr na modelu (prázdná záda nic neukážou)
    const backPrint = /\bback\b/i.test(p.description || "");
    const hoverAuto = auto && (auto.main ? "mockup" : backPrint && auto.back ? "auto-back" : auto.detail ? "auto-detail" : auto.model ? "auto-model" : auto.back ? "auto-back" : "");
    const hover = by.hover ? get(by.hover) : auto && !by.gallery ? get(hoverAuto) || list[1] || null : list[1] || null;
    return { list, primary, hover: hover && hover.src !== primary.src ? hover : null };
  }
  const NOIMG = "data:image/svg+xml," + q('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="#e9e4dc"/></svg>');
  const imgFail = (img) => { if (img.dataset.failed) return; img.dataset.failed = 1; console.warn("merch image missing", img.getAttribute("src")); img.src = NOIMG; img.alt = "Photo not available"; };
  document.addEventListener("error", (e) => { if (e.target.tagName === "IMG" && e.target.closest(".prod,.pdp,.lbox,.cart")) imgFail(e.target); }, true);

  const swatchBtns = (p, list, cur) => list.map((c) => '<button type="button" data-c="' + esc(c.n) + '" style="--c:' + c.hex + '" title="' + esc(c.n) + '" aria-label="' + esc(c.n) + '" aria-pressed="' + (c.n === cur) + '"' + (c.n === cur ? ' class="on"' : "") + "></button>").join("");
  // ---------- Výloha obchodu #/shop: hlavička, výběry, filtry, řazení (zadání 01 · MERCH_SHOP_UX) ----------
  const SHOP = (window.MERCH_EDITORIAL && window.MERCH_EDITORIAL.shop) || {};
  const buildColls = () => (SHOP.collections || []).map((c) => ({ ...c, products: (c.products || []).filter((s) => { const p = prodBy(s); return p && isListed(p); }) })).filter((c) => c.products.length);
  let COLLS = buildColls();
  const collBy = (s) => COLLS.find((c) => c.slug === s);
  const TYPES = [
    ["tees", "T-Shirts", (p) => /^(Tee|Polo|Tank)$/.test(p.kind)], ["hoodies", "Hoodies", (p) => p.kind === "Hoodie"], ["sweatshirts", "Sweatshirts", (p) => p.kind === "Sweatshirt"],
    ["jackets", "Jackets", (p) => p.kind === "Jacket"], ["jerseys", "Jerseys", (p) => p.kind === "Jersey"], ["headwear", "Headwear", (p) => /^(Cap|Beanie)$/.test(p.kind)],
    ["accessories", "Accessories", (p) => /^(Bag|Sticker|Patch|Notebook|Socks|Case|Sleeve)$/.test(p.kind)], ["prints", "Art Prints", (p) => p.kind === "Poster"],
    ["home", "Home", (p) => /^(Mug|Bottle|Pillow|Glass)$/.test(p.kind)], ["kids", "Kids", (p) => p.aud === "kids"],
  ];
  // Střih ve filtru: unisex kusy patří k pánským i dámským, samostatná kategorie Unisex není
  const FITS = [["men", "Men"], ["women", "Women"], ["kids", "Kids"]];
  const FIT_AUD = { men: ["men", "unisex"], women: ["women", "unisex"], kids: ["kids"] };
  const fitOk = (p, f) => (FIT_AUD[f] || [f]).includes(p.aud);
  const PRICES = [["0-19.99", "Under €20"], ["20-39.99", "€20–40"], ["40-", "€40 and more"]];
  const SORTS = [["featured", "Featured"], ["newest", "Newest"], ["price-asc", "Price: low to high"], ["price-desc", "Price: high to low"]];
  const APPAREL = /^(Tee|Polo|Tank|Hoodie|Sweatshirt|Jacket|Jersey|Bodysuit)$/;
  // Barevné rodiny pro filtr podle odstínu vzorku (název barvy zůstává z Printfulu)
  const FAMILIES = [["black", "Black", "#111"], ["white", "White & cream", "#f3eee6"], ["grey", "Grey", "#8a8a8a"], ["red", "Red & pink", "#d71920"], ["orange", "Orange & yellow", "#e8a33d"], ["green", "Green", "#5f7a4a"], ["blue", "Blue", "#2f4a7a"], ["purple", "Purple", "#8a6bb0"], ["brown", "Brown & beige", "#8a6a4a"]];
  function family(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || ""); if (!m) return "grey";
    const n = parseInt(m[1], 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    if (l < 0.16) return "black";
    if (s < 0.14) return l > 0.82 ? "white" : l < 0.22 ? "black" : "grey";
    let h = d === 0 ? 0 : mx === r ? 60 * (((g - b) / d) % 6) : mx === g ? 60 * ((b - r) / d + 2) : 60 * ((r - g) / d + 4); if (h < 0) h += 360;
    if (l > 0.8 && h > 25 && h < 70) return "white";
    if (h < 15 || h >= 330) return "red";
    if (h < 45) return l < 0.45 || s < 0.45 ? "brown" : "orange";
    if (h < 70) return s < 0.4 ? "brown" : "orange";
    if (h < 170) return "green";
    if (h < 255) return "blue";
    return h < 300 ? "purple" : "red";
  }
  const SIZE_ORDER = ["12M", "18M", "24M", "2", "3", "4", "5/6", "8", "10", "12", "14", "16", "18", "20", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL", "6XL"];
  const sizeRank = (z) => { const i = SIZE_ORDER.indexOf(z); return i < 0 ? 999 : i; };
  // Datum novosti: den, kdy výrobek přibyl na web (added v js/merch.js, píše build.py); u spojené karty nejnovější z barev potisku
  const prodDate = (p) => pcSlugs(p.slug).map((s) => (prodBy(s) || {}).added || "").sort().pop() || "";
  const shopQ = { view: "", a: "", coll: "", type: "", fit: "", size: "", color: "", price: "", sort: "featured" };
  // Výpis po 16 kusech (4 řady na desktopu); počet načtených se pamatuje pro návrat z detailu
  const PAGE = 24, shownBy = {};
  // PAGE je násobek 2, 3 i 4 sloupců, takže načtená část končí vždy celou řadou
  let moreObs = null;
  const shopShown = () => shownBy[H()] || PAGE;
  const SHOP_KEYS = Object.keys(shopQ);
  const cardColor = {}; // barva změněná na kartě (drží se i po návratu z detailu)
  const filtersOn = () => ["a", "coll", "type", "fit", "size", "color", "price"].some((k) => shopQ[k]);
  // Varianty výrobku, které projdou filtrem velikosti, barvy a ceny (kombinace musí existovat na jedné variantě)
  function matchVariants(p, q = shopQ) {
    const out = [];
    for (const c of colorList(p)) {
      if (q.color && family(c.hex) !== q.color) continue;
      for (const z of p.sizes) {
        const v = vPrice(p, c.n, z);
        if (v == null || (q.size && z !== q.size)) continue;
        if (q.price) { const [lo, hi] = q.price.split("-").map((x) => (x === "" ? null : Number(x))); if ((lo != null && v < lo) || (hi != null && v > hi)) continue; }
        out.push({ c: c.n, z, v });
      }
    }
    return out;
  }
  function shopMatch(p, q = shopQ) {
    if (!isListed(p)) return false;
    if (q.a && p.artist !== q.a) return false;
    if (q.coll === "core") { if (COLLS.some((c) => c.artist === p.artist && c.products.includes(p.slug))) return false; }
    else if (q.coll) { const c = collBy(q.coll); if (!c || !c.products.includes(p.slug)) return false; }
    if (q.type) { const t = TYPES.find((x) => x[0] === q.type); if (t && !t[2](p)) return false; }
    if (q.fit && !fitOk(p, q.fit)) return false;
    if (q.size || q.color || q.price) return matchVariants(p, q).length > 0;
    return true;
  }
  const withQ = (patch) => { const q = { ...shopQ, ...patch, view: "all" }; if (patch.a !== undefined && q.coll && collBy(q.coll) && collBy(q.coll).artist !== q.a && q.a) q.coll = ""; return q; };
  const shopHref = (q) => { const u = new URLSearchParams(); SHOP_KEYS.forEach((k) => { if (q[k] && !(k === "sort" && q[k] === "featured")) u.set(k, q[k]); }); const s = u.toString(); return "#/shop" + (s ? "?" + s : ""); };
  function featuredRank(p) {
    if (shopQ.coll) { const c = collBy(shopQ.coll); return c ? c.products.indexOf(p.slug) : 0; }
    const so = ed(p).sortOrder; return so != null ? so : 1000 + Math.min(...pcSlugs(p.slug).map((s) => P.findIndex((x) => x.slug === s)).filter((i) => i >= 0));
  }
  // Výpis všech interpretů: ruční výběr shop.featured, pak interpreti rovnoměrně promíchaní; světlé výchozí barvy, hrnky a samolepky až za ostatními
  let mixMap = null;
  function mixRank(p) {
    if (shopQ.a || shopQ.coll) return featuredRank(p);
    if (!mixMap) {
      const top = SHOP.featured || [], n = {}, seen = {};
      const late = (x) => { const c = x.colors.find((y) => y.n === startColor(x)) || x.colors[0], h = ((c && c.hex) || "#000000").slice(1), v = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); return (!ed(x).hideColour && c && c.n && Math.min(...v) > 140) || ["Mug", "Enamel mug", "Sticker"].includes(x.kind); };
      const rest = P.filter((x) => !top.includes(x.slug)), key = (x) => x.artist + (late(x) ? "|late" : "");
      rest.forEach((x) => { n[key(x)] = (n[key(x)] || 0) + 1; });
      mixMap = {}; top.forEach((s, i) => { mixMap[s] = i; });
      rest.forEach((x) => { const k = key(x); seen[k] = (seen[k] || 0) + 1; mixMap[x.slug] = (late(x) ? 3000 : 1000) + (seen[k] - 0.5) / n[k] * 1000; });
    }
    return Math.min(...pcSlugs(p.slug).map((s) => mixMap[s]).filter((x) => x != null));
  }
  function sorted(list) {
    const minP = (p) => Math.min(...matchVariants(p).map((x) => x.v));
    const by = { featured: (a, b) => mixRank(a) - mixRank(b), newest: (a, b) => (prodDate(b) > prodDate(a) ? 1 : prodDate(b) < prodDate(a) ? -1 : mixRank(a) - mixRank(b)), "price-asc": (a, b) => minP(a) - minP(b), "price-desc": (a, b) => minP(b) - minP(a) }[shopQ.sort] || (() => 0);
    return [...list].sort(by);
  }
  // Barva karty: změněná na kartě > odpovídá filtru barvy > výchozí
  function cardStart(p) {
    const ok = (c) => !c || !(shopQ.size || shopQ.color || shopQ.price) || matchVariants(p).some((x) => x.c === c);
    if (cardColor[p.slug] && ok(cardColor[p.slug])) return cardColor[p.slug];
    const s = startColor(p); if (ok(s)) return s;
    const m = matchVariants(p)[0]; return m ? m.c : s;
  }

  // ----- hlavička: výběr > interpret > kampaň labelu -----
  const prodImgs = (slugs, n) => slugs.map(prodBy).filter((p) => p && isListed(p)).slice(0, n).map((p) => { const g = gallery(p, startColor(p)); return '<img src="' + g.primary.src + '" alt="" width="800" height="800">'; }).join("");
  // Kampaně nahoře (SHOP.heroes): víc než jedna = slider. Střídá se sám, zastaví ho myš, fokus nebo tlačítko pauzy (bindHeroSlider).
  function shopHero() {
    const heroes = (SHOP.heroes || [SHOP.hero]).filter((h) => h && (h.title || collBy(h.coll))).map((h) => (h.title ? h : { ...h, title: collBy(h.coll).title }));
    if (shopQ.a || (shopQ.coll && shopQ.coll !== "core" && collBy(shopQ.coll)) || heroes.length < 2) return heroHtml(heroes[0] || {});
    return '<section class="sh-slider" aria-roledescription="carousel" aria-label="Collections"><div class="sh-slides">' +
      heroes.map((h, i) => '<div class="sh-slide' + (i ? "" : " on") + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + " of " + heroes.length + '"' + (i ? " inert" : "") + ">" + heroHtml(h, i) + "</div>").join("") +
      '</div><div class="sh-nav"><button type="button" class="sh-pause" aria-label="Pause slides"></button>' +
      heroes.map((h, i) => '<button type="button" class="sh-dot' + (i ? "" : " on") + '" data-slide="' + i + '" aria-label="Show ' + esc(h.title) + '"' + (i ? "" : ' aria-current="true"') + "><em></em></button>").join("") + "</div></section>";
  }
  function heroHtml(h, n) {
    const own = shopQ.coll && shopQ.coll !== "core" && collBy(shopQ.coll), a = shopQ.a, c = own || (!a && collBy(h.coll));   // h.coll = snímek slideru s bannerem kolekce
    let d;
    if (c) {
      const r = release(c.release);
      d = { kind: "coll", kicker: artName(c.artist) + " · Collection", title: c.title, text: c.text, bg: r && r.cover, blur: true, imgs: prodImgs(c.products, 3),
        actions: [...(own ? [] : [{ label: "Shop the collection", href: shopHref({ a: c.artist, coll: c.slug }) }]), ...(r ? [{ label: "Play the album", play: r.slug }] : [])] };
    } else if (a) {
      const ar = artist(a), o = (SHOP.artists || {})[a] || {};
      d = { kind: "artist", kicker: "Merch", title: o.title || artName(a), text: o.text || "", bg: o.image || (ar && (ar.hero || ar.header)), focus: o.focus || "50% 28%", flip: o.flip !== false,
        actions: ar ? [{ label: "Listen to " + ar.name, href: "#/artist/" + a }] : [] };
    } else {
      const r = h.release && release(h.release);
      d = { kind: h.image && h.image.desktop ? "camp photo" : "camp", kicker: h.kicker, title: h.title, text: h.text, bg: (h.image && h.image.desktop) || (r && r.cover), bgM: h.image && h.image.mobile, blur: !(h.image && h.image.desktop),
        focus: h.image && h.image.focus, imgs: h.image && h.image.desktop ? "" : prodImgs(h.products || [], 3), actions: h.actions || [], logo: h.logo, align: h.align, accent: h.accent, overlay: h.overlay };
    }
    if (!d.title) return "";
    const acts = (d.actions || []).filter((x) => x && x.label && (x.href || x.play)).slice(0, 2).map((x, i) => x.play
      ? '<button type="button" class="btn' + (i ? "" : " red") + '" data-play-release="' + esc(x.play) + '"><span class="tri"></span>' + esc(x.label) + "</button>"
      : '<a class="btn' + (i ? "" : " red") + '" href="' + esc(x.href) + '">' + esc(x.label) + "</a>").join("");
    const tag = n ? "h2" : "h1";   // na stránce jen jeden h1, další snímky slideru mají h2
    const style = "--ov:" + (d.overlay != null ? d.overlay : 0.6) + (d.accent ? ";--acc:" + d.accent : "") + (d.focus ? ";--focus:" + d.focus : "");
    // Stejná výška a stavba jako hlavička interpreta (.ahero): obraz přes celou šířku, text dole vlevo
    return '<section class="ahero shop-hero k-' + d.kind + " al-" + (d.align || "left") + (d.flip ? " flip" : "") + '" style="' + esc(style) + '">' +
      (d.bg ? '<picture class="sh-bg' + (d.blur ? " blur" : "") + '">' + (d.bgM ? '<source media="(max-width:900px)" srcset="' + esc(d.bgM) + '">' : "") + '<img src="' + esc(d.bg) + '" alt="" ' + (n ? 'loading="lazy"' : 'fetchpriority="high"') + "></picture>" : "") +
      (d.imgs ? '<div class="sh-prods" aria-hidden="true">' + d.imgs + "</div>" : "") +
      '<div class="wrap">' + (d.logo ? '<img class="sh-logo" src="' + esc(d.logo) + '" alt="">' : "") +
      '<span class="kicker red">' + esc(d.kicker || "Merch") + '</span><' + tag + ' class="display h1">' + esc(d.title) + "</" + tag + ">" +
      (d.text ? '<p class="ahero-claim">' + esc(d.text) + "</p>" : "") + (acts ? '<div class="row">' + acts + "</div>" : "") + "</div></section>";
  }
  // Rozcestník: velké dlaždice interpretů (jediná volba interpreta na stránce). Label a Red Box Music vždy na konci.
  const LAST = ["red-box-music", "red-box-records"];
  const shopArtists = () => { const arts = [...new Set(P.filter(isListed).map((p) => p.artist))]; return [...arts.filter((a) => !LAST.includes(a)), ...LAST.filter((a) => arts.includes(a))]; };
  // Dlaždice bez fotky interpreta (label): první výrobek interpreta, jinak logo labelu
  const labelTile = (a) => { const p = P.find((x) => x.artist === a && isListed(x)); return p ? '<img src="' + gallery(p, startColor(p)).primary.src + '" alt="">' : '<span class="brand-box"></span>'; };
  const artistStrip = () => {
    const all = !shopQ.a && !shopQ.coll && shopQ.view === "all";
    return '<nav class="shop-path" aria-label="Shop by artist"><a class="sp-all" href="' + shopHref({ view: "all" }) + '"' + (all ? ' aria-current="true"' : "") + '><span class="sp-n">' + oneEach(P.filter(isPublished)).length + '</span><b>Shop all</b></a>' +
      shopArtists().map((a) => {
        const ar = artist(a), img = ar ? ar.photo || ar.avatar : "";
        return '<a href="' + shopHref({ a }) + '"' + (shopQ.a === a ? ' aria-current="true"' : "") + ">" + (img ? '<img src="' + img + '" alt="" loading="lazy" width="940" height="1175">' : '<span class="sp-lbl" aria-hidden="true">' + labelTile(a) + "</span>") + "<b>" + esc(artName(a)) + "</b></a>";
      }).join("") + "</nav>";
  };
  // Pod výpisem interpreta / kolekce: pás dalších kolekcí (nejdřív téhož interpreta, pak ostatní)
  const moreColls = () => {
    const a = shopQ.a || (collBy(shopQ.coll) || {}).artist;
    return collTiles(COLLS.filter((c) => c.featured && c.artist !== a).slice(0, 4), "More collections");
  };
  const collTiles = (list = COLLS.filter((c) => c.featured).slice(0, 4), title = "Collections") => {
    if (!list.length) return "";
    return '<section class="shop-sec"><div class="sec-head"><h2 class="display h3">' + esc(title) + '</h2></div><div class="coll-grid">' + list.map((c) => {
      const r = release(c.release);
      return '<a class="coll" href="' + shopHref({ coll: c.slug, a: c.artist }) + '">' + (r ? '<img class="cbg" src="' + r.cover + '" alt="" loading="lazy" width="640" height="640">' : "") + '<span class="ctxt"><small>' + esc(artName(c.artist)) + " · " + oneEach(c.products.map(prodBy)).length + " pieces</small><b>" + esc(c.title) + "</b><span>" + esc(c.text || "") + "</span></span></a>";
    }).join("") + "</div></section>";
  };
  const picksRow = () => {
    const list = oneEach((SHOP.picks || []).map(prodBy).filter((p) => p && isListed(p))).slice(0, 12);
    if (list.length < 3) return "";
    return '<section class="shop-sec"><div class="sec-head"><h2 class="display h3">Editor\'s Picks</h2></div><div class="grid shop picks">' + list.map((p) => prodCard(p)).join("") + "</div></section>";
  };
  // ----- filtry -----
  const optCount = (patch) => oneEach(P.filter((p) => shopMatch(p, { ...shopQ, ...patch }))).length;
  // Velikosti po segmentech: dospělí / děti / batolata / miminka (ukážou se až po volbě střihu)
  const SIZE_SEG = [["Baby", /^\d+M$/], ["Toddler", /^(2|3|4|5\/6)$/], ["Kids", /^(8|10|12|14|16|18|20)$/]];
  const sizeSeg = (z, kids) => { const s = SIZE_SEG.find(([, re]) => re.test(z)); return s ? s[0] : kids ? "Kids" : "Adult"; };
  // Skupiny filtru v pořadí: interpret, album / brand merch, druh, střih, velikost (po střihu), barva, cena
  // každá skupina: [klíč, nadpis, volby [hodnota, popisek, barva?], { all: popisek volby „vše“, note, seg }]
  function filterGroups() {
    const base = (k) => P.filter((p) => shopMatch(p, { ...shopQ, [k]: "" }));
    const g = [];
    g.push(["a", "Artist", shopArtists().map((a) => [a, artName(a)]), { all: "All artists" }]);
    if (shopQ.a) {
      const colls = COLLS.filter((c) => c.artist === shopQ.a), core = P.some((p) => shopMatch(p, { a: shopQ.a, coll: "core" }));
      g.push(["coll", "Album", colls.map((c) => [c.slug, c.title]).concat(core ? [["core", artName(shopQ.a) + " Essentials"]] : []), { all: "All " + artName(shopQ.a) }]);
    }
    const tb = base("type"); g.push(["type", "Type", TYPES.filter(([v, , f]) => tb.some(f) || shopQ.type === v).map(([v, l]) => [v, l]), {}]);
    const fb = base("fit"); g.push(["fit", "Fit", FITS.filter(([v]) => fb.some((p) => fitOk(p, v)) || shopQ.fit === v), {}]);
    if (shopQ.fit) {
      const sz = new Set(); base("size").filter((p) => APPAREL.test(p.kind)).forEach((p) => matchVariants(p, { ...shopQ, size: "" }).forEach((x) => sz.add(x.z)));
      g.push(["size", "Size", [...sz].filter((z) => z !== "One size").sort((a, b) => sizeRank(a) - sizeRank(b)).map((z) => [z, z]), { seg: (z) => sizeSeg(z, shopQ.fit === "kids") }]);
    } else g.push(["size", "Size", [], { note: "Choose a fit to see sizes." }]);
    const fam = new Set(); base("color").forEach((p) => matchVariants(p, { ...shopQ, color: "" }).forEach((x) => fam.add(family((p.colors.find((c) => c.n === x.c) || {}).hex))));
    g.push(["color", "Colour", FAMILIES.filter(([v]) => fam.has(v) || shopQ.color === v).map(([v, l, hx]) => [v, l, hx]), {}]);
    g.push(["price", "Price", PRICES, {}]);
    return g.filter((x) => x[2].length || x[3].note);
  }
  // Boční panel filtru: součást stránky (ne okno přes produkty), zůstává otevřený i po změně filtru
  let fpOpen = (() => { try { return sessionStorage.getItem("rb-fp-open") === "1"; } catch (_) { return false; } })();
  const setFp = (on) => { fpOpen = on; try { sessionStorage.setItem("rb-fp-open", on ? "1" : ""); } catch (_) {} };
  // Loga interpretů ve filtru: barevná, předem vyrenderovaná na přesnou velikost (tools/brand/render-filter-logos.js)
  const FLOGO = { "maisha-ray": [76, 34], "west-coast-mess": [60, 24], "taylor-milles": [104, 17], "ludwig-smith": [105, 10], "red-box-music": [106, 17] };
  function filterPanel(list) {
    const chip = (k, v, l, hx) => {
      const on = shopQ[k] === v, n = on ? null : k === "a" ? oneEach(P.filter((p) => shopMatch(p, { ...withQ({ a: v, coll: "" }) }))).length : optCount({ [k]: v });
      const href = k === "a" ? shopHref(withQ({ a: on ? "" : v, coll: "" })) : shopHref(withQ({ [k]: on ? "" : v }));
      const lz = k === "a" && FLOGO[v];
      const label = lz ? '<img src="assets/artists/logos/filter/' + v + '.png?v=2" srcset="assets/artists/logos/filter/' + v + '@2x.png?v=2 2x" width="' + lz[0] + '" height="' + lz[1] + '" alt="' + esc(l) + '">' : esc(l);
      return '<a href="' + href + '"' + (on ? ' class="on" aria-current="true"' : n ? "" : ' class="off" aria-disabled="true" tabindex="-1"') + (k === "a" ? ' data-name="' + esc(l) + '"' : "") + ">" + (hx ? '<i style="background:' + hx + '"></i>' : "") + label + (n != null ? " <small>" + n + "</small>" : "") + "</a>";
    };
    const allChip = (k, l) => '<a href="' + shopHref(withQ(k === "a" ? { a: "", coll: "" } : { [k]: "" })) + '"' + (!shopQ[k] ? ' class="on" aria-current="true"' : "") + ">" + esc(l) + "</a>";
    const body = (k, opts, o) => {
      if (o.note && !opts.length) return '<p class="muted small">' + esc(o.note) + "</p>";
      if (o.seg) { const segs = [...new Set(opts.map(([v]) => o.seg(v)))]; return segs.map((sg) => (segs.length > 1 ? '<span class="fg-seg">' + esc(sg) + "</span>" : "") + '<div class="chips">' + opts.filter(([v]) => o.seg(v) === sg).map(([v, l]) => chip(k, v, l)).join("") + "</div>").join(""); }
      return '<div class="chips' + (k === "color" ? " fams" : k === "a" ? " logos" : "") + '">' + (o.all ? allChip(k, o.all) : "") + opts.map(([v, l, hx]) => chip(k, v, l, hx)).join("") + "</div>";
    };
    return '<aside class="fside" id="shop-fp" aria-label="Filter"' + (fpOpen ? "" : " hidden") + '><div class="fp-hd"><h3 class="display">Filter</h3><a class="btn small fp-clear" href="#/shop?view=all">Clear all</a><button type="button" class="x fp-close" aria-label="Close filters">✕</button></div>' +
      filterGroups().map(([k, t, opts, o]) => '<fieldset class="fg"><legend>' + t + "</legend>" + body(k, opts, o) + "</fieldset>").join("") +
      '<div class="fp-ft"><a class="btn small fp-clear" href="#/shop?view=all">Clear all</a><button type="button" class="btn small red fp-close fp-show">Show ' + list.length + " products</button></div></aside>";
  }
  const labelOf = (k, v) => {
    if (k === "a") return artName(v);
    if (k === "coll") return v === "core" ? artName(shopQ.a) + " Essentials" : (collBy(v) || {}).title || v;
    const L = { type: TYPES, fit: FITS, price: PRICES, color: FAMILIES }[k];
    return L ? ((L.find((x) => x[0] === v) || [])[1] || v) : v;
  };
  const activePills = () => {
    const on = ["coll", "fit", "size", "color", "price"].filter((k) => shopQ[k]);
    if (!on.length) return "";
    return '<div class="pills" aria-label="Active filters">' + on.map((k) => '<a class="pill" href="' + shopHref(withQ({ [k]: "" })) + '" aria-label="Remove filter ' + esc(labelOf(k, shopQ[k])) + '">' + esc(labelOf(k, shopQ[k])) + ' <span aria-hidden="true">×</span></a>').join("") +
      '<a class="pill clear" href="' + shopHref({ view: "all", a: shopQ.a, sort: shopQ.sort }) + '">Clear all</a></div>';
  };
  function catalog() {
    const list = sorted(oneEach(P.filter((p) => shopMatch(p))));
    const types = TYPES.filter(([v, , f]) => P.some((p) => f(p) && shopMatch(p, { ...shopQ, type: "" })) || shopQ.type === v);
    const nAdv = ["a", "coll", "type", "fit", "size", "color", "price"].filter((k) => shopQ[k]).length;
    // Nad výpisem jen Filter, řazení a počet; filtr je boční panel vedle produktů (na mobilu nad nimi)
    return '<section class="shop-sec shop-all" id="all" aria-labelledby="sa-h"><div class="sec-head' + (shopQ.a || shopQ.coll ? " sr" : "") + '"><h2 class="display h3" id="sa-h">' + (shopQ.coll === "core" ? esc(artName(shopQ.a)) + " Essentials" : shopQ.coll ? esc((collBy(shopQ.coll) || {}).title) : shopQ.a ? esc(artName(shopQ.a)) : "All Products") + "</h2></div>" +
      '<div class="toolbar"><button type="button" class="btn small tb-filter" aria-expanded="' + fpOpen + '" aria-controls="shop-fp">Filter' + (nAdv ? " (" + nAdv + ")" : "") + '</button>' +
      '<p class="tb-count" role="status">' + list.length + (list.length === 1 ? " product" : " products") + "</p>" +
      '<label class="tb-sort"><span class="sr">Sort</span><select name="sort" aria-label="Sort">' + SORTS.map(([v, l]) => '<option value="' + v + '"' + (shopQ.sort === v ? " selected" : "") + ">" + l + "</option>").join("") + "</select></label></div>" +
      '<div class="shop-body' + (fpOpen ? " fp-on" : "") + '">' + filterPanel(list) + '<div class="shop-list">' +
      (list.length ? '<div class="grid shop">' + list.slice(0, shopShown()).map((p) => prodCard(p)).join("") + "</div>" +
        (list.length > shopShown() ? '<div class="more-row"><p class="muted">Showing ' + shopShown() + " of " + list.length + '</p><button type="button" class="btn more-btn">Show ' + Math.min(PAGE, list.length - shopShown()) + " more</button></div>" : "")
        : '<div class="shop-empty"><p class="lead muted">Nothing matches all these filters.</p><p>' + activePills() + "</p></div>") + "</div></div></section>";
  }
  pages.shop = (_, params) => {
    SHOP_KEYS.forEach((k) => { shopQ[k] = k === "sort" ? "featured" : ""; });
    if (params) { SHOP_KEYS.forEach((k) => { const v = params.get(k); if (v) shopQ[k] = v; }); if (!shopQ.type && params.get("t")) shopQ.fit = { acc: "", kids: "kids", women: "women", men: "men" }[params.get("t")] || ""; if (params.get("t") === "acc") shopQ.type = "accessories"; }
    if (!SORTS.some((s) => s[0] === shopQ.sort)) shopQ.sort = "featured";
    if (shopQ.a && !P.some((p) => p.artist === shopQ.a)) shopQ.a = "";
    if (shopQ.coll && !(shopQ.coll === "core" ? shopQ.a : collBy(shopQ.coll))) shopQ.coll = "";
    if (shopQ.view !== "all") shopQ.view = "";
    if (filtersOn()) shopQ.view = "";
    const landing = !filtersOn() && !shopQ.view;
    // Interpret / kolekce: hlavička → hned výrobky → další kolekce (rozcestník se neopakuje)
    if (shopQ.a || shopQ.coll) return '<div class="shop-page' + (fpOpen ? " fp-mode" : "") + '">' + shopHero() + '<div class="wrap">' + catalog() + moreColls() + "</div></div>";
    return '<div class="shop-page' + (fpOpen ? " fp-mode" : "") + '">' + shopHero() + '<div class="wrap">' + artistStrip() +
      (landing ? picksRow() + collTiles() : "") + catalog() + "</div></div>";
  };
  const BADGES = ["New", "Featured", "Limited Edition"];
  // Jméno interpreta na kartě jen ve výpisech více interpretů (na stránce interpreta, alba a ve filtru interpreta ho říká hlavička)
  let cardArtist = true;
  // Cena na kartě: nejnižší cena; „from“ slyší jen čtečka (vizuálně skryté)
  const cardPrice = (list) => (list.length ? (Math.min(...list) !== Math.max(...list) ? '<span class="pfrom sr">from </span>' : "") + '<span class="pv">' + price(Math.min(...list)) + "</span>" : "");
  // Merch u hudby: pod albem produkty jeho kolekcí, na profilu interpreta jeho kusy v redakčním pořadí (jen skladem)
  // Kus jiného alba (vlastní hudební vazba nebo albová kolekce jiné desky) se pod deskou neukáže, i když je ve stejném tematickém výběru
  const otherAlbum = (p, rel) => { const m = ed(p).music; return m && m.release ? m.release !== rel : COLLS.some((c) => !c.featured && c.release && c.release !== rel && c.products.includes(p.slug)); };
  // Tematický výběr (např. Soft Power k Sacred Touch) dá pod desku jen kusy s názvem desky; výběr pojmenovaný po desce dá všechny
  const norm = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const relMerch = (r) => {
    const rt = norm(r.title);
    const fromColl = (c) => { const ct = norm(c.title), album = rt.startsWith(ct) || ct.startsWith(rt); return c.products.map(prodBy).filter((p) => p && (album || norm(p.title).includes(rt))); };
    return oneEach([...new Set(COLLS.filter((c) => c.release === r.slug).flatMap(fromColl))].filter((p) => isListed(p) && !otherAlbum(p, r.slug)));
  };
  const artistMerch = (a) => oneEach(P.filter((p) => p.artist === a && isListed(p))).sort((x, y) => featuredRank(x) - featuredRank(y));
  function merchRow(list, title, href, more) {
    if (!list.length) return "";
    SHOP_KEYS.forEach((k) => { shopQ[k] = k === "sort" ? "featured" : ""; }); // karty bez filtrů výlohy
    return '<section class="section merch-row" style="border-top:1px solid var(--line)"><div class="wrap"><div class="sec-head"><h2 class="display h3">' + esc(title) + '</h2><a class="more" href="' + href + '">' + esc(more) + ' →</a></div>' +
      '<div class="grid shop">' + (() => { cardArtist = false; const h = list.slice(0, 4).map((p) => prodCard(p)).join(""); cardArtist = true; return h; })() + "</div></div></section>";
  }
  const prodCard = (p) => {
    const list = colorList(p), c0 = cardStart(p) || (p.colors[0] && p.colors[0].n), g = gallery(p, c0), one = p.sizes.length === 1;
    const badge = BADGES.includes(ed(p).badge) ? ed(p).badge : "";
    const pcs = pcItems(p, shopMatch), title = pcTitle(p, shopMatch);
    const prices = shopQ.size || shopQ.price ? matchVariants(p).filter((x) => x.c === c0).map((x) => x.v) : colorPrices(p, c0);
    return '<article class="prod" data-prod="' + p.slug + '"><div class="pimg"><a class="pimg-a" href="' + prodUrl(p, c0) + '" tabindex="-1" aria-hidden="true">' +
      '<img loading="lazy" src="' + g.primary.src + '" alt="' + esc(g.primary.alt) + '" width="800" height="800">' + (g.hover ? '<img class="hov" loading="lazy" src="' + g.hover.src + '" alt="" width="800" height="800">' : "") + "</a>" +
      (badge ? '<span class="badge">' + esc(badge) + "</span>" : "") + (g.hover ? '<span class="pdots" aria-hidden="true"><i class="on"></i><i></i></span>' : "") + "</div>" +
      '<div class="pb">' + (cardArtist && !shopQ.a ? '<div class="pa">' + esc(artName(p.artist)) + "</div>" : "") + '<a class="pt" href="' + prodUrl(p, c0) + '">' + esc(title) + '</a><div class="pp">' + cardPrice(prices.length ? prices : colorPrices(p, c0)) + "</div>" +
      (ed(p).cardText ? '<div class="pd">' + esc(ed(p).cardText) + "</div>" : "") +
      (list.length > 1 ? '<div class="swatches" role="group" aria-label="Colour">' + swatchBtns(p, list, c0) + '<span class="cname"><span class="sr">Colour: </span>' + esc(c0) + "</span></div>" : list.length === 1 && list[0].n && !ed(p).hideColour ? '<div class="cname solo">' + esc(list[0].n) + "</div>" : "") +
      (pcs.length ? '<div class="pcr"><span>' + esc(pcGroup(p).label) + ": <b>" + esc(pcs.find((x) => x.slug === p.slug).name) + '</b></span><div class="swatches ps" role="group" aria-label="' + esc(pcGroup(p).label) + ' colour">' + pcBtns(pcs, p.slug) + "</div></div>" : "") +
      (S.checkout ? '<div class="qa"><button type="button" class="btn small add"' + (one ? "" : ' aria-expanded="false"') + ">" + (one ? "Add to cart" : "Quick add") + "</button>" +
        (one ? "" : '<div class="qsizes" role="group" aria-label="Choose a size for ' + esc(p.title) + '" hidden>' + p.sizes.map((z) => '<button type="button"' + (vPrice(p, c0, z) == null ? " disabled" : "") + ">" + esc(z) + "</button>").join("") + '<button type="button" class="qx" aria-label="Close sizes">✕</button></div>') + "</div>"
        : '<button class="btn small" disabled>Coming soon</button>') +
      "</div></article>";
  };
  // ----- výloha: ovladače -----
  let shopRet = null, shopKey = null, shopTop = false; // shopRet = { hash, y, slug } – návrat z detailu na pozici a fokus karty
  // Slider kampaní: 7 s na snímek; stojí při najetí myší, fokusu, skryté stránce, pauze a u lidí s omezeným pohybem
  function bindHeroSlider() {
    clearInterval(heroTimer);
    const box = $(".sh-slider"); if (!box) return;
    const slides = [...box.querySelectorAll(".sh-slide")], dots = [...box.querySelectorAll(".sh-dot")], pause = box.querySelector(".sh-pause");
    let cur = 0, stopped = matchMedia("(prefers-reduced-motion: reduce)").matches, held = false;
    const run = () => {
      clearInterval(heroTimer); box.classList.remove("run"); void box.offsetWidth;
      const go = !stopped && !held;
      box.classList.toggle("run", go); box.classList.toggle("stopped", stopped);
      pause.setAttribute("aria-label", stopped ? "Play slides" : "Pause slides");
      if (go) heroTimer = setInterval(() => { if (!box.isConnected) return clearInterval(heroTimer); if (!document.hidden) show(cur + 1); }, 7000);
    };
    const show = (i) => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle("on", k === cur); s.toggleAttribute("inert", k !== cur); });
      dots.forEach((d, k) => { d.classList.toggle("on", k === cur); k === cur ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current"); });
      run();
    };
    dots.forEach((d) => d.addEventListener("click", () => show(+d.dataset.slide)));
    pause.addEventListener("click", () => { stopped = !stopped; if (!stopped) held = false; run(); });
    const hold = (v) => () => { if (held !== v) { held = v; run(); } };
    if (matchMedia("(hover: hover)").matches) { box.addEventListener("mouseenter", hold(true)); box.addEventListener("mouseleave", hold(false)); }
    box.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) hold(true)(); }); box.addEventListener("focusout", hold(false));
    let x0 = null, y0 = 0;
    box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    box.addEventListener("touchend", (e) => { if (x0 == null) return; const t = e.changedTouches[0], dx = t.clientX - x0; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(t.clientY - y0)) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    run();
  }
  function bindShop() {
    const root = $(".shop-page"); if (!root) return;
    bindHeroSlider();
    // návrat z detailu: stejná adresa výpisu → pozice a fokus původní karty
    const key = [shopQ.view, shopQ.a, shopQ.coll].join("|");
    const returning = shopRet && shopRet.hash === H() && lastFrom === "product";
    // jiný interpret / výběr / Shop all → vždy nahoru; filtr v katalogu → začátek výpisu, pokud je stránka níž
    // Shop all → rovnou na výrobky (ne na hlavičku)
    if (!returning && shopQ.view === "all" && !filtersOn() && key !== shopKey) { const all = $("#all"); if (all) { all.scrollIntoView(); requestAnimationFrame(() => all.scrollIntoView()); } }
    else if (!returning && lastFrom === "shop") {
      if (key !== shopKey) window.scrollTo(0, 0);
      else { const all = $("#all"); if (all && window.scrollY > all.offsetTop) all.scrollIntoView(); }
    }
    shopKey = key;
    if (shopTop) { shopTop = false; const all = $("#all"); if (all) { all.scrollIntoView({ block: "start" }); requestAnimationFrame(() => all.scrollIntoView({ block: "start" })); } }
    const more = root.querySelector(".more-btn");
    if (moreObs) { moreObs.disconnect(); moreObs = null; }
    const loadMore = (focus) => {
      const list = sorted(oneEach(P.filter((p) => shopMatch(p)))), from = shopShown(), to = Math.min(list.length, from + PAGE);
      shownBy[H()] = to;
      const grid = root.querySelector(".shop-all .grid.shop"), tmp = document.createElement("div");
      tmp.innerHTML = list.slice(from, to).map((p) => prodCard(p)).join("");
      const first = tmp.firstElementChild;
      [...tmp.children].forEach((el) => { grid.appendChild(el); bindCard(el); });
      const row = root.querySelector(".more-row");
      if (to >= list.length) row.remove(); else { row.querySelector("p").textContent = "Showing " + to + " of " + list.length; more.textContent = "Show " + Math.min(PAGE, list.length - to) + " more"; }
      const f = focus && first && first.querySelector(".pt"); if (f) f.focus({ preventScroll: true });
    };
    if (more) {
      more.addEventListener("click", () => loadMore(true));
      // Další produkty se načtou samy kus před koncem výpisu; tlačítko zůstává jako záloha
      if ("IntersectionObserver" in window) {
        const row = root.querySelector(".more-row");
        moreObs = new IntersectionObserver((es) => {
          if (!row.isConnected || !es.some((e) => e.isIntersecting)) return;
          moreObs.unobserve(row); loadMore(false);
          if (row.isConnected) moreObs.observe(row); // znovu změří, jestli je konec pořád blízko
        }, { rootMargin: "0px 0px 1000px 0px" });
        moreObs.observe(row);
      }
    }
    if (returning) {
      const y = shopRet.y, to = () => window.scrollTo(0, y);
      to(); requestAnimationFrame(to); setTimeout(to, 250);
      const sel = (pre) => pcSlugs(shopRet.slug).map((s) => pre + '.prod[data-prod="' + CSS.escape(s) + '"] .pt').join(",");
      const t = root.querySelector(sel(".grid.shop:not(.picks) ")) || root.querySelector(sel(""));
      if (t) t.focus({ preventScroll: true });
    }
    root.addEventListener("click", (e) => {
      const a = e.target.closest("a.pt, a.pimg-a");
      if (a) { const el = a.closest(".prod"); shopRet = { hash: H(), y: window.scrollY, slug: el.dataset.prod }; }
      const f = e.target.closest(".fside a");
      if (f) { if (f.getAttribute("aria-disabled") === "true") { e.preventDefault(); return; } sessionStorage.setItem("rb-fp", f.dataset.name || f.textContent.replace(/\s\d+$/, "").trim()); }
    });
    const fp = $("#shop-fp"), fb = root.querySelector(".tb-filter"), body = root.querySelector(".shop-body");
    const openFp = (on, focus) => { setFp(on); fp.hidden = !on; body.classList.toggle("fp-on", on); root.classList.toggle("fp-mode", on); if (on) { const all = $("#all"); if (all) all.scrollIntoView({ block: "start" }); } fb.setAttribute("aria-expanded", on); if (focus) (on ? fp.querySelector("a,button") : fb).focus(); };
    if (fb && fp) {
      fb.addEventListener("click", () => openFp(fp.hidden, true));
      fp.querySelector(".fp-close").addEventListener("click", () => openFp(false, true));
      // Clear all: všechny produkty bez filtrů, panel zůstane otevřený, pohled na začátek výpisu (All Products)
      fp.querySelectorAll(".fp-clear").forEach((c) => c.addEventListener("click", (e) => { e.preventDefault(); shopTop = true; if (H() === "#/shop?view=all") { shopTop = false; const all = $("#all"); if (all) all.scrollIntoView({ block: "start" }); } else go("#/shop?view=all"); }));
      // mobil: „Show N products“ zavře panel a sjede k produktům
      // (začátek výpisu až pod lepící hlavičku a lištu Filter/Sort, jinak by zakryly první řadu)
      fp.querySelector(".fp-show").addEventListener("click", () => {
        openFp(false); const l = root.querySelector(".shop-list"); if (!l) return;
        const tb = root.querySelector(".toolbar"), hd = $(".top"), cs = tb && getComputedStyle(tb);
        const off = cs && cs.position === "sticky" ? (parseFloat(cs.top) || 0) + tb.offsetHeight : hd ? hd.offsetHeight : 0;
        window.scrollTo(0, Math.max(0, l.getBoundingClientRect().top + window.scrollY - off - 12));
      });
      fp.addEventListener("keydown", (e) => { if (e.key === "Escape") openFp(false, true); });
      const keep = sessionStorage.getItem("rb-fp");
      if (keep !== null) {
        sessionStorage.removeItem("rb-fp");
        const t = [...fp.querySelectorAll("a")].find((x) => (x.dataset.name || x.textContent.replace(/\s\d+$/, "").trim()) === keep);
        if (t) t.focus({ preventScroll: true });
      }
    }
    const sel = root.querySelector(".tb-sort select");
    if (sel) sel.addEventListener("change", () => { go(shopHref({ ...shopQ, sort: sel.value })); });
    root.querySelectorAll(".prod").forEach(bindCard);
    if (/[?&]paid=1/.test(location.search)) {
      cart.items = []; cart.save();
      history.replaceState(null, "", location.pathname);
      const n = document.createElement("p"); n.className = "paid lead";
      n.textContent = "Thank you for your order! A confirmation is on its way to your e-mail.";
      n.insertAdjacentHTML("beforeend", ' <a href="#/legal?s=terms">Terms of sale</a> · <a href="#/legal?s=returns">Returns and complaints</a>');
      root.insertBefore(n, root.firstChild);
    }
  }
  function bindCard(el) {
    const p = prodBy(el.dataset.prod); if (!p) return;
    const st = { c: cardStart(p) || p.colors[0].n, i: 0 };
    const img = el.querySelector(".pimg img"), hov = el.querySelector(".pimg .hov"), pp = el.querySelector(".pp"), dots = el.querySelectorAll(".pdots i");
    const add = el.querySelector(".add"), qs = el.querySelector(".qsizes");
    const showImg = (i) => { st.i = hov ? i : 0; el.classList.toggle("alt", st.i === 1); dots.forEach((d, k) => d.classList.toggle("on", k === st.i)); };
    const prices = () => { const m = shopQ.size || shopQ.price ? matchVariants(p).filter((x) => x.c === st.c).map((x) => x.v) : []; return m.length ? m : colorPrices(p, st.c); };
    // jiná barva potisku = jiný produkt: karta se vymění celá (fotky, cena, sklad, košík), barva látky zůstane, když ji má
    el.querySelectorAll(".ps button").forEach((b) => b.addEventListener("click", () => {
      const n = prodBy(b.dataset.ps); if (!n || n === p) return;
      pcPick.set(pcGroup(p), n.slug); if (hasColor(n, st.c)) cardColor[n.slug] = st.c;
      const t = document.createElement("div"); cardArtist = !!el.querySelector(".pa"); t.innerHTML = prodCard(n); cardArtist = true;
      const ne = t.firstElementChild; el.replaceWith(ne); bindCard(ne);
      const f = ne.querySelector(".ps button.on"); if (f) f.focus({ preventScroll: true });
    }));
    el.querySelectorAll(".swatches:not(.ps) button").forEach((b) => b.addEventListener("click", () => {
      st.c = b.dataset.c; cardColor[p.slug] = st.c;
      const g = gallery(p, st.c);
      img.src = g.primary.src; img.alt = g.primary.alt;
      if (hov) { if (g.hover) hov.src = g.hover.src; hov.hidden = !g.hover; }
      showImg(0);
      el.querySelectorAll(".pimg-a, .pt").forEach((a) => { a.href = prodUrl(p, st.c); });
      el.querySelectorAll(".swatches:not(.ps) button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
      el.querySelector(".cname").lastChild.textContent = st.c;
      pp.innerHTML = cardPrice(prices());
      if (qs) qs.querySelectorAll("button:not(.qx)").forEach((z) => { z.disabled = vPrice(p, st.c, z.textContent) == null; });
    }));
    // dotyk: přejetí prstem listuje záběry, klepnutí otevře detail
    const pa = el.querySelector(".pimg-a"); let sx = null, swiped = false;
    pa.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; swiped = false; }, { passive: true });
    pa.addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (hov && Math.abs(dx) > 30) { swiped = true; showImg(st.i ? 0 : 1); } }, { passive: true });
    pa.addEventListener("click", (e) => { if (swiped) { e.preventDefault(); e.stopPropagation(); swiped = false; } });
    if (!add) return;
    const msg = (t) => { const l = add.dataset.l || (add.dataset.l = add.textContent); add.textContent = t; setTimeout(() => { add.textContent = l; }, 1600); };
    const closeQs = (focus) => { if (!qs) return; qs.hidden = true; add.hidden = false; add.setAttribute("aria-expanded", "false"); if (focus) add.focus(); };
    add.addEventListener("click", () => {
      if (!qs) { const r = addToCart(p, st.c, p.sizes[0], 1); msg(typeof r === "string" ? r : "Added ✓"); return; }
      qs.hidden = false; add.hidden = true; add.setAttribute("aria-expanded", "true");
      const f = qs.querySelector("button:not(:disabled):not(.qx)"); if (f) f.focus();
    });
    if (qs) {
      qs.addEventListener("keydown", (e) => { if (e.key === "Escape") closeQs(true); });
      qs.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b || b.disabled) return;
        if (b.classList.contains("qx")) return closeQs(true);
        const r = addToCart(p, st.c, b.textContent, 1);
        closeQs(true); msg(typeof r === "string" ? r : "Added ✓ · " + b.textContent);
      });
    }
  }

  // ---------- Detail produktu: #/shop/product/<slug>?c=<barva> ----------
  let specsP = null;
  const loadSpecs = () => (specsP = specsP || fetch("assets/merch/specs.json?v=22").then((r) => (r.ok ? r.json() : Promise.reject(r.status))).catch((e) => { specsP = null; throw e; }));
  let pdpShip = null, pdpBack = false, pdpSwap = false; // pdpSwap = právě se jen mění barva potisku
  const pdp = { p: null, c: null, z: null, qty: 1, i: 0, busy: false, note: "" };
  const prodColl = (p) => { const own = COLLS.filter((c) => c.products.includes(p.slug)), r = ed(p).music && ed(p).music.release; return own.find((c) => c.release === r) || own.find((c) => !c.featured) || own[0] || null; };
  pages.product = (slug, params) => {
    const p = prodBy(slug);
    const preview = params && params.get("preview") === "1";
    // nahrazený produkt (merch-editorial.js → replacedBy): starý odkaz otevře nástupce ve stejné barvě
    const next = p && !preview && prodBy(ed(p).replacedBy);
    if (next) { const c = params && params.get("c"); go("#/shop/product/" + next.slug + (c ? "?c=" + q(c) : ""), true); return ""; }
    if (!p || (!isPublished(p) && !preview)) {
      return '<div class="wrap"><header class="page-head"><span class="kicker red">Merch</span><h1 class="display h1">Not here</h1><p class="lead muted" style="margin-top:20px">This product isn\'t available any more.</p><p><a class="btn red" href="#/shop">Browse the shop</a></p></header></div>';
    }
    const want = params && params.get("c");
    SHOP_KEYS.forEach((k) => { shopQ[k] = k === "sort" ? "featured" : ""; }); // karty doporučení bez filtrů výlohy
    pdpShip = null;
    const c = startColor(p, want);
    pdp.p = p; pdp.c = c; pdp.z = p.sizes.length === 1 && c != null && vPrice(p, c, p.sizes[0]) != null ? p.sizes[0] : null; pdp.qty = 1; pdp.i = 0; pdp.busy = false;
    pdp.note = want && want !== c ? "The colour “" + want + "” isn't available" + (c ? ", showing " + c + " instead." : ".") : "";
    const e = ed(p), cl = prodColl(p), aHref = shopHref({ a: p.artist }), cHref = cl && shopHref({ a: p.artist, coll: cl.slug });
    // Cesta zpět: Merch / interpret / kolekce (alba). Ze stránky obchodu vede „Back“ na stejné místo výpisu.
    if (!pdpSwap) pdpBack = lastPage === "shop" && !!shopRet && pcSlugs(shopRet.slug).includes(p.slug);
    const back = pdpBack ? '<a class="crumb-back" href="' + esc(shopRet.hash) + '">← Back</a>' : "";
    const crumbs = '<nav class="crumbs" aria-label="Breadcrumb">' + back + '<a href="#/shop">Merch</a><span aria-hidden="true">/</span><a href="' + aHref + '">' + esc(artName(p.artist)) + "</a>" +
      (cl ? '<span aria-hidden="true">/</span><a href="' + cHref + '">' + esc(cl.title) + "</a>" : "") + "</nav>";
    const todo = preview ? '<aside class="pdp-preview"><b>Editor preview</b> · ' + (isPublished(p) ? "published" : "not published") + " · first colour: " + esc(c || "none") +
      " · colours: " + colorList(p).map((x) => esc(x.n)).join(", ") + ((e.todo || []).length ? "<ul>" + e.todo.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>" : "<p>Nothing missing.</p>") + "</aside>" : "";
    return '<div class="wrap pdp" data-pdp="' + p.slug + '">' + crumbs + todo +
      '<div class="pdp-grid"><section class="pdp-gal" aria-label="Product photos"></section>' +
      '<section class="pdp-buy" aria-label="Buy"><div class="pa"><a href="' + aHref + '">' + esc(artName(p.artist)) + "</a>" + (cl ? ' · <a href="' + cHref + '">' + esc(cl.title) + "</a>" : "") + '</div><h1 class="display pdp-h">' + esc(pcTitle(p)) + "</h1>" +
      '<div class="pdp-price" aria-live="polite"></div>' + ((e.description || p.description) ? '<p class="pdp-lead">' + esc(e.description || p.description) + "</p>" : "") +
      '<div class="pdp-opts"></div><div class="pdp-msg" role="status" aria-live="polite"></div></section></div>' +
      '<div class="pdp-info"></div>' + musicBlock(p) + relatedBlock(p) +
      '<div class="pdp-bar" hidden><div class="pb-t"><b>' + esc(pcTitle(p)) + '</b><span class="pb-p"></span></div><button type="button" class="btn red small" data-pdp="bar">Add to cart</button></div></div>';
  };
  const fmtIn = (v) => String(v).split("–").map((x) => (isFinite(x) ? Math.round(Number(x) * 4) / 4 : x)).join("–");
  const fmtCm = (v) => String(v).split("–").map((x) => (isFinite(x) ? Math.round(Number(x) * 2.54) : x)).join("–");
  function sizeTable(p, t) {
    if (!t || !t.rows || !t.rows.length) return "";
    const sizes = p.sizes.filter((z) => t.rows.some((r) => r.values[z] != null));
    if (!sizes.length) return "";
    const inch = t.unit === "inches";
    const cell = (v) => (v == null ? "–" : inch ? fmtCm(v) + '<small> cm</small><br><small class="muted">' + fmtIn(v) + "″</small>" : esc(v));
    return '<div class="tbl"><table><caption class="sr">Garment measurements' + (inch ? " in centimetres and inches" : "") + '</caption><thead><tr><th scope="col">Size</th>' + sizes.map((z) => '<th scope="col">' + esc(z) + "</th>").join("") + "</tr></thead><tbody>" +
      t.rows.map((r) => '<tr><th scope="row">' + esc(r.label) + "</th>" + sizes.map((z) => "<td>" + cell(r.values[z]) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>" +
      '<p class="muted small">' + (inch ? "Measurements of the garment laid flat, not body measurements. " : "") + esc(t.note || "") + "</p>";
  }
  function infoBlocks(p, sp) {
    const e = ed(p), pr = e.print || ((window.MERCH_EDITORIAL || {}).prints || {})[p.slug] || {};
    const care = sp ? sp.details.filter((x) => /wash|dry|iron|bleach|clean|dishwasher|microwave/i.test(x)).concat(sp.notes || []) : [];
    const details = sp ? sp.details.filter((x) => !care.includes(x)) : [];
    const blk = (id, h, body, open) => (body ? '<details class="pdp-blk" id="' + id + '"' + (open ? " open" : "") + "><summary><h2>" + h + "</h2></summary><div>" + body + "</div></details>" : "");
    const design = (e.idea ? "<p>" + esc(e.idea) + "</p>" : "") + (pr.front || pr.back ? "<dl class=\"pdp-dl\">" + (pr.front ? "<dt>Front</dt><dd>" + esc(pr.front) + "</dd>" : "") + (pr.back ? "<dt>Back</dt><dd>" + esc(pr.back) + "</dd>" : "") + "</dl>" : "");
    const det = sp ? (sp.model ? '<p class="muted small">' + esc(sp.model) + "</p>" : "") + (details.length ? "<ul>" + details.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>" : "") : '<p class="muted">Product details couldn\'t be loaded. <button type="button" class="linkish" data-specs-retry>Try again</button></p>';
    const fit = sp && sp.sizes ? sizeTable(p, sp.sizes) : "";
    const ship = "<p>Made to order: each piece is printed for you after you order, which usually takes 2–5 business days. Shipping is calculated by destination and shown in the cart before you pay.</p>" +
      '<p id="pdp-ship-est" class="muted">' + (pdpShip ? "Delivery to " + esc(countryName(cart.country)) + ": usually " + esc(pdpShip.days) + " business days after production, shipping from " + price(pdpShip.eur) + "." : "") + "</p>" +
      '<p>Damaged, misprinted or wrong item? <a href="#/contact">Contact us</a> and we\'ll replace or refund it. Please check the size table first: a wrong size can only be returned <a href="#/legal?s=returns">where the law requires it</a>.</p>' + POLICY;
    // GPSR (nařízení EU 2023/988, čl. 19): výrobce s adresou a e-mailem u každého výrobku
    const co = (window.RB_LEGAL || {}).company, safety = co ? "<p>Manufacturer: " + esc(co.name) + " (Red Box Records), " + esc(co.address) + ", " + mailLink() + "</p><p>Product: " + esc(p.title) + ", ID " + esc(p.slug) + "</p>" : "";
    return blk("pdp-design", "The Design", design, true) + blk("pdp-details", "Product Details", det, true) + blk("size-fit", "Size &amp; Fit", fit, false) +
      blk("pdp-care", "Care", care.length ? "<ul>" + care.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>" : "", false) + blk("pdp-ship", "Shipping &amp; Returns", ship, false) + blk("pdp-safety", "Product Safety", safety, false);
  }
  function musicBlock(p) {
    const m = ed(p).music; if (!m) return "";
    const r = release(m.release); if (!r) return "";
    const f = m.track && findTrack(m.track), t = f && f.r === r ? f.t : null;
    const lyr = t && t.lyrics ? lyrUrl(r, t) : r.tracks.some((x) => x.lyrics) ? lyrUrl(r) : "";
    return '<section class="section pdp-music" aria-labelledby="pdp-mh"><div class="pdp-mus"><a href="#/release/' + r.slug + '"><img loading="lazy" src="' + r.cover + '" alt="' + esc(r.title) + ' cover" width="240" height="240"></a><div>' +
      '<span class="kicker red">The music behind it</span><h2 class="display h3" id="pdp-mh">' + esc(t ? t.title : r.title) + '</h2><p class="muted">' + esc(artName(r.artist)) + (t ? " · from " + esc(r.title) : " · " + esc(r.type)) + "</p>" +
      '<div class="row">' + (t ? '<button type="button" class="btn red" data-play-track="' + t.spotify + '">Listen to the track</button>' : '<button type="button" class="btn red" data-play-release="' + r.slug + '">Listen</button>') +
      '<a class="btn" href="#/release/' + r.slug + '">Album</a>' + (lyr ? '<a class="btn" href="' + lyr + '">Read the lyrics</a>' : "") + "</div></div></div></section>";
  }
  function relatedBlock(p) {
    const seen = new Set([...pcSlugs(p.slug), ...(ed(p).styles || [])]);
    const ok = (x) => x && isListed(x) && !seen.has(x.slug) && colorList(x).length && pcSlugs(x.slug).every((s) => seen.add(s));
    const list = (ed(p).related || []).map(prodBy).filter(ok);
    const cl = prodColl(p), pool = [...(cl ? cl.products.map(prodBy) : []), ...COLLS.filter((c) => c.products.includes(p.slug)).flatMap((c) => c.products.map(prodBy)), ...P.filter((x) => x.artist === p.artist)];
    for (const x of pool) { if (list.length >= 4) break; if (ok(x)) list.push(x); }
    if (!list.length) return "";
    return '<section class="section pdp-rel" aria-labelledby="pdp-rh"><h2 class="display h3" id="pdp-rh">You may also like</h2><div class="grid shop rel">' + list.slice(0, 4).map((x) => prodCard(x)).join("") + "</div></section>";
  }
  // Vykreslí galerii a nákupní volby podle stavu pdp (volá se po každé změně)
  function drawPdp(focusSel) {
    const root = $(".pdp"); if (!root || !pdp.p) return;
    const p = pdp.p, c = pdp.c, list = colorList(p), g = c != null ? gallery(p, c) : { list: [{ src: NOIMG, alt: "Photo not available" }] };
    pdp.i = Math.min(pdp.i, g.list.length - 1);
    const m = g.list[pdp.i], many = g.list.length > 1;
    $(".pdp-gal", root).innerHTML = '<div class="pdp-main"><button type="button" class="pdp-zoom" data-pdp="zoom" aria-label="Enlarge photo ' + (pdp.i + 1) + " of " + g.list.length + '"><img src="' + m.src + '" alt="' + esc(m.alt || "") + '" width="' + (m.w || 800) + '" height="' + (m.h || 800) + '" fetchpriority="high"></button>' +
      (many ? '<button type="button" class="pdp-arr prev" data-pdp="prev" aria-label="Previous photo">‹</button><button type="button" class="pdp-arr next" data-pdp="next" aria-label="Next photo">›</button><span class="pdp-count" aria-hidden="true">' + (pdp.i + 1) + " / " + g.list.length + "</span>" : "") + "</div>" +
      (many ? '<ul class="pdp-thumbs" aria-label="Choose photo">' + g.list.map((x, k) => '<li><button type="button" data-pdp="pic" data-k="' + k + '" aria-label="Photo ' + (k + 1) + (x.role ? ": " + x.role : "") + '" aria-current="' + (k === pdp.i) + '"><img loading="lazy" src="' + x.src + '" alt="" width="120" height="120"></button></li>').join("") + "</ul>" : "");
    const exact = c != null && pdp.z != null ? vPrice(p, c, pdp.z) : null;
    const pb = $(".pdp-bar .pb-p", root); if (pb) pb.textContent = exact != null ? price(exact * pdp.qty) : c != null ? priceLabel(colorPrices(p, c)) : "";
    $(".pdp-price", root).innerHTML = exact != null ? price(exact) + (pdp.qty > 1 ? ' <small class="muted">× ' + pdp.qty + " = " + price(exact * pdp.qty) + "</small>" : "") : c != null ? priceLabel(colorPrices(p, c)) : "";
    const oneSize = p.sizes.length === 1;
    const avail = c != null && S.checkout;
    $(".pdp-opts", root).innerHTML =
      (pdp.note ? '<p class="pdp-note" role="status">' + esc(pdp.note) + "</p>" : "") +
      styleBlock(p) + printBlock(p) +
      (list.length > 1 ? '<fieldset class="pdp-f"><legend>Colour: <b>' + esc(c) + '</b></legend><div class="swatches big">' + swatchBtns(p, list, c) + "</div></fieldset>" : list.length === 1 && c && !ed(p).hideColour ? '<p class="pdp-f">Colour: <b>' + esc(c) + "</b></p>" : "") +
      (c == null ? '<p class="pdp-note">This product is currently unavailable.</p>' : "") +
      (oneSize ? (p.sizes[0] && p.sizes[0] !== "One size" ? '<p class="pdp-f">Size: <b>' + esc(p.sizes[0]) + "</b></p>" : "") :
        '<fieldset class="pdp-f" id="pdp-size"><legend>Size' + (pdp.z ? ": <b>" + esc(pdp.z) + "</b>" : "") + '</legend><div class="sizes">' + p.sizes.map((z) => { const off = c == null || vPrice(p, c, z) == null; return '<button type="button" data-z="' + esc(z) + '" aria-pressed="' + (z === pdp.z) + '"' + (off ? ' disabled title="Not available in ' + esc(c || "this colour") + '"' : "") + (z === pdp.z ? ' class="on"' : "") + ">" + esc(z) + "</button>"; }).join("") + "</div>" +
        (c != null && p.sizes.some((z) => vPrice(p, c, z) == null) ? '<p class="muted small pdp-off">' + offNote(p, c) + "</p>" : "") +
        '<a class="linkish small" href="#size-fit" data-pdp="guide">Size guide</a></fieldset>') +
      '<div class="pdp-cta"><div class="qty" role="group" aria-label="Quantity"><button type="button" data-pdp="dec" aria-label="Fewer"' + (pdp.qty <= 1 ? " disabled" : "") + '>−</button><span aria-live="polite">' + pdp.qty + '</span><button type="button" data-pdp="inc" aria-label="More"' + (pdp.qty >= 10 ? " disabled" : "") + ">+</button></div>" +
      (avail ? '<button type="button" class="btn red pdp-add" data-pdp="add"' + (pdp.busy ? " disabled" : "") + ">" + (pdp.busy ? "Adding…" : "Add to cart") + "</button>" : '<button class="btn" disabled>' + (c != null ? "Coming soon" : "Unavailable") + "</button>") + "</div>" +
      '<p class="muted small">Printed on demand for you. Shipping is calculated in the cart.</p>';
    if (focusSel) { const f = root.querySelector(focusSel); if (f) f.focus(); }
  }
  function styleBlock(p) {
    const st = (ed(p).styles || []).map(prodBy).filter((x) => x && isListed(x));
    if (st.length < 2) return "";
    return '<div class="pdp-f"><span class="lbl">Choose your style</span><div class="chips">' + st.map((x) => '<a href="' + prodUrl(x, startColor(x, pdp.c)) + '"' + (x === p ? ' class="on" aria-current="page"' : "") + ">" + esc({ unisex: "Unisex", women: "Women", kids: "Kids", acc: x.kind }[x.aud] || x.kind) + " " + esc(x.kind) + "</a>").join("") + "</div></div>";
  }
  function printBlock(p) {
    const l = pcItems(p); if (!l.length) return "";
    return '<fieldset class="pdp-f"><legend>' + esc(pcGroup(p).label) + ": <b>" + esc(l.find((x) => x.slug === p.slug).name) + '</b></legend><div class="swatches big ps">' + pcBtns(l, p.slug) + "</div></fieldset>";
  }
  // Tatáž fotka (záběr) u jiné barvy, jinak první
  function sameShot(from, to) {
    const id = (m) => m && (m.id === "mockup" ? "mockup" : m.role + (/back/i.test(m.id || "") ? "-back" : ""));
    return Math.max(0, to.findIndex((m) => id(m) === id(from)));
  }
  // Změna barvy potisku na detailu: stránka druhého produktu na stejném místě, se stejnou barvou, velikostí, počtem a záběrem
  function swapPrint(slug) {
    const n = prodBy(slug), old = { c: pdp.c, z: pdp.z, qty: pdp.qty, y: window.scrollY, shot: gallery(pdp.p, pdp.c).list[pdp.i] };
    if (!n || n === pdp.p) return;
    pcPick.set(pcGroup(n), n.slug);
    setUrl(prodUrl(n, old.c), history.state);
    pdpSwap = true; try { route(); } finally { pdpSwap = false; }
    main.classList.remove("enter");
    pdp.qty = old.qty; if (pdp.c != null) pdp.i = sameShot(old.shot, gallery(n, pdp.c).list);
    if (old.z && n.sizes.length > 1) {
      if (vPrice(n, pdp.c, old.z) != null) pdp.z = old.z;
      else pdp.note = (pdp.note ? pdp.note + " " : "") + "Size " + old.z + " isn't available here. Please choose another size.";
    }
    setPdpUrl(); drawPdp(".ps button.on"); window.scrollTo(0, old.y);
  }
  function setPdpUrl() {
    const p = pdp.p; if (!p) return;
    const keep = new URLSearchParams(H().split("?")[1] || ""); keep.delete("c");
    if (pdp.c && p.colors.length > 1) keep.set("c", pdp.c);
    const qs = keep.toString();
    setUrl("#/shop/product/" + p.slug + (qs ? "?" + qs : ""), history.state);
  }
  // Proč je velikost přeškrtnutá: výrobce ji v této barvě nedělá, nebo je zrovna mimo sklad
  function offNote(p, c) {
    const off = p.sizes.filter((z) => vPrice(p, c, z) == null), stock = off.filter((z) => stockOut(p, c, z));
    if (!stock.length) return "Crossed-out sizes aren't made in " + esc(c) + ".";
    if (stock.length === off.length) return "Crossed-out sizes are out of stock in " + esc(c) + " right now.";
    return "Crossed-out sizes are out of stock or aren't made in " + esc(c) + ".";
  }
  // Doručení a vrácení: řídí se pravidly Printfulu (výroba i doprava), vlastní text nemáme
  const POLICY = '<p class="muted small">Production and delivery are handled by Printful: <a href="https://www.printful.com/shipping" target="_blank" rel="noopener">shipping times and rates</a> · <a href="#/legal?s=returns">returns and complaints</a>.</p>';
  function pdpMsg(html) { const m = $(".pdp-msg"); if (m) m.innerHTML = html; }
  const ZOOM = 2.4;
  function lightbox(start) {
    const g = gallery(pdp.p, pdp.c).list; let i = start; const back = document.activeElement;
    const box = document.createElement("div");
    box.className = "lbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", pdp.p.title + " photos");
    const draw = () => { box.innerHTML = '<div class="lbox-in"><img src="' + g[i].src + '" alt="' + esc(g[i].alt || "") + '"></div><button type="button" class="lbox-x" aria-label="Close">✕</button>' + (g.length > 1 ? '<button type="button" class="pdp-arr prev" aria-label="Previous photo">‹</button><button type="button" class="pdp-arr next" aria-label="Next photo">›</button>' : "") + '<p class="lbox-hint">' + (i + 1) + " / " + g.length + " · click the photo to zoom, move to look around</p>"; box.classList.remove("zoomed"); };
    const close = () => { box.remove(); document.removeEventListener("keydown", key, true); document.body.classList.remove("cart-open"); if (back) back.focus(); };
    const go = (d) => { i = (i + d + g.length) % g.length; draw(); box.querySelector(".lbox-x").focus(); };
    const key = (e) => { if (e.key === "Escape") { e.stopPropagation(); close(); } else if (e.key === "ArrowLeft") go(-1); else if (e.key === "ArrowRight") go(1); else if (e.key === "Tab") { const f = [...box.querySelectorAll("button")]; const k = f.indexOf(document.activeElement); if (e.shiftKey && k <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && k === f.length - 1) { e.preventDefault(); f[0].focus(); } } };
    box.addEventListener("click", (e) => {
      if (e.target.closest(".lbox-x") || e.target === box) return close();
      if (e.target.closest(".prev")) return go(-1);
      if (e.target.closest(".next")) return go(1);
      const im = e.target.closest(".lbox-in img");
      if (im && !moved) { if (box.classList.toggle("zoomed")) { base = im.getBoundingClientRect(); pos = { x: e.clientX, y: e.clientY }; place(); } else im.style.transform = ""; }
      else if (!moved && box.classList.contains("zoomed") && e.target.closest(".lbox-in")) { box.classList.remove("zoomed"); const i2 = box.querySelector(".lbox-in img"); if (i2) i2.style.transform = ""; }
    });
    // Přiblížení: obraz se zvětší a jeho okraje dosáhnou okrajů obrazovky – myš (nebo tažení prstem) ukazuje, kam se dívat
    let moved = false, drag = null, base = null, pos = { x: 0, y: 0 };
    const place = () => {
      const im = box.querySelector(".lbox-in img"); if (!im || !base) return;
      const vw = innerWidth, vh = innerHeight, W = base.width * ZOOM, H = base.height * ZOOM;
      const fx = Math.min(1, Math.max(0, pos.x / vw)), fy = Math.min(1, Math.max(0, pos.y / vh));
      const left = W > vw ? -(W - vw) * fx : (vw - W) / 2, top = H > vh ? -(H - vh) * fy : (vh - H) / 2;
      im.style.transformOrigin = "0 0"; im.style.transform = "translate(" + (left - base.left) + "px," + (top - base.top) + "px) scale(" + ZOOM + ")";
    };
    box.addEventListener("pointerdown", (e) => { moved = false; if (e.pointerType !== "mouse" && box.classList.contains("zoomed")) drag = { x: e.clientX, y: e.clientY, p: { ...pos } }; });
    box.addEventListener("pointermove", (e) => {
      if (!box.classList.contains("zoomed")) return;
      if (e.pointerType === "mouse") { pos = { x: e.clientX, y: e.clientY }; return place(); }
      if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      pos = { x: drag.p.x - dx * 1.5, y: drag.p.y - dy * 1.5 }; place();
    });
    box.addEventListener("pointerup", () => { drag = null; });
    draw(); document.body.appendChild(box); document.body.classList.add("cart-open");
    document.addEventListener("keydown", key, true); box.querySelector(".lbox-x").focus();
  }
  // Jediná cesta do košíku (karta i detail): ověří kombinaci a počet, nic nezamění
  function addToCart(p, c, z, qty) {
    if (vPrice(p, c, z) == null) return "This combination isn't available.";
    const room = 20 - cartCount();
    if (room <= 0) return "Your cart is full (20 items max).";
    const ex = cart.items.find((i) => i.slug === p.slug && i.color === c && i.size === z);
    const n = Math.min(qty, room, 10 - (ex ? ex.qty : 0));
    if (n <= 0) return "You already have 10 of these in your cart.";
    if (ex) ex.qty += n; else cart.items.push({ slug: p.slug, color: c, size: z, qty: n });
    cart.save(); cartUi();
    const cb = $("#cart-btn"); if (cb && cb.animate) cb.animate([{ transform: "scale(1.25)" }, { transform: "none" }], 300);
    return n;
  }
  function bindPdp() {
    const root = $(".pdp"); if (!root) return;
    const p = pdp.p;
    drawPdp();
    const info = $(".pdp-info", root);
    const fill = () => loadSpecs().then((all) => { if (pdp.p === p && document.contains(info)) info.innerHTML = infoBlocks(p, all[p.slug] || { details: [], notes: [] }); })
      .catch(() => { if (pdp.p === p && document.contains(info)) info.innerHTML = infoBlocks(p, null); });
    fill();
    info.addEventListener("click", (e) => { if (e.target.closest("[data-specs-retry]")) fill(); });
    root.querySelectorAll(".pdp-rel .prod").forEach(bindCard);
    // odhad doručení do země košíku (stejný výpočet jako v košíku, Printful)
    const c0 = pdp.c, z0 = p.sizes.find((z) => vPrice(p, c0, z) != null);
    if (c0 != null && z0) fetch("/api/shipping", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ items: [{ slug: p.slug, color: c0, size: z0, qty: 1 }], country: cart.country }) })
      .then((r) => (r.ok ? r.json() : null)).then((d) => { pdpShip = d && d.days ? d : null; const el = $("#pdp-ship-est"); if (el && pdpShip) el.textContent = "Delivery to " + countryName(cart.country) + ": usually " + pdpShip.days + " business days after production, shipping from " + price(pdpShip.eur) + "."; }).catch(() => {});
    // mobil: spodní lišta s cenou, když hlavní tlačítko odjede nahoru (nikdy nepřekryje volby – zmizí, jakmile jsou na očích)
    const bar = $(".pdp-bar", root);
    if (bar && "IntersectionObserver" in window) {
      let seen = true; const io = new IntersectionObserver((en) => { en.forEach((x) => { seen = x.isIntersecting || x.boundingClientRect.top > 0; }); bar.hidden = seen || !S.checkout || pdp.c == null; document.body.classList.toggle("has-bar", !bar.hidden); }, { threshold: 0 });
      const watch = () => { const t = $(".pdp-opts", root); if (t) io.observe(t); };
      watch();
      const stop = () => { io.disconnect(); document.body.classList.remove("has-bar"); window.removeEventListener("rb:route", stop); }; window.addEventListener("rb:route", stop);
    }
    root.addEventListener("click", (e) => {
      const ps = e.target.closest(".pdp-opts .ps button"); if (ps) return swapPrint(ps.dataset.ps);
      const sw = e.target.closest(".pdp-opts .swatches button");
      if (sw) {
        const c = sw.dataset.c; if (c === pdp.c) return;
        pdp.i = sameShot(gallery(p, pdp.c).list[pdp.i], gallery(p, c).list); pdp.c = c; pdp.note = "";
        if (pdp.z != null && vPrice(p, c, pdp.z) == null) { pdp.note = "Size " + pdp.z + " isn't available in " + c + ". Please choose another size."; pdp.z = null; }
        if (p.sizes.length === 1) pdp.z = vPrice(p, c, p.sizes[0]) != null ? p.sizes[0] : null;
        setPdpUrl(); pdpMsg(""); drawPdp('.swatches button[data-c="' + CSS.escape(c) + '"]'); return;
      }
      const sz = e.target.closest(".pdp-opts .sizes button");
      if (sz && !sz.disabled) { pdp.z = sz.dataset.z; pdp.note = ""; pdpMsg(""); drawPdp('.sizes button[data-z="' + CSS.escape(pdp.z) + '"]'); return; }
      const b = e.target.closest("[data-pdp]"); if (!b) return;
      const a = b.dataset.pdp, n = gallery(p, pdp.c).list.length;
      if (a === "prev" || a === "next") { pdp.i = (pdp.i + (a === "next" ? 1 : -1) + n) % n; drawPdp(".pdp-arr." + a); }
      else if (a === "pic") { pdp.i = Number(b.dataset.k); drawPdp('.pdp-thumbs [data-k="' + pdp.i + '"]'); }
      else if (a === "zoom") lightbox(pdp.i);
      else if (a === "bar") { const t = $(".pdp-add") || $(".pdp-opts"); if (pdp.z == null) { const f = $("#pdp-size"); if (f) { f.scrollIntoView({ behavior: "smooth", block: "center" }); f.classList.add("need"); pdpMsg('<span class="err">Choose a size first.</span>'); const fb = f.querySelector("button:not(:disabled)"); if (fb) fb.focus({ preventScroll: true }); } } else if (t) { t.scrollIntoView({ behavior: "smooth", block: "center" }); t.click(); } }
      else if (a === "guide") { e.preventDefault(); const d = $("#size-fit"); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); d.querySelector("summary").focus({ preventScroll: true }); } }
      else if (a === "inc" || a === "dec") { pdp.qty = Math.max(1, Math.min(10, pdp.qty + (a === "inc" ? 1 : -1))); drawPdp('[data-pdp="' + a + '"]'); }
      else if (a === "add") {
        if (pdp.busy) return;
        if (pdp.z == null) { pdp.note = ""; drawPdp(".sizes button:not(:disabled)"); pdpMsg('<span class="err">Choose a size first.</span>'); const f = $("#pdp-size"); if (f) f.classList.add("need"); return; }
        // dvojklik ani rychlé opakované klepnutí nepřidá druhý kus
        pdp.busy = true; b.disabled = true; b.textContent = "Adding…";
        const res = addToCart(p, pdp.c, pdp.z, pdp.qty);
        setTimeout(() => { pdp.busy = false; const x = $(".pdp-add"); if (x) { x.disabled = false; x.textContent = "Add to cart"; } }, 800);
        if (typeof res === "string") { pdpMsg('<span class="err">' + esc(res) + "</span>"); return; }
        const g = gallery(p, pdp.c);
        pdpMsg('<div class="pdp-ok"><img src="' + g.primary.src + '" alt=""><div><b>Added to cart</b><br>' + esc(p.title) + "<br><span class=\"muted\">" + esc([pdp.c, pdp.z].filter((x) => x && x !== "One size").join(" / ")) + " · " + res + " × " + price(vPrice(p, pdp.c, pdp.z)) + '</span><div class="row"><button type="button" class="btn small red" data-open-cart>View cart</button><a class="btn small" href="#/shop">Continue shopping</a></div></div></div>');
      }
    });
    root.addEventListener("click", (e) => { if (e.target.closest("[data-open-cart]")) openCart(true); });
    // dotyk: přejetí po hlavní fotce listuje
    let sx = null;
    root.addEventListener("touchstart", (e) => { if (e.target.closest(".pdp-main")) sx = e.touches[0].clientX; }, { passive: true });
    root.addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; const n = gallery(p, pdp.c).list.length; if (Math.abs(dx) > 40 && n > 1) { pdp.i = (pdp.i + (dx < 0 ? 1 : -1) + n) % n; drawPdp(); } });
  }

  // Košík: localStorage, doprava se počítá na serveru podle země (Printful), platba přes Stripe Checkout
  // Stejný seznam jako worker/catalog.js SHIP_COUNTRIES (celý svět), v nabídce seřazený podle názvu.
  const SHIP = ["AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AR", "AT", "AU", "AW", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BM", "BN", "BO", "BR", "BS", "BT", "BW", "BZ", "CA", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CV", "CW", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FK", "FO", "FR", "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GT", "GW", "GY", "HK", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IM", "IN", "IQ", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MK", "ML", "MM", "MN", "MO", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PY", "QA", "RE", "RO", "RS", "RW", "SA", "SB", "SC", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "ST", "SV", "SX", "SZ", "TC", "TD", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VN", "VU", "WF", "WS", "XK", "YE", "YT", "ZA", "ZM", "ZW"];
  const cart = {
    items: (() => { try { return JSON.parse(localStorage.getItem("rb-cart")) || []; } catch { return []; } })(),
    country: localStorage.getItem("rb-country") || "CZ",
    ship: null,
    save() { localStorage.setItem("rb-cart", JSON.stringify(this.items)); localStorage.setItem("rb-country", this.country); },
  };
  // Položky, které už nejde koupit, košík odebere a řekne to zákazníkovi (nic nezamění za jinou variantu)
  cart.notice = [];
  function cartSweep() {
    const keep = [];
    for (const i of cart.items) {
      const p = P.find((x) => x.slug === i.slug);
      if (p && vPrice(p, i.color, i.size) != null) { keep.push(i); continue; }
      const what = (p ? p.title : "An item") + ([i.color, i.size].filter((x) => x && x !== "One size").length ? " (" + [i.color, i.size].filter((x) => x && x !== "One size").join(" / ") + ")" : "");
      cart.notice.push(what + (p && p.prices[i.color + "|" + i.size] != null ? " is out of stock right now" : " is no longer available") + " and was removed from your cart.");
    }
    if (keep.length !== cart.items.length) { cart.items = keep; cart.save(); }
  }
  cartSweep();
  // Stav skladu dorazil: přepočítat výběry a košík; když dorazil pozdě, jen košík (stránka se nepřekresluje pod rukama)
  function stockApplied() {
    COLLS = buildColls();
    const ms = $(".merch-sec .merch-soon"); if (ms) { const t = document.createElement("div"); t.innerHTML = sectionMerch(); const n = t.querySelector(".merch-soon"); if (n) ms.replaceWith(n); }
    const n = cart.items.length;
    cartSweep();
    if (n !== cart.items.length && $("#cart-btn")) cartUi();
  }
  const countryName = (() => { try { const d = new Intl.DisplayNames(["en"], { type: "region" }); return (c) => d.of(c); } catch { return (c) => c; } })();
  const cartCount = () => cart.items.reduce((t, i) => t + i.qty, 0);
  const lineInfo = (i) => { const p = P.find((x) => x.slug === i.slug); const c = p.colors.find((x) => x.n === i.color) || p.colors[0]; return { p, img: c.img, unit: p.prices[i.color + "|" + i.size] }; };
  const cartSub = () => cart.items.reduce((t, i) => t + lineInfo(i).unit * i.qty, 0);
  function cartUi() {
    let btn = $("#cart-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "cart-btn"; btn.className = "cart-btn"; btn.type = "button";
      btn.addEventListener("click", () => openCart(true));
      $(".top").insertBefore(btn, $(".burger"));
      const d = document.createElement("aside");
      d.id = "cart"; d.className = "cart"; d.hidden = true; d.setAttribute("aria-label", "Cart");
      document.body.appendChild(d);
      d.addEventListener("click", cartClick);
      d.addEventListener("change", (e) => { if (e.target.name === "country") { cart.country = e.target.value; cart.save(); quote(); } });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !d.hidden) openCart(false); });
    }
    const n = cartCount();
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1 13H7z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 9V6a3 3 0 0 1 6 0v3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span>' + n + "</span>";
    btn.setAttribute("aria-label", "Cart, " + n + (n === 1 ? " item" : " items"));
    btn.hidden = !n && !H().startsWith("#/shop") && !H().startsWith("#/merch");
    if (!$("#cart").hidden) drawCart();
  }
  function drawCart() {
    const d = $("#cart"), sub = cartSub();
    const ship = cart.ship;
    d.innerHTML = '<div class="cart-in"><div class="cart-hd"><h2 class="display">Cart</h2><button type="button" class="x" data-c="close" aria-label="Close cart">✕</button></div>' +
      (cart.notice.length ? '<div class="cart-notice" role="status">' + cart.notice.map((t) => "<p>" + esc(t) + "</p>").join("") + "</div>" : "") +
      (cart.items.length ? '<ul class="cart-list">' + cart.items.map((i, k) => {
        const L = lineInfo(i);
        return '<li><img src="' + L.img + '" alt=""><div><div class="ct">' + esc(L.p.title) + '</div><div class="cv">' + esc([i.color, i.size].filter((x) => x && x !== "One size").join(" / ")) + '</div>' +
          '<div class="cq"><button type="button" data-c="dec" data-k="' + k + '" aria-label="Fewer">−</button><span>' + i.qty + '</span><button type="button" data-c="inc" data-k="' + k + '" aria-label="More">+</button><button type="button" class="rm" data-c="rm" data-k="' + k + '">Remove</button></div></div><div class="cp">' + price(L.unit * i.qty) + "</div></li>";
      }).join("") + "</ul>" +
      '<label class="cart-country">Ship to<select name="country">' + SHIP.slice().sort((x, y) => countryName(x).localeCompare(countryName(y))).map((c) => '<option value="' + c + '"' + (c === cart.country ? " selected" : "") + ">" + esc(countryName(c)) + "</option>").join("") + "</select></label>" +
      '<dl class="cart-sum"><dt>Subtotal</dt><dd>' + price(sub) + "</dd><dt>Shipping" + (ship && ship.days ? " <small>(" + ship.days + " days after production)</small>" : "") + "</dt><dd>" + (ship ? (ship.err ? "unavailable" : price(ship.eur)) : "…") + '</dd><dt class="tot">Total</dt><dd class="tot">' + (ship && !ship.err ? price(sub + ship.eur) : "…") + "</dd></dl>" +
      '<button type="button" class="btn red pay" data-c="pay"' + (ship && !ship.err ? "" : " disabled") + ">Checkout</button>" +
      '<p class="cart-note muted">By paying you accept our <a href="#/legal?s=terms">terms of sale</a>. Consumers in the EU, EEA and UK can <a href="#/legal?s=returns">withdraw within 14 days</a> of delivery and pay the return shipping. <a href="#/legal?s=privacy">Personal data</a></p>' +
      '<p class="cart-note muted">Each item is printed on demand just for you, which usually takes 2–5 business days. You pay securely with Stripe.</p>' + POLICY
      : '<p class="muted">Your cart is empty.</p><a class="btn" href="#/shop" data-c="close">Browse merch</a>') + "</div>";
  }
  let quoteSeq = 0;
  async function quote() {
    cart.ship = null;
    if (!$("#cart").hidden) drawCart();
    if (!cart.items.length) return;
    const seq = ++quoteSeq;
    let r;
    try {
      const res = await fetch("/api/shipping", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ items: cart.items, country: cart.country }) });
      r = res.ok ? await res.json() : { err: 1 };
    } catch { r = { err: 1 }; }
    if (seq !== quoteSeq) return;
    cart.ship = r;
    if (!$("#cart").hidden) drawCart();
  }
  function openCart(on) {
    const d = $("#cart");
    d.hidden = !on;
    if (!on) cart.notice = [];
    document.body.classList.toggle("cart-open", on);
    if (on) { drawCart(); quote(); const x = d.querySelector(".x"); if (x) x.focus(); }
  }
  async function cartClick(e) {
    if (e.target === $("#cart")) return openCart(false);
    const b = e.target.closest("[data-c]");
    if (!b) return;
    const c = b.dataset.c, k = Number(b.dataset.k);
    if (c === "close") return openCart(false);
    if (c === "inc" && cartCount() < 20) cart.items[k].qty = Math.min(10, cart.items[k].qty + 1);
    if (c === "dec") { cart.items[k].qty--; if (!cart.items[k].qty) cart.items.splice(k, 1); }
    if (c === "rm") cart.items.splice(k, 1);
    if (c === "pay") {
      b.disabled = true; b.textContent = "…";
      try {
        const r = await fetch("/api/checkout", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ items: cart.items, country: cart.country }) });
        const d = await r.json();
        if (d.url) { location.href = d.url; return; }
        // těsně před platbou se ukázalo, že něco není skladem: odebrat, říct proč, zákazník zaplatí znovu sám
        if (r.status === 409 && Array.isArray(d.items) && d.items.length) {
          d.items.forEach((x) => OUT.add(x.slug + "|" + x.color + "|" + x.size));
          cartSweep(); cart.save(); cartUi(); drawCart(); quote();
          return;
        }
        throw new Error(d.error);
      } catch {
        b.textContent = "Payment not available, try again later";
        setTimeout(() => { b.textContent = "Checkout"; b.disabled = false; }, 3000);
      }
      return;
    }
    cart.save(); cartUi(); quote();
  }

  // Odkazy (dřív samostatná stránka Links) jsou teď součástí Contact
  const linkCards = () => {
    const lc = (name, img, href, soc) => {
      const items = Object.entries(soc).filter(([, v]) => v);
      if (!items.length) return "";
      return '<div class="lcard"><a class="hd" href="' + href + '">' + (img ? '<img src="' + img + '" alt="">' : '<span class="brand-box" style="width:56px;height:56px"></span>') +
        '<span class="display">' + esc(name) + "</span></a><ul>" +
        items.map(([k, v]) => '<li><a href="' + esc(v) + '" target="_blank" rel="noopener">' + (SOCIAL_NAMES[k] || k) + "<span>↗</span></a></li>").join("") + "</ul></div>";
    };
    return lc("Red Box Records", "", "#/", S.socials) + A.map((a) => lc(a.name, a.avatar, "#/artist/" + a.slug, a.socials)).join("");
  };

  // ---------- Contact (+ About Us: obsah v js/about.js) ----------
  pages.contact = () => {
    const B = window.ABOUT || {};
    const arrow = (l) => '<a class="ab-link" href="' + l.href + '">' + esc(l.label) + ' <span aria-hidden="true">→</span></a>';
    const paras = (arr, cls) => arr.map((t) => "<p" + (cls ? ' class="' + cls + '"' : "") + ">" + esc(t) + "</p>").join("");
    const people = (B.people || []).map((m, i) =>
      '<article class="ab-person" id="ab-p' + i + '" data-reveal><figure class="ab-photo"><img loading="lazy" src="' + m.photo + '" alt="' + esc(m.name) + ' in the studio"></figure>' +
      '<div class="ab-bio"><p class="ab-role">' + esc(m.role) + '</p><h3 class="display">' + esc(m.name) + "</h3>" + (m.place ? '<p class="ab-place">' + esc(m.place) + "</p>" : "") + paras(m.text) +
      '<p class="ab-kick">' + esc(m.kicker) + "</p>" + arrow(m.link) + "</div></article>").join("");
    const L = B.limits, M = B.rbm;
    const about = !B.hero ? "" : '<div class="ab">' +
      '<section class="ab-intro" id="about"><div class="wrap" data-reveal><span class="kicker red">' + esc(B.hero.kicker) + '</span><h2 class="display ab-h1">' + B.hero.lines.map((t, i, a) => "<span" + (i === a.length - 1 ? ' class="ab-red"' : "") + ">" + esc(t) + "</span>").join(" ") + "</h2>" +
      paras(B.hero.lead, "lead") + "</div></section>" +
      '<section class="section ab-team" id="ab-team"><div class="wrap"><div class="ab-head" data-reveal><span class="kicker red">' + esc(B.team.kicker) + '</span><h2 class="display h2">' + esc(B.team.title) + '</h2><p class="lead">' + esc(B.team.lead) + "</p></div>" +
      '<div class="ab-people">' + people + "</div></div></section>" +
      '<section class="section ab-rbm"><div class="wrap ab-two" data-reveal><div><span class="kicker red">' + esc(M.kicker) + '</span><h2 class="display ab-h2">' + esc(M.title) + "</h2></div>" +
      '<div>' + paras(M.text, "lead") + arrow(M.link) + "</div></div></section>" +
      '<section class="ab-limits"><div class="wrap" data-reveal><span class="kicker">' + esc(L.kicker) + '</span><h2 class="display ab-lim-h">' + esc(L.title) + '</h2><div class="ab-lines">' + L.lines.map((t) => "<p>" + esc(t) + "</p>").join("") + "</div>" +
      '<div class="ab-cols">' + L.cols.map((c) => "<div><h3>" + esc(c.h) + "</h3><p>" + esc(c.t) + "</p></div>").join("") + "</div>" +
      '<div class="ab-q">' + L.questions.map((t) => '<p class="display">' + esc(t) + "</p>").join("") + "</div></div></section></div>";
    return '<div class="wrap"><header class="page-head"><span class="kicker red">Get in touch</span><h1 class="display h1">Contact</h1></header>' +
    '<div class="two"><div><span class="kicker" style="display:block;margin-bottom:18px">Collaboration request</span>' +
    '<form class="form" id="cform"><div class="row2"><label>Name<input name="name" required autocomplete="name"></label><label>E-mail<input name="email" type="email" required autocomplete="email"></label></div>' +
    '<label>Topic<select name="topic"><option>Collaboration</option><option>Production &amp; songwriting</option><option>Remastering</option><option>Demo submission</option><option>Press</option><option>Other</option></select></label>' +
    '<label>Link (demo, profile…)<input name="link" type="url" placeholder="https://"></label>' +
    '<label>Message<textarea name="message" required></textarea></label>' +
    trap() + '<div class="form-send"><button class="btn red" type="submit">Send</button><p class="form-note">We use your details only to answer you. <a href="#/legal?s=privacy">How we handle data</a></p></div><div id="cmsg" role="status"></div></form></div>' +
    '<aside><span class="kicker" style="display:block;margin-bottom:18px">E-mail</span><div class="mail-row">' + mailLink("big-mail") + copyBtn() + "</div>" +
    '<div class="facts" style="margin-top:40px"><dl><div class="f"><dt>Who we are</dt><dd>' + esc(S.tagline) + '</dd></div><div class="f"><dt>What we do</dt><dd>' + esc(S.services) + "</dd></div></dl></div>" +
    (about ? '<a class="ab-link ab-meet" href="#/contact/about" data-jump="ab-team">Meet the people behind Red Box <span aria-hidden="true">→</span></a>' : "") + "</aside></div></div>" +
    about +
    '<div class="wrap"><section class="section" id="links"><div class="sec-head"><h2 class="display h2">Follow us</h2></div>' +
    '<div class="links-grid">' + linkCards() + "</div></section></div>" +
    (B.studio ? '<figure class="ab-end"><img loading="lazy" src="' + esc(B.studio) + '" alt="The Red Box team during an evening recording session in the studio"></figure>' : "");
  };

  // Fotky týmu: černobílé, barva když je fotka uprostřed obrazovky (stejně na mobilu i počítači) nebo pod myší
  const photoObs = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("lit", e.isIntersecting)), { rootMargin: "-30% 0px -30% 0px" }) : null;

  // ---------- Právní informace (texty v js/legal.js) ----------
  pages.legal = () => RB_LEGAL.page(mailLink());

  // ---------- Odstoupení od smlouvy ----------
  // § 1830a občanského zákoníku (od 1. 1. 2027): údaje -> zvláštní potvrzení -> doklad s obsahem a časem odeslání
  pages.withdraw = () => '<div class="wrap withdraw"><header class="page-head"><h1 class="display h2">Withdraw from contract</h1></header>' +
    '<form class="form" id="wform"><div class="row2"><label>Name<input name="name" required maxlength="120" autocomplete="name"></label><label>E-mail for confirmation<input name="email" type="email" required maxlength="200" autocomplete="email"></label></div>' +
    '<label>Order number or date<input name="order" required maxlength="200"></label><label>Items (empty = the whole order)<input name="items" maxlength="1000"></label>' +
    trap() + '<div class="form-send"><button class="btn red" type="submit">Continue</button><p class="form-note"><a href="#/legal?s=returns">How returns and refunds work</a></p></div></form><div id="wbox" class="wbox" role="status" tabindex="-1"></div></div>';
  function bindWithdraw() {
    const f = $("#wform"), box = $("#wbox"), OK = "Confirm withdrawal from contract";
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      const row = (k, v) => "<dt>" + k + "</dt><dd>" + esc(v) + "</dd>";
      f.hidden = true;
      box.innerHTML = '<h2 class="display h3">Check your statement</h2><p>I withdraw from the contract of sale.</p><dl>' + row("Name", d.name) + row("E-mail", d.email) + row("Order", d.order) + (d.items ? row("Items", d.items) : "") + '</dl><div class="wbtn"><button type="button" class="btn red" data-w="ok">' + OK + '</button><button type="button" class="btn" data-w="back">Edit</button></div><p class="werr"></p>';
      box.focus();
      $("[data-w=back]", box).onclick = () => { box.innerHTML = ""; f.hidden = false; };
      $("[data-w=ok]", box).onclick = async (ev) => {
        const b = ev.target; b.disabled = true; b.textContent = "Sending…";
        try {
          const r = await fetch("/api/withdraw", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) });
          const x = await r.json();
          if (!r.ok || !x.text) throw new Error(x.error);
          box.innerHTML = '<h2 class="display h3">Your withdrawal has been received.</h2><p>Save this confirmation. We will also confirm it by e-mail and send you the return address. Please do not send the goods before that.</p><pre>' + esc(x.text) + '</pre><a class="btn" download="withdrawal-' + esc(x.sentAt.slice(0, 10)) + '.txt" href="data:text/plain;charset=utf-8,' + encodeURIComponent(x.text) + '">Save confirmation</a>';
          box.focus();
        } catch (_) { b.disabled = false; b.textContent = OK; $(".werr", box).innerHTML = "It could not be sent. Please try again or write to " + mailLink(); }
      };
    });
  }

  pages.notfound = () => '<div class="wrap"><header class="page-head"><span class="kicker red">404</span><h1 class="display h1">Lost in the mix</h1><p style="margin-top:24px"><a class="btn" href="#/">Back home</a></p></header></div>';

  // ---------- patička ----------
  $("#foot").innerHTML = '<div class="wrap"><div class="big" aria-label="Red Box Records"><i></i>RED BOX<small>records</small></div><p class="claim">' + esc(S.claim.replace(/\.$/, "")) + '</p><div class="cols">' +
    '<div><p class="lead" style="font-size:18px">' + esc(S.tagline) + "<br>" + esc(S.services) + "</p></div>" +
    '<div><h4>Explore</h4><ul><li><a href="#/">Home</a></li><li><a href="#/releases">Releases</a></li><li><a href="#/artists">Artists</a></li><li><a href="#/lyrics">Lyrics</a></li><li><a href="#/news">News</a></li></ul></div>' +
    '<div><h4>Artists</h4><ul>' + A.map((a) => '<li><a href="#/artist/' + a.slug + '">' + esc(a.name) + "</a></li>").join("") + "</ul></div>" +
    '<div><h4>Label</h4><ul><li><a href="#/contact/about">About Us</a></li><li><a href="#/shop">Merch shop</a></li><li><a href="#/contact">Contact</a></li></ul></div></div>' +
    '<div class="legal" id="foot-legal"></div></div>';
  // drobný řádek dole: právní stránka (firma, cookies) a odstoupení od smlouvy (§ 1830a občanského zákoníku)
  $("#foot-legal").innerHTML = "<span>© " + new Date().getFullYear() + ' Red Box Records</span><nav aria-label="Legal"><a href="#/legal">Legal</a><a class="btn small" href="#/withdraw">Withdraw from contract</a></nav>';

  // ---------- souhlas s měřením (Google Analytics se bez něj vůbec nenačte, viz index.html) ----------
  function consentBar() {
    if ($("#consent") || !window.RB_CONSENT) return;
    const cs = document.documentElement.lang === "cs", d = document.createElement("section");
    d.id = "consent"; d.className = "consent"; d.lang = cs ? "cs" : "en"; d.setAttribute("aria-label", "Cookies");
    d.innerHTML = "<p>" + (cs ? "Můžeme měřit návštěvnost pomocí cookies Google Analytics? Web funguje i bez nich." : "May we measure visits with Google Analytics cookies? The site works without them.") + ' <a href="#/legal?s=cookies">' + (cs ? "Více" : "More") + '</a></p><div><button type="button" class="btn small" data-consent="no">' + (cs ? "Odmítnout" : "Decline") + '</button><button type="button" class="btn small" data-consent="yes">' + (cs ? "Povolit" : "Allow") + "</button></div>";
    document.body.appendChild(d);
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-consent-open]")) return consentBar();
    const b = e.target.closest("[data-consent]"); if (!b) return;
    $("#consent").remove();
    const had = !!window.gtag;
    RB_CONSENT.set(b.dataset.consent === "yes");
    if (b.dataset.consent === "yes") { if (!had && window.gtag) gtag("event", "page_view", { page_location: location.origin + toUrl(H()), page_title: document.title }); }
    else if (had) location.reload(); // už načtené měření zastaví jen nové načtení stránky
  });

  // ---------- šipka nahoru ----------
  const toTop = document.createElement("button");
  toTop.className = "to-top"; toTop.type = "button"; toTop.setAttribute("aria-label", "Back to top"); toTop.textContent = "↑";
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(toTop);
  window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > ($(".song.solo") ? 350 : 900)), { passive: true });
  // „/“ skočí do hledání textů, Esc ho vymaže
  document.addEventListener("keydown", (e) => {
    const qi = $("#lyrQ"); if (!qi) return;
    if (e.key === "/" && document.activeElement !== qi && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); qi.focus(); }
    if (e.key === "Escape" && document.activeElement === qi) { qi.value = ""; qi.dispatchEvent(new Event("input")); }
  });

  // ---------- odhalení při scrollu, hlavička přes hero ----------
  const revealObs = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); } }), { threshold: 0.15 }) : null;
  const top = $("#top");
  const onScroll = () => top.classList.toggle("solid", window.scrollY > 40 || !document.body.matches(".is-home,.is-cz"));
  window.addEventListener("scroll", onScroll, { passive: true });

  // ---------- router ----------
  let lastPage = null, lastFrom = null;
  // titulky jsou v js/titles.js, stejné používá i server (worker/seo.js)
  function pageTitle(name, id, sub, params, lang) {
    const T = window.RB_TITLES; if (!T) return "Red Box Records"; // staré náhledy designu titles.js nenačítají
    const r = name === "release" ? release(id) : name === "lyrics" && id === "album" ? release(sub) : null, a = r ? artist(r.artist) : name === "artist" ? artist(id) : null;
    if (name === "release") return r ? T.release(r, a, lang) : T.notfound();
    if (name === "artist") return a ? T.artist(a) : T.notfound();
    if (name === "releases") return T.releases(artist(params.get("artist") || ""), params.get("type") || "all");
    if (name === "lyrics") {
      if (id !== "album") return T.lyrics();
      if (!r) return T.notfound();
      const t = r.tracks.find((x) => x.lyrics && x.spotify === params.get("t"));
      return t ? T.song(t, r, a) : T.lyricsAlbum(r, a);
    }
    if (name === "post") { const n = newsItems().find((x) => x.slug === id); return n ? T.post(n) : T.notfound(); }
    if (name === "contact") return id === "about" ? T.about() : T.contact();
    if (name === "cz") return T.cz(window.CZ);
    if (name === "mezi") return sub && !meziBy(sub) ? T.notfound() : T.mezi(meziBy(sub));
    if (name === "product") return pdp.p && pdp.p.slug === sub ? T.product(pdp.p.title, artName(pdp.p.artist)) : T.product();
    return T[name] ? T[name]() : T.notfound();
  }
  function route() {
    const raw = H().replace(/^#\/?/, "");
    const [path, qs] = raw.split("?");
    const params = new URLSearchParams(qs || "");
    let [p, id, sub] = path.split("/"), lang = "en";
    // /cs/release/x = český detail české desky; samotné /cs vede na českou stránku
    if (p === "cs") {
      if (!id) { go("#/cz", true); return; }
      const r = id === "release" && release(sub);
      [p, id, sub] = r && isCz(r) && r.cs ? ["release", sub] : ["-"]; lang = "cs";
    }
    if (p === "links") { go("#/contact", true); return; }
    if (p === "about" || p === "team") { go("#/contact/about", true); return; }
    window.dispatchEvent(new Event("rb:route"));
    const map = { "": ["home"], releases: ["releases"], release: ["release", id], artists: ["artists"], artist: ["artist", id], news: [id ? "post" : "news", id], lyrics: ["lyrics", id], shop: id === "product" ? ["product", sub] : ["shop"], merch: ["shop"], contact: ["contact"], legal: [id ? "notfound" : "legal"], withdraw: [id ? "notfound" : "withdraw"], cz: id === "mezi-radky" ? ["mezi", sub] : ["cz"] };
    const [name, arg] = map[p] || ["notfound"];
    if (!stockReady && ["shop", "product", "release", "artist"].includes(name)) { stockWait.then(route); return; }
    clearInterval(heroTimer); document.onkeydown = null;
    document.body.classList.toggle("is-home", name === "home");
    document.body.classList.toggle("is-cz", name === "cz");
    keepSide();
    main.innerHTML = pages[name](arg, params, sub, lang);
    if (!main.innerHTML) return;
    main.classList.remove("enter"); void main.offsetWidth; main.classList.add("enter");
    const navKey = { release: "releases", artist: "artists", post: "home", news: "home", product: "shop", mezi: "cz" }[name] || name;
    document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("on", a.dataset.nav === navKey));
    document.title = pageTitle(name, id, sub, params, lang);
    // jazyk stránky stejně jako v HTML ze serveru: česká stránka, český detail desky a české texty
    document.documentElement.lang = name === "cz" || name === "mezi" || (name === "release" && lang === "cs") || (name === "lyrics" && id === "album" && isCz(release(sub))) ? "cs" : "en";
    // canonical z HTML platí jen pro první načtenou stránku; po přechodu by „Sdílet“ v mobilu poslalo starou adresu
    if (lastPage) document.querySelectorAll('link[rel="canonical"],link[rel="alternate"][hreflang]').forEach((c) => c.remove());
    // Google Analytics: zobrazení stránky s čistou adresou (/release/x místo #/release/x), aby šly podstránky v přehledech od sebe
    if (window.gtag) gtag("event", "page_view", { page_location: location.origin + toUrl(raw), page_title: document.title });
    // Odkaz s ?parametry drží pozici jen při filtrování na stejné stránce (chipy); příchod z jiné stránky začíná nahoře u nadpisu
    if (!qs || name !== lastPage || name === "home" || name === "product" || (name === "lyrics" && params.get("t"))) window.scrollTo({ top: 0, behavior: name === "lyrics" ? "instant" : "auto" }); // mezi písněmi hned nahoru, bez plynulého posunu
    lastFrom = lastPage; lastPage = name;
    if (name === "contact" && id) { const el = document.getElementById(id === "about" ? "about" : "ab-team"); if (el) el.scrollIntoView({ block: "start" }); }
    if (photoObs) document.querySelectorAll(".ab-photo").forEach((el) => photoObs.observe(el));
    closeNav(); markPlaying(); bind(); onScroll();
    if (name === "lyrics") bindLyrics(params);
    if (name === "cz") bindCz();
    if (name === "cz" && params.has("napsat")) { const k = $("#cz-kontakt"); if (k) k.scrollIntoView({ behavior: "instant" }); const s = $("#czform select"); if (s) s.value = "Ohlas na článek"; }
    if (name === "withdraw") bindWithdraw();
    if (name === "legal" && params.get("s")) { const el = document.getElementById("l-" + params.get("s")); if (el) el.scrollIntoView({ behavior: "instant", block: "start" }); }
    if (name === "mezi") bindMezi();
    if (name === "product") bindPdp();
    if (name === "shop") bindShop();
    if (name === "release" || name === "artist") document.querySelectorAll(".merch-row .prod").forEach(bindCard);
    if (name === "release" && params.get("t")) {
      const row = document.querySelector('.tr[data-id="' + CSS.escape(params.get("t")) + '"]');
      if (row) { row.scrollIntoView({ block: "center" }); row.classList.add("flash"); }
    }
    if (name === "home" && AFTER[V]) AFTER[V]();
    if (revealObs) document.querySelectorAll("[data-reveal]").forEach((el) => revealObs.observe(el));
    else document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in"));
  }

  function bind() {
    if ($("#cart") && !$("#cart").hidden) openCart(false);
    cartUi();
    const f = $("#cform");
    if (f) f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      const msg = $("#cmsg");
      const btn = f.querySelector("button[type=submit]");
      if (S.contactFormEndpoint) {
        btn.disabled = true; btn.textContent = "Sending…";
        const fail = '<div class="ok">Something went wrong. Please write to us directly: ' + mailLink() + " " + copyBtn() + "</div>";
        try {
          const res = await fetch(S.contactFormEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(f) });
          msg.innerHTML = res.ok ? '<div class="ok"><b>Thank you, your message has been sent.</b><br>We\'ll get back to you soon.</div>' : fail;
          if (res.ok) { f.reset(); f.ts.value = Date.now(); }
        } catch (_) { msg.innerHTML = fail; }
        btn.disabled = false; btn.textContent = "Send";
      } else {
        const body = "Name: " + d.name + "\nE-mail: " + d.email + "\nLink: " + (d.link || "-") + "\n\n" + d.message;
        location.href = "mailto:" + EMAIL + "?subject=" + q("[" + d.topic + "] " + d.name) + "&body=" + q(body);
        msg.innerHTML = '<div class="ok">Your e-mail app should open with the message ready to send.</div>';
      }
    });
  }

  // mobilní menu
  const burger = $(".burger"), nav = $("#nav");
  const closeNav = () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });

  // Odkaz s data-jump skočí na sekci stránky (hash zůstává)
  document.addEventListener("click", (e) => {
    const j = e.target.closest && e.target.closest("[data-jump]"); if (!j) return;
    const el = document.getElementById(j.dataset.jump); if (!el) return;
    e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // staré odkazy s # (#/artist/x) -> čistá adresa; ?paid=1 apod. z adresy se zachová
  if (location.hash.startsWith("#/") && location.hash !== "#/debug") {
    const [hp, hq] = location.hash.split("?"), prm = new URLSearchParams(location.search);
    new URLSearchParams(hq || "").forEach((v, k) => prm.set(k, v));
    history.replaceState(null, "", toUrl(hp + (prm.toString() ? "?" + prm : "")));
  }
  // klik na interní odkaz (#/… nebo /artist/…) -> pushState bez znovunačtení
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a[href]"); if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    const href = a.getAttribute("href");
    // kotva na stejné stránce (#main, #story …): kvůli <base href="/"> by jinak vedla na úvodní stránku
    if (/^#[^/]/.test(href)) { const el = document.getElementById(href.slice(1)); e.preventDefault(); if (el) { el.scrollIntoView({ block: "start" }); if (el.tabIndex >= 0 || el.id === "main") el.focus({ preventScroll: true }); } return; }
    let h = null;
    if (href.startsWith("#/")) h = href;
    else if (href === "/" || (href.startsWith("/") && !href.startsWith("//") && SPA_PATH.test(href.split("?")[0]))) {
      const u = new URL(href, location.origin); h = hashOf(u.pathname, u.search);
    }
    if (!h) return;
    e.preventDefault();
    if (toUrl(h) === location.pathname + location.search && !location.hash) { route(); return; }
    go(h);
  });
  window.addEventListener("popstate", () => route());
  // ruční změna #/… v adresním řádku
  window.addEventListener("hashchange", () => { if (location.hash.startsWith("#/") && location.hash !== "#/debug") { history.replaceState(null, "", toUrl(location.hash)); route(); } });
  // odkazy v HTML ukazují čistou adresu (kopírování odkazu, otevření v nové kartě)
  new MutationObserver(() => document.querySelectorAll('a[href^="#/"]').forEach((a) => a.setAttribute("href", toUrl(a.getAttribute("href"))))).observe(document.body, { childList: true, subtree: true });
  document.querySelectorAll('a[href^="#/"]').forEach((a) => a.setAttribute("href", toUrl(a.getAttribute("href"))));

  route();
  if (window.RB_CONSENT && RB_CONSENT.get() === null) consentBar();
})();

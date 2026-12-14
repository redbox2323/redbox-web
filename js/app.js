/* RED BOX music — logika webu (obsah se needituje tady, ale v js/data.js) */
(function () {
  "use strict";
  const S = window.SITE, A = window.ARTISTS, R = window.RELEASES, N = window.NEWS, P = window.PRODUCTS;
  const $ = (s, el = document) => el.querySelector(s);
  const main = $("#main");

  // ---------- pomocné ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const artist = (slug) => A.find((a) => a.slug === slug);
  const release = (slug) => R.find((r) => r.slug === slug);
  const byDate = (a, b) => (a.date < b.date ? 1 : -1);
  const releases = () => [...R].sort(byDate);
  const fmtDate = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const year = (d) => d.slice(0, 4);
  const dur = (s) => (s ? Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") : "");
  const totalMin = (r) => Math.round(r.tracks.reduce((t, x) => t + (x.duration || 0), 0) / 60);
  const isNew = (r) => (Date.now() - new Date(r.date)) / 864e5 < 60;
  const price = (v) => (typeof v === "number" ? v.toLocaleString("cs-CZ", { minimumFractionDigits: v % 1 ? 2 : 0 }) : esc(v)) + " " + S.currency;
  const findTrack = (id) => { for (const r of R) { const t = r.tracks.find((t) => t.spotify === id); if (t) return { r, t }; } return null; };
  const q = (s) => encodeURIComponent(s);

  // Streamovací služby: přímý odkaz z data.js, jinak hledání na dané službě
  const SERVICES = [
    ["spotify", "Spotify", "#1ed760", (r) => "https://open.spotify.com/album/" + r.spotify],
    ["apple", "Apple Music", "#fa2d48", (r, a) => "https://music.apple.com/search?term=" + q(a.name + " " + r.title)],
    ["youtube", "YouTube Music", "#ff0000", (r, a) => "https://music.youtube.com/search?q=" + q(a.name + " " + r.title)],
    ["amazon", "Amazon Music", "#25d1da", (r, a) => "https://music.amazon.com/search/" + q(a.name + " " + r.title)],
    ["deezer", "Deezer", "#a238ff", (r, a) => "https://www.deezer.com/search/" + q(a.name + " " + r.title)],
    ["tidal", "Tidal", "#ffffff", (r, a) => "https://tidal.com/search?q=" + q(a.name + " " + r.title)],
    ["bandcamp", "Bandcamp", "#1da0c3", null],
  ];
  const SOCIAL_NAMES = { instagram: "Instagram", spotify: "Spotify", apple: "Apple Music", youtube: "YouTube", facebook: "Facebook", tiktok: "TikTok", bandcamp: "Bandcamp", amazon: "Amazon Music" };

  // ---------- přehrávač ----------
  const player = $("#player");
  let nowPlaying = null;
  function play(kind, id, title, sub, cover) {
    nowPlaying = id;
    $(".player-cover", player).src = cover || "";
    $(".player-title", player).textContent = title;
    $(".player-sub", player).textContent = sub;
    const box = $(".player-embed", player);
    if (kind === "audio") {
      box.innerHTML = '<audio controls autoplay src="' + esc(id) + '"></audio>';
    } else {
      box.innerHTML = '<iframe title="Spotify player" src="https://open.spotify.com/embed/' + kind + "/" + id +
        '?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>';
    }
    player.hidden = false;
    document.body.style.setProperty("--player-h", player.offsetHeight + "px");
    markPlaying();
  }
  function playRelease(slug) {
    const r = release(slug); if (!r) return;
    play("album", r.spotify, r.title, artist(r.artist).name + " · " + r.type, r.cover);
  }
  function playTrack(id) {
    const f = findTrack(id); if (!f) return;
    const a = artist(f.r.artist);
    if (S.player === "audio" && f.t.preview) play("audio", f.t.preview, f.t.title, a.name, f.r.cover);
    else play("track", id, f.t.title, a.name + " — " + f.r.title, f.r.cover);
    nowPlaying = id; markPlaying();
  }
  function markPlaying() {
    document.querySelectorAll(".tr").forEach((el) => el.classList.toggle("playing", el.dataset.id === nowPlaying));
  }
  $(".player-close", player).addEventListener("click", () => {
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

  // ---------- komponenty ----------
  const card = (r, showArtist = true) => {
    const a = artist(r.artist);
    return '<a class="card" href="#/release/' + r.slug + '">' +
      '<div class="art"><img loading="lazy" src="' + r.cover + '" alt="' + esc(r.title) + ' cover">' +
      (isNew(r) ? '<span class="badge-new">New</span>' : "") +
      '<button class="play" data-play-release="' + r.slug + '" aria-label="Play ' + esc(r.title) + '"></button></div>' +
      '<div class="t">' + esc(r.title) + "</div>" +
      '<div class="s">' + (showArtist ? esc(a.name) + '<span class="dot"></span>' : "") + r.type + '<span class="dot"></span>' + year(r.date) + "</div></a>";
  };
  const acard = (a) =>
    '<a class="acard" href="#/artist/' + a.slug + '"><img loading="lazy" src="' + a.photo + '" alt="' + esc(a.name) + '">' +
    '<div class="lbl"><h3 class="display">' + esc(a.name) + '</h3><div class="g">' + a.genres.slice(0, 4).join(" · ") + "</div></div></a>";

  const trackList = (r, opts = {}) =>
    '<ol class="tracks">' + r.tracks.map((t, i) => {
      const lyr = t.lyrics ? '<a class="lyr" href="#/lyrics/' + t.spotify + '">Lyrics</a>' : "<span></span>";
      const sub = opts.sub ? opts.sub(t) : (t.feat.length ? "feat. " + esc(t.feat.join(", ")) : "");
      return '<li class="tr" data-id="' + t.spotify + '"><div class="n"><span>' + (opts.num ? opts.num[i] : i + 1) +
        '</span><button class="pbtn" data-play-track="' + t.spotify + '" aria-label="Play ' + esc(t.title) + '"></button></div>' +
        '<div class="tt">' + esc(t.title) + (sub ? "<small>" + sub + "</small>" : "") + "</div>" + lyr + '<div class="d">' + dur(t.duration) + "</div></li>";
    }).join("") + "</ol>";

  const newsItems = () => {
    // Novinky = ručně psané posty + automaticky každé vydání („Out now“)
    const posted = new Set(N.map((n) => n.release).filter(Boolean));
    const auto = R.filter((r) => !posted.has(r.slug)).map((r) => ({
      slug: "r-" + r.slug, date: r.date, auto: true, release: r.slug,
      title: "Out now: " + artist(r.artist).name + " – " + r.title,
      text: [r.about || "The new " + r.type.toLowerCase() + " from " + artist(r.artist).name + " is out now — " + r.tracks.length + (r.tracks.length === 1 ? " track" : " tracks") + ", streaming on all major platforms."],
    }));
    return [...N, ...auto].sort(byDate);
  };
  const nitem = (n) => {
    const r = n.release && release(n.release);
    const img = n.image || (r && r.cover) || "assets/merch-banner.jpg";
    return '<a class="nitem" href="#/news/' + n.slug + '"><div class="date">' + fmtDate(n.date) + '</div><img loading="lazy" src="' + img + '" alt="">' +
      '<div><div class="ttl">' + esc(n.title) + '</div><div class="ex">' + esc((n.text[0] || "").slice(0, 140)) + (n.text[0] && n.text[0].length > 140 ? "…" : "") + "</div></div>" +
      '<div class="arrow">→</div></a>';
  };
  const socialLinks = (soc) => Object.entries(soc).filter(([, v]) => v).map(([k, v]) => '<a href="' + esc(v) + '" target="_blank" rel="noopener">' + (SOCIAL_NAMES[k] || k) + "</a>");

  // ---------- stránky ----------
  const pages = {};

  pages.home = () => {
    const all = releases(), hero = all[0], ha = artist(hero.artist);
    const news = newsItems().slice(0, 3);
    return '<section class="hero"><div class="hero-bg" style="background-image:url(\'' + hero.cover + '\')"></div><div class="wrap hero-in">' +
      '<div><span class="kicker red">Latest release · ' + fmtDate(hero.date) + '</span>' +
      '<h1 class="display h1" style="margin-top:18px">' + esc(hero.title) + '</h1>' +
      '<a class="hero-artist" href="#/artist/' + ha.slug + '">' + esc(ha.name) + " →</a>" +
      '<div class="meta"><span class="tag">' + hero.type + '</span><span class="tag">' + hero.tracks.length + ' tracks</span><span class="tag">' + totalMin(hero) + " min</span></div>" +
      '<div class="actions"><button class="btn red" data-play-release="' + hero.slug + '"><span class="tri"></span>Play now</button><a class="btn" href="#/release/' + hero.slug + '">Tracklist & links</a></div></div>' +
      '<a class="hero-cover" href="#/release/' + hero.slug + '"><img src="' + hero.cover + '" alt="' + esc(hero.title) + ' cover"></a></div></section>' +

      '<section class="section"><div class="wrap"><div class="sec-head"><h2 class="display h2">New releases</h2><a class="more" href="#/releases">All ' + R.length + " releases →</a></div>" +
      '<div class="grid rel row">' + all.slice(1, 11).map((r) => card(r)).join("") + "</div></div></section>" +

      '<section class="section"><div class="wrap"><div class="sec-head"><h2 class="display h2">Artists</h2><a class="more" href="#/artists">Roster →</a></div>' +
      '<div class="grid artists">' + A.map(acard).join("") + "</div></div></section>" +

      '<section class="section"><div class="wrap"><div class="sec-head"><h2 class="display h2">News</h2><a class="more" href="#/news">All news →</a></div>' +
      '<div class="news-list">' + news.map(nitem).join("") + "</div></div></section>" +

      '<section class="section"><div class="wrap merch-band"><div><span class="kicker red">Merch shop</span><h2 class="display h2" style="margin:16px 0 20px">Wear the box.</h2>' +
      '<p class="lead muted">Hoodies, jerseys, caps and tees from the RED BOX crew.</p><a class="btn red" href="#/shop">Shop merch</a></div>' +
      '<img loading="lazy" src="assets/merch-banner.jpg" alt="RED BOX merch"></div></section>';
  };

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

  pages.release = (slug) => {
    const r = release(slug); if (!r) return pages.notfound();
    const a = artist(r.artist);
    const svc = SERVICES.map(([k, label, col, fb]) => {
      const url = (r.links && r.links[k]) || (k === "spotify" ? fb(r, a) : null) || (fb ? fb(r, a) : null);
      return url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener"><i style="background:' + col + '"></i>' + label + "</a>" : "";
    }).join("");
    const more = releases().filter((x) => x.artist === r.artist && x.slug !== r.slug).slice(0, 5);
    const feats = [...new Set(r.tracks.flatMap((t) => t.feat))];
    const buy = r.buy && r.buy.url
      ? '<div class="buybox"><div><span class="kicker">Download</span><div class="price" style="margin-top:8px">' + (r.buy.price ? price(r.buy.price) : "Buy") + '</div></div><a class="btn red" href="' + esc(r.buy.url) + '" target="_blank" rel="noopener">Buy download</a></div>' : "";
    return '<div class="wrap"><section class="rel-top"><div class="cover"><img src="' + r.cover + '" alt="' + esc(r.title) + ' cover"></div><div>' +
      '<span class="kicker red">' + r.type + " · " + fmtDate(r.date) + "</span>" +
      '<h1 class="display h2" style="margin:16px 0 10px">' + esc(r.title) + "</h1>" +
      '<a class="hero-artist" style="margin:0" href="#/artist/' + a.slug + '">' + esc(a.name) + "</a>" +
      (feats.length ? '<div class="muted" style="margin-top:6px">feat. ' + feats.map((f) => { const fa = A.find((x) => x.name === f); return fa ? '<a href="#/artist/' + fa.slug + '">' + esc(f) + "</a>" : esc(f); }).join(", ") + "</div>" : "") +
      '<div class="meta" style="display:flex;gap:10px;flex-wrap:wrap;margin:22px 0 26px"><span class="tag">' + r.tracks.length + (r.tracks.length === 1 ? " track" : " tracks") + '</span><span class="tag">' + totalMin(r) + ' min</span></div>' +
      '<button class="btn red" data-play-release="' + r.slug + '"><span class="tri"></span>Play ' + r.type.toLowerCase() + "</button>" +
      (r.about ? '<p class="lead" style="margin-top:28px">' + esc(r.about) + "</p>" : "") +
      '<div class="listen"><span class="kicker">Listen on</span><div class="svc">' + svc +
      '<a href="https://album.link/s/' + r.spotify + '" target="_blank" rel="noopener"><i style="background:var(--red)"></i>All platforms</a></div></div>' + buy +
      "</div></section>" +
      '<section style="padding-bottom:80px"><div class="sec-head"><h2 class="display h3">Tracklist</h2></div>' + trackList(r) + "</section>" +
      (more.length ? '<section class="section" style="border-top:1px solid var(--line)"><div class="sec-head"><h2 class="display h3">More from ' + esc(a.name) + '</h2><a class="more" href="#/artist/' + a.slug + '">Artist page →</a></div><div class="grid rel">' + more.map((x) => card(x, false)).join("") + "</div></section>" : "") +
      "</div>";
  };

  pages.artists = () =>
    '<div class="wrap"><header class="page-head"><span class="kicker red">Roster</span><h1 class="display h1">Artists</h1><p class="lead muted" style="margin-top:20px">' + esc(S.tagline) + " " + esc(S.claim) + "</p></header>" +
    '<div class="grid artists" style="padding-bottom:100px">' + A.map(acard).join("") + "</div></div>";

  pages.artist = (slug, params) => {
    const a = artist(slug); if (!a) return pages.notfound();
    const own = releases().filter((r) => r.artist === slug);
    const collab = releases().filter((r) => r.artist !== slug && r.tracks.some((t) => t.feat.includes(a.name)));
    const tab = params.get("tab") || "all";
    const shown = tab === "albums" ? own.filter((r) => r.type === "Album") : tab === "singles" ? own.filter((r) => r.type !== "Album") : own;
    const pop = a.popular.map(findTrack).filter(Boolean);
    const popRel = { title: "Popular", artist: a.slug, tracks: pop.map((f) => f.t) };
    const socials = socialLinks(a.socials);
    return '<section class="ahero"><img src="' + a.header + '" alt=""><div class="wrap"><span class="kicker red">' + esc(a.origin || "RED BOX artist") + "</span>" +
      '<h1 class="display h1" style="margin-top:14px">' + esc(a.name) + "</h1>" +
      '<div class="row"><button class="btn red" data-play-release="' + own[0].slug + '"><span class="tri"></span>Play latest</button>' +
      '<a class="btn" href="' + esc(a.socials.spotify) + '" target="_blank" rel="noopener">Follow on Spotify</a></div></div></section>' +

      '<section class="section"><div class="wrap two"><div class="bio"><span class="kicker" style="display:block;margin-bottom:18px">About</span>' + (a.bio || [a.intro].concat(a.story || [])).map((p) => "<p>" + esc(p) + "</p>").join("") + "</div>" +
      '<aside class="facts"><dl>' +
      '<div class="f"><dt>Genres</dt><dd>' + a.genres.join(", ") + "</dd></div>" +
      (a.origin ? '<div class="f"><dt>From</dt><dd>' + esc(a.origin) + "</dd></div>" : "") +
      '<div class="f"><dt>Releases</dt><dd>' + own.length + " (" + own.filter((r) => r.type === "Album").length + " albums)</dd></div>" +
      '<div class="f"><dt>Follow</dt><dd>' + socials.join(" · ") + "</dd></div>" +
      '<div class="f"><dt>Lyrics</dt><dd><a href="#/lyrics?artist=' + a.slug + '">Song lyrics →</a></dd></div>' +
      "</dl></aside></div></section>" +

      (pop.length ? '<section class="section"><div class="wrap"><div class="sec-head"><h2 class="display h2">Popular</h2></div>' +
        trackList(popRel, { sub: (t) => { const f = findTrack(t.spotify); return f ? esc(f.r.title) : ""; } }) + "</div></section>" : "") +

      '<section class="section"><div class="wrap"><div class="sec-head"><h2 class="display h2">Discography</h2></div><div class="tabs">' +
      [["all", "All"], ["albums", "Albums"], ["singles", "Singles & EPs"]].map(([k, l]) => '<a class="chip' + (tab === k ? " on" : "") + '" href="#/artist/' + a.slug + "?tab=" + k + '">' + l + "</a>").join("") + "</div>" +
      (shown.length ? '<div class="grid rel">' + shown.map((r) => card(r, false)).join("") + "</div>" : '<div class="empty">No releases in this category yet.</div>') + "</div></section>" +

      (collab.length ? '<section class="section"><div class="wrap"><div class="sec-head"><h2 class="display h2">Appears on</h2></div><div class="grid rel">' + collab.map((r) => card(r)).join("") + "</div></div></section>" : "");
  };

  pages.news = () =>
    '<div class="wrap"><header class="page-head"><span class="kicker red">What\'s new</span><h1 class="display h1">News</h1></header>' +
    '<div class="news-list" style="margin-bottom:100px">' + newsItems().map(nitem).join("") + "</div></div>";

  pages.post = (slug) => {
    const n = newsItems().find((x) => x.slug === slug); if (!n) return pages.notfound();
    const r = n.release && release(n.release);
    return '<div class="wrap"><header class="page-head"><span class="kicker red">' + fmtDate(n.date) + '</span><h1 class="display h2">' + esc(n.title) + "</h1></header>" +
      '<div class="two" style="padding-bottom:100px"><article class="post">' + n.text.map((p) => "<p>" + esc(p) + "</p>").join("") +
      (r ? '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px"><button class="btn red" data-play-release="' + r.slug + '"><span class="tri"></span>Play</button><a class="btn" href="#/release/' + r.slug + '">Release page</a></div>' : "") +
      '<p style="margin-top:48px"><a class="more mono muted" href="#/news">← All news</a></p></article>' +
      (r ? "<div>" + card(r) + "</div>" : (n.image ? '<img src="' + n.image + '" alt="">' : "")) + "</div></div>";
  };

  pages.lyrics = (id, params) => {
    if (id) {
      const f = findTrack(id); if (!f) return pages.notfound();
      const a = artist(f.r.artist);
      return '<div class="wrap"><header class="page-head"><span class="kicker red"><a href="#/artist/' + a.slug + '" style="text-decoration:none">' + esc(a.name) + "</a> · " + esc(f.r.title) + "</span>" +
        '<h1 class="display h2">' + esc(f.t.title) + '</h1><div style="margin-top:24px"><button class="btn red small" data-play-track="' + f.t.spotify + '"><span class="tri"></span>Play song</button></div></header>' +
        '<div class="lyrics-text" style="padding-bottom:100px">' + (f.t.lyrics ? esc(f.t.lyrics) : '<span class="muted">Lyrics for this song are coming soon.</span>') + "</div></div>";
    }
    const fa = params.get("artist") || "all";
    const list = releases().filter((r) => fa === "all" || r.artist === fa).filter((r) => r.type === "Album" || r.type === "EP");
    const count = R.reduce((n, r) => n + r.tracks.filter((t) => t.lyrics).length, 0);
    return '<div class="wrap"><header class="page-head"><span class="kicker red">Words</span><h1 class="display h1">Lyrics</h1></header>' +
      (count ? "" : '<div class="note">Lyrics are being added. Songs with lyrics will appear as links.</div>') +
      '<div class="chips" style="margin-bottom:40px"><a class="chip' + (fa === "all" ? " on" : "") + '" href="#/lyrics">All</a>' +
      A.map((a) => '<a class="chip' + (fa === a.slug ? " on" : "") + '" href="#/lyrics?artist=' + a.slug + '">' + esc(a.name) + "</a>").join("") + "</div>" +
      '<div class="lyr-idx" style="padding-bottom:100px">' + list.map((r) =>
        '<div class="lyr-block"><span class="kicker">' + esc(artist(r.artist).name) + " · " + year(r.date) + '</span><h3><a href="#/release/' + r.slug + '" style="text-decoration:none">' + esc(r.title) + "</a></h3><ol>" +
        r.tracks.map((t) => "<li>" + (t.lyrics ? '<a href="#/lyrics/' + t.spotify + '">' + esc(t.title) + "</a>" : esc(t.title)) + "</li>").join("") + "</ol></div>").join("") + "</div></div>";
  };

  pages.shop = () =>
    '<div class="wrap"><header class="page-head"><span class="kicker red">Merch</span><h1 class="display h1">Shop</h1><p class="lead muted" style="margin-top:20px">Official RED BOX merch. Pick a size and check out securely in our store.</p></header>' +
    '<div class="grid shop" style="padding-bottom:100px">' + P.map((p) =>
      '<article class="prod" data-prod="' + p.slug + '"><div class="pimg">' +
      (p.image ? '<img loading="lazy" src="' + p.image + '" alt="' + esc(p.title) + '">' : '<div class="ph"><span></span>RED<br>BOX</div>') +
      (p.soldOut ? '<span class="so">Sold out</span>' : "") + "</div>" +
      '<div class="pb"><div class="pt">' + esc(p.title) + '</div><div class="pp">' + price(p.price) + '</div><div class="pd">' + esc(p.description) + "</div>" +
      (p.sizes.length ? '<div class="sizes" role="group" aria-label="Size">' + p.sizes.map((s) => '<button type="button"' + (p.soldOut ? " disabled" : "") + ">" + s + "</button>").join("") + "</div>" : "") +
      (p.soldOut ? '<button class="btn" disabled>Sold out</button>' : '<a class="btn red buy" href="' + esc(p.url) + '" target="_blank" rel="noopener">Buy</a>') +
      "</div></article>").join("") + "</div></div>";

  pages.links = () => {
    const card = (name, img, href, soc) => {
      const items = Object.entries(soc).filter(([, v]) => v);
      return '<div class="lcard"><a class="hd" href="' + href + '">' + (img ? '<img src="' + img + '" alt="">' : '<span class="brand-box" style="width:56px;height:56px"></span>') +
        '<span class="display">' + esc(name) + "</span></a><ul>" +
        items.map(([k, v]) => '<li><a href="' + esc(v) + '" target="_blank" rel="noopener">' + (SOCIAL_NAMES[k] || k) + "<span>↗</span></a></li>").join("") + "</ul></div>";
    };
    return '<div class="wrap"><header class="page-head"><span class="kicker red">Follow</span><h1 class="display h1">Links</h1></header>' +
      '<div class="links-grid" style="padding-bottom:100px">' + card("RED BOX", "", "#/", S.socials) + A.map((a) => card(a.name, a.avatar, "#/artist/" + a.slug, a.socials)).join("") + "</div></div>";
  };

  pages.contact = () =>
    '<div class="wrap"><header class="page-head"><span class="kicker red">Get in touch</span><h1 class="display h1">Contact</h1></header>' +
    '<div class="two" style="padding-bottom:100px"><div><span class="kicker" style="display:block;margin-bottom:18px">Collaboration request</span>' +
    '<form class="form" id="cform"><div class="row2"><label>Name<input name="name" required autocomplete="name"></label><label>E-mail<input name="email" type="email" required autocomplete="email"></label></div>' +
    '<label>Topic<select name="topic"><option>Collaboration</option><option>Booking</option><option>Demo submission</option><option>Press</option><option>Other</option></select></label>' +
    '<label>Link (demo, profile…)<input name="link" type="url" placeholder="https://"></label>' +
    '<label>Message<textarea name="message" required></textarea></label>' +
    '<div><button class="btn red" type="submit">Send</button></div><div id="cmsg"></div></form></div>' +
    '<aside><span class="kicker" style="display:block;margin-bottom:18px">E-mail</span><a class="big-mail" href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>" +
    '<div class="facts" style="margin-top:40px"><dl><div class="f"><dt>What we do</dt><dd>' + esc(S.tagline) + "</dd></div>" +
    '<div class="f"><dt>Follow</dt><dd>' + socialLinks(S.socials).join(" · ") + "</dd></div></dl></div></aside></div></div>";

  pages.notfound = () => '<div class="wrap"><header class="page-head"><span class="kicker red">404</span><h1 class="display h1">Lost in the mix</h1><p style="margin-top:24px"><a class="btn" href="#/">Back home</a></p></header></div>';

  // ---------- patička ----------
  $("#foot").innerHTML = '<div class="wrap"><div class="big">RED BOX<i></i></div><div class="cols">' +
    '<div><p class="lead" style="font-size:18px">' + esc(S.tagline) + "<br>" + esc(S.claim) + "</p></div>" +
    '<div><h4>Explore</h4><ul><li><a href="#/releases">Releases</a></li><li><a href="#/artists">Artists</a></li><li><a href="#/news">News</a></li><li><a href="#/lyrics">Lyrics</a></li></ul></div>' +
    '<div><h4>Artists</h4><ul>' + A.map((a) => '<li><a href="#/artist/' + a.slug + '">' + esc(a.name) + "</a></li>").join("") + "</ul></div>" +
    '<div><h4>Label</h4><ul><li><a href="#/shop">Merch shop</a></li><li><a href="#/links">Links</a></li><li><a href="#/contact">Contact</a></li>' + socialLinks(S.socials).map((l) => "<li>" + l + "</li>").join("") + "</ul></div></div>" +
    '<div class="legal"><span>© ' + new Date().getFullYear() + " RED BOX music</span><span>" + esc(S.email) + "</span></div></div>";

  // ---------- router ----------
  function route() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, qs] = raw.split("?");
    const params = new URLSearchParams(qs || "");
    const [p, id] = path.split("/");
    const map = { "": ["home"], releases: ["releases"], release: ["release", id], artists: ["artists"], artist: ["artist", id], news: [id ? "post" : "news", id], lyrics: ["lyrics", id], shop: ["shop"], merch: ["shop"], links: ["links"], contact: ["contact"] };
    const [name, arg] = map[p] || ["notfound"];
    main.innerHTML = pages[name](arg, params);
    main.classList.remove("enter"); void main.offsetWidth; main.classList.add("enter");
    const navKey = { release: "releases", artist: "artists", post: "news" }[name] || name;
    document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("on", a.dataset.nav === navKey));
    const t = { home: "", releases: "Releases", release: id && release(id) ? release(id).title : "", artists: "Artists", artist: id && artist(id) ? artist(id).name : "", news: "News", post: "News", lyrics: "Lyrics", shop: "Merch", links: "Links", contact: "Contact" }[name];
    document.title = (t ? t + " — " : "") + "RED BOX music";
    if (!qs || name === "home") window.scrollTo(0, 0);
    closeNav(); markPlaying(); bind();
  }

  function bind() {
    document.querySelectorAll(".prod").forEach((el) => {
      const btns = el.querySelectorAll(".sizes button"), buy = el.querySelector(".buy");
      if (buy && btns.length) {
        buy.addEventListener("click", (e) => { if (!el.querySelector(".sizes .on")) { e.preventDefault(); el.querySelector(".sizes").animate([{ transform: "translateX(-4px)" }, { transform: "translateX(4px)" }, { transform: "none" }], 240); } });
      }
      btns.forEach((b) => b.addEventListener("click", () => { btns.forEach((x) => x.classList.remove("on")); b.classList.add("on"); if (buy) buy.textContent = "Buy · " + b.textContent; }));
    });
    const f = $("#cform");
    if (f) f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      const msg = $("#cmsg");
      if (S.contactFormEndpoint) {
        try {
          const res = await fetch(S.contactFormEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(f) });
          msg.innerHTML = res.ok ? '<div class="ok">Thanks! We\'ll get back to you soon.</div>' : '<div class="ok">Something went wrong — please e-mail us directly.</div>';
          if (res.ok) f.reset();
        } catch (_) { msg.innerHTML = '<div class="ok">Something went wrong — please e-mail us directly.</div>'; }
      } else {
        const body = "Name: " + d.name + "\nE-mail: " + d.email + "\nLink: " + (d.link || "-") + "\n\n" + d.message;
        location.href = "mailto:" + S.email + "?subject=" + q("[" + d.topic + "] " + d.name) + "&body=" + q(body);
        msg.innerHTML = '<div class="ok">Your e-mail app should open with the message ready to send.</div>';
      }
    });
  }

  // mobilní menu
  const burger = $(".burger"), nav = $("#nav");
  const closeNav = () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });

  window.addEventListener("hashchange", route);
  route();
})();

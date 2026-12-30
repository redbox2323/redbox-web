/* Merch – REDAKČNÍ VRSTVA (edituje se ručně, build.py ji nepřepisuje).
   Výrobní data (varianty, ceny, ID pro Printful) jsou v js/merch.js + worker/products.js a generuje je tools/merch/build.py.
   Parametry výrobků (materiál, rozměry, tabulka velikostí) jsou v assets/merch/specs.json (tools/merch/specs.py).
   Tady je jen to, o čem rozhoduje Red Box: texty, pořadí a výběr barev, fotky, hudební vazby, doporučení, zveřejnění.

   Klíč = slug produktu z js/merch.js. Barva = přesný název barvy z js/merch.js (např. "Ivory"); stejný název nese košík.
   Produkt bez záznamu tady se zobrazí s výchozími hodnotami (všechny barvy v pořadí z Printfulu, první mockup).

   Pole (všechna volitelná):
     published      false = produkt se v katalogu nezobrazí (detail funguje jen s ?preview=1)
     hideColour     true = neukazovat barvu (celoplošný potisk na bílé látce)
     replacedBy     slug nástupce: odkaz na tento (nezveřejněný) produkt otevře nástupce
     featured, sortOrder   zařazení do výběru a místní pořadí (zatím jen evidence, použije etapa 2)
     collections    ["magic-fragments"] – slug kolekce / alba
     description    krátký text na kartě místo textu z build.py
     idea           1–3 věty „The Design“ na detailu
     print          { front: "přesný přepis motivu", back: "…" }
     styles         ["slug", …] – stejný motiv v jiném střihu (Choose your style); každý zůstává samostatný produkt
     presentation:
       defaultColor   barva, kterou karta a detail ukážou jako první
       fallbackColor  když výchozí barva není dostupná
       visibleColors  povolené barvy (ostatní se neukážou); chybí = všechny dostupné
       colorOrder     pořadí vzorků (nezávislé na výchozí barvě)
       byColor        { "Ivory": { primary: "id", hover: "id", gallery: ["id", …] } }
                      id = klíč z media, nebo "mockup" (mockup barvy z Printfulu)
     media          { id: { src, color, role: front|back|detail|model|lifestyle|scale, alt, w, h } }
     music          { release: "slug alba", track: "spotify id skladby" }
     related        ["slug", …] – You May Also Like (doplní se ze stejného interpreta)
     todo           seznam chybějících podkladů – vidí ho jen redakce v náhledu (?preview=1)
*/
window.MERCH_EDITORIAL = {
  version: "2026-12-18",
  // ---- VÝLOHA OBCHODU (#/shop) ----
  // heroes: kampaně nahoře, víc než jedna se střídá jako slider (pořadí = pořadí snímků). image.desktop / image.mobile = vlastní fotka (2400×760 / 1080×1300); bez ní se složí z obalu alba a fotek výrobků.
  //   focus = ohnisko ořezu (CSS object-position), overlay 0–1 = síla přechodu, align left|center|right, accent = barva akcentu,
  //   logo = cesta k logu (volitelné), actions = až dvě tlačítka { label, href } nebo { label, play: "slug alba" }. Prázdné pole se nezobrazí.
  // collections: výběry. featured = zobrazit ve Featured Collections (3–4). products = pořadí ve výběru. release = album (obal + přehrání).
  // picks: Editor's Picks (12, dvě řady po šesti, ruční pořadí). artists: přepis hlavičky interpreta (jinak fotka a text z profilu umělce).
  shop: {
    subtitle: "Original clothing, art and objects inspired by the music of Red Box Records.",
    heroes: [
      {
        kicker: "Ludwig Smith · New collection",
        title: "Turn the Lights\u00a0On",
        text: "Lightboxes, neon hearts and a guitarist in a violet spotlight.",
        release: "turn-the-lights-on",
        image: { desktop: "assets/banners/turn-the-lights-on.webp", mobile: "assets/banners/turn-the-lights-on-m.webp", focus: "50% 50%" },
        align: "left",
        accent: "#c9a6ff",
        actions: [
          { label: "Shop the collection", href: "#/shop?coll=turn-the-lights-on" },
          { label: "Play the album", play: "turn-the-lights-on" },
        ],
      },
      {
        kicker: "Ludwig Smith · New collection",
        title: "Into Unseen Worlds",
        text: "Streams of light and hidden layers from the album cover.",
        release: "into-unseen-worlds",
        image: { desktop: "assets/banners/into-unseen-worlds.webp", mobile: "assets/banners/into-unseen-worlds-m.webp", focus: "50% 50%" },
        align: "left",
        accent: "#6fd6e8",
        actions: [
          { label: "Shop the collection", href: "#/shop?coll=into-unseen-worlds" },
          { label: "Play the album", play: "into-unseen-worlds" },
        ],
      },
      {
        kicker: "New collection",
        title: "Love in Loops",
        text: "Pixel hearts and the album artwork from the new Red Box Music record, on a sweatshirt, a beanie and socks.",
        release: "love-in-loops",
        products: ["rbm-hearts-crew", "rbm-heart-beanie", "rbm-loops-socks"],
        image: { desktop: "", mobile: "", focus: "50% 50%" },
        overlay: 0.6,
        align: "left",
        accent: "#d71920",
        logo: "",
        actions: [
          { label: "Shop the collection", href: "#/shop?coll=love-in-loops" },
          { label: "Play the album", play: "love-in-loops" },
        ],
      },
    ],
    collections: [
      { slug: "turn-the-lights-on", title: "Turn the Lights On", artist: "ludwig-smith", release: "turn-the-lights-on", featured: true,
        text: "Lightboxes, neon hearts and a guitarist in a violet spotlight.", products: ["ls-lightbox-4719", "ls-spotlight-1717", "ls-neon-heart-6400", "ls-guitarist-emb-cap-b682", "ls-halo-5082", "ls-sunrise-5161", "ls-lookback-m2480", "ls-genres-tote-ec8000", "ls-lightbox-3001", "ls-louder-1717", "ls-neon-hearts-6400", "ls-lights-emb-cap-6245cm", "ls-shadows-3501", "ls-fireworks-3001", "ls-fusion-1717", "ls-lights-polo-sols11362", "ls-downtempo-emb-beanie-nelson", "ls-lights-pillow", "ls-midnight-mug", "ls-disco-airpods", "ls-lights-holo-sticker", "ls-lights-sticker-sheet", "ls-lights-tee"] },
      { slug: "into-unseen-worlds", title: "Into Unseen Worlds", artist: "ludwig-smith", release: "into-unseen-worlds", featured: true,
        text: "Streams of light and hidden layers from the album cover.", products: ["ls-unseen-4719", "ls-unseen-5082", "ls-mirror-teal-1717", "ls-missing-orange-6400", "ls-streams-crew-aop", "ls-burn-3001", "ls-dream-orange-emb-beanie-nelson", "ls-layers-3501", "ls-soft-1566", "ls-opens-tote-w101", "ls-mirror-navy-1717", "ls-streams-tee-aop", "ls-missing-navy-6400", "ls-unseen-polo-64800l", "ls-unseen-white-emb-cap-6245cm", "ls-unseen-navy-emb-cap-6245cm", "ls-unseen-emb-cap-ccwc0", "ls-dream-navy-emb-beanie-nelson", "ls-unseen-drawstring", "ls-layers-laptop", "ls-words-orange-mug", "ls-words-blue-mug", "ls-unseen-sticker-sheet", "ls-unseen-framed"] },
      { slug: "love-in-loops", title: "Love in Loops", artist: "red-box-music", release: "love-in-loops", featured: true,
        text: "Pixel hearts from the new Red Box Music album.", products: ["rbm-hearts-crew", "rbm-heart-beanie", "rbm-loops-socks"] },
      { slug: "system-songs", title: "System Songs", artist: "west-coast-mess", release: "system-songs", featured: true,
        text: "The System Songs pig, on a heavyweight tee and hoodie.", products: ["wcm-pig-tee", "wcm-pig-hoodie"] },
      { slug: "the-open-road", title: "The Open Road", artist: "taylor-milles", release: "road-to-light", featured: true,
        text: "Road to Light on the front, the release list on the back.", products: ["tm-road-tee", "tm-road-tee-w", "tm-road-tee-y", "tm-enamel-mug", "tm-patch", "tm-trucker"] },
      { slug: "soft-power", title: "Soft Power", artist: "maisha-ray", release: "sacred-touch", featured: true,
        text: "Quiet lyrics, a gold sunray and Sacred Touch on the wall.", products: ["mr-lyric-tee", "mr-lyric-tee-w", "mr-sunray-crew", "mr-magic-tee", "mr-sacred-framed", "mr-sacred-poster"] },
      { slug: "you-me-we", title: "YOU ME WE", artist: "ludwig-smith", release: "you-me-we",
        text: "Three words, big type.", products: ["ls-ymw-crew", "ls-ymw-tee", "ls-ymw-tee-w", "ls-ymw-tee-y"] },
      { slug: "13-deadly-sins", title: "13 Deadly Sins", artist: "west-coast-mess", release: "13-deadly-sins",
        text: "Number 13, front and back.", products: ["wcm-13-jersey", "wcm-13-jersey-y"] },
      { slug: "open-land", title: "Open Land, Wide Sky", artist: "taylor-milles", release: "open-land-wide-sky",
        text: "Album art for the wall.", products: ["tm-openland-framed", "tm-openland-poster"] },
      // Alba s jedním–dvěma kusy: volba „podle alba“ na stránce interpreta (nejsou ve Featured)
      { slug: "magic-fragments", title: "Magic Fragments", artist: "maisha-ray", release: "magic-fragments", text: "The Magic Fragments artwork.", products: ["mr-magic-tee", "mr-magic-tee-w"] },
      { slug: "im-just-a-tourist", title: "I'm Just a Tourist", artist: "maisha-ray", release: "im-just-a-tourist", text: "The album cover on a tote.", products: ["mr-tourist-tote"] },
      { slug: "real-life", title: "Real Life Shit", artist: "west-coast-mess", release: "real-life-shit", text: "The album artwork on the back.", products: ["wcm-reallife-hoodie"] },
      { slug: "take-half", title: "Take Half Twice a Day!", artist: "west-coast-mess", release: "take-half-twice-a-day", text: "The prescription label.", products: ["wcm-rx-tee", "wcm-rx-sticker"] },
      { slug: "dont-puff-daddy", title: "Don't Puff, Daddy", artist: "west-coast-mess", release: "dont-puff-daddy-radio-edit", text: "Album art for the wall.", products: ["wcm-puff-poster"] },
      { slug: "friendly-fire", title: "Friendly Fire", artist: "taylor-milles", release: "friendly-fire", text: "A line from Friendly Fire.", products: ["tm-enamel-mug"] },
      { slug: "connections", title: "Connections", artist: "ludwig-smith", release: "connections", text: "The Connections artwork on the back.", products: ["ls-connections-hoodie"] },
      { slug: "afterglow", title: "Afterglow Is Gone", artist: "ludwig-smith", release: "afterglow-is-gone", text: "The glowing window.", products: ["ls-afterglow-tee"] },
      { slug: "sex-with-the-machine", title: "Sex with the Machine", artist: "red-box-music", release: "sex-with-the-machine", text: "The album cover on a tote.", products: ["rbm-machine-tote"] },
      { slug: "ancient-china", title: "Songs of Ancient China", artist: "red-box-music", release: "songs-of-ancient-china", text: "On a mug and on the wall.", products: ["rbm-china-mug", "rbm-china-framed"] },
      { slug: "love-your-chakras", title: "Love Your Chakras", artist: "red-box-music", release: "love-your-chakras", text: "On a mug.", products: ["rbm-chakras-mug"] },
    ],
    // Merch na úvodní stránce webu (3 kusy; produkt mimo sklad se přeskočí a doplní z Editor's Picks)
    home: ["wcm-pig-tee", "tm-road-tee", "rbm-hearts-crew"],
    picks: ["ls-streams-crew-aop", "ls-spotlight-1717", "ls-lookback-m2480", "ls-unseen-4719", "ls-sunrise-5161", "ls-lights-pillow", "rbm-hearts-crew", "wcm-13-jersey", "mr-sunray-tote-ec8000", "tm-hats-bottle", "rbm-loops-socks", "wcm-classic-trucker-6006"],
    // featured: první řady výpisu All Products při řazení Featured; zbytek se promíchá mezi interprety sám, světlé kusy a hrnky až na konec.
    featured: [
      "ls-streams-tee-aop", "ls-lightbox-4719", "ls-burn-3001", "ls-neon-heart-6400",
      "ls-unseen-drawstring", "ls-mirror-teal-1717", "ls-guitarist-emb-cap-b682", "ls-layers-3501",
      "rbm-vinyl-hoodie", "wcm-13-mess-tee-1717", "mr-sunray-6682", "tm-hat-zip-ls14003",
      "ls-signal-m2580", "rbm-machine-tote", "wcm-trucker", "tm-stack-5082",
      "ls-louder-1717", "wcm-pig-hoodie", "mr-signature-m2580", "rbm-redbox-tee",
      "ls-layers-laptop", "tm-beanie", "wcm-w-gold-emb-zip-ls14003", "rbm-decibel-tee",
      "ls-dream-orange-emb-beanie-nelson", "mr-sunray-orange-emb-cap-6245cm", "tm-pick-m2580", "rbm-level-beanie",
    ],
    artists: {
      "red-box-records": { title: "Red Box Records", text: "The label's own pieces: the varsity bomber and every cover from 2025–2026 on one poster.", image: "assets/artists/red-box-music-hero.jpg" },
    },
  },
  // ---- STEJNÝ KUS, JINÁ BARVA POTISKU / NITĚ → jedna karta s výběrem ----
  // Pravidlo (Ludek 22. 12. 2026): stejný výrobek, motiv, umístění i barvy látky a liší se jen barva potisku nebo nitě = jedna skupina.
  // Produkty zůstávají samostatné (vlastní slug, ceny, sklad, Printful); spojuje se jen zobrazení. První položka = výchozí.
  // title = společný název bez barvy, label = "Thread" (výšivka) / "Print" (potisk). Kontrola a hledání nových dvojic: node tools/merch/check-print-colors.mjs
  printColors: [
    { title: "World Behind the Mirror Tee", label: "Print", items: [
      { slug: "ls-mirror-teal-1717", name: "Teal", hex: "#2fc4d2" }, { slug: "ls-mirror-navy-1717", name: "Navy", hex: "#1f2450" }] },
    { title: "Nothing Missing Women's Tee", label: "Print", items: [
      { slug: "ls-missing-orange-6400", name: "Orange", hex: "#f47a20" }, { slug: "ls-missing-navy-6400", name: "Navy", hex: "#1f2450" }] },
    { title: "Into Unseen Worlds Embroidered Cap", label: "Thread", items: [
      { slug: "ls-unseen-white-emb-cap-6245cm", name: "White", hex: "#ffffff" }, { slug: "ls-unseen-navy-emb-cap-6245cm", name: "Navy", hex: "#1f2450" }] },
    { title: "Dream Logic Embroidered Beanie", label: "Thread", items: [
      { slug: "ls-dream-orange-emb-beanie-nelson", name: "White and Orange", hex: "linear-gradient(135deg,#ffffff 50%,#f0561d 50%)" }, { slug: "ls-dream-navy-emb-beanie-nelson", name: "Navy and White", hex: "linear-gradient(135deg,#1f2450 50%,#ffffff 50%)" }] },
    { title: "Before Words Mug", label: "Print", items: [
      { slug: "ls-words-orange-mug", name: "Orange", hex: "#f47a20" }, { slug: "ls-words-blue-mug", name: "Blue", hex: "#1d8fc4" }] },
    { title: "LS 01 Embroidered Cap", label: "Thread", items: [
      { slug: "ls-box-white-emb-cap-6245cm", name: "White", hex: "#ffffff" }, { slug: "ls-box-grey-emb-cap-6245cm", name: "Grey", hex: "#7d8790" }] },
    { title: "WCM W Embroidered Vintage Cap", label: "Thread", items: [
      { slug: "wcm-w-gold-emb-cap-18-1248", name: "Gold", hex: "#e3b51c" }, { slug: "wcm-w-black-emb-cap-18-1248", name: "Black", hex: "#111111" }] },
    { title: "WCM Glitch Embroidered Tee", label: "Thread", items: [
      { slug: "wcm-glitch-gold-emb-5082", name: "Gold", hex: "#e3b51c" }, { slug: "wcm-glitch-black-emb-5082", name: "Black", hex: "#111111" }] },
    { title: "WCM Glitch Embroidered Zip Hoodie", label: "Thread", items: [
      { slug: "wcm-glitch-gold-zip-ls14003", name: "Gold", hex: "#e3b51c" }, { slug: "wcm-glitch-white-zip-ls14003", name: "White", hex: "#ffffff" },
      { slug: "wcm-glitch-red-zip-ls14003", name: "Red", hex: "#c8202a" }, { slug: "wcm-glitch-black-zip-ls14003", name: "Black", hex: "#111111" }] },
    { title: "WCM Glitch Embroidered Trucker Cap", label: "Thread", items: [
      { slug: "wcm-glitch-amber-emb-trucker-6606", name: "Gold", hex: "#e3b51c" }, { slug: "wcm-glitch-original-emb-trucker-6606", name: "Red Block", hex: "linear-gradient(135deg,#e3b51c 50%,#d71920 50%)" }] },
    // Barvy látky se shodují jen zčásti (Ludek 22. 12. 2026: spojit taky); po změně barvy potisku se nabídnou jen barvy, které k ní existují
    { title: "WCM Glitch Women's Hoodie", label: "Print", items: [
      { slug: "wcm-glitch-black-w-sasw035", name: "Black", hex: "#111111" }, { slug: "wcm-glitch-white-w-sasw035", name: "White", hex: "#ffffff" }, { slug: "wcm-glitch-amber-w-sasw035", name: "Amber", hex: "linear-gradient(135deg,#f0a63a,#f6dc3c)" }] },
    { title: "WCM Calm Down Tee", label: "Print", items: [
      { slug: "wcm-calm-white-3001", name: "White", hex: "#ffffff" }, { slug: "wcm-calm-black-3001", name: "Black", hex: "#111111" }] },
    { title: "WCM Glitch Embroidered Beanie", label: "Thread", items: [
      { slug: "wcm-glitch-original-emb-beanie-1501kc", name: "Red Block", hex: "linear-gradient(135deg,#e3b51c 50%,#d71920 50%)" }, { slug: "wcm-glitch-black-emb-beanie-1501kc", name: "Black", hex: "#111111" }] },
  ],
  products: {
    // Red Box Records (label) zatím v obchodě nenabízíme
    "varsity-bomber-jacket": { published: false },
    "rbm-discography": { published: false },
    // Red Box Music – Brand + Decibel: černá výšivka dB je nejlíp vidět na bílé
    "rbm-db-polo-w": { published: true, presentation: { defaultColor: "White", colorOrder: ["White", "Sport Grey"] } },
    "rbm-vu-mug": { published: true, presentation: { byColor: { "Black": { hover: "auto-life2" } } } },
    // Red Box Music: staré logo „red box music“ a sada Grandpa's Songs z webu staženy (12/2026), v Printfulu zůstávají
    "rbm-logo-tee": { published: false },
    "rbm-logo-tee-w": { published: false },
    "rbm-logo-tee-y": { published: false },
    "rbm-logo-hoodie": { published: false },
    "rbm-grandpa-tee-y": { published: false },
    "rbm-grandpa-tee-t": { published: false },
    "rbm-grandpa-baby": { published: false },
    // ---- West Coast Mess: logo trička (přidaná v Printfulu 2026-12-19), bez alba → WCM Essentials ----
    "wcm-classic-gold-1717": { published: true, presentation: { defaultColor: "Black", fallbackColor: "Pepper", colorOrder: ["Black", "Pepper", "True Navy", "Moss"] } },
    "wcm-classic-gold-1717-ii": { published: true, presentation: { defaultColor: "Red", fallbackColor: "Crimson", colorOrder: ["Red", "Crimson", "Brick", "Berry", "Wine", "Grape", "Espresso", "Hemp", "Blue Spruce", "Denim", "Navy", "Graphite"] } },
    "wcm-glitch-original-3001": { published: true, presentation: { defaultColor: "Black", fallbackColor: "Dark Grey Heather", colorOrder: ["Black", "White", "Natural", "Athletic Heather", "Dark Grey Heather", "Navy", "True Royal", "Forest", "Military Green", "Aqua", "Pink"] } },
    "wcm-glitch-gold-emb-5082": { published: true, presentation: { defaultColor: "Faded Black", fallbackColor: "Faded Coal", colorOrder: ["Faded Black", "Faded Coal", "Faded Indigo", "Faded Grey", "Faded Khaki", "Faded Eucalyptus", "Faded Bone", "Faded White"] } },
    "wcm-glitch-black-emb-5082": { published: true, presentation: { defaultColor: "Faded Bone", fallbackColor: "Faded White", colorOrder: ["Faded Bone", "Faded White", "Faded Khaki", "Faded Eucalyptus", "Faded Grey", "Faded Indigo", "Faded Coal", "Faded Black"] } },
    "wcm-classic-jersey-sols11939": {"published": true, "presentation": {"byColor": {"Black": {"gallery": ["mockup", "black-flat", "black-model-2", "black-life-3"]}, "French Navy": {"gallery": ["mockup", "french-navy-flat", "french-navy-model-2", "french-navy-life-3"]}, "Red": {"gallery": ["mockup", "red-flat", "red-model-2", "red-life-3"]}, "Royal Blue": {"gallery": ["mockup", "royal-blue-flat", "royal-blue-model-2", "royal-blue-life-3"]}, "Neon Orange": {"gallery": ["mockup", "neon-orange-flat", "neon-orange-model-2", "neon-orange-life-3"]}, "Neon Yellow": {"gallery": ["mockup", "neon-yellow-flat", "neon-yellow-model-2", "neon-yellow-life-3"]}, "White": {"gallery": ["mockup", "white-flat", "white-model-2", "white-life-3"]}}}, "media": {"black-flat": {"src": "assets/merch/wcm-classic-jersey-sols11939-black-flat.webp", "color": "Black", "role": "front", "alt": "Flat front of the jersey in Black", "w": 800, "h": 800}, "black-model-2": {"src": "assets/merch/wcm-classic-jersey-sols11939-black-model-2.webp", "color": "Black", "role": "model", "alt": "Worn by a model, full length in Black", "w": 800, "h": 800}, "black-life-3": {"src": "assets/merch/wcm-classic-jersey-sols11939-black-life-3.webp", "color": "Black", "role": "lifestyle", "alt": "The jersey in use in Black", "w": 800, "h": 800}, "french-navy-flat": {"src": "assets/merch/wcm-classic-jersey-sols11939-french-navy-flat.webp", "color": "French Navy", "role": "front", "alt": "Flat front of the jersey in French Navy", "w": 800, "h": 800}, "french-navy-model-2": {"src": "assets/merch/wcm-classic-jersey-sols11939-french-navy-model-2.webp", "color": "French Navy", "role": "model", "alt": "Worn by a model, full length in French Navy", "w": 800, "h": 800}, "french-navy-life-3": {"src": "assets/merch/wcm-classic-jersey-sols11939-french-navy-life-3.webp", "color": "French Navy", "role": "lifestyle", "alt": "The jersey in use in French Navy", "w": 800, "h": 800}, "red-flat": {"src": "assets/merch/wcm-classic-jersey-sols11939-red-flat.webp", "color": "Red", "role": "front", "alt": "Flat front of the jersey in Red", "w": 800, "h": 800}, "red-model-2": {"src": "assets/merch/wcm-classic-jersey-sols11939-red-model-2.webp", "color": "Red", "role": "model", "alt": "Worn by a model, full length in Red", "w": 800, "h": 800}, "red-life-3": {"src": "assets/merch/wcm-classic-jersey-sols11939-red-life-3.webp", "color": "Red", "role": "lifestyle", "alt": "The jersey in use in Red", "w": 800, "h": 800}, "royal-blue-flat": {"src": "assets/merch/wcm-classic-jersey-sols11939-royal-blue-flat.webp", "color": "Royal Blue", "role": "front", "alt": "Flat front of the jersey in Royal Blue", "w": 800, "h": 800}, "royal-blue-model-2": {"src": "assets/merch/wcm-classic-jersey-sols11939-royal-blue-model-2.webp", "color": "Royal Blue", "role": "model", "alt": "Worn by a model, full length in Royal Blue", "w": 800, "h": 800}, "royal-blue-life-3": {"src": "assets/merch/wcm-classic-jersey-sols11939-royal-blue-life-3.webp", "color": "Royal Blue", "role": "lifestyle", "alt": "The jersey in use in Royal Blue", "w": 800, "h": 800}, "neon-orange-flat": {"src": "assets/merch/wcm-classic-jersey-sols11939-neon-orange-flat.webp", "color": "Neon Orange", "role": "front", "alt": "Flat front of the jersey in Neon Orange", "w": 800, "h": 800}, "neon-orange-model-2": {"src": "assets/merch/wcm-classic-jersey-sols11939-neon-orange-model-2.webp", "color": "Neon Orange", "role": "model", "alt": "Worn by a model, full length in Neon Orange", "w": 800, "h": 800}, "neon-orange-life-3": {"src": "assets/merch/wcm-classic-jersey-sols11939-neon-orange-life-3.webp", "color": "Neon Orange", "role": "lifestyle", "alt": "The jersey in use in Neon Orange", "w": 800, "h": 800}, "neon-yellow-flat": {"src": "assets/merch/wcm-classic-jersey-sols11939-neon-yellow-flat.webp", "color": "Neon Yellow", "role": "front", "alt": "Flat front of the jersey in Neon Yellow", "w": 800, "h": 800}, "neon-yellow-model-2": {"src": "assets/merch/wcm-classic-jersey-sols11939-neon-yellow-model-2.webp", "color": "Neon Yellow", "role": "model", "alt": "Worn by a model, full length in Neon Yellow", "w": 800, "h": 800}, "neon-yellow-life-3": {"src": "assets/merch/wcm-classic-jersey-sols11939-neon-yellow-life-3.webp", "color": "Neon Yellow", "role": "lifestyle", "alt": "The jersey in use in Neon Yellow", "w": 800, "h": 800}, "white-flat": {"src": "assets/merch/wcm-classic-jersey-sols11939-white-flat.webp", "color": "White", "role": "front", "alt": "Flat front of the jersey in White", "w": 800, "h": 800}, "white-model-2": {"src": "assets/merch/wcm-classic-jersey-sols11939-white-model-2.webp", "color": "White", "role": "model", "alt": "Worn by a model, full length in White", "w": 800, "h": 800}, "white-life-3": {"src": "assets/merch/wcm-classic-jersey-sols11939-white-life-3.webp", "color": "White", "role": "lifestyle", "alt": "The jersey in use in White", "w": 800, "h": 800}}},
    "wcm-glitch-red-zip-ls14003": { published: true, presentation: { defaultColor: "Black", fallbackColor: "White", colorOrder: ["Black", "White", "Oatmeal Heather"] } },
    "wcm-classic-front-m2580": { published: true, presentation: { defaultColor: "Team Red", fallbackColor: "Black", colorOrder: ["Team Red", "Black"] } },
    "wcm-glitch-black-emb-polo-sols11362": { published: true, presentation: { defaultColor: "Red", fallbackColor: "White", colorOrder: ["Red", "White", "Sand", "Grey Melange", "Mouse Grey", "Navy", "Black"] } },
    // Nahrazeno produktem wcm-classic-left-zip-ls14003 (logo mimo zip); data zůstávají kvůli starým objednávkám
    "wcm-classic-chest-zip-ls14003": { published: false },
    // Faded White skrytá: bílý potisk na ní není vidět
    "wcm-glitch-white-5082": { published: true, presentation: { defaultColor: "Faded Black", fallbackColor: "Faded Coal", visibleColors: ["Faded Black", "Faded Coal", "Faded Indigo", "Faded Grey", "Faded Khaki", "Faded Eucalyptus", "Faded Bone"], colorOrder: ["Faded Black", "Faded Coal", "Faded Indigo", "Faded Grey", "Faded Khaki", "Faded Eucalyptus", "Faded Bone"] } },
    "wcm-glitch-black-emb-beanie-1501kc": { published: true, presentation: { defaultColor: "Red", fallbackColor: "Gold", colorOrder: ["Red", "Gold", "Baby Pink", "Olive", "Dark Grey", "Navy", "Brown", "Black"] } },
    // Tatáž kšiltovka a motiv ve zlaté, jen nepatrně užší W: nechána jedna (wcm-w-gold-emb-cap-18-1248)
    "wcm-w-ornament-gold-emb-cap-18-1248": { published: false, replacedBy: "wcm-w-gold-emb-cap-18-1248" },
    "wcm-w-black-emb-cap-18-1248": { published: true, presentation: { defaultColor: "Red", fallbackColor: "Pink", colorOrder: ["Red", "Pink", "Charcoal Grey", "Navy", "Maroon", "Black"] } },
    // Čtyřřádkové Calm Down nahradila dvouřádková trička wcm-calm-white-3001 a wcm-calm-black-3001; data zůstávají kvůli starým objednávkám
    "wcm-calm-tee": { published: false },
    "wcm-calm-tee-w": { published: false },
    "wcm-calm-white-3001": { published: true, presentation: { defaultColor: "Black", fallbackColor: "Cardinal", colorOrder: ["Black", "Cardinal", "Vintage Black", "Dark Grey", "Dark Grey Heather", "Navy", "Heather Navy", "Maroon", "Berry", "Military Green", "Aqua", "Pink"] } },
    "wcm-calm-black-3001": { published: true, presentation: { defaultColor: "White", fallbackColor: "Natural", colorOrder: ["White", "Natural", "Athletic Heather", "Pink", "Aqua", "Military Green", "True Royal", "Forest", "Navy", "Dark Grey Heather", "Black"] } },
    "wcm-glitch-black-emb-dad-hat-6245cm": { published: true, presentation: { defaultColor: "Cranberry", fallbackColor: "White", colorOrder: ["Cranberry", "White", "Light Blue", "Spruce", "Green Camo", "Dark Grey", "Navy", "Black"] } },
    "wcm-glitch-amber-6400": { published: true, presentation: { defaultColor: "Black", fallbackColor: "Navy", colorOrder: ["Black", "Navy", "Heather Navy", "Dark Grey Heather", "Maroon", "Heather Red", "Mauve", "Heather Mauve", "Forest Green", "Military Green", "Sage", "Heather Deep Teal", "Heather Blue Lagoon", "Heather True Royal"] } },
    // Černé slunce: karta ukazuje nejdřív světlou barvu, na černé je motiv tón v tónu
    "mr-sunray-black-m2480": { published: true, presentation: { defaultColor: "White", fallbackColor: "Dusty Rose", colorOrder: ["White", "Dusty Rose", "Light Pink", "Agave", "Team Red", "Cardinal", "Forest Green", "Navy Blazer", "Black"] } },
    // ---- Pilot etapy 1: vícebarevné tričko ----
    "mr-magic-tee": {
      published: true,
      featured: true,
      sortOrder: 10,
      collections: ["magic-fragments", "soft-power"],
      description: "Heavyweight garment-dyed tee: the Maisha Ray sunrise emblem on the chest, the Magic Fragments artwork on the back.",
      idea: "The rising-sun emblem on the chest and the full Magic Fragments cover on the back, on a soft heavyweight tee.",
      print: { front: "Maisha Ray, under a rising-sun emblem", back: "Magic Fragments album artwork" },
      styles: ["mr-magic-tee", "mr-magic-tee-w"],
      presentation: {
        defaultColor: "Ivory",
        fallbackColor: "Sandstone",
        colorOrder: ["Ivory", "Sandstone", "Mustard", "Pepper", "Black"],
        cardStyle: "studio",
        byColor: {
          Ivory: { primary: "mockup", hover: "ivory-back", gallery: ["mockup", "ivory-back", "ivory-model", "ivory-model-back", "iv-detail"] },
          Sandstone: { primary: "mockup", hover: "sandstone-model", gallery: ["mockup", "sandstone-model", "sa-detail"] },
          Mustard: { primary: "mockup", hover: "mustard-model", gallery: ["mockup", "mustard-model", "mu-detail"] },
          Pepper: { primary: "mockup", hover: "pepper-back", gallery: ["mockup", "pepper-back", "pepper-model", "pepper-model-back", "pe-detail"] },
          Black: { primary: "mockup", hover: "black-back", gallery: ["mockup", "black-back", "black-model", "black-model-back", "bl-detail"] },
        },
      },
      media: {
        "black-back": {"src": "assets/merch/mr-magic-tee-black-back.webp", "color": "Black", "role": "back", "alt": "Back of the tee in Black", "w": 800, "h": 800},
        "black-model": {"src": "assets/merch/mr-magic-tee-black-model.webp", "color": "Black", "role": "model", "alt": "Worn by a model, front, in Black", "w": 800, "h": 800},
        "black-model-back": {"src": "assets/merch/mr-magic-tee-black-model-back.webp", "color": "Black", "role": "model", "alt": "Worn by a model, back, in Black", "w": 800, "h": 800},
        "pepper-back": {"src": "assets/merch/mr-magic-tee-pepper-back.webp", "color": "Pepper", "role": "back", "alt": "Back of the tee in Pepper", "w": 800, "h": 800},
        "pepper-model": {"src": "assets/merch/mr-magic-tee-pepper-model.webp", "color": "Pepper", "role": "model", "alt": "Worn by a model, front, in Pepper", "w": 800, "h": 800},
        "pepper-model-back": {"src": "assets/merch/mr-magic-tee-pepper-model-back.webp", "color": "Pepper", "role": "model", "alt": "Worn by a model, back, in Pepper", "w": 800, "h": 800},
        "sandstone-model": {"src": "assets/merch/mr-magic-tee-sandstone-model.webp", "color": "Sandstone", "role": "model", "alt": "Worn by a model, front, in Sandstone", "w": 800, "h": 800},
        "mustard-model": {"src": "assets/merch/mr-magic-tee-mustard-model.webp", "color": "Mustard", "role": "model", "alt": "Worn by a model, front, in Mustard", "w": 800, "h": 800},
        "ivory-back": {"src": "assets/merch/mr-magic-tee-ivory-back.webp", "color": "Ivory", "role": "back", "alt": "Back of the tee in Ivory", "w": 800, "h": 800},
        "ivory-model": {"src": "assets/merch/mr-magic-tee-ivory-model.webp", "color": "Ivory", "role": "model", "alt": "Worn by a model, front, in Ivory", "w": 800, "h": 800},
        "ivory-model-back": {"src": "assets/merch/mr-magic-tee-ivory-model-back.webp", "color": "Ivory", "role": "model", "alt": "Worn by a model, back, in Ivory", "w": 800, "h": 800},
        "iv-detail": { src: "assets/merch/mr-magic-tee-ivory-detail.webp", color: "Ivory", role: "detail", alt: "Close-up of the front print on the Ivory tee: Maisha Ray wordmark under a rising-sun emblem", w: 540, h: 540 },
        "sa-detail": { src: "assets/merch/mr-magic-tee-sandstone-detail.webp", color: "Sandstone", role: "detail", alt: "Close-up of the front print on the Sandstone tee", w: 540, h: 540 },
        "mu-detail": { src: "assets/merch/mr-magic-tee-mustard-detail.webp", color: "Mustard", role: "detail", alt: "Close-up of the front print on the Mustard tee", w: 540, h: 540 },
        "pe-detail": { src: "assets/merch/mr-magic-tee-pepper-detail.webp", color: "Pepper", role: "detail", alt: "Close-up of the front print on the Pepper tee", w: 540, h: 540 },
        "bl-detail": { src: "assets/merch/mr-magic-tee-black-detail.webp", color: "Black", role: "detail", alt: "Close-up of the front print on the Black tee", w: 540, h: 540 },
      },
      music: { release: "magic-fragments" },
      related: ["mr-magic-tee-w", "mr-sunray-crew", "mr-lyric-tee", "mr-tourist-tote"],
      todo: [
        "Photos: back view and model shots added from the Printful mockup generator for Ivory, Pepper and Black; Sandstone and Mustard have the model shot only",
        "Print technique (DTG / embroidery) and print size on the garment",
        "Care instructions",
        "Composition per colour (Printful lists only 100% ring-spun cotton)",
        "Link to returns and complaints policy (no page on the site yet)",
      ],
    },

    // ---- Pilot etapy 1: položka bez velikostí ----
    "tm-enamel-mug": {
      published: true,
      featured: true,
      sortOrder: 20,
      collections: ["friendly-fire"],
      description: "White enamel camp mug with a line from No Parade for This on Friendly Fire.",
      idea: "A line from No Parade for This, from the Taylor Milles album Friendly Fire, on a light enamel camp mug.",
      print: { front: "…Till the man inside comes home. — Friendly Fire" },
      music: { release: "friendly-fire", track: "1ykoRPNF0wUPc1NRxDHOok" },
      related: ["tm-road-tee", "tm-trucker", "tm-patch", "tm-openland-poster"],
      todo: [
        "Check the full printed text against the print file (the mockup shows only “…the man inside comes home.” and “Friendly Fire”)",
        "Photos: second side, mug in use (scale)",
      ],
    },

    // ---- Mikiny a trička s potiskem zad: fotky zad z generátoru mockupů Printfulu (karta ukazuje u mikin záda jako první) ----
    "wcm-reallife-hoodie": {"published": true, "collections": ["real-life"], "print": {"front": "WCM logo on the chest", "back": "Real Life Shit album artwork"}, "music": {"release": "real-life-shit"}, "presentation": {"byColor": {"Black": {"gallery": ["mockup", "black-back"], "primary": "black-back", "hover": "mockup"}, "Charcoal Heather": {"gallery": ["mockup", "charcoal-heather-back"], "primary": "charcoal-heather-back", "hover": "mockup"}, "Vintage Black": {"gallery": ["mockup", "vintage-black-back"], "primary": "vintage-black-back", "hover": "mockup"}, "Carbon Grey": {"gallery": ["mockup", "carbon-grey-back"], "primary": "carbon-grey-back", "hover": "mockup"}}}, "media": {"black-back": {"src": "assets/merch/wcm-reallife-hoodie-black-model-back.webp", "color": "Black", "role": "back", "alt": "Back of the hoodie in Black", "w": 800, "h": 800}, "charcoal-heather-back": {"src": "assets/merch/wcm-reallife-hoodie-charcoal-heather-model-back.webp", "color": "Charcoal Heather", "role": "back", "alt": "Back of the hoodie in Charcoal Heather", "w": 800, "h": 800}, "vintage-black-back": {"src": "assets/merch/wcm-reallife-hoodie-vintage-black-back.webp", "color": "Vintage Black", "role": "back", "alt": "Back of the hoodie in Vintage Black", "w": 800, "h": 800}, "carbon-grey-back": {"src": "assets/merch/wcm-reallife-hoodie-carbon-grey-model-back.webp", "color": "Carbon Grey", "role": "back", "alt": "Back of the hoodie in Carbon Grey", "w": 800, "h": 800}}},
    "ls-connections-hoodie": {"published": true, "collections": ["connections"], "print": {"front": "Ludwig Smith wordmark", "back": "Connections album artwork"}, "music": {"release": "connections"}, "presentation": {"byColor": {"Black": {"gallery": ["mockup", "black-back"], "primary": "black-back", "hover": "mockup"}, "Navy Blazer": {"gallery": ["mockup", "navy-blazer-back"], "primary": "navy-blazer-back", "hover": "mockup"}, "Vintage Black": {"gallery": ["mockup", "vintage-black-back"], "primary": "vintage-black-back", "hover": "mockup"}}}, "media": {"black-back": {"src": "assets/merch/ls-connections-hoodie-black-model-back.webp", "color": "Black", "role": "back", "alt": "Back of the hoodie in Black", "w": 800, "h": 800}, "navy-blazer-back": {"src": "assets/merch/ls-connections-hoodie-navy-blazer-model-back.webp", "color": "Navy Blazer", "role": "back", "alt": "Back of the hoodie in Navy Blazer", "w": 800, "h": 800}, "vintage-black-back": {"src": "assets/merch/ls-connections-hoodie-vintage-black-back.webp", "color": "Vintage Black", "role": "back", "alt": "Back of the hoodie in Vintage Black", "w": 800, "h": 800}}},
    // ---- Ludwig Smith: Turn the Lights On (2026-12-30) ----
    "ls-lightbox-4719": {"presentation": {"defaultColor": "Navy"}, "published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "6yep2lnsY5SKFrWIfMHU1Q"}},
    "ls-sunrise-5161": {"presentation": {"defaultColor": "Cobalt"}, "published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "0OOkHFbY6w5C6eX8XftcqB"}},
    "ls-lookback-m2480": {"presentation": {"defaultColor": "Cardinal"}, "published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on"}, "print": {"back": "“DON'T LOOK BACK” in large white letters"}},
    "ls-spotlight-1717": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on"}},
    "ls-lightbox-3001": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "6yep2lnsY5SKFrWIfMHU1Q"}},
    "ls-halo-5082": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "34wANn61AAjx6ca3qX4PJn"}},
    "ls-louder-1717": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on"}},
    "ls-fusion-1717": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on"}},
    "ls-fireworks-3001": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "1RbJV91LvrZJgc8aO1flnj"}},
    "ls-shadows-3501": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "0fHXCh2iOkUAFsoQsKgqdG"}},
    "ls-lights-polo-sols11362": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "6yep2lnsY5SKFrWIfMHU1Q"}},
    "ls-neon-heart-6400": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "6mhLyX4bLfv216gJVCVw8e"}},
    "ls-neon-hearts-6400": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "6mhLyX4bLfv216gJVCVw8e"}},
    "ls-guitarist-emb-cap-b682": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on"}},
    "ls-lights-emb-cap-6245cm": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "6yep2lnsY5SKFrWIfMHU1Q"}},
    "ls-downtempo-emb-beanie-nelson": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on"}},
    "ls-genres-tote-ec8000": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on"}},
    "ls-midnight-mug": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "6hhbgyBfVSoHa5sBW3U7g2"}},
    "ls-lights-pillow": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "6yep2lnsY5SKFrWIfMHU1Q"}, "print": {"front": "The “TURN THE LIGHTS ON” lightbox, switched on, on violet", "back": "The same lightbox, switched off"}},
    "ls-disco-airpods": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "66ec3GoB2CRPHpwKfBrlcM"}},
    "ls-lights-holo-sticker": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on", "track": "6yep2lnsY5SKFrWIfMHU1Q"}},
    "ls-lights-sticker-sheet": {"published": true, "collections": ["turn-the-lights-on"], "music": {"release": "turn-the-lights-on"}},
    "ls-unseen-4719": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "1NavVpSRzTqqy3PX7iD8se"}},
    // Záda jsou v Printfulu zatím bez potisku (bílá): zveřejnit až po doplnění motivu na záda
    "wcm-13-jersey": {"hideColour": true},
    "wcm-13-jersey-y": {"hideColour": true},
    "ls-streams-crew-aop": {"hideColour": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds"}},
    "ls-soft-1566": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "5lVIOBUQEAov9cReK8euB6"}, "print": {"back": "“SOFT HAPPINESS” above a sound wave that calms into a straight line"}},
    "ls-unseen-5082": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "1NavVpSRzTqqy3PX7iD8se"}},
    "ls-mirror-teal-1717": {"presentation": {"defaultColor": "Mystic Blue"}, "published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "2los43VEcpcBMH9AHaBGKh"}},
    "ls-mirror-navy-1717": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "2los43VEcpcBMH9AHaBGKh"}},
    "ls-burn-3001": {"presentation": {"defaultColor": "Maroon"}, "published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "18ZleWsvMHhIeaVEUiVxUL"}},
    // Záda jsou v Printfulu zatím bez potisku (bílá): zveřejnit až po doplnění motivu na záda
    "ls-streams-tee-aop": {"hideColour": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds"}},
    "ls-layers-3501": {"presentation": {"defaultColor": "Navy"}, "published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "1RT7se2Z8Tl6BH1SMA58Ig"}},
    "ls-missing-orange-6400": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "6n2ootCU8Bs9qoaUSW6oxb"}},
    "ls-missing-navy-6400": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "6n2ootCU8Bs9qoaUSW6oxb"}},
    "ls-unseen-polo-64800l": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "1NavVpSRzTqqy3PX7iD8se"}},
    "ls-unseen-white-emb-cap-6245cm": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "1NavVpSRzTqqy3PX7iD8se"}},
    "ls-unseen-navy-emb-cap-6245cm": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "1NavVpSRzTqqy3PX7iD8se"}},
    "ls-unseen-emb-cap-ccwc0": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "1NavVpSRzTqqy3PX7iD8se"}},
    "ls-dream-orange-emb-beanie-nelson": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "1iDTGEJVqdQaZitC8oMtxS"}},
    "ls-dream-navy-emb-beanie-nelson": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "1iDTGEJVqdQaZitC8oMtxS"}},
    "ls-opens-tote-w101": {"presentation": {"defaultColor": "Burgundy"}, "published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "4ah5UMZo1GKKxGTm3pfmkS"}},
    // Motiv nesahá až ke krajům (dole bílý pruh): zveřejnit až po roztažení motivu v Printfulu
    "ls-unseen-drawstring": {"hideColour": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "1NavVpSRzTqqy3PX7iD8se"}},
    "ls-layers-laptop": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "1RT7se2Z8Tl6BH1SMA58Ig"}},
    "ls-words-orange-mug": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "4tfiRHs0pvD9HxPctV1ehU"}},
    "ls-words-blue-mug": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds", "track": "4tfiRHs0pvD9HxPctV1ehU"}},
    "ls-unseen-sticker-sheet": {"published": true, "collections": ["into-unseen-worlds"], "music": {"release": "into-unseen-worlds"}},
    // Pilot skladu: Road to Light Tour Tee (worker/stock.js hlídá sklad v Printfulu). Pořadí barev podle zadání 03; Khaki zůstává za nimi.
    "tm-wordmark-m2580": { published: true, presentation: { defaultColor: "Bone", fallbackColor: "White" } },
    "tm-wordmark-6400": { published: true, presentation: { defaultColor: "Heather Blue Lagoon", fallbackColor: "Sage" } },
    "tm-hat-black-emb-cap-6245cm": { published: true, presentation: { defaultColor: "Cranberry", fallbackColor: "Khaki" } },
    "tm-logo-5082": { published: true, presentation: { defaultColor: "Faded Bone", fallbackColor: "Faded White" } },
    "tm-road-tee": {"published": true, "collections": ["the-open-road"], "print": {"front": "Road to Light cover", "back": "Taylor Milles · release list · American Roots. Human Stories."}, "music": {"release": "road-to-light"}, "presentation": {"defaultColor": "Moss", "fallbackColor": "Sandstone", "colorOrder": ["Moss", "Sandstone", "Ivory", "Blue Jean", "Pepper"], "byColor": {"Sandstone": {"gallery": ["mockup", "sandstone-model"], "hover": "sandstone-model"}, "Khaki": {"gallery": ["mockup", "khaki-model"], "hover": "khaki-model"}, "Ivory": {"gallery": ["mockup", "ivory-back", "ivory-model", "ivory-model-back"], "hover": "ivory-back"}, "Pepper": {"gallery": ["mockup", "pepper-back", "pepper-model", "pepper-model-back"], "hover": "pepper-back"}, "Moss": {"gallery": ["mockup", "moss-back", "moss-model", "moss-model-back"], "hover": "moss-back"}, "Blue Jean": {"gallery": ["mockup", "blue-jean-back", "blue-jean-model", "blue-jean-model-back"], "hover": "blue-jean-back"}}}, "media": {"sandstone-model": {"src": "assets/merch/tm-road-tee-sandstone-model.webp", "color": "Sandstone", "role": "model", "alt": "Worn by a model, front, in Sandstone", "w": 800, "h": 800}, "khaki-model": {"src": "assets/merch/tm-road-tee-khaki-model.webp", "color": "Khaki", "role": "model", "alt": "Worn by a model, front, in Khaki", "w": 800, "h": 800}, "ivory-back": {"src": "assets/merch/tm-road-tee-ivory-back.webp", "color": "Ivory", "role": "back", "alt": "Back of the tee in Ivory", "w": 800, "h": 800}, "ivory-model": {"src": "assets/merch/tm-road-tee-ivory-model.webp", "color": "Ivory", "role": "model", "alt": "Worn by a model, front, in Ivory", "w": 800, "h": 800}, "ivory-model-back": {"src": "assets/merch/tm-road-tee-ivory-model-back.webp", "color": "Ivory", "role": "model", "alt": "Worn by a model, back, in Ivory", "w": 800, "h": 800}, "pepper-back": {"src": "assets/merch/tm-road-tee-pepper-back.webp", "color": "Pepper", "role": "back", "alt": "Back of the tee in Pepper", "w": 800, "h": 800}, "pepper-model": {"src": "assets/merch/tm-road-tee-pepper-model.webp", "color": "Pepper", "role": "model", "alt": "Worn by a model, front, in Pepper", "w": 800, "h": 800}, "pepper-model-back": {"src": "assets/merch/tm-road-tee-pepper-model-back.webp", "color": "Pepper", "role": "model", "alt": "Worn by a model, back, in Pepper", "w": 800, "h": 800}, "moss-back": {"src": "assets/merch/tm-road-tee-moss-back.webp", "color": "Moss", "role": "back", "alt": "Back of the tee in Moss", "w": 800, "h": 800}, "moss-model": {"src": "assets/merch/tm-road-tee-moss-model.webp", "color": "Moss", "role": "model", "alt": "Worn by a model, front, in Moss", "w": 800, "h": 800}, "moss-model-back": {"src": "assets/merch/tm-road-tee-moss-model-back.webp", "color": "Moss", "role": "model", "alt": "Worn by a model, back, in Moss", "w": 800, "h": 800}, "blue-jean-back": {"src": "assets/merch/tm-road-tee-blue-jean-back.webp", "color": "Blue Jean", "role": "back", "alt": "Back of the tee in Blue Jean", "w": 800, "h": 800}, "blue-jean-model": {"src": "assets/merch/tm-road-tee-blue-jean-model.webp", "color": "Blue Jean", "role": "model", "alt": "Worn by a model, front, in Blue Jean", "w": 800, "h": 800}, "blue-jean-model-back": {"src": "assets/merch/tm-road-tee-blue-jean-model-back.webp", "color": "Blue Jean", "role": "model", "alt": "Worn by a model, back, in Blue Jean", "w": 800, "h": 800}}},
  },
};

// ---- Přepis motivu (The Design → Front / Back). Přepsáno z tiskových podkladů v Printfulu; záznam u produktu výše má přednost. ----
window.MERCH_EDITORIAL.prints = {
  "ls-afterglow-tee": { front: "The glowing window from the Afterglow Is Gone cover" },
  "ls-lights-tee": { front: "“TURN THE LIGHTS ON” in a black lightbox frame" },
  "ls-lightbox-4719": { front: "The “TURN THE LIGHTS ON” lightbox, glowing white" },
  "ls-sunrise-5161": { front: "“ONE MORE SUNRISE” under a thin horizon line and a rising sun" },
  "ls-spotlight-1717": { front: "A guitarist in silhouette under a violet spotlight" },
  "ls-lightbox-3001": { front: "The “TURN THE LIGHTS ON” lightbox, glowing white" },
  "ls-halo-5082": { front: "“HALO RISING” under a floating halo" },
  "ls-louder-1717": { front: "“LOVE IS LOUDER IN THE QUIET” on a lightbox, the last line dimmed in violet" },
  "ls-fusion-1717": { front: "“FUSION” on a small lightbox" },
  "ls-fireworks-3001": { front: "“FIREWORKS IN MY BLOOD” in white, the last word in red" },
  "ls-shadows-3501": { front: "“DANCING IN THE SHADOWS” in white, the last word in violet" },
  "ls-lights-polo-sols11362": { front: "A small “TURN THE LIGHTS ON” lightbox on the left chest" },
  "ls-neon-heart-6400": { front: "“NEON HEARTS” inside a violet neon heart" },
  "ls-neon-hearts-6400": { front: "“NEON HEARTS” in white and red" },
  "ls-guitarist-emb-cap-b682": { front: "A guitarist in a spotlight, embroidered in white, black and purple" },
  "ls-lights-emb-cap-6245cm": { front: "The “TURN THE LIGHTS ON” lightbox embroidered in white thread" },
  "ls-downtempo-emb-beanie-nelson": { front: "“DOWNTEMPO” on the cuff, embroidered in white thread" },
  "ls-genres-tote-ec8000": { front: "A four-line lightbox: “DOWNTEMPO / TRIP-HOP / ACID SYNTH / SPACE POP”" },
  "ls-midnight-mug": { front: "“COFFEE AT MIDNIGHT” on a lightbox" },
  "ls-disco-airpods": { front: "“SILENT DISCO” on a lightbox" },
  "ls-lights-holo-sticker": { front: "The “TURN THE LIGHTS ON” lightbox on holographic vinyl" },
  "ls-lights-sticker-sheet": { front: "A sheet of stickers: lightboxes, the neon heart, the halo and the guitarist" },
  "ls-unseen-4719": { front: "The streams of light from the Into Unseen Worlds cover, with the album lettering" },
  "ls-streams-crew-aop": { front: "The streams of light from the album cover, across the front and sleeves", back: "Plain black" },
  "ls-unseen-5082": { front: "The figure from the album cover facing the light, with the album lettering" },
  "ls-mirror-teal-1717": { front: "“WORLD BEHIND THE MIRROR” with a teal reflection breaking into lines" },
  "ls-mirror-navy-1717": { front: "“WORLD BEHIND THE MIRROR” with a navy reflection breaking into lines" },
  "ls-burn-3001": { front: "“LET ME BURN” glowing from red to yellow" },
  "ls-streams-tee-aop": { front: "The streams of light from the album cover, across the front and sleeves", back: "Plain black" },
  "ls-layers-3501": { front: "“INTO HIDDEN LAYERS” with outlines echoing in the cover colours" },
  "ls-missing-orange-6400": { front: "“NOTHING MISSING” in white with an orange line in place of the I" },
  "ls-missing-navy-6400": { front: "“NOTHING MISSING” in white with a navy line in place of the I" },
  "ls-unseen-polo-64800l": { front: "“INTO UNSEEN WORLDS” small in blue on the left chest" },
  "ls-unseen-white-emb-cap-6245cm": { front: "“INTO UNSEEN WORLDS” embroidered in white thread" },
  "ls-unseen-navy-emb-cap-6245cm": { front: "“INTO UNSEEN WORLDS” embroidered in navy thread" },
  "ls-unseen-emb-cap-ccwc0": { front: "“INTO UNSEEN WORLDS” in two lines, embroidered in navy thread" },
  "ls-dream-orange-emb-beanie-nelson": { front: "“DREAM LOGIC” on the cuff, the second word upside down in orange thread" },
  "ls-dream-navy-emb-beanie-nelson": { front: "“DREAM LOGIC” on the cuff in navy and white thread, the second word upside down" },
  "ls-opens-tote-w101": { front: "“EVERYTHING OPENS OPENS OPENS OPENS”, each line wider and in its own colour" },
  "ls-unseen-drawstring": { front: "The full Into Unseen Worlds cover with the album lettering" },
  "ls-layers-laptop": { front: "“INTO HIDDEN LAYERS” over the streams of light from the album cover" },
  "ls-words-orange-mug": { front: "Two orange quotation marks above “BEFORE WORDS”" },
  "ls-words-blue-mug": { front: "Two blue quotation marks above “BEFORE WORDS”" },
  "ls-unseen-sticker-sheet": { front: "A sheet of stickers: the album cover and the song titles" },
  "ls-notebook": { front: "“Write small. Mean big.” · LUDWIG SMITH, with a green spine stripe" },
  "ls-unseen-framed": { front: "Into Unseen Worlds album art · INTO UNSEEN WORLDS · Ludwig Smith · 2026" },
  "ls-ymw-crew": { front: "“YOU / ME / WE” in tall stacked letters" },
  "ls-ymw-tee": { front: "“YOU / ME / WE” in tall stacked letters" },
  "ls-ymw-tee-w": { front: "“YOU / ME / WE” in tall stacked letters" },
  "ls-ymw-tee-y": { front: "“YOU / ME / WE” in tall stacked letters" },
  "mr-lyric-tee": { front: "“My silence is not a question. / My softness is not a sign.”" },
  "mr-lyric-tee-w": { front: "“My silence is not a question. / My softness is not a sign.”" },
  "mr-magic-tee-w": { front: "Maisha Ray, under a rising-sun emblem", back: "Magic Fragments album artwork" },
  "mr-sacred-framed": { front: "Sacred Touch album art · SACRED TOUCH · Maisha Ray · 2025" },
  "mr-sacred-poster": { front: "Sacred Touch album art · SACRED TOUCH · Maisha Ray · 2025" },
  "mr-sunray-crew": { front: "Small Maisha Ray sunray logo on the chest, embroidered" },
  "mr-ticket-sticker": { front: "A train ticket: “LAST TRAIN HOME · Paris → wherever you are · Maisha Ray”" },
  "mr-tourist-tote": { front: "The I'm Just a Tourist cover in a soft round vignette" },
  "rbm-chakras-mug": { front: "Love Your Chakras artwork, all around the mug" },
  "rbm-china-framed": { front: "Songs of Ancient China album art · SONGS OF ANCIENT CHINA · Red Box Music · 2025" },
  "rbm-china-mug": { front: "Songs of Ancient China cover: plum blossom, butterflies and brush lettering" },
  "rbm-grandpa-baby": { front: "The Grandpa's Songs for Kids cover" },
  "rbm-grandpa-tee-t": { front: "The Grandpa's Songs for Kids cover" },
  "rbm-grandpa-tee-y": { front: "The Grandpa's Songs for Kids cover" },
  "rbm-heart-beanie": { front: "One pink pixel heart on the cuff" },
  "rbm-hearts-crew": { front: "Six pixel hearts in pink and green, three rows of two" },
  "rbm-logo-hoodie": { front: "“red box music” logo across the chest" },
  "rbm-logo-tee": { front: "“red box music” logo across the chest" },
  "rbm-logo-tee-w": { front: "“red box music” logo across the chest" },
  "rbm-logo-tee-y": { front: "“red box music” logo across the chest" },
  "rbm-loops-socks": { front: "Love in Loops artwork: a tunnel of neon hearts" },
  "rbm-machine-tote": { front: "The Sex with the Machine cover" },
  "tm-beanie": { front: "“TAYLOR MILLES” on the cuff" },
  "tm-openland-framed": { front: "Open Land, Wide Sky album art · OPEN LAND · WIDE SKY · Taylor Milles · 2026" },
  "tm-openland-poster": { front: "Open Land, Wide Sky album art · OPEN LAND · WIDE SKY · Taylor Milles · 2026" },
  "tm-patch": { front: "“TAYLOR [cowboy hat] MILLES · AMERICAN ROOTS” on a round white patch" },
  "tm-road-tee-w": { front: "Road to Light cover: TAYLOR MILLES · ROAD TO LIGHT" },
  "tm-road-tee-y": { front: "Road to Light cover: TAYLOR MILLES · ROAD TO LIGHT" },
  "tm-trucker": { front: "“TAYLOR [cowboy hat] MILLES” logo" },
  "wcm-13-jersey": { front: "Big gold 13 · DEADLY SINS", back: "Number 13" },
  "wcm-13-jersey-y": { front: "Big gold 13", back: "Number 13" },
  "wcm-calm-tee": { front: "“DON'T TELL ME TO CALM DOWN. I'VE SEEN TOO MUCH.”" },
  "wcm-calm-tee-w": { front: "“DON'T TELL ME TO CALM DOWN. I'VE SEEN TOO MUCH.”" },
  "wcm-pig-hoodie": { front: "The System Songs pig · SYSTEM SONGS · WEST COAST MESS" },
  "wcm-pig-tee": { front: "The System Songs pig · SYSTEM SONGS · WEST COAST MESS" },
  "wcm-puff-poster": { front: "Don't Puff, Daddy album art · DON'T PUFF, DADDY · West Coast Mess · 2025" },
  "wcm-rx-sticker": { front: "A prescription label: “Rx · WEST COAST MESS · TAKE HALF TWICE A DAY! · Play loud. Repeat as needed. Refills: unlimited”" },
  "wcm-rx-tee": { front: "A prescription label: “Rx · WEST COAST MESS · TAKE HALF TWICE A DAY! · Play loud. Repeat as needed. Refills: unlimited”" },
  "wcm-trucker": { front: "WCM logo" },
  "wcm-classic-gold-1717": { front: "WEST COAST MESS classic logo in gold" },
  "wcm-classic-gold-1717-ii": { front: "WEST COAST MESS classic logo in gold" },
  "wcm-glitch-original-3001": { front: "WCM glitch logo in amber on a red block" },
  "wcm-glitch-gold-emb-5082": { front: "WCM glitch logo on the left chest, embroidered in gold thread" },
  "wcm-glitch-black-emb-5082": { front: "WCM glitch logo on the left chest, embroidered in black thread" },
  "wcm-glitch-amber-6400": { front: "WCM glitch logo in an amber-to-yellow gradient" },
  "wcm-classic-pink-emb-sols03568": { front: "WEST COAST MESS classic logo on the left chest, embroidered in pink thread" },
  "wcm-classic-orange-emb-3719": { front: "WEST COAST MESS classic logo on the left chest, embroidered in orange thread" },
  "wcm-classic-jersey-sols11939": { front: "WEST COAST MESS classic logo in gold" },
  "wcm-classic-trucker-6006": { front: "WEST COAST MESS classic logo in gold" },
  "wcm-classic-left-zip-ls14003": { front: "WEST COAST MESS classic logo in gold on the left chest" },
  "wcm-classic-back-zip-ls14003": { back: "WEST COAST MESS classic logo in gold" },
  "wcm-glitch-amber-zip-ls14003": { front: "WCM glitch logo in an amber-to-yellow gradient on the left chest" },
  "wcm-w-gold-emb-zip-ls14003": { front: "Ornamental WCM W on the left chest, embroidered in gold thread" },
  "wcm-13-mess-tee-1717": { back: "MESS and the number 13 in gold" },
  "wcm-glitch-white-5082": { front: "WCM glitch logo in white on the chest" },
  "wcm-w-socks": { front: "Ornamental WCM W in gold" },
  "wcm-w-gold-emb-socks-sc200": { front: "Ornamental WCM W embroidered in gold thread" },
  "wcm-glitch-gold-emb-beanie-stau295": { front: "WCM glitch logo embroidered in gold thread" },
  "wcm-glitch-original-emb-beanie-1501kc": { front: "WCM glitch logo embroidered in gold on a red block" },
  "wcm-glitch-black-emb-beanie-1501kc": { front: "WCM glitch logo embroidered in black thread" },
  "wcm-w-gold-emb-cap-18-1248": { front: "Ornamental WCM W embroidered in gold thread" },
  "wcm-w-black-emb-cap-18-1248": { front: "Ornamental WCM W embroidered in black thread" },
  "wcm-calm-white-3001": { front: "“DON'T TELL ME TO CALM DOWN.” in white" },
  "wcm-calm-black-3001": { front: "“DON'T TELL ME TO CALM DOWN.” in black" },
  "wcm-glitch-black-emb-dad-hat-6245cm": { front: "WCM glitch logo embroidered in black thread" },
  "wcm-glitch-gold-center-emb-m2580": { front: "WCM glitch logo across the chest, large embroidery in gold thread" },
  "wcm-glitch-gold-chest-emb-m2580": { front: "WCM glitch logo on the left chest, embroidered in gold thread" },
  "wcm-glitch-black-emb-polo-sols11362": { front: "WCM glitch logo on the left chest, embroidered in black thread" },
  "wcm-classic-gold-emb-trucker-6606": { front: "WEST COAST MESS classic logo, embroidered in gold thread" },
  "wcm-glitch-original-emb-trucker-6606": { front: "WCM glitch logo embroidered in gold on a red block" },
  "wcm-glitch-amber-emb-trucker-6606": { front: "WCM glitch logo embroidered in gold thread" },
  "wcm-glitch-original-emb-dad-hat-104-1018": { front: "WCM glitch logo embroidered in gold on a red block" },
  "wcm-glitch-original-mug": { front: "WCM glitch logo in amber on a red block" },
  "mr-signature-6400": { front: "Maisha Ray wordmark under a rising sun, in a warm gradient across the chest" },
  "mr-signature-chest-6400": { front: "Maisha Ray wordmark under a rising sun, in a warm gradient on the left chest" },
  "mr-sunray-chest-6400": { front: "The Maisha Ray sun in an orange gradient on the left chest" },
  "mr-sunray-1012": { front: "A large Maisha Ray sun in an orange gradient" },
   "mr-sunray-chest-1012": { front: "A small Maisha Ray sun in an orange gradient" },
  "mr-signature-white-1012": { front: "Maisha Ray wordmark under a rising sun, in white" },
  "mr-sunray-1717": { front: "The Maisha Ray sun in an orange gradient on the left chest" },
  "mr-signature-1717": { front: "Maisha Ray wordmark under a rising sun, in a warm gradient on the left chest" },
  "mr-signature-satw002": { front: "Maisha Ray wordmark under a rising sun, in a warm gradient on the left chest" },
  "mr-sunray-6682": { front: "The Maisha Ray sun in an orange gradient" },
  "mr-sunray-pink-emb-polo-sols11362": { front: "The Maisha Ray sun on the left chest, embroidered in pink thread" },
  "mr-signature-grey-emb-polo-sols11362": { front: "Maisha Ray wordmark under a rising sun on the left chest, embroidered in grey thread" },
  "mr-sunray-pink-emb-polo-64800l": { front: "The Maisha Ray sun on the left chest, embroidered in pink thread" },
  "mr-signature-gold-emb-polo-64800l": { front: "Maisha Ray wordmark under a rising sun on the left chest, embroidered in old gold thread" },
  "mr-signature-m2480": { front: "Maisha Ray wordmark under a rising sun, in a warm gradient on the left chest" },
  "mr-sunray-black-m2480": { front: "The Maisha Ray sun in black on the left chest" },
  "mr-signature-m2580": { front: "Maisha Ray wordmark under a rising sun, in a warm gradient across the chest" },
  "mr-signature-sasw036": { front: "Maisha Ray wordmark under a rising sun, on the left chest" },
  "mr-signature-sasw035": { front: "Maisha Ray wordmark under a rising sun, in a warm gradient" },
  "mr-signature-gold-emb-zip-ls14003": { front: "Maisha Ray wordmark under a rising sun on the left chest, embroidered in old gold thread" },
  "mr-sunray-orange-emb-cap-6245cm": { front: "The Maisha Ray sun embroidered in orange thread" },
  "mr-signature-cap-6245cm": { front: "Maisha Ray wordmark under a rising sun" },
  "mr-sunray-side-maroon-emb-cap-6245cm": { front: "A small Maisha Ray sun on the left side, embroidered in maroon thread" },
  "mr-sunray-orange-emb-beanie-nelson": { front: "The Maisha Ray sun on the cuff, embroidered in orange thread" },
  "mr-sunray-orange-emb-tote-w101": { front: "The Maisha Ray sun embroidered in orange thread" },
  "mr-signature-tote-ec8000": { front: "Maisha Ray wordmark under a rising sun, in a warm gradient" },
  "mr-signature-bottle": { front: "Maisha Ray wordmark under a rising sun, in a warm gradient" },
  "mr-signature-mug": { front: "Maisha Ray wordmark under a rising sun, in a warm gradient" },
  "mr-sunray-mug": { front: "A bold pattern of Maisha Ray suns in white" },
};

# RED BOX music – nový web

Samostatný statický web (HTML + CSS + JS). Nepotřebuje server, databázi ani Wix.
**Spuštění:** dvojklik na `index.html` – otevře se v prohlížeči, funguje i lokálně z disku.
(Přehrávání a fonty potřebují internet, obrázky jsou uložené lokálně ve složce `assets/`.)

## Struktura

```
index.html        kostra stránky
css/style.css     vzhled (barvy nahoře v :root)
js/data.js        ← VEŠKERÝ OBSAH – edituje se jen tady
js/app.js         logika (stránky, přehrávač, filtry)
assets/           obaly desek, fotky umělců, merch
```

## Stránky

| Adresa | Co tam je |
|---|---|
| `#/` | hero s nejnovější deskou, nová vydání, umělci, novinky, merch |
| `#/releases` | celá diskografie, filtr podle umělce a typu (alba / singly & EP) |
| `#/release/<slug>` | detail desky: tracklist s přehráváním, odkazy na služby, nákup downloadu |
| `#/artists`, `#/artist/<slug>` | profil: bio, populární skladby, diskografie, „Appears on“ (featy) |
| `#/news` | novinky – ruční posty + **automaticky každé nové vydání** („Název – Out Now“, odkaz vede rovnou na desku) |
| `#/lyrics` | texty písní, filtr podle umělce; z profilu umělce vede odkaz |
| `#/shop` | merch s výběrem velikosti a tlačítkem Koupit |
| `#/links` | rozcestník na sociální sítě labelu i umělců |
| `#/contact` | formulář + e-mail, pod tím About Us (úvod, tým, Red Box Music, filozofie, odkazy na sítě, společná fotka). Texty v `js/about.js`. `#/contact/about` skočí na About Us (staré `#/about` sem přesměruje) |
| `#/cz` (i `redboxrecords.com/cz`) | česká obchodní stránka: nabídka, mezinárodní tým, česká alba s přehráváním a texty, formulář s přílohou. Texty se editují v `js/cz.js`, alba = desky s `"lang": "cs"` v `data.js` |

## Jak přidat novou desku

Do `RELEASES` v `js/data.js` přidej položku (stačí zkopírovat existující):

- `slug` – adresa (`moje-deska`), `title`, `artist` (slug umělce), `type` (`Album` / `EP` / `Single`), `date` (`2026-12-24`)
- `cover` – cesta k obalu (`assets/covers/...jpg`)
- `spotify` – ID alba ze Spotify (část URL za `/album/`)
- `tracks` – skladby: `title`, `spotify` (ID skladby), `duration` (sekundy), `feat`, `lyrics`, `preview`
- `links` – přímé odkazy na Apple Music, Amazon, YouTube, Bandcamp, Tidal, Deezer. **Když je pole prázdné**, tlačítko vede na vyhledávání dané služby, takže nic není rozbité. Ikona „+“ (všechny obchody) se zobrazí, jen když vyplníš `links.all` – odkaz z DistroKidu (HyperFollow) pro dané album.
- `buy` – `price` a `url` pro prodej downloadu (když `url` chybí, box se nezobrazí)
- `about` – krátký popis pod tlačítky (120–160 znaků), `aboutLong` – delší text „About the album“ pod seznamem skladeb (350–600 znaků), `metaDesc` – popis do vyhledávačů (do 158 znaků), `genres` – žánry
- česká deska (`"lang": "cs"`): totéž česky v `cs` (`about`, `aboutLong`, `metaDesc`, `tag` = konec českého titulku). Deska pak má dvě adresy: `/release/<slug>` anglicky a `/cs/release/<slug>` česky, s přepínačem na stránce

Deska se sama objeví v Releases, na profilu umělce, na úvodu (pokud je nejnovější) i v News.

## Texty písní
Do `tracks[].lyrics` vlož text (nové řádky přes `\n`). Skladba pak bude v Lyrics klikací a v tracklistu dostane tlačítko „Lyrics“.

## Přehrávání – co je nejlepší

**Doporučení: Spotify embed (nastaveno).** `SITE.player = "spotify"`.
- Spodní přehrávač hraje dál i při přecházení mezi stránkami.
- Přihlášený posluchač slyší celé skladby, nepřihlášený 30s ukázku. Poslech se započítává do Spotify statistik (streamy = peníze + algoritmus).
- Nulová údržba – stačí ID ze Spotify.

**Alternativa: vlastní ukázky (MP3).** Nastav `SITE.player = "audio"` a skladbám vyplň `preview` (např. `assets/audio/skladba.mp3`). Skladby s ukázkou se pak hrají z vlastního souboru, ostatní dál přes Spotify. Hodí se, pokud chceš ukázky pro prodej downloadu.

**Prodej downloadů:** nejjednodušší je **Bandcamp** (hosting, platby, download v MP3/FLAC, fanoušci platí i víc než minimum). Odkaz dej do `links.bandcamp` a `buy.url` + `buy.price`.

Apple Music / Amazon / YouTube: stačí odkazy, vlastní přehrávač pro ně není potřeba.

## Merch shop

Produkty jsou v `js/merch.js` (web) a `worker/products.js` (ceny a ID variant pro pokladnu). Oba soubory se generují z Printful API store skriptem `build.py` (mimo repo): stáhne produkty, náklady Printfulu pro každou variantu a mockupy v každé barvě (`assets/merch/*.webp`).

**Ceny:** v EUR, náklad Printfulu bez DPH × 1,21 × 1,30, nahoru na 0,50 €, pro každou barvu a velikost zvlášť (`tools/merch/pricing.py`). Retail price z Printfulu se na web nekopíruje. Cenu, která už na webu je, změní jen `tools/merch/prices.py --apply` se souhlasem majitele; bez `--apply` jen vypíše rozdíly. Platba přes Stripe v EUR; místní měnu může zákazníkovi ukázat Stripe (Adaptive Pricing).
**Doprava** se platí zvlášť: Worker se při otevření košíku zeptá Printfulu na sazbu STANDARD do vybrané země (v EUR, beze změny), stejná částka jde do Stripe.

Shop má filtry podle umělce a typu (Unisex, Women, Kids, Accessories), výběr barvy a velikosti a košík (localStorage, max. 20 kusů).

**Detail produktu** `#/shop/product/<slug>?c=<barva>`. Redakční vrstva (pořadí a výchozí barva, fotky, texty, hudba, doporučení, zveřejnění) je v `js/merch-editorial.js` – edituje se ručně, build.py ji nepřepisuje. Parametry výrobků a tabulky velikostí jsou v `assets/merch/specs.json` (`python3 tools/merch/specs.py`, bez tokenu). Náhled pro redakci: `?preview=1`. Audit a plán: `docs/merch-audit.md`.

## Merch – vlastní pokladna (Stripe → Printful)

`wrangler.jsonc` + `worker/` = Cloudflare Worker, který servíruje web a navíc:
- `POST /api/shipping` – cena dopravy pro košík a zemi (Printful shipping rates),
- `POST /api/checkout` – založí Stripe Checkout pro celý košík (ceny ze `worker/products.js`, doprava z Printfulu, ne z prohlížeče),
- `POST /api/stripe-webhook` – po zaplacení pošle objednávku do Printfulu (API store).

Zapnutí:
1. Printful: Stores → Add store → **Manual order platform / API**; přidat produkty; Settings → API → vytvořit token pro tento store.
2. Produkty a varianty: přegenerovat `js/merch.js` + `worker/products.js` (viz Merch shop výše).
3. Cloudflare → Workers → redbox-web → Settings → Variables: secrets `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `PRINTFUL_API_TOKEN` (+ `PRINTFUL_STORE_ID`, jen když je token na celý účet).
4. Stripe → Webhooks → endpoint `https://redboxrecords.com/api/stripe-webhook`, událost `checkout.session.completed`.
5. V `js/data.js` nastavit `SITE.checkout = true`.

`PRINTFUL_AUTO_CONFIRM = "false"` → objednávka v Printfulu čeká jako koncept na ruční potvrzení (bezpečné pro start). `"true"` → jde rovnou do výroby.

## Vyhledávače a AI roboti (SEO)

Web je SPA s hash adresami (`#/artist/...`), které roboti bez JavaScriptu nevidí. Proto má každá stránka i **skutečnou adresu**, kterou vrací Worker (`worker/seo.js`) rovnou s textem v HTML:

| Adresa | Obsah v HTML |
|---|---|
| `/`, `/artists`, `/artist/<slug>`, `/releases?artist=<slug>` | úvod, umělci, celé bio (intro, story, backstage), diskografie |
| `/releases`, `/release/<slug>`, `/cs/release/<slug>` | deska, popis, tracklist; české desky i česky |
| `/lyrics`, `/lyrics/album/<slug>`, `/lyrics/album/<slug>/<píseň>` | texty písní (celé album i každá píseň zvlášť) |
| `/news`, `/news/<slug>`, `/contact`, `/about`, `/cz` | novinky, About Us, česká stránka |
| `/sitemap.xml`, `/robots.txt` | seznam všech adres pro Google/Bing |
| `/llms.txt`, `/llms-full.txt` | přehled pro AI a všechny bia + texty v jednom souboru |

Obsah se bere přímo z `js/data.js`, `js/lyrics.js`, `js/about.js` a `js/cz.js` – **nic se negeneruje ručně**, nová deska nebo text se objeví samo. Každá stránka má titulek, popis, canonical, Open Graph a JSON-LD (MusicGroup, MusicAlbum, MusicComposition s textem).
Web používá jen čisté adresy bez `#` (History API): v adresním řádku je `/artist/x`, `/releases?artist=x`, `/lyrics/album/x/pisen`, takže každý zkopírovaný odkaz vede na stránku s textem. Staré odkazy `#/…` se samy přepnou na novou adresu. V kódu mohou odkazy dál být `#/…` (`js/app-v2.js` je přepíše). Obaly, fotky umělců a obrázky mají v HTML `<img>` s popisem (alt).
Titulky stránek jsou jen v `js/titles.js`, používá je server i web (Google tak vidí stejný titulek před i po spuštění JavaScriptu). Každá píseň s textem má vlastní stránku `/lyrics/album/<slug>/<píseň>`, skladba bez textu vede na texty celé desky.
Obchod (`/shop`, `/shop/product/<slug>`) skládá `worker/merch-seo.js` ze stejných dat jako web a ze snímku skladu; nezveřejněný produkt vrací 404, nahrazený přesměruje. Pravidla pro barvy a první fotku jsou i v `js/app-v2.js`, měnit na obou místech.

Datové soubory se do workeru přibalí při nasazení (`worker/site-data.js`) a načtou se jednou při jeho startu, ne v každém požadavku: Cloudflare Free dovolí jen 10 ms CPU na požadavek.
Datové soubory musí zůstat „objekty“ (texty, čísla, pole) – bez funkcí a výpočtů. Kontrola: `node tools/seo/check.mjs`.
Na náhledech (workers.dev) mají stránky `noindex`, aby nevznikaly duplicity.

## Právní minimum
- **Texty a firma** (`/legal`, česky `/legal/cs`): jen v `js/legal.js`, používá je web i server. Při změně upravit obě jazykové verze, datum `UPDATED` a zvýšit `legal.js?v=` v `index.html`. Telefon (`phone`) je povinný údaj; dokud je prázdný, řádek se neukazuje.
- **Odstoupení od smlouvy** (`/withdraw`, `/withdraw/cs`): formulář → zvláštní potvrzení → `POST /api/withdraw`. Přijde e-mail na `CONTACT_TO`; **label na něj musí bez zbytečného odkladu odpovědět** (připravený text potvrzení + adresa pro vrácení). Automatický e-mail zákazníkovi by potřeboval placený plán Cloudflare Workers. Odkaz v patičce nemazat, je povinný od 1. 1. 2027 (§ 1830a občanského zákoníku).
- **Cookies:** Google Analytics se načte až po souhlasu (`RB_CONSENT` v `index.html`, lišta v `js/app-v2.js`, změna volby na `/legal` v části Cookies). Nový měřicí nebo reklamní skript přidávat jen tam a dopsat ho do `js/legal.js`.
- **Podmínky před zaplacením:** odkazy jsou v košíku a u tlačítka Zaplatit ve Stripe (`custom_text` ve `worker/index.js`).

## Kontaktní formulář
Bez nastavení otevře formulář e-mailového klienta s předvyplněnou zprávou.
Pro skutečné odesílání si zdarma založ formulář na **Formspree** a jeho URL vlož do `SITE.contactFormEndpoint`.

## K doplnění / zkontrolovat
- **E-mail:** web používá `redbox.sounds@gmail.com`, schovaný před roboty v `SITE.emailCode` (base64 z adresy pozpátku). Změna: v konzoli prohlížeče `btoa("nova@adresa.cz".split("").reverse().join(""))` a výsledek vložit do `emailCode`.
- **Sociální sítě:** na Wixu vedly ikony Facebook/Twitter/YouTube všechny na Instagram. Teď se zobrazují jen vyplněné odkazy – doplň skutečné do `SITE.socials` a `socials` u umělců.
- **Ludwig Smith** nemá Instagram ani místo původu.
- Texty umělců jsou převzaté ze Spotify profilů; novinky „Out now“ k novým deskám se generují automaticky – ruční text dej do `NEWS`.
- Obrázky jsou stažené z Wixu a Spotify do `assets/`.

## Publikování (až budeš chtít)
Celou složku stačí nahrát na libovolný hosting (Netlify, Vercel, GitHub Pages, Wedos…). Pro vyhledávače viz sekci *Vyhledávače a AI roboti* výše. Po nasazení stačí v Google Search Console (a Bing Webmaster Tools) přidat `https://redboxrecords.com/sitemap.xml`.

## Návrhy designu v2 (k výběru)

Hlavní `index.html` je od teď moderní varianta A (`js/app-v2.js`, `css/modern.css`). Původní verze běží přes `js/app.js`. Náhledy variant (noindex) zůstávají vedle. Sdílí `js/data.js` a `assets/`.

| Soubor | Styl |
|---|---|
| `design-modern.html` + `css/modern.css` | A – moderní: tmavá, slider vybraných desek v barvě obalu |
| `design-clean.html` + `css/clean.css` | B – čistá: světlá, přehledná, obal na barevném poli |
| `design-media.html` + `css/media.css` | C – interaktivní: celoplošné video/fotky, zeď obalů, rozbalovací umělci |

Všechny tři používají `js/app-v2.js`: menu Home / Releases / Artists / Lyrics / Merch / Contact,
News jen na úvodní stránce (+ `#/news`), odkazy na sítě jsou pod Contact (`#/links` přesměruje).
Hero bere desky z `SITE.featured` (prázdné = 5 nejnovějších) a barvu z obalu; bledý obal dostane červenou labelu.
Moderní varianta už je nasazená jako `index.html`; při změnách v `design-modern.html` je potřeba změnu přenést i do `index.html`.

## Texty písní (v2)

`js/lyrics.js` – `window.LYRICS = { "<spotify id skladby>": "text" }`. Vygenerováno z dokumentu „texty sborník“
(karta = album; u anglických písní jen anglický text, bez českého překladu). Text se dá opravit přímo v souboru.
Stránky: `#/lyrics` (hledání v názvech i textech, nejoblíbenější, alba), `#/lyrics/album/<slug>` (celé album na jedné stránce,
odkaz na konkrétní píseň `?t=<spotify id>`). Žebříček lze nastavit v `SITE.topLyrics` (pole spotify id).

**Cache:** v `index.html` mají CSS a JS soubory `?v=5` a fotky interpretů v `js/data.js` taky. Po změně CSS, JS nebo fotky se stejným názvem zvyš číslo, jinak prohlížeče ukážou starou verzi.

## Prodej (poznámka na později)

Teď: tlačítka „Buy on Amazon“ (album i písně) vedou na MP3 v Amazon Digital Music (DistroKid).
Přímý odkaz alba patří do `links.amazon`, písně do `tracks[].amazon`; bez něj tlačítko vede na vyhledávání na Amazonu.
Do budoucna vybrán **Gumroad** (prodej v USD do celého světa, daně řeší Gumroad): album ~$9, píseň ~$1, WAV + MP3.

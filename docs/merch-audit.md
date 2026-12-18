# Merch shop: audit a etapa 1

18. 12. 2026 · podle zadání MERCH 01–04 (MERCH_SHOP_UX.md, MERCH_PRODUCT_DETAIL.md, MERCH_DATA_MANAGEMENT.md, MERCH_IMPLEMENTATION.md)

## 0 · Audit současného stavu

### Struktura

| Část | Kde | Stav |
|---|---|---|
| Router | `js/app-v2.js` (`route()`), hash `#/…` | `#/shop` = jedna stránka; detail produktu neexistoval |
| Katalog (web) | `js/merch.js` – `window.PRODUCTS` | 54 produktů, generuje `tools/merch/build.py` z Printful API store |
| Katalog (pokladna) | `worker/products.js` | 637 variant: `"Barva\|Velikost": [sync_variant_id, cena Kč, catalog variant_id]` |
| Import z Printfulu | `tools/merch/collect.py` → `build.py` (mimo web, potřebuje token) | ceny = (výroba + potisk) × 1,21 × 1,3, kurz 25 Kč/€ |
| Média | `assets/merch/<slug>-<barva>.webp` | 148 souborů, **jeden mockup na barvu** (jen předek), 800 × 800 px |
| Košík | `app-v2.js`, `localStorage rb-cart` | položka = `{slug, color, size, qty}`, max 20 ks, max 10 na řádek |
| Doprava | `POST /api/shipping` (Worker) | sazba Printful STANDARD do země, × 1,21, na Kč |
| Platba | `POST /api/checkout` → Stripe Checkout | ceny jen ze serveru (`worker/products.js`), z prohlížeče jen slug/barva/velikost/počet |
| Objednávka | `POST /api/stripe-webhook` → Printful `/orders` | `PRINTFUL_AUTO_CONFIRM=false` → koncept čeká na ruční potvrzení |
| Testy | žádné automatické | — |

**Kontrola konzistence:** každý z 54 produktů má záznam ve Workeru, každá cena na webu se rovná ceně v pokladně, všech 148 obrázků existuje. Žádné kombinace barva × velikost se nevytvářejí násobením – web zná jen skutečně synchronizované varianty (např. Magic Fragments Tee: 30 z 35 kombinací).

### Rozdělení podle interpreta a typu

Red Box Records 2 · Maisha Ray 9 · West Coast Mess 11 · Taylor Milles 9 · Ludwig Smith 9 · Red Box Music 14.
Tee 21 · Poster 8 · Hoodie 4 · Sweatshirt 3 · Mug 3 · Bag, Sticker, Jersey, Cap, Beanie 2 · Jacket, Patch, Notebook, Bodysuit, Socks 1.

Přehled všech produktů s návrhem rozhodnutí (ponechat / přefotit / doplnit / seskupit): [`merch-audit-produkty.csv`](merch-audit-produkty.csv). Nic se nemaže.

### Prověřené položky (bod 3 auditu)

| Produkt | Zjištění | Druh chyby |
|---|---|---|
| Magic Fragments Tee | Potisk je logo Maisha Ray (slunce + wordmark), ne artwork alba. Text „Magic Fragments artwork on the front“ neodpovídal. Opraveno v redakční vrstvě; název ponechán – rozhodnout. | data (obsah) |
| Lyric Tee | Verš „My silence is not a question. / My softness is not a sign.“ je na kartě nečitelný (drobné písmo na celém triku). Chybí detail a přepis. | data (fotky) + UI (nebylo kde zvětšit) |
| Real Life Hoodie | Popis slibuje artwork na zádech, web ukazuje jen předek (WCM). | data (chybí fotka zad) |
| Road to Light Tour Tee | Popis slibuje seznam turné na zádech, ukazuje se jen předek. Obsah zad neověřen. | data |
| Ceny u variant | Sedí web ↔ pokladna. Větší velikosti dražší (2XL+), karta ukazuje „from“. | v pořádku |
| Dětské velikosti | Road to Light Kids: chybí Natural S. Grandpa's Songs Toddler: White nemá 2, 3, 5/6. Ostatní dětské kompletní. | data (dostupnost v Printfulu) |
| Friendly Fire hrnek | Mockup ukazuje jen „…the man inside comes home.“ – celý text ověřit v tiskovém souboru. | data |

### Mezery proti zadání

- Žádný detail produktu, žádná stabilní URL produktu ani barvy, filtr se nezapisoval do adresy.
- Jedna fotka na barvu (předek). Chybí záda, detail tisku, foto na člověku. Řeší se jen novými fotkami/mockupy – vyžaduje Printful token nebo vlastní focení.
- Chybí parametry výrobku (materiál, gramáž, rozměry, péče) a tabulky velikostí.
- Žádná redakční vrstva: pořadí barev, výchozí barva, výběry, zveřejnění řídí jen pořadí z build.py.
- Chybí stránka s podmínkami vrácení a reklamací – blok Shipping & Returns ji nemůže odkázat.
- **Bez přístupu z tohoto prostředí:** Printful API store (token je jen ve Workeru), Stripe, živé objednávky. Veřejný katalog Printfulu (`/products/…`) dostupný je.

## 1 · Etapa 1: první funkční produkt (hotovo v této změně)

**Pilot:** Magic Fragments Tee (5 barev, 7 velikostí, 30 variant) a Friendly Fire Enamel Mug (jediná varianta, bez velikostí). Detail ale funguje pro všech 54 produktů – bez redakčního záznamu s výchozími hodnotami.

### Co přibylo

| Soubor | Co |
|---|---|
| `js/merch-editorial.js` | **Redakční vrstva** – tady se mění pořadí barev, výchozí barva, fotky, texty, hudba, doporučení, zveřejnění. build.py ji nepřepisuje. |
| `assets/merch/specs.json` | Parametry a tabulky velikostí z veřejného katalogu Printfulu (54/54). |
| `tools/merch/specs.py` | Generátor specs.json (bez tokenu). Neúplný import nepřepíše starý soubor, opakování dává stejný výsledek. |
| `assets/merch/mr-magic-tee-*-detail.webp` | Detail potisku pro 5 barev (výřez z mockupu – dočasné, než budou skutečné fotky). |
| `css/shop.css` | Styly karty a detailu ve stávající identitě (černá, krémová, červená, Anton/Archivo/Plex Mono). |
| `js/app-v2.js` | Detail `#/shop/product/<slug>?c=<barva>`, úprava karty, filtr v URL. |

### Detail produktu

- Stabilní URL, barva v adrese (`?c=Sandstone`), funguje po obnovení. Neplatná barva → srozumitelná hláška a výchozí barva. Neexistující produkt → odkaz do katalogu.
- Galerie podle barvy: náhledy, šipky, přejetí prstem, počítadlo, zvětšení na celou obrazovku s přiblížením kliknutím, Escape/šipky, návrat fokusu. Nikdy se neukáže fotka jiné barvy; chybějící obrázek → neutrální náhrada + záznam v konzoli.
- Nákupní panel: interpret · kolekce, název, cena („from“ jen při rozdílných cenách, po výběru přesná cena, při více kusech součet), Choose your style (unisex ↔ women), barva s názvem, velikost s odkazem na tabulku, počet, Add to cart.
- Změna barvy ponechá velikost, pokud existuje; jinak ji zruší a vysvětlí proč. Nic nevybírá za zákazníka. Jediná varianta (hrnek) nevyžaduje žádnou volbu.
- Přidání bez velikosti přesune fokus k velikostem. Dvojklik přidá jen jeden kus. Potvrzení s náhledem, barvou, velikostí, počtem a cenou + View cart / Continue shopping.
- Pod nákupem: The Design (myšlenka + přepis motivu), Product Details, Size & Fit (cm i palce, rozměry oděvu), Care (jen když existují skutečné pokyny), Shipping, The Music Behind It (přehrávač se spustí až kliknutím), You May Also Like (až 4, bez aktuálního produktu).
- Náhled pro redakci: `#/shop/product/<slug>?preview=1` – stav zveřejnění, první barva, pořadí barev, seznam chybějících podkladů (`todo`).

### Karta v katalogu

Obrázek a název vedou na detail se zvolenou barvou. Respektuje redakční pořadí a výchozí barvu. Druhý záběr při najetí myší. Vybraný vzorek označen tvarem i `aria-pressed`. Velikosti a Add to cart zůstaly – stejná funkce `addToCart()` jako detail. Filtr se zapisuje do adresy (`#/shop?a=maisha-ray`).

### Co se nezměnilo

Košík, jeho formát v localStorage (staré košíky platí), Worker, Stripe, Printful, ceny, varianty, ostatní stránky, přehrávač.

### Kde redaktor mění hodnoty

`js/merch-editorial.js` → `products["mr-magic-tee"].presentation`:

```js
defaultColor: "Ivory",          // první zobrazená barva
fallbackColor: "Sandstone",     // když Ivory není dostupná
colorOrder: ["Ivory", "Sandstone", "Mustard", "Pepper", "Black"],  // pořadí vzorků
byColor: { Ivory: { primary: "mockup", hover: "iv-detail", gallery: ["mockup", "iv-detail"] } }
```

Po úpravě zvýšit `?v=` u `merch-editorial.js` v `index.html`.

### Výsledky testů (Playwright, lokální server, doprava simulovaná, bez platby)

| Scénář | Výsledek |
|---|---|
| A01 starý košík (položka z doby před změnou) zůstal a funguje | prošlo |
| A02 výchozí Ivory, pořadí vzorků z redakce, změna vzorku mění odkaz | prošlo (opakovaný import: specs.py 2× → stejný soubor) |
| A03 vypnutí barev / vadný import | částečně: logika výchozí → záložní → první ověřena kódem, prázdná nabídka vypne nákup; vadný import specs.py nepřepíše soubor. Simulace vypnutí v Printfulu neověřena. |
| A04 barva z URL, přepínání, obnovení | prošlo |
| A05 M → barva bez M → hláška, nákup bez velikosti → fokus, dvojklik → 1 kus | prošlo |
| A06 hrnek (bez velikostí), dětský dres (obecný detail) | prošlo; rámy/samolepky jen obecný detail – neověřeno podrobně |
| A07 Quick Add a detail dávají stejnou položku | prošlo (společná funkce); změna ceny / vyprodání – neověřeno (etapa 2) |
| A10 1440 px a 375 px, klávesnice v galerii, Escape vrací fokus, bez vodorovného přetečení | prošlo; čtečka obrazovky neověřena |
| A11 chybějící obrázek → neutrální náhrada | ověřeno kódem, ne testem |
| Filtr v URL po obnovení | prošlo |
| JS chyby v konzoli | žádné |

### Návrat na předchozí verzi

Revert tohoto PR (všechny změny jsou nové soubory + úpravy `app-v2.js`, `index.html`). Data Printfulu, Worker ani košíky se nemění.

## 2 · Další etapy (návrh)

**Etapa 2 – katalog:** redakční záznamy pro všechny produkty (seskupení YOU ME WE, Logo, Grandpa's Songs, Sacred Touch, Open Land, dres 13), hlavička obchodu s kampaní (menší než dnešní MERCH/SHOP), Featured Collections, Editor's Picks, Shop by Artist, filtry Product/Collection/velikost/barva/cena, řazení, počet výsledků, návrat z detailu na pozici a fokus karty, Quick Add s doplněním voleb, spodní lišta na mobilu.

**Etapa 3 – hudební cesty:** From This Album pod tracklistem, Wear the Lyrics u textů, The Collection na profilu interpreta (data už jsou v `music` redakční vrstvy).

**Etapa 4 – obsah:** fotky zad a detailů (Real Life Hoodie, Road to Light, Lyric Tee), parametry bundy, péče u oděvů, stránka vrácení a reklamací, kontrola textů na hrncích.

**Potřebuji od vás:** rozhodnutí o názvu Magic Fragments Tee; nové mockupy/fotky (záda, detail, na člověku) – buď přes Printful token v tomto prostředí, nebo nahrané soubory; text podmínek vrácení.

## Kreativní rámec 05–07 (jen návrhy, nic nezveřejněno)

- **První kolekce do hlavičky obchodu** podle 01/07: Love in Loops (Red Box Music – Pixel Heart Beanie, Love in Loops Socks, Pixel Hearts Sweatshirt už existují), System Songs (WCM – tee + hoodie existují), The Open Road (Taylor Milles – Road to Light, Friendly Fire hrnek, nášivka, trucker), Soft Power (Maisha Ray – Lyric Tee, Sunray, Sacred Touch). Všechny čtyři lze sestavit z dnešního sortimentu, bez nových produktů.
- **Editor's Picks pro první test** (01): dres 13, Last Train Home samolepka, Friendly Fire hrnek, Write Small. Mean Big. zápisník, Pixel Heart Beanie, Don't Tell Me to Calm Down Tee – všech šest je v katalogu.
- **Linie Signature / Lyrics / Artwork** (05) se dá evidovat polem `designLine` v redakční vrstvě; Lyric Tee, Calm Down, Take Half Twice a Day spadají do Lyrics, loga do Signature.
- **Nové koncepty** (Studio Series hlášky, Little Red Box, Inner Space, World Series…) zůstávají v zásobníku 07 pro samostatnou realizaci podle postupu 06.

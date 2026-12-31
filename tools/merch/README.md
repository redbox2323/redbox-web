# Merch: Printful → web

1. `PRINTFUL_API_TOKEN=… python3 collect.py` stáhne produkty z Printful API store, náklady každé varianty a mockupy (`data.json`).
2. Nové produkty doplň do `meta.py` (umělec, Unisex/Women/Kids/Accessories, typ, název, popis).
3. `python3 build.py` stáhne obrázky do `assets/merch/` a vygeneruje `js/merch.js` + `worker/products.js`.
   Novému produktu zapíše `added` (den přidání na web, UTC), stávajícím ho nechá. Podle něj řadí v obchodě volba Newest.

Cena na webu = Retail price z Printfulu, pro každou barvu a velikost zvlášť. Varianta, která už na webu je dráž, si vyšší cenu nechá, dokud majitel neřekne jinak (`prices.py --apply --lower`). Web nic nedopočítává. Minimum (dražší z nákladů EU / USA bez DPH × 1,21 × 1,30, `pricing.py`) je jen kontrola: co je pod ním, nahlas majiteli, ať cenu opraví v Printfulu; nová varianta pod minimem na web nejde. `build.py` přebírá ceny sám. Porovnání web × Printful: `prices.py`, kontrola minima: `--minimum`, převzetí: `--only … --apply`, pak zvedni `?v=` u `js/merch.js`. Doprava se počítá zvlášť v košíku.

Produkty v Printfulu se stejným `#slugem` na konci názvu jsou na webu jeden produkt (`merge.py`, test `test_merge.py`). Barva se mezi nimi nesmí opakovat.

Stejný kus a motiv v jiné barvě potisku nebo nitě má vlastní slug; na webu se spojí do jedné karty s výběrem přes `printColors` v `js/merch-editorial.js`.
Kontrola a hledání dalších dvojic: `node tools/merch/check-print-colors.mjs`.

## Fotky (mockups.py)

`PRINTFUL_API_TOKEN=… python3 tools/merch/mockups.py --only slug1,slug2` vygeneruje pro každou barvu hlavní fotku s průhledným pozadím
a záběr na modelu. Polohu motivu bere z Printfulu. Spouští se před `build.py`, ten hotové fotky nepřepíše.

## Sklad (worker/stock.js)

Web ukazuje jen varianty, které Printful právě vyrobí (`GET /api/stock`), a těsně před platbou to ověří znovu.
Hlídá všechny produkty (`STOCK_WATCH = "all"` v `worker/catalog.js`), region `STOCK_REGION`, hranice „dlouho mimo sklad“ `LONG_OUT_DAYS`.
Cron (wrangler.jsonc): každých 10 minut zkontroluje dalších `STOCK_CHUNK` produktů (limit dotazů workeru, celé kolo ~3 h),
v neděli v 6:00 UTC pošle na `CONTACT_TO` e-mail, jen když je o čem rozhodnout. Celý přehled: `/api/stock-report`. Snímek je v KV `MERCH_STOCK`.

Produkty se s Printfulem párují přes ID ve `worker/printful-ids.js` (píše `build.py`), ne podle external_id: ručně založené tam mají náhodný kód.
Kopie, které na web nejdou, patří do `IGNORE` v `meta.py`.

## Nové produkty jedním příkazem (sync.py)

`PRINTFUL_API_TOKEN=… python3 tools/merch/sync.py` najde v Printfulu produkty, které na webu nejsou, a přidá je
(collect → build --add → specs, zvýší ?v= v index.html). `--dry` jen vypíše, `--only slug1,slug2` omezí výběr.
Interpret, typ, název a popis odvodí z názvu v Printfulu („Interpret · Motiv · model #slug“) a z blanku;
zapíše je do `meta.py` (blok auto), kde se dají přepsat. Název na webu je jen náš – objednávky jdou přes
`sync_variant_id`, takže přejmenování vazbu na Printful nepřeruší. Produkty bez interpreta v názvu přeskočí.
Pravidlo názvů (A): [WCM] + motiv + [Embroidered u výšivky] + [Women's / Kids] + typ + [– varianta, např. barva nitě].
Unisex se nepíše; WCM jen u West Coast Mess, ostatní interpreti jsou na kartě zvlášť; bez kódů modelů a bez slova Logo.

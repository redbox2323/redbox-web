# Merch: Printful → web

1. `PRINTFUL_API_TOKEN=… python3 collect.py` stáhne produkty z Printful API store, náklady každé varianty a mockupy (`data.json`).
2. Nové produkty doplň do `meta.py` (umělec, Unisex/Women/Kids/Accessories, typ, název, popis).
3. `python3 build.py` stáhne obrázky do `assets/merch/` a vygeneruje `js/merch.js` + `worker/products.js`.

Cena = prodejní cena varianty v Printful obchodě (retail price, EUR), beze změny: marži nastavuje uživatel přímo v Printfulu, web nic nepřičítá. Po změně cen v Printfulu spusť `tools/merch/prices.py` (přepíše ceny v `js/merch.js` a `worker/products.js`) a zvedni `?v=` u `js/merch.js`. Doprava se počítá zvlášť v košíku.

Produkty v Printfulu se stejným `#slugem` na konci názvu jsou na webu jeden produkt (`merge.py`, test `test_merge.py`). Barva se mezi nimi nesmí opakovat.

## Fotky (mockups.py)

`PRINTFUL_API_TOKEN=… python3 tools/merch/mockups.py --only slug1,slug2` vygeneruje pro každou barvu hlavní fotku s průhledným pozadím
a záběr na modelu. Polohu motivu bere z Printfulu. Spouští se před `build.py`, ten hotové fotky nepřepíše.

## Sklad (worker/stock.js)

Web ukazuje jen varianty, které Printful právě vyrobí (`GET /api/stock`), a těsně před platbou to ověří znovu.
Hlídá všechny produkty (`STOCK_WATCH = "all"` v `worker/catalog.js`), region `STOCK_REGION`, hranice „dlouho mimo sklad“ `LONG_OUT_DAYS`.
Cron (wrangler.jsonc): každou hodinu zkontroluje dalších `STOCK_CHUNK` produktů (limit dotazů workeru, celé kolo ~5 h),
v pondělí v 6:00 UTC pošle přehled na `CONTACT_TO`. Náhled přehledu: `/api/stock-report`. Snímek je v KV `MERCH_STOCK`.

## Nové produkty jedním příkazem (sync.py)

`PRINTFUL_API_TOKEN=… python3 tools/merch/sync.py` najde v Printfulu produkty, které na webu nejsou, a přidá je
(collect → build --add → specs, zvýší ?v= v index.html). `--dry` jen vypíše, `--only slug1,slug2` omezí výběr.
Interpret, typ, název a popis odvodí z názvu v Printfulu („Interpret · Motiv · model #slug“) a z blanku;
zapíše je do `meta.py` (blok auto), kde se dají přepsat. Název na webu je jen náš – objednávky jdou přes
`sync_variant_id`, takže přejmenování vazbu na Printful nepřeruší. Produkty bez interpreta v názvu přeskočí.
Pravidlo názvů (A): [WCM] + motiv + [Embroidered u výšivky] + [Women's / Kids] + typ + [– varianta, např. barva nitě].
Unisex se nepíše; WCM jen u West Coast Mess, ostatní interpreti jsou na kartě zvlášť; bez kódů modelů a bez slova Logo.

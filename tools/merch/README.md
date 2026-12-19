# Merch: Printful → web

1. `PRINTFUL_API_TOKEN=… python3 collect.py` stáhne produkty z Printful API store, náklady každé varianty a mockupy (`data.json`).
2. Nové produkty doplň do `meta.py` (umělec, Unisex/Women/Kids/Accessories, typ, název, popis).
3. `python3 build.py` stáhne obrázky do `assets/merch/` a vygeneruje `js/merch.js` + `worker/products.js`.

Cena = (výroba + potisk) vč. 21 % DPH × 1,3, kurz 25 Kč/€ (`RATE` v build.py), zaokrouhleno nahoru na desítky. Doprava se počítá zvlášť v košíku.

## Sklad (worker/stock.js)

Web ukazuje jen varianty, které Printful právě vyrobí (`GET /api/stock`), a těsně před platbou to ověří znovu.
Hlídá všechny produkty (`STOCK_WATCH = "all"` v `worker/catalog.js`), region `STOCK_REGION`, hranice „dlouho mimo sklad“ `LONG_OUT_DAYS`.
Cron (wrangler.jsonc): každou hodinu zkontroluje dalších `STOCK_CHUNK` produktů (limit dotazů workeru, celé kolo ~5 h),
v pondělí v 6:00 UTC pošle přehled na `CONTACT_TO`. Náhled přehledu: `/api/stock-report`. Snímek je v KV `MERCH_STOCK`.

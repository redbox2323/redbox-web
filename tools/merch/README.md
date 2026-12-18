# Merch: Printful → web

1. `PRINTFUL_API_TOKEN=… python3 collect.py` stáhne produkty z Printful API store, náklady každé varianty a mockupy (`data.json`).
2. Nové produkty doplň do `meta.py` (umělec, Unisex/Women/Kids/Accessories, typ, název, popis).
3. `python3 build.py` stáhne obrázky do `assets/merch/` a vygeneruje `js/merch.js` + `worker/products.js`.

Cena = (výroba + potisk) vč. 21 % DPH × 1,3, kurz 25 Kč/€ (`RATE` v build.py), zaokrouhleno nahoru na desítky. Doprava se počítá zvlášť v košíku.

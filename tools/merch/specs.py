# Parametry výrobků z veřejného katalogu Printfulu (bez tokenu) -> assets/merch/specs.json
# Pro každý produkt z js/merch.js vezme katalogovou variantu z worker/products.js, stáhne popis výrobku
# (odrážky: materiál, gramáž, střih, původ) a tabulku rozměrů oděvu (product_measure), převedenou na cm.
# Spuštění: python3 tools/merch/specs.py   (opakované spuštění dá stejný výsledek; při chybě ponechá starý soubor)
# S --add stáhne jen produkty, které v souboru ještě nejsou.
import json, os, re, sys, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(WEB, 'assets', 'merch', 'specs.json')


def load_js(path, var):
    src = open(os.path.join(WEB, path), encoding='utf-8').read()
    return json.loads(re.search(var + r'\s*=\s*(\{.*\}|\[.*\]);', src, re.S).group(1))


def get(url):
    for attempt in range(5):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'redbox-merch-specs'})
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)['result']
        except urllib.error.HTTPError as e:
            if e.code == 429:
                time.sleep(15); continue
            if e.code == 404:
                return None
            raise
    raise SystemExit('rate limited: ' + url)


def bullets(desc):
    """Odrážky z popisu Printfulu ('• 100% cotton'). Volný marketingový text se nepřebírá."""
    return [l.strip()[1:].strip() for l in (desc or '').splitlines() if l.strip().startswith('•')]


def notes(desc):
    """Upozornění typu 'Attention! …' nebo 'Disclaimer: …' (péče o předmět)."""
    return [l.strip() for l in (desc or '').splitlines() if re.match(r'\s*(Attention|Disclaimer|Note|Important)\b', l)]


def size_table(sizes):
    if not sizes:
        return None
    for t in sizes.get('size_tables') or []:
        if t.get('type') != 'product_measure' or not t.get('measurements'):
            continue
        unit = t.get('unit')
        rows = []
        for m in t['measurements']:
            vals = {}
            for v in m['values']:
                raw = v.get('value')
                if raw is None:  # rozsah min–max
                    raw = '%s–%s' % (v.get('min_value'), v.get('max_value'))
                vals[v['size']] = raw
            rows.append({'label': m['type_label'], 'values': vals})
        return {'unit': unit, 'rows': rows, 'note': re.sub('<[^>]+>', ' ', t.get('description') or '').split('Pro tip')[0].strip()}
    return None


def main():
    products = load_js('js/merch.js', r'window\.PRODUCTS')
    catalog = load_js('worker/products.js', r'export const PRODUCTS')
    out, cache = {}, {}
    if '--add' in sys.argv:   # jen nové produkty, ostatní zůstanou
        old = json.load(open(OUT, encoding='utf-8'))
        out = {p['slug']: old[p['slug']] for p in products if p['slug'] in old}
    for p in products:
        if p['slug'] in out:
            continue
        variants = catalog[p['slug']]['v']
        vid = next(iter(variants.values()))[2]
        v = get('https://api.printful.com/products/variant/%d' % vid)
        if not v:
            print('missing catalog variant', p['slug'], vid, file=sys.stderr)
            continue
        prod = v['product']
        pid = prod['id']
        if pid not in cache:
            cache[pid] = get('https://api.printful.com/products/%d/sizes' % pid)
            time.sleep(0.3)
        out[p['slug']] = {
            'source': 'Printful catalog product %d' % pid,
            'model': prod.get('title'),
            'brand': prod.get('brand'),
            'details': bullets(prod.get('description')),
            'notes': notes(prod.get('description')),
            'sizes': size_table(cache[pid]),
        }
        time.sleep(0.3)
    if len(out) != len(products):
        raise SystemExit('incomplete import (%d/%d), keeping previous %s' % (len(out), len(products), OUT))
    tmp = OUT + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    os.replace(tmp, OUT)
    print(len(out), 'products ->', OUT)


if __name__ == '__main__':
    main()

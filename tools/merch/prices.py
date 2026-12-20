# Ceny na webu podle Printfulu: pro každou variantu ve worker/products.js načte prodejní cenu (retail_price, EUR)
# sync varianty a přepíše ji ve worker/products.js i js/merch.js. Spusť po změně cen v Printfulu:
#   PRINTFUL_API_TOKEN=… python3 tools/merch/prices.py
import json, os, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.abspath(os.path.join(HERE, '..', '..'))


def api(p):
    for _ in range(20):
        req = urllib.request.Request('https://api.printful.com' + p, headers={'Authorization': 'Bearer ' + os.environ['PRINTFUL_API_TOKEN'], 'X-PF-Store-Id': '19230658'})
        try: return json.load(urllib.request.urlopen(req, timeout=60))
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(20)
    raise RuntimeError('rate limited ' + p)


def load(f, k):
    h, d = open(WEB + f, encoding='utf-8').read().split(k, 1)
    return h, json.loads(d.rstrip().rstrip(';'))


def variants(pid):
    return [(v['id'], float(v['retail_price'] or 0), v['currency']) for v in api('/store/products/%d' % pid)['result']['sync_variants']]


ph, cat = load('/worker/products.js', 'export const PRODUCTS = ')
mh, web = load('/js/merch.js', 'window.PRODUCTS = ')
ids = [a[0] for c in cat.values() for a in c['v'].values()]
retail, cur, done = {}, set(), set()
while True:   # produkty najde přes jejich varianty; jeden slug může mít víc produktů
    miss = [i for i in ids if i not in retail]
    if not miss: break
    with ThreadPoolExecutor(3) as ex:
        pid = api('/store/variants/%d' % miss[0])['result']['sync_product_id']
        if pid in done: raise SystemExit('variant %d not in its product' % miss[0])
        done.add(pid)
        for i, r, c in variants(pid): retail[i] = r; cur.add(c)
assert cur == {'EUR'}, cur
bad = [(s, k) for s, c in cat.items() for k, a in c['v'].items() if not retail[a[0]]]
if bad: raise SystemExit('no retail price: %s' % bad[:10])
n = 0
for s, c in cat.items():
    for k, a in c['v'].items():
        n += a[1] != retail[a[0]]
        a[1] = retail[a[0]]
for p in web: p['prices'] = {k: cat[p['slug']]['v'][k][1] for k in p['prices']}
open(WEB + '/worker/products.js', 'w', encoding='utf-8', newline='\n').write(ph + 'export const PRODUCTS = ' + json.dumps(cat, ensure_ascii=False, separators=(',', ':')) + ';\n')
open(WEB + '/js/merch.js', 'w', encoding='utf-8', newline='\n').write(mh + 'window.PRODUCTS = ' + json.dumps(web, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(ids), 'variants from', len(done), 'products,', n, 'prices changed')

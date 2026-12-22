# Kontrola cen na webu podle pravidla v pricing.py: každé variantě (barva + velikost) zjistí v Printfulu její náklad.
#   python tools/merch/prices.py                  # jen vypíše rozdíly, nic nemění
#   python tools/merch/prices.py --only slug1,slug2
#   python tools/merch/prices.py --apply          # zapíše jen zvýšení cen, které jsou pod pravidlem (jen se souhlasem majitele)
#   python tools/merch/prices.py --apply --lower  # zapíše i snížení cen, které jsou nad pravidlem
# Potřebuje PRINTFUL_API_TOKEN. Nic neobjednává ani v Printfulu nemění. Celý web trvá i přes hodinu (limit Printfulu).
# Retail price z Printfulu se na web nekopíruje.
import json, os, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from pricing import price

WEB = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
HEAD = {'Authorization': 'Bearer ' + os.environ['PRINTFUL_API_TOKEN'], 'X-PF-Store-Id': '19230658', 'Content-Type': 'application/json'}


def cost(vid):
    """náklad varianty bez DPH a dopravy; None = Printful ho teď nespočítá (vyprodáno)"""
    body = json.dumps({'recipient': {'country_code': 'CZ', 'zip': '11000', 'city': 'Praha', 'address1': 'Test 1'}, 'items': [{'sync_variant_id': vid, 'quantity': 1}]}).encode()
    for _ in range(60):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request('https://api.printful.com/orders/estimate-costs', data=body, headers=HEAD), timeout=60))['result']['costs']['subtotal']
        except urllib.error.HTTPError as e:
            if e.code == 400: return None
            if e.code != 429 and e.code < 500: raise
            time.sleep(10)
    raise RuntimeError('rate limited %d' % vid)


def load(f, k):
    h, d = open(WEB + f, encoding='utf-8').read().split(k, 1)
    return h + k, json.loads(d.rstrip().rstrip(';'))


def save(f, h, d):
    open(WEB + f, 'w', encoding='utf-8', newline='\n').write(h + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n')


def main():
    A = sys.argv
    only = set(A[A.index('--only') + 1].split(',')) if '--only' in A else None
    ph, cat = load('/worker/products.js', 'export const PRODUCTS = ')
    mh, web = load('/js/merch.js', 'window.PRODUCTS = ')
    todo = [(s, k, a) for s, c in cat.items() if not only or s in only for k, a in c['v'].items()]
    with ThreadPoolExecutor(5) as ex: costs = list(ex.map(lambda t: cost(t[2][0]), todo))
    n = 0
    for (s, k, a), c in zip(todo, costs):
        if c is None: print('NEOVĚŘENO', s, k, 'web', a[1]); continue
        if a[1] != price(c):
            print(s, k, 'náklad', c, 'web', a[1], '->', price(c), 'POD PRAVIDLEM' if a[1] < price(c) else 'nad pravidlem')
            if a[1] < price(c) or '--lower' in A: a[1] = price(c); n += 1
    print(len(todo), 'variant,', n, 'ke změně')
    if '--apply' in A and n:
        for p in web: p['prices'] = {k: cat[p['slug']]['v'][k][1] for k in p['prices']}
        save('/worker/products.js', ph, cat); save('/js/merch.js', mh, web); print('zapsáno; zvedni ?v= u js/merch.js v index.html')


if __name__ == '__main__':
    main()

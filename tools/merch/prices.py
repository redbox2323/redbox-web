# Ceny na webu = Retail price z Printfulu (barva + velikost zvlášť). Skript je porovná a na pokyn převezme, nic nepočítá.
#   python tools/merch/prices.py                              # jen vypíše rozdíly web × Printful, nic nemění
#   python tools/merch/prices.py --only slug1,slug2           # jen vybrané produkty
#   python tools/merch/prices.py --only slug1,slug2 --minimum # navíc u všech variant zkontroluje minimum (náklad × 1,21 × 1,30)
#   python tools/merch/prices.py --only slug1,slug2 --apply   # převezme z Printfulu ceny, které jsou vyšší než na webu (jen se souhlasem majitele)
#   python tools/merch/prices.py --only slug1,slug2 --apply --lower  # převezme i nižší ceny
# Před zápisem se u měněných variant ověří minimum. Na nižší cenu pod minimem nebo neověřenou se web nesníží, vyšší se převezme a jen se vypíše.
# Potřebuje PRINTFUL_API_TOKEN. Nic neobjednává ani v Printfulu nemění. Kontrola minima je pomalá (limit Printfulu).
import json, os, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from pfids import load_ids
from pricing import RECIPIENTS, problem

WEB = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
HEAD = {'Authorization': 'Bearer ' + os.environ['PRINTFUL_API_TOKEN'], 'X-PF-Store-Id': '19230658', 'Content-Type': 'application/json'}


def cost_to(vid, recipient):
    body = json.dumps({'recipient': recipient, 'items': [{'sync_variant_id': vid, 'quantity': 1}]}).encode()
    for _ in range(60):
        try:
            return float(json.load(urllib.request.urlopen(urllib.request.Request('https://api.printful.com/orders/estimate-costs', data=body, headers=HEAD), timeout=60))['result']['costs']['subtotal'])
        except urllib.error.HTTPError as e:
            if e.code == 400: return None
            if e.code != 429 and e.code < 500: raise
            time.sleep(10)
    raise RuntimeError('rate limited %d' % vid)


def cost(vid):
    """dražší z nákladů EU / USA bez DPH a dopravy; None = Printful ho teď nespočítá (vyprodáno)"""
    c = [x for x in (cost_to(vid, r) for r in RECIPIENTS) if x]
    return max(c) if c else None


def retail(pid):
    """{sync_variant_id: (retail, měna)} jednoho produktu v Printfulu"""
    for _ in range(60):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request('https://api.printful.com/store/products/%d' % pid, headers=HEAD), timeout=60))['result']
            return {v['id']: (float(v['retail_price'] or 0), v['currency']) for v in r['sync_variants']}
        except urllib.error.HTTPError as e:
            if e.code != 429 and e.code < 500: raise
            time.sleep(10)
    raise RuntimeError('rate limited %d' % pid)


def load(f, k):
    h, d = open(WEB + f, encoding='utf-8').read().split(k, 1)
    return h + k, json.loads(d.rstrip().rstrip(';'))


def save(f, h, d):
    open(WEB + f, 'w', encoding='utf-8', newline='\n').write(h + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n')


def main():
    A = sys.argv
    only = set(A[A.index('--only') + 1].split(',')) if '--only' in A else None
    if '--apply' in A and not only: sys.exit('--apply jen s --only, ať se omylem nezmění celý obchod')
    ph, cat = load('/worker/products.js', 'export const PRODUCTS = ')
    mh, web = load('/js/merch.js', 'window.PRODUCTS = ')
    if only and only - set(cat): sys.exit('neznámé: ' + ', '.join(sorted(only - set(cat))))
    pids = sorted({i for s, l in load_ids().items() if s in cat and (not only or s in only) for i in l})
    pf = {}
    with ThreadPoolExecutor(3) as ex:
        for r in ex.map(retail, pids): pf.update(r)
    todo = [(s, k, a, *pf.get(a[0], (0, 'EUR'))) for s, c in cat.items() if not only or s in only for k, a in c['v'].items()]
    low = '--lower' in A or '--apply' not in A  # bez --apply se jen vypisuje, tak ukázat i nižší
    ask = [t for t in todo if '--minimum' in A or ('--apply' in A and t[3] > 0 and (t[3] > t[2][1] or (low and t[3] < t[2][1])))]
    with ThreadPoolExecutor(5) as ex: costs = dict(zip((t[2][0] for t in ask), ex.map(lambda t: cost(t[2][0]), ask)))
    n = 0
    for s, k, a, r, cur in todo:
        c = costs.get(a[0]); why = problem(r, cur, c)
        if not why and a[0] in costs and c is None: why = 'minimum neověřeno (vyprodáno)' if r < a[1] else None
        if why and cur == 'EUR' and r > a[1]: print('POZOR', s, k, 'Printful', r, why); why = None
        if why: print('NEPŘEVZATO', s, k, 'web', a[1], 'Printful', r, why); continue
        if a[1] != r and (r > a[1] or low): print(s, k, 'web', a[1], '->', r, 'NIŽŠÍ' if r < a[1] else ''); a[1] = r; n += 1
    print(len(todo), 'variant,', n, 'ke změně')
    if '--apply' in A and n:
        for p in web: p['prices'] = {k: cat[p['slug']]['v'][k][1] for k in p['prices']}
        save('/worker/products.js', ph, cat); save('/js/merch.js', mh, web); print('zapsáno; zvedni ?v= u js/merch.js v index.html')


if __name__ == '__main__':
    main()

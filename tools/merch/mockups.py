# Hlavní fotky se správnou polohou motivu: Printful mockup generator (API v2), PNG s průhledným pozadím -> assets/merch/<slug>-<barva>.webp
# Poloha, technika a barva nitě se berou ze sync variant (v2), tiskový soubor z jejich náhledu. K fotkám přidá záběr na modelu (js/merch-media.js).
#
#   PRINTFUL_API_TOKEN=… python3 tools/merch/mockups.py --only slug1,slug2 [--no-model] [--force]
#   PRINTFUL_API_TOKEN=… python3 tools/merch/mockups.py --gallery --only slug1,slug2 [--out soubor.json]   # víc záběrů na barvu (shots.py)
#
# Spusť před build.py: build.py existující fotku nepřepíše. Slug produktu je na konci názvu v Printfulu (#slug).
import io, json, os, re, sys, threading, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from shots import SHOTS, OVERRIDE, STARRED

HERE = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(WEB, 'assets', 'merch')
MEDIA = os.path.join(WEB, 'js', 'merch-media.js')
MAIN = ('Ghost', 'Flat', 'Default')                     # pořadí kategorií pro hlavní fotku
MODEL = ("Women's", "Men's", "Women's 2", "Men's 2", "Women's Lifestyle", "Men's Lifestyle", 'Lifestyle')
slugify = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

POST, SAVE, LAST = threading.Lock(), threading.Lock(), []


def api(path, body=None):
    for _ in range(20):
        req = urllib.request.Request('https://api.printful.com' + path, data=json.dumps(body).encode() if body is not None else None,
                                     headers={'Authorization': 'Bearer ' + os.environ['PRINTFUL_API_TOKEN'], 'X-PF-Store-Id': '19230658', 'Content-Type': 'application/json'})
        try:
            return json.load(urllib.request.urlopen(req, timeout=60))
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf-8', 'replace')
            if e.code == 429:   # tvorba náhledů má vlastní limit 2 za minutu
                w = int(float(e.headers.get('Retry-After') or e.headers.get('X-Ratelimit-Reset') or (60 if body is not None else 15))) + 2
                if body is not None: w = max(w, 35)   # dřívější opakování limit jen prodlužuje
                print('   429', path[:40], 'wait', w, msg[:160], flush=True); time.sleep(w); continue
            raise RuntimeError('HTTP %d %s %s' % (e.code, path, msg[:400]))
    raise RuntimeError('rate limited ' + path)


def pages(path):
    out = []
    while True:
        r = api(path + ('&' if '?' in path else '?') + 'limit=100&offset=%d' % len(out))
        out += r.get('data') or r.get('result') or []
        if len(out) >= r['paging']['total'] or not (r.get('data') or r.get('result')): return out


def view_for(placement):
    return ('Left Side', 'Left') if placement.endswith('_left') and 'chest' not in placement else ('Back',) if 'back' in placement else ('Front', 'Front view', 'Handle on Right')


def styles(pid, placement, technique, variants, model):
    """id stylu pro hlavní fotku a pro záběr na modelu; styl musí platit pro všechny barvy"""
    rows = [m for s in pages('/v2/catalog-products/%d/mockup-styles' % pid) if s['placement'] == placement and s['technique'] == technique for m in s['mockup_styles']]
    def pick(cats, views):
        for c in cats:
            for w in views:
                for m in rows:
                    lim = m.get('restricted_to_variants')
                    if m['category_name'] == c and m['view_name'] == w and (not lim or set(variants) <= set(lim)): return m['id']
    v = view_for(placement)
    a = pick(MAIN, v)
    if not a: raise RuntimeError('no flat mockup style for %d %s' % (pid, placement))
    return a, pick(MODEL, v + ('Left Front', 'Right Front')) if model else None


def fetch(url):
    return Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'redbox-merch'}), timeout=60).read()))


def save(im, name):
    im = im.convert('RGBA') if 'A' in im.getbands() or im.mode == 'P' else im.convert('RGB')
    im.thumbnail((800, 800), Image.LANCZOS)
    im.save(os.path.join(OUT, name), 'WEBP', quality=82, method=4)
    return name


def product(p, slug, model=True, force=False):
    sv = api('/store/products/%d' % p['id'])['result']['sync_variants']
    first = {}
    for v in sv: first.setdefault(v['color'] or '', v)
    if not force and all(os.path.exists(os.path.join(OUT, '%s-%s.webp' % (slug, slugify(c) or 'x'))) for c in first): return slug, None
    v0 = sv[0]
    v2 = next(x for x in pages('/v2/sync-products/%d/sync-variants' % p['id']) if x['id'] == v0['id'])
    pl = v2['placements'][0]
    art = next(f for f in v0['files'] if f['type'] != 'preview')
    layer = {'type': 'file', 'url': art['preview_url'], 'position': pl['layers'][0]['position']}
    if pl['layers'][0]['layer_options']: layer['layer_options'] = pl['layers'][0]['layer_options']
    ids = {v['variant_id']: c for c, v in first.items()}
    technique = 'uv' if pl['technique'].startswith('uv') else 'sublimation' if pl['technique'] == 'mug' else pl['technique']
    main, worn = styles(v0['product']['product_id'], pl['placement'], technique, ids, model)
    r = api('/v2/mockup-tasks', {'format': 'png', 'mockup_width_px': 1000, 'products': [{
        'source': 'catalog', 'catalog_product_id': v0['product']['product_id'], 'catalog_variant_ids': list(ids),
        'mockup_style_ids': [x for x in (main, worn) if x],
        'placements': [{'placement': pl['placement'], 'technique': technique, 'print_area_type': 'simple', 'layers': [layer]}]}]})
    task = r['data'][0]
    for _ in range(40):
        if task['status'] in ('completed', 'failed'): break
        time.sleep(8); task = api('/v2/mockup-tasks?id=%d' % task['id'])['data'][0]
    if task['status'] != 'completed': raise RuntimeError('%s: %s %s' % (slug, task['status'], task.get('failure_reasons')))
    media, done = {}, set()
    for x in task['catalog_variant_mockups']:
        c = ids[x['catalog_variant_id']]; base = '%s-%s' % (slug, slugify(c) or 'x')
        for m in x['mockups']:
            if m['style_id'] == main: save(fetch(m['mockup_url']), base + '.webp'); done.add(c)
            elif m['style_id'] == worn: media[c] = {'model': save(fetch(m['mockup_url']), base + '-model.webp')}
    if done != set(first): raise RuntimeError('%s: missing colours %s' % (slug, sorted(set(first) - done)))
    return slug, media


def print_box(im):
    """Výřez kolem motivu na ploché fotce: nejkontrastnější místo proti barvě látky, bez okrajů a štítku u krku"""
    a = im.convert('RGBA').resize((400, 400)); px = a.load(); ref = {}
    reg = [(x, y) for y in range(72, 330) for x in range(110, 330) if px[x, y][3] > 250]
    for c in range(3):
        v = sorted(px[x, y][c] for x, y in reg); ref[c] = v[len(v) // 2]
    hit = [(x, y) for x, y in reg if sum(abs(px[x, y][c] - ref[c]) for c in range(3)) > 130]
    if len(hit) < 12: return None
    xs, ys = sorted(x for x, _ in hit), sorted(y for _, y in hit); k = len(hit) // 50
    x0, x1, y0, y1 = xs[k], xs[-1 - k], ys[k], ys[-1 - k]
    side = min(max(x1 - x0, y1 - y0, 105) * 1.6, 260); cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    x, y = min(max(cx - side / 2, 0), 400 - side), min(max(cy - side / 2, 0), 400 - side)
    return [x / 400, y / 400, side / 400]


def run_task(body, width=1000):
    """Limit API: 2 produkty za minutu (počet záběrů a barev nerozhoduje; nad 1000 px stojí víc, 1500 px a víc neprojde nikdy) -> [(varianta, styl, url)]"""
    with POST:
        if len(LAST) == 2: time.sleep(max(0, LAST[-1] + 62 - time.time())); LAST.clear()   # dva hned po sobě, pak minuta klid
        try: task = api('/v2/mockup-tasks', {'format': 'png', 'mockup_width_px': width, 'products': [body]})['data'][0]
        finally: LAST.append(time.time())
    for _ in range(90):
        if task['status'] in ('completed', 'failed'): break
        time.sleep(8); task = api('/v2/mockup-tasks?id=%d' % task['id'])['data'][0]
    if task['status'] != 'completed': raise RuntimeError('%s %s' % (task['status'], task.get('failure_reasons')))
    return [(x['catalog_variant_id'], m['style_id'], m['mockup_url']) for x in task['catalog_variant_mockups'] for m in x['mockups']]


def retry(f, *a):
    for n in range(4):
        try: return f(*a)
        except OSError:
            if n == 3: raise
            time.sleep(5)


def prepare(p, slug):
    """Zadání pro generátor: záběry podle shots.py + plochá fotka pro výřez motivu"""
    sv = api('/store/products/%d' % p['id'])['result']['sync_variants']
    first = {}
    for v in sv: first.setdefault(v['color'] or '', v)
    v0 = sv[0]; pid = v0['product']['product_id']; ids = {v['variant_id']: c for c, v in first.items()}
    pl = next(x for x in pages('/v2/sync-products/%d/sync-variants' % p['id']) if x['id'] == v0['id'])['placements'][0]
    technique = 'uv' if pl['technique'].startswith('uv') else 'sublimation' if pl['technique'] == 'mug' else pl['technique']
    groups = [s for s in pages('/v2/catalog-products/%d/mockup-styles' % pid) if s['placement'] == pl['placement'] and s['technique'] == technique]
    art = next(f for f in v0['files'] if f['type'] != 'preview')
    layer = {'type': 'file', 'url': art['preview_url'], 'position': pl['layers'][0]['position']}
    if pid == 300: layer['position'] = {'left': 0, 'top': 0, 'width': groups[0]['print_area_width'], 'height': groups[0]['print_area_height']}  # motiv je už složený přes celou plochu
    if pl['layers'][0]['layer_options']: layer['layer_options'] = pl['layers'][0]['layer_options']
    rows = [m for s in groups for m in s['mockup_styles']]
    def find(c, w):
        return next((m['id'] for m in rows if m['category_name'] == c and m['view_name'] == w and (not m.get('restricted_to_variants') or set(ids) & set(m['restricted_to_variants']))), None)
    want = {**SHOTS[pid], **OVERRIDE.get(slug, {})}
    by = {}
    for key, cw in want.items():
        i = cw and find(*cw)
        if i: by.setdefault(i, key)
        elif cw: print('  ', slug, 'style not offered:', key, cw, flush=True)
    big = None if pid == 300 else find('Default', 'Handle on Right') if pid == 19 else styles(pid, pl['placement'], technique, ids, False)[0]
    body = lambda st: {'source': 'catalog', 'catalog_product_id': pid, 'catalog_variant_ids': list(ids), 'mockup_style_ids': st,
                       'placements': [{'placement': pl['placement'], 'technique': technique, 'print_area_type': 'simple', 'layers': [layer]}]}
    return {'slug': slug, 'first': first, 'ids': ids, 'by': by, 'big': big, 'body': body(list(dict.fromkeys(list(by) + [big] * bool(big))))}


def finish(q):
    """Stáhne hotové záběry -> {barva: {klíč: soubor}}"""
    slug, first, ids, by, big = (q[k] for k in ('slug', 'first', 'ids', 'by', 'big')); out = {}; shots = run_task(q['body'])
    base = lambda c: '%s-%s' % (slug, slugify(c) or 'x')
    def one(x):
        v, i, u = x; return ids[v], by[i], save(retry(fetch, u), base(ids[v]) + '-' + by[i] + '.webp')
    with ThreadPoolExecutor(4) as ex:
        for c, key, f in ex.map(one, [x for x in shots if x[1] in by]): out.setdefault(c, {})[key] = f
    if big:  # detail: výřez motivu z ploché fotky; místo se hledá na barvě, kde je motiv nejlíp vidět
        with ThreadPoolExecutor(4) as ex: ims = dict(ex.map(lambda x: (ids[x[0]], retry(fetch, x[2])), [x for x in shots if x[1] == big]))
        ref = next((c for c in (('White', 'Black') if 'black' in slug else ('Black', 'Solid Black Blend', 'White')) if c in ims), next(iter(ims)))
        b = print_box(ims[ref])
        if not b: print('  ', slug, 'print not found, no detail', flush=True)
        else:
            for c, im in ims.items():
                w = im.size[0]; x, y, s = b
                out.setdefault(c, {})['detail'] = save(im.crop((int(x * w), int(y * w), int((x + s) * w), int((y + s) * w))), base(c) + '-detail.webp')
    if slug in STARRED:  # hlavní fotka vybraná v Printfulu (náhled sync varianty)
        for c, v in first.items():
            u = next((f['preview_url'] for f in v['files'] if f['type'] == 'preview'), None)
            if u: out.setdefault(c, {})['main'] = save(retry(fetch, u), base(c) + '-main.webp')
    return out


def main():
    A = sys.argv
    only = A[A.index('--only') + 1].split(',')
    todo = []
    for p in pages('/store/products'):
        m = re.search(r'#([a-z0-9-]+)\s*$', p['name'])
        if m and m.group(1) in only: todo.append((p, m.group(1)))
    missing = set(only) - {s for _, s in todo}
    if missing: raise SystemExit('not in the store: ' + ', '.join(sorted(missing)))
    src = open(MEDIA, encoding='utf-8').read()
    head, data = src.split('window.MERCH_MEDIA = ', 1); data = json.loads(data.rstrip().rstrip(';'))
    bad = []
    if '--gallery' in A:  # --out: výsledek jen do souboru (souběžné dávky), jinak rovnou do js/merch-media.js
        res = json.load(open(A[A.index('--out') + 1], encoding='utf-8')) if '--out' in A and os.path.exists(A[A.index('--out') + 1]) else {}   # pokračuje, kde skončil
        todo = [x for x in todo if x[1] not in res]
        def guard(slug, f, *a):
            try: return f(*a)
            except Exception as e: bad.append('%s: %s' % (slug, e)); return None
        with ThreadPoolExecutor(4) as ex: Q = [q for q in ex.map(lambda x: guard(x[1], prepare, *x), todo) if q]
        print('prepared', len(Q), flush=True)
        def job(q):
            media = guard(q['slug'], finish, q)
            if media: res[q['slug']] = media
            print(time.strftime('%H:%M:%S'), q['slug'], {c: len(m) for c, m in (media or {}).items()} or bad[-1], flush=True)
            if media and '--out' in A:
                with SAVE: json.dump(res, open(A[A.index('--out') + 1], 'w', encoding='utf-8'), ensure_ascii=False)
        with ThreadPoolExecutor(5) as ex: list(ex.map(job, Q))   # většinu času čekají na limit a na Printful
        if '--out' in A: json.dump(res, open(A[A.index('--out') + 1], 'w', encoding='utf-8'), ensure_ascii=False)
        else:
            data.update(res)
            with open(MEDIA, 'w', encoding='utf-8', newline='\n') as f: f.write(head + 'window.MERCH_MEDIA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
        if bad: raise SystemExit('FAILED\n' + '\n'.join(bad))
        return
    def run(x):
        try: return product(x[0], x[1], '--no-model' not in A, '--force' in A)
        except Exception as e: bad.append('%s: %s' % (x[1], e)); return x[1], None
    with ThreadPoolExecutor(3) as ex:
        for slug, media in ex.map(run, todo):
            if media: data.setdefault(slug, {}); [data[slug].setdefault(c, {}).update(m) for c, m in media.items()]
            print(slug, 'colours with model photo:', len(media) if media else 0, flush=True)
    with open(MEDIA, 'w', encoding='utf-8', newline='\n') as f: f.write(head + 'window.MERCH_MEDIA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
    if bad: raise SystemExit('FAILED\n' + '\n'.join(bad))


if __name__ == '__main__':
    main()

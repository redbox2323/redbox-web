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
from shots import SHOTS, OVERRIDE, STARRED, ART
from meta import SKIP, SLUGS

HERE = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(WEB, 'assets', 'merch')
MEDIA = os.path.join(WEB, 'js', 'merch-media.js')
MAIN = ('Ghost', 'Flat', 'Default')                     # pořadí kategorií pro hlavní fotku
MODEL = ("Women's", "Men's", "Women's 2", "Men's 2", "Women's Lifestyle", "Men's Lifestyle", 'Lifestyle')
slugify = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

MAINV1 = 'v1 main'
PHOTO_SIZE = {83: '18″×18″', 601: 'iPhone 16 Pro', 686: 'Samsung Galaxy S25 Ultra'}
BLEED = (84, 474, 601, 686)   # potisk přes celou plochu přesahuje okraj: generátor v2 by ho zmenšil a nechal bílé okraje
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
    return len(hit), [x / 400, y / 400, side / 400]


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


def run_v1(pid, ids, url):
    """Starší generátor: všechny záběry najednou -> [(varianta, (kategorie, pohled), url)]
    url: jeden soubor přes celou tiskovou plochu, nebo [(placement, url, poloha v palcích z v2 nebo None = celá plocha[, (šířka, výška) souboru])]
    Plakáty: v1 uvádí tiskovou plochu naležato (např. 3544×2480, can_rotate). Soubor na výšku by do ní roztáhl, proto se plocha otočí podle souboru."""
    r = api('/mockup-generator/printfiles/%d' % pid)['result']; vp = {x['variant_id']: x['placements'] for x in r['variant_printfiles']}
    if isinstance(url, str): url = [('default' if 'default' in r['available_placements'] else 'front', url, None)]
    files = []
    for pl, u, pos, *size in url:
        pl = pl if pl in r['available_placements'] else 'front' if pl == 'default' else pl
        a = next(x for x in r['printfiles'] if x['printfile_id'] == vp[next(iter(ids))][pl]); w, h, d = a['width'], a['height'], a['dpi']
        if size and all(size[0] or ()) and a.get('can_rotate') and (size[0][0] < size[0][1]) != (w < h): w, h = h, w
        box = {'width': w, 'height': h, 'top': 0, 'left': 0} if not pos else {k: round(pos[k] * d) for k in ('width', 'height', 'top', 'left')}
        files.append({'placement': pl, 'image_url': u, 'position': {'area_width': w, 'area_height': h, **box}})
    body = {'variant_ids': list(ids), 'format': 'png', 'width': 1000, 'option_groups': r['option_groups'], 'options': r['options'], 'files': files}
    with POST:
        if len(LAST) == 2: time.sleep(max(0, LAST[-1] + 62 - time.time())); LAST.clear()
        try: key = api('/mockup-generator/create-task/%d' % pid, body)['result']['task_key']
        finally: LAST.append(time.time())
    for _ in range(60):
        time.sleep(6); t = api('/mockup-generator/task?task_key=' + key)['result']
        if t['status'] != 'pending': break
    if t['status'] != 'completed': raise RuntimeError('v1 %s %s' % (t['status'], t.get('error')))
    return [x for n, m in enumerate(t['mockups']) for v in m['variant_ids'] if v in ids for x in [(v, MAINV1 if n == 0 or m['placement'] == t['mockups'][0]['placement'] else None, m['mockup_url'])] + [(v, (e['option_group'], e['option']), e['url']) for e in m.get('extra') or []]]


def retry(f, *a):
    for n in range(4):
        try: return f(*a)
        except OSError:
            if n == 3: raise
            time.sleep(5)


def prepare(p, slug):
    """Zadání pro generátor: záběry podle shots.py + plochá fotka pro výřez motivu"""
    sv = [v for v in api('/store/products/%d' % p['id'])['result']['sync_variants'] if (v['color'] or '') not in SKIP.get(p['id'], ())]
    first = {}
    for v in sv: first.setdefault(v['color'] or '', v)
    v0 = sv[0]; pid = v0['product']['product_id']; nth = 0
    if pid in PHOTO_SIZE:   # výrobek bez barev: fotí se velikost, pro kterou má Printful nejvíc záběrů
        nth = next(i for i, v in enumerate(sv) if v['size'] == PHOTO_SIZE[pid]); v0 = sv[nth]; first = {v0['color'] or '': v0}
    ids = {v['variant_id']: c for c, v in first.items()}
    want = {**SHOTS[pid], **OVERRIDE.get(slug, {})}
    files = {f['type']: f for f in v0['files'] if f['type'] != 'preview'}
    if pid in (300, 367, 382) and 'printfile-preview' in files['default']['preview_url']:   # vzor přes celý výrobek: umí jen starší generátor (v1)
        return {'slug': slug, 'first': first, 'ids': ids, 'by': {cw: k for k, cw in want.items() if cw}, 'big': MAINV1, 'v1': (pid, files['default']['preview_url'])}
    pls = next(x for x in pages('/v2/sync-products/%d/sync-variants' % p['id']) if x['id'] == v0['id'])['placements']
    if nth: k = len({x['placement'] for x in pls}); pls = pls[nth * k:(nth + 1) * k] or pls   # v2 vrací plochy všech velikostí za sebou
    pls = list({x['placement']: x for x in reversed(pls)}.values())[::-1]   # hrnek: stejná plocha dvakrát -> první
    if pid in (257, 262, 320) + BLEED or slug == 'ls-conn-socks' or any('printfile-preview' in f['preview_url'] for f in files.values()):   # motiv složený v editoru: náhled celé plochy (257, 320: potisk přesahuje šitou plochu; 262: v2 nevrací fotky), který generátor v2 nepřijme
        spec = []
        for x in pls:
            f = files.get(x['placement']) or files['default']; pf = 'printfile-preview' in f['preview_url']
            spec.append((x['placement'], f['preview_url'], None if pf or x['layers'][0]['position'].get('width') is None else x['layers'][0]['position'], (f.get('width'), f.get('height'))))
        return {'slug': slug, 'first': first, 'ids': ids, 'by': {cw: k for k, cw in want.items() if cw}, 'big': MAINV1, 'v1': (pid, spec)}
    tech = lambda pl: 'uv' if pl['technique'].startswith('uv') or pl['technique'] == 'phone-case' else 'sublimation' if pl['technique'] == 'mug' else 'digital' if pl['technique'] in ('framed-poster', 'sticker') else pl['technique']
    def layers(pl):
        art, pos = files.get(pl['placement']) or files['default'], [pl['layers'][0]['position']]
        if (slug, pl['placement']) in ART:
            src, p2 = ART[slug, pl['placement']]; pos = p2 or pos
            art = next(f for f in api('/store/products/%d' % src)['result']['sync_variants'][0]['files'] if f['type'] != 'preview')
        if pid == 1439 and v0['size'].startswith('Rectangle 3.5'): pos = [{'left': 0, 'top': 0, 'width': 3.5, 'height': 2.25}]   # soubor nášivky pokrývá celou plochu
        o = pl['layers'][0]['layer_options']
        area = next((g for g in groups if g['placement'] == pl['placement'] and any(not m.get('restricted_to_variants') or set(ids) & set(m['restricted_to_variants']) for m in g['mockup_styles'])), None)   # nášivka: každá velikost má svou plochu
        if area:   # zaokrouhlení v editoru: motiv o tisícinu palce přes plochu generátor odmítne
            pos = [{**x, 'width': x['width'] * k, 'height': x['height'] * k, 'top': max(0, min(x['top'], area['print_area_height'] - x['height'] * k - .001)), 'left': max(0, min(x['left'], area['print_area_width'] - x['width'] * k - .001))} for x in pos for k in [min(1, area['print_area_height'] / x['height'], area['print_area_width'] / x['width'])]]
        return [{'type': 'file', 'url': art['preview_url'], 'position': x, **({'layer_options': o} if o else {})} for x in pos]
    pl, technique = pls[0], tech(pls[0])
    groups = [s for s in pages('/v2/catalog-products/%d/mockup-styles' % pid) if s['placement'] == pl['placement'] and s['technique'] == technique]
    rows = [m for s in groups for m in s['mockup_styles']]
    def find(c, w):
        return next((m['id'] for m in rows if m['category_name'] == c and m['view_name'] == w and (not m.get('restricted_to_variants') or set(ids) & set(m['restricted_to_variants']))), None)
    by = {}
    for key, cw in want.items():
        i = cw and find(*cw)
        if i: by.setdefault(i, key)
        elif cw: print('  ', slug, 'style not offered:', key, cw, flush=True)
    big = None if pid == 300 else find('Default', 'Handle on Right') if pid == 19 else find('Transparent', 'Transparent') if pid == 304 else find('Flat', 'Flat') if pid == 186 else styles(pid, pl['placement'], technique, ids, False)[0]
    sew = [{'name': 'stitch_color', 'value': 'black'}] if any(x['technique'] == 'cut-sew' for x in pls) else []   # šité kusy: generátor chce barvu nití
    body = lambda st: {**({'product_options': sew} if sew else {}), 'source': 'catalog', 'catalog_product_id': pid, 'catalog_variant_ids': list(ids), 'mockup_style_ids': st,
                       'placements': [{'placement': x['placement'], 'technique': tech(x), 'print_area_type': 'simple', 'layers': layers(x)} for x in pls]}
    return {'slug': slug, 'first': first, 'ids': ids, 'by': by, 'big': big, 'body': body(list(dict.fromkeys(list(by) + [big] * bool(big))))}


def finish(q):
    """Stáhne hotové záběry -> {barva: {klíč: soubor}}"""
    slug, first, ids, by, big = (q[k] for k in ('slug', 'first', 'ids', 'by', 'big')); out = {}; shots = run_v1(q['v1'][0], ids, q['v1'][1]) if 'v1' in q else run_task(q['body'])
    base = lambda c: '%s-%s' % (slug, slugify(c) or 'x')
    def one(x):
        v, i, u = x; return ids[v], by[i], save(retry(fetch, u), base(ids[v]) + '-' + by[i] + '.webp')
    with ThreadPoolExecutor(4) as ex:
        for c, key, f in ex.map(one, [x for x in shots if x[1] in by]): out.setdefault(c, {})[key] = f
    if big:  # detail: výřez motivu z ploché fotky; místo se hledá na barvě, kde je motiv nejlíp vidět
        with ThreadPoolExecutor(4) as ex: ims = dict(ex.map(lambda x: (ids[x[0]], retry(fetch, x[2])), [x for x in shots if x[1] == big]))
        for c, im in ims.items():   # hlavní fotka samotného výrobku
            if not os.path.exists(os.path.join(OUT, base(c) + '.webp')): save(im, base(c) + '.webp')
        ref = [c for c in ims if re.search(r'\b(Black|White|Ivory|Bone)\b', c)] or list(ims)
        b = max((x for x in (print_box(ims[c]) for c in ref) if x), default=(0, None))[1]
        if 'v1' in q and q['v1'][0] == 300: pass
        elif not b: print('  ', slug, 'print not found, no detail', flush=True)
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
        slug = m.group(1) if m else SLUGS.get(p.get('external_id'))   # produkty ze šablon: slug přes SLUGS v meta.py
        if slug in only: todo.append((p, slug))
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
            if media: res.setdefault(q['slug'], {}).update(media)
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

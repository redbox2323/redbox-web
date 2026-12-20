# Hlavní fotky se správnou polohou motivu: Printful mockup generator (API v2), PNG s průhledným pozadím -> assets/merch/<slug>-<barva>.webp
# Poloha, technika a barva nitě se berou ze sync variant (v2), tiskový soubor z jejich náhledu. K fotkám přidá záběr na modelu (js/merch-media.js).
#
#   PRINTFUL_API_TOKEN=… python3 tools/merch/mockups.py --only slug1,slug2 [--no-model] [--force]
#
# Spusť před build.py: build.py existující fotku nepřepíše. Slug produktu je na konci názvu v Printfulu (#slug).
import io, json, os, re, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(WEB, 'assets', 'merch')
MEDIA = os.path.join(WEB, 'js', 'merch-media.js')
MAIN = ('Ghost', 'Flat', 'Default')                     # pořadí kategorií pro hlavní fotku
MODEL = ("Women's", "Men's", "Women's 2", "Men's 2", "Women's Lifestyle", "Men's Lifestyle", 'Lifestyle')
slugify = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


def api(path, body=None):
    for _ in range(20):
        req = urllib.request.Request('https://api.printful.com' + path, data=json.dumps(body).encode() if body is not None else None,
                                     headers={'Authorization': 'Bearer ' + os.environ['PRINTFUL_API_TOKEN'], 'X-PF-Store-Id': '19230658', 'Content-Type': 'application/json'})
        try:
            return json.load(urllib.request.urlopen(req, timeout=60))
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf-8', 'replace')
            if e.code == 429: time.sleep(int(e.headers.get('Retry-After') or 15) + 1); continue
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

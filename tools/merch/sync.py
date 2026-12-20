# Synchronizace Printful → web jedním příkazem: najde v obchodě Printfulu produkty, které na webu ještě nejsou,
# stáhne jejich varianty, ceny a mockupy, odvodí název / interpreta / typ / popis a přidá je do webu.
#
#   PRINTFUL_API_TOKEN=… python3 tools/merch/sync.py            # vše nové s interpretem v názvu
#   PRINTFUL_API_TOKEN=… python3 tools/merch/sync.py --dry      # jen vypíše, co by přidal
#   PRINTFUL_API_TOKEN=… python3 tools/merch/sync.py --only slug1,slug2
#
# Název v Printfulu: „Interpret · Motiv … · model #slug“ (tak je zakládá Red Box). Z toho se vezme interpret a slug;
# název na webu = [WCM] + motiv + [Embroidered] + [Women's/Kids] + typ + [– varianta] (bez kódu modelu), popis z vlastností blanku a umístění motivu.
# Odvozené hodnoty se zapíší do meta.py (blok „auto“), kde se dají kdykoli přepsat; vazba na Printful jde přes
# sync_variant_id ve worker/products.js, takže název na webu se může měnit bez vlivu na objednávky.
# Produkty bez interpreta v názvu (např. „Trucker Cap“) se nepřidají, jen se vypíšou.
import json, os, re, subprocess, sys, tempfile, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.abspath(os.path.join(HERE, '..', '..'))
A = sys.argv
TOKEN = os.environ['PRINTFUL_API_TOKEN']


def api(path, full=False):
    req = urllib.request.Request('https://api.printful.com' + path, headers={'Authorization': 'Bearer ' + TOKEN, 'X-PF-Store-Id': '19230658'})
    d = json.load(urllib.request.urlopen(req))
    return d if full else d['result']


def store_list():  # Printful vrací nejvýš 100 produktů na stránku
    out = []
    while True:
        d = api('/store/products?limit=100&offset=%d' % len(out), True)
        out += d['result']
        if not d['result'] or len(out) >= d['paging']['total']: return out


def web_slugs():
    src = open(os.path.join(WEB, 'js/merch.js'), encoding='utf-8').read()
    return {p['slug'] for p in json.loads(src.split('window.PRODUCTS = ', 1)[1].rstrip().rstrip(';'))}


def artists():
    src = open(os.path.join(WEB, 'js/data.js'), encoding='utf-8').read()
    out = {}
    for m in re.finditer(r'"slug":\s*"([a-z0-9-]+)"', src):
        n = re.search(r'"name":\s*"([^"]+)"', src[m.end():m.end() + 400])
        if n: out[n.group(1).lower()] = m.group(1)
    out.setdefault('red box music', 'red-box-music'); out.setdefault('red box records', 'red-box-records')
    return out


slugify = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
MODEL = re.compile(r'\b(\d{3,5}|DTG|DTF|AOP|II|III|Bella|Canvas|Gildan|Comfort Colors|AS Colour|Cotton Heritage)\b', re.I)
KINDS = (('hoodie', 'Hoodie', 'hoodie'), ('zip', 'Hoodie', 'hoodie'), ('sweatshirt', 'Sweatshirt', 'sweatshirt'), ('crewneck', 'Sweatshirt', 'sweatshirt'),
         ('polo', 'Polo', 'polo shirt'), ('jersey', 'Tee', 'tee'), ('t-shirt', 'Tee', 'tee'), ('tee', 'Tee', 'tee'), ('tank', 'Tank', 'tank top'),
         ('jacket', 'Jacket', 'jacket'), ('bomber', 'Jacket', 'jacket'), ('trucker', 'Cap', 'cap'), ('dad hat', 'Cap', 'cap'), ('cap', 'Cap', 'cap'),
         ('beanie', 'Beanie', 'beanie'), ('mug', 'Mug', 'mug'), ('bottle', 'Bottle', 'water bottle'), ('poster', 'Poster', 'poster'), ('tote', 'Bag', 'tote bag'), ('sticker', 'Sticker', 'sticker'),
         ('sock', 'Socks', 'socks'), ('patch', 'Patch', 'patch'), ('notebook', 'Notebook', 'notebook'))
ADJ = ('garment-dyed', 'heavyweight', 'heavy', 'faded', 'oversized', 'relaxed', 'organic', 'premium', 'vintage', 'distressed', 'pique', 'varsity', 'enamel', 'glossy')
PLACE = {'front': 'on the front', 'front_large': 'on the front', 'default': 'on the front', 'back': 'on the back', 'embroidery_chest_left': 'on the left chest',
         'embroidery_chest_center': 'on the chest', 'embroidery_front': 'on the front', 'embroidery_front_large': 'on the front', 'sleeve_left': 'on the sleeve'}
WORDS = {'stitch': 'Embroidered', 'emb': 'Embroidered', 'original': '', 'amber': '', 'gold': 'Gold', 'black': 'Black'}


def derive(sp, sv, art_map):
    """sp = sync_product, sv = první sync_variant (blank a soubory) → (artist, aud, kind, title, desc) nebo None"""
    name = re.sub(r'\s*#[a-z0-9-]+\s*$', '', sp['name'])
    parts = [x.strip() for x in name.split('·')]
    art = art_map.get(parts[0].lower()) if len(parts) > 1 else None
    if not art: return None
    blank = (sv.get('product') or {}).get('name', '')
    low = (name + ' ' + blank).lower()
    kind, noun = next(((k, n) for w, k, n in KINDS if w in blank.lower()), next(((k, n) for w, k, n in KINDS if w in low), ('Merch', 'piece')))
    aud = 'kids' if re.search(r'kid|youth|toddler|baby', low) else 'women' if 'women' in low else 'unisex' if kind in ('Tee', 'Hoodie', 'Sweatshirt', 'Polo', 'Tank', 'Jacket') else 'acc'
    motif = [w for w in re.sub(r"\b(women's|women|unisex|kids?|youth)\b", '', parts[1], flags=re.I).split() if not MODEL.fullmatch(w)]
    emb = any(f['type'].startswith('embroidery') for f in sv['files']) or 'stitch' in low
    keep, tech, var = [], '', ''
    for w in motif:  # „Glitch Gold Stitch“ → motiv Glitch, technika Embroidered, varianta Gold
        k = w.lower()
        if k in ('stitch', 'emb', 'embroidery', 'embroidered'): tech = 'Embroidered'
        elif k in ('tee', 't-shirt', 'hoodie', 'sweatshirt', 'cap', 'mug', 'poster'): continue
        elif emb and k in ('gold', 'black', 'white', 'red'): var = w.capitalize()
        else: keep.append(w)
    title = ' '.join(keep + ([tech] if tech else []) + (["Women's"] if aud == 'women' else ['Kids'] if aud == 'kids' else []) + [kind if kind != 'Merch' else '']).strip()
    if art == 'west-coast-mess': title = 'WCM ' + title  # jediný interpret se zkratkou v názvu (pravidlo A)
    if var: title += ' – ' + var
    adj = [a for a in ADJ if a in blank.lower() and not (a == 'heavy' and 'heavyweight' in blank.lower())]
    place = next((PLACE[f['type']] for f in sv['files'] if f['type'] in PLACE), 'on the front')
    desc = (' '.join(adj).capitalize() + ' ' if adj else '').strip()
    desc = ((desc + ' ' + noun) if desc else noun.capitalize()) + ' with the ' + ' '.join(keep or [parts[0]]) + ' design ' + ('embroidered' if emb else 'printed') + ' ' + place + (' in ' + var.lower() + ' thread' if var and emb else '') + '.'
    return art, aud, kind, title, desc[0].upper() + desc[1:]


def main():
    art_map, have = artists(), web_slugs()
    sys.path.insert(0, HERE); from meta import M, SLUGS
    store = store_list()
    new, skipped = [], []
    for p in store:
        m = re.search(r'#([a-z0-9-]+)\s*$', p['name'])
        slug = m.group(1) if m else SLUGS.get(p['external_id'], p['external_id'])
        if slug in have: continue
        if '--only' in A and slug not in A[A.index('--only') + 1].split(','): continue
        d = api('/store/products/%d' % p['id'])
        meta = M.get(slug) or derive(d['sync_product'], d['sync_variants'][0], art_map)
        (new if meta else skipped).append((slug, p, meta))
    for slug, p, meta in new: print('NOVÝ  ', slug, '→', meta[3], '|', meta[0], meta[1], meta[2], '|', meta[4])
    for slug, p, _ in skipped: print('VYNECHÁN (bez interpreta v názvu):', p['name'])
    if '--dry' in A or not new: return
    auto = [(s, m) for s, p, m in new if s not in M]
    if auto:  # zapsat odvozené hodnoty do meta.py, ať se dají ručně upravit
        src = open(os.path.join(HERE, 'meta.py'), encoding='utf-8').read().rstrip()
        assert src.endswith('}')
        lines = ''.join(' %s: %s,\n' % (json.dumps(s), json.dumps(list(m), ensure_ascii=False).replace('[', '(', 1)[:-1] + ')') for s, m in auto)
        open(os.path.join(HERE, 'meta.py'), 'w', encoding='utf-8').write(src[:-1] + ' # auto (sync.py) – zkontroluj název a popis\n' + lines + '}\n')
    out = os.path.join(tempfile.gettempdir(), 'merch-sync.json')
    subprocess.run([sys.executable, 'collect.py', '--only', ','.join(p['external_id'] for _, p, _ in new), '--out', out], cwd=HERE, check=True)
    subprocess.run([sys.executable, 'build.py', '--add', out], cwd=HERE, check=True)
    subprocess.run([sys.executable, 'specs.py'], cwd=HERE, check=True)
    # cache: nové verze souborů s daty
    idx = os.path.join(WEB, 'index.html'); s = open(idx, encoding='utf-8').read()
    s = re.sub(r'(merch\.js\?v=)(\d+)', lambda m: m.group(1) + str(int(m.group(2)) + 1), s); open(idx, 'w', encoding='utf-8').write(s)
    app = os.path.join(WEB, 'js/app-v2.js'); s = open(app, encoding='utf-8').read()
    s = re.sub(r'(specs\.json\?v=)(\d+)', lambda m: m.group(1) + str(int(m.group(2)) + 1), s); open(app, 'w', encoding='utf-8').write(s)
    s = open(idx, encoding='utf-8').read(); s = re.sub(r'(app-v2\.js\?v=)(\d+)', lambda m: m.group(1) + str(int(m.group(2)) + 1), s); open(idx, 'w', encoding='utf-8').write(s)
    print('HOTOVO:', len(new), 'nových produktů. Zkontroluj náhled a meta.py (blok auto).')


if __name__ == '__main__':
    main()

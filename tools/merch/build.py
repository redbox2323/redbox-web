import datetime, json, math, os, re, subprocess, io, tempfile
from PIL import Image
from meta import M, SLUGS, POSITIONED, SKIP
from pfids import load_ids, save_ids
from merge import merge
from pricing import problem
# Cena na webu = Retail price z Printfulu, nic se nedopočítává. Varianta, která už na webu je dráž, si vyšší cenu nechá (snižuje jen prices.py --apply --lower). Pod minimem (pricing.py): nová varianta se vynechá, varianta na webu si nechá dosavadní cenu; obojí se vypíše.
HERE = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.abspath(os.path.join(HERE, '..', '..'))
os.chdir(HERE)
H = ['-H', 'Authorization: Bearer ' + os.environ['PRINTFUL_API_TOKEN'], '-H', 'X-PF-Store-Id: 19230658']
SIZE_ORDER = ['NB','0-3m','3-6m','6-12m','12M','12-18m','18M','18-24m','24M','2T','2','3T','3','4T','5T','4','5','5/6','6','7','8','10','12','14','16','18','20','4Y','6Y','8Y','10Y','12Y','14Y','2XS','XS','S','M','L','XL','2XL','3XL','4XL','5XL','6XL']
ART_ORDER = ['red-box-records','maisha-ray','west-coast-mess','taylor-milles','ludwig-smith','red-box-music']
AUD_ORDER = ['unisex','women','kids','acc']
# --add soubor.json: přidá / aktualizuje jen produkty z tohoto souboru (collect.py --only … --out …), ostatní zůstanou z js/merch.js
ADD = os.sys.argv[os.sys.argv.index('--add') + 1] if '--add' in os.sys.argv else None
data = json.load(open(ADD or 'data.json', encoding='utf-8'))
cc = {}
def color_code(pid, vid):
    f = os.path.join(tempfile.gettempdir(), 'pf-p%d.json' % pid)
    if not os.path.exists(f):
        subprocess.run(['curl', '-s', '-o', f, 'https://api.printful.com/products/%d' % pid] + H)
    for v in json.load(open(f, encoding='utf-8'))['result']['variants']:
        if v['id'] == vid: return v['color_code'] or '#cccccc'
    return '#cccccc'
slugify = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
os.makedirs(WEB + '/assets/merch', exist_ok=True)
products, catalog, ids = [], {}, {}
LIVE = {a[0]: a[1] for c in json.loads(open(WEB + '/worker/products.js', encoding='utf-8').read().split('export const PRODUCTS = ', 1)[1].rstrip().rstrip(';')).values() for a in c['v'].values()}
# Den, kdy produkt přibyl na web (řazení Newest v obchodě): stávající si datum nechá, nový dostane dnešek (UTC)
ADDED = {q['slug']: q.get('added') for q in json.loads(open(WEB + '/js/merch.js', encoding='utf-8').read().split('window.PRODUCTS = ', 1)[1].rstrip().rstrip(';'))}
TODAY = datetime.datetime.now(datetime.timezone.utc).date().isoformat()
for p in data.values():
    ext = p['external_id']
    m = re.search(r'#([a-z0-9-]+)\s*$', p['name'])  # nové produkty: slug je na konci názvu (… #wcm-glitch-original-3001), external_id je hash
    ext = m.group(1) if m else SLUGS.get(ext, ext)
    key = ext if ext in M else ('BOMBER' if 'bomber' in p['name'].lower() else None)
    if key:
        art, aud, kind, title, desc = M[key]
    else:  # produkt přidaný ručně v Printfulu: rozumné výchozí hodnoty, doplň ho do meta.py
        n = p['name']; low = n.lower()
        art = next((a for a in ART_ORDER if a.replace('-', ' ') in low), 'red-box-records')
        aud = 'kids' if any(w in low for w in ('kid', 'youth', 'toddler', 'baby')) else 'women' if 'women' in low else 'unisex' if any(w in low for w in ('tee', 'shirt', 'hoodie', 'sweat', 'jacket', 'jersey')) else 'acc'
        kind = next((k for w, k in (('hoodie', 'Hoodie'), ('sweatshirt', 'Sweatshirt'), ('tee', 'Tee'), ('t-shirt', 'Tee'), ('cap', 'Cap'), ('hat', 'Cap'), ('beanie', 'Beanie'), ('mug', 'Mug'), ('poster', 'Poster'), ('tote', 'Bag'), ('sticker', 'Sticker')) if w in low), 'Merch')
        title = n.split(' · ', 1)[-1]; desc = ''
        print('BEZ META:', ext, n)
    slug = 'varsity-bomber-jacket' if key == 'BOMBER' else slugify(ext)
    ids.setdefault(slug, []).append(p['id'])
    colors, sizes, v = [], [], {}
    for x in p['variants']:
        if (x['color'] or '') in SKIP.get(p['id'], ()): continue
        if not x['costs']: print('BEZ CENY (do CZ se nedoručuje), vynecháno:', x['name']); continue
        cena, why = x['retail'], problem(x['retail'], x.get('currency', 'EUR'), x.get('cost_max') or x['costs']['subtotal'])
        if why:
            print('CENA:', slug, x['name'], x['retail'], why, '– na webu zůstává ' + str(LIVE[x['id']]) if x['id'] in LIVE else '– vynecháno')
            if x['id'] not in LIVE: continue
            cena = LIVE[x['id']]
        elif LIVE.get(x['id'], 0) > cena:
            print('CENA: na webu zůstává vyšší', slug, x['name'], LIVE[x['id']], 'Printful', cena); cena = LIVE[x['id']]
        col = x['color'] or ''; sz = x['size'] or ''
        if col not in [c['n'] for c in colors]:
            img = 'assets/merch/%s-%s.webp' % (slug, slugify(col) or 'x')
            # Sync previews ignore the logo placement. Keep the positioned mockups.
            if slug in POSITIONED:
                if not os.path.isfile(WEB + '/' + img):
                    raise FileNotFoundError('Generate a positioned Printful mockup for ' + img)
                img += '?v=placement1'
            elif not os.path.exists(WEB + '/' + img):
                raw = subprocess.run(['curl', '-s', x['preview'] or p['thumb']], capture_output=True).stdout
                im = Image.open(io.BytesIO(raw)); im.thumbnail((800, 800))
                im.save(WEB + '/' + img, 'WEBP', quality=82, method=4)
            colors.append({'n': col, 'hex': color_code(x['product']['product_id'], x['variant_id']), 'img': img})
        if sz not in sizes: sizes.append(sz)
        v[col + '|' + sz] = [x['id'], cena, x['variant_id']]
    if not v: print('NA WEB NEJDE, žádná varianta nemá použitelnou cenu:', slug); ids[slug].remove(p['id']); continue
    merge(products, catalog, {'slug': slug, 'artist': art, 'aud': aud, 'kind': kind, 'title': title, 'description': desc,
                     'colors': colors, 'sizes': sizes, 'prices': {k: a[1] for k, a in v.items()}, 'added': ADDED.get(slug) or TODAY}, v)
for q in products: q['sizes'].sort(key=lambda s: SIZE_ORDER.index(s) if s in SIZE_ORDER else 100)
if ADD:  # ponech dosavadní produkty, nahraď jen ty se stejným slugem
    keep = [q for q in json.loads(open(WEB + '/js/merch.js', encoding='utf-8').read().split('window.PRODUCTS = ', 1)[1].rstrip().rstrip(';')) if q['slug'] not in catalog]
    old = json.loads(open(WEB + '/worker/products.js', encoding='utf-8').read().split('export const PRODUCTS = ', 1)[1].rstrip().rstrip(';'))
    catalog = {**{k: x for k, x in old.items() if k not in catalog}, **catalog}
    products = keep + products
    ids = {**load_ids(), **ids}
order = list(M.keys())
products.sort(key=lambda q: (ART_ORDER.index(q['artist']), AUD_ORDER.index(q['aud']), order.index(q['slug']) if q['slug'] in M else (order.index('BOMBER') if q['slug'] == 'varsity-bomber-jacket' else 999)))
hdr = '/* Merch – generuje tools/merch/build.py z Printful API store (ceny v EUR = Retail price z Printfulu). Ručně needitovat. */\n'
open(WEB + '/js/merch.js', 'w', encoding='utf-8', newline='\n').write(hdr + 'window.PRODUCTS = ' + json.dumps(products, ensure_ascii=False, separators=(',', ':')) + ';\n')
open(WEB + '/worker/products.js', 'w', encoding='utf-8', newline='\n').write('// Merch katalog: slug -> { name, v: { "Barva|Velikost": [sync_variant_id, cena EUR, catalog variant_id] } }\n// Generováno z Printful API (build.py). Ceny v EUR = Retail price z Printfulu.\nexport const PRODUCTS = ' + json.dumps(catalog, ensure_ascii=False, separators=(',', ':')) + ';\n')
save_ids({s: ids[s] for s in catalog})  # párování s Printfulem pro kontrolu skladu
print(len(products), 'products', sum(len(c['v']) for c in catalog.values()), 'variants')
for q in products: print(q['slug'], q['kind'], min(q['prices'].values()), max(q['prices'].values()), [c['n'] for c in q['colors']][:6], q['sizes'])

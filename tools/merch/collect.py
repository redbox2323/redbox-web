# Stáhne z Printful API store produkty, varianty, mockupy a náklady (do CZ, 'cost_max' = dražší z CZ / USA) -> data.json. Potřebuje PRINTFUL_API_TOKEN.
import json,subprocess,time,os
from pricing import RECIPIENTS
os.chdir(os.path.dirname(os.path.abspath(__file__)))
H=['-H','Authorization: Bearer '+os.environ['PRINTFUL_API_TOKEN'],'-H','X-PF-Store-Id: 19230658']
def get(u):
    while True:
        d=json.loads(subprocess.run(['curl','-s',u]+H,capture_output=True,text=True).stdout)
        if d.get('code')==429: time.sleep(15); continue
        return d
def post(u,b):
    while True:
        d=json.loads(subprocess.run(['curl','-s','-X','POST',u,'-H','Content-Type: application/json','-d',json.dumps(b)]+H,capture_output=True,text=True).stdout)
        if d.get('code')==429: time.sleep(15); continue
        return d
lst=[]
while True:  # nejvýš 100 produktů na stránku
    d=get('https://api.printful.com/store/products?limit=100&offset=%d'%len(lst)); lst+=d['result']
    if not d['result'] or len(lst)>=d['paging']['total']: break
# --only ext1,ext2 --out soubor.json: stáhne jen vybrané produkty (přidání nových kusů bez celého importu, viz build.py --add)
A=os.sys.argv; ONLY=A[A.index('--only')+1].split(',') if '--only' in A else None; OUT=A[A.index('--out')+1] if '--out' in A else 'data.json'
if ONLY: lst=[p for p in lst if p['external_id'] in ONLY]
out={}
if os.path.exists(OUT) and '--resume' in A: out=json.load(open(OUT))
for p in lst:
    if str(p['id']) in out: continue
    d=get('https://api.printful.com/store/products/%d'%p['id'])['result']
    vs=[]
    for v in d['sync_variants']:
        for _ in range(4):  # občasná chyba API (result je text) -> zkusit znovu
            c=post('https://api.printful.com/orders/estimate-costs',{"recipient":RECIPIENTS[0],"items":[{"sync_variant_id":v['id'],"quantity":1}]})
            if isinstance(c.get('result'),dict): break
            print('retry',v['id'],str(c.get('result') or c.get('error'))[:120],flush=True); time.sleep(5)
        if not isinstance(c.get('result'),dict): c={'error':c.get('result') or c.get('error')}
        u=post('https://api.printful.com/orders/estimate-costs',{"recipient":RECIPIENTS[1],"items":[{"sync_variant_id":v['id'],"quantity":1}]}).get('result')
        cm=[float(x['costs']['subtotal']) for x in (c.get('result'),u) if isinstance(x,dict)]
        prev=[f['preview_url'] for f in v['files'] if f['type']=='preview']
        vs.append({'id':v['id'],'variant_id':v['variant_id'],'retail':float(v['retail_price'] or 0),'currency':v.get('currency') or 'EUR','name':v['name'],'size':v.get('size'),'color':v.get('color'),'costs':c.get('result',{}).get('costs'),'cost_max':max(cm) if cm else None,'err':c.get('error'),'preview':prev[0] if prev else None,'product':v.get('product')})
        time.sleep(0.4)
    out[str(p['id'])]={'id':p['id'],'external_id':p['external_id'],'name':p['name'],'thumb':d['sync_product']['thumbnail_url'],'variants':vs}
    json.dump(out,open(OUT,'w'))
    print(p['external_id'],len(vs),flush=True)
print('ALLDONE',flush=True)

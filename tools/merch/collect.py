# Stáhne z Printful API store produkty, varianty, mockupy a náklady (do CZ) -> data.json. Potřebuje PRINTFUL_API_TOKEN.
import json,subprocess,time,os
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
lst=get('https://api.printful.com/store/products?limit=100')['result']
out={}
if os.path.exists('data.json') and '--resume' in os.sys.argv: out=json.load(open('data.json'))
for p in lst:
    if str(p['id']) in out: continue
    d=get('https://api.printful.com/store/products/%d'%p['id'])['result']
    vs=[]
    for v in d['sync_variants']:
        c=post('https://api.printful.com/orders/estimate-costs',{"recipient":{"country_code":"CZ","zip":"11000","city":"Praha","address1":"Test 1"},"items":[{"sync_variant_id":v['id'],"quantity":1}]})
        prev=[f['preview_url'] for f in v['files'] if f['type']=='preview']
        vs.append({'id':v['id'],'variant_id':v['variant_id'],'name':v['name'],'size':v.get('size'),'color':v.get('color'),'costs':c.get('result',{}).get('costs'),'err':c.get('error'),'preview':prev[0] if prev else None,'product':v.get('product')})
        time.sleep(0.4)
    out[str(p['id'])]={'id':p['id'],'external_id':p['external_id'],'name':p['name'],'thumb':d['sync_product']['thumbnail_url'],'variants':vs}
    json.dump(out,open('data.json','w'))
    print(p['external_id'],len(vs),flush=True)
print('ALLDONE',flush=True)

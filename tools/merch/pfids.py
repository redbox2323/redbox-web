# worker/printful-ids.js: slug webu -> ID produktů v Printfulu. Podle toho worker/stock.js hlídá sklad.
import json, os
from meta import SKIP, IGNORE
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'worker', 'printful-ids.js')
HEAD = 'export const PF_IDS = '
def load_ids():
    return json.loads(open(F, encoding='utf-8').read().split(HEAD, 1)[1].split(';\n', 1)[0])
def save_ids(ids):
    d = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
    with open(F, 'w', encoding='utf-8', newline='\n') as f:
        f.write('// Generuje tools/merch/build.py, ručně needitovat. PF_IDS: slug -> ID produktů v Printfulu;\n'
                '// PF_SKIP: ID -> barvy schválně vynechané (SKIP v meta.py); PF_IGNORE: produkty, které na web nejdou (IGNORE v meta.py).\n'
                + HEAD + d(ids) + ';\nexport const PF_SKIP = ' + d(SKIP) + ';\nexport const PF_IGNORE = ' + d(IGNORE) + ';\n')

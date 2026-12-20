# Víc produktů v Printfulu se stejným #slugem = jeden produkt na webu (barvy a varianty se sloučí).


def merge(products, catalog, item, v):
    """Přidá položku, nebo ji sloučí s položkou stejného slugu. Barva se mezi kopiemi nesmí opakovat: kopie by si přepsala variantu."""
    slug = item['slug']
    old = next((q for q in products if q['slug'] == slug), None)
    if not old:
        products.append(item)
        catalog[slug] = {'name': item['title'], 'v': v}
        return
    same = {c['n'] for c in old['colors']} & {c['n'] for c in item['colors']}
    if same:
        raise ValueError('%s: barva je ve více kopiích v Printfulu: %s' % (slug, ', '.join(sorted(same))))
    old['colors'] += item['colors']
    old['sizes'] += [s for s in item['sizes'] if s not in old['sizes']]
    old['prices'].update(item['prices'])
    catalog[slug]['v'].update(v)

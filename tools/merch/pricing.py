# Pravidlo cen merche (majitel 31. 12. 2026): cena na webu = Retail price z Printfulu, u každé varianty (barva + velikost) zvlášť.
# Web si cenu nikdy nepočítá. Minimum slouží jen ke kontrole: náklad Printfulu bez DPH × 1,21 (DPH) × 1,30 (30 %).
# Náklad = dražší ze dvou: doručení do ČR (výroba v EU) a do USA (majitel 31. 12. 2026). Marže 30–40 % je v pořádku.
RECIPIENTS = ({'country_code': 'CZ', 'zip': '11000', 'city': 'Praha', 'address1': 'Test 1'},
              {'country_code': 'US', 'state_code': 'CA', 'zip': '90001', 'city': 'Los Angeles', 'address1': 'Test 1'})
from decimal import Decimal, ROUND_CEILING


def minimum(cost):
    return Decimal(str(cost)) * Decimal('1.21') * Decimal('1.30')


def suggest(cost):
    """nejnižší cena, kterou má majitel nastavit v Printfulu (minimum nahoru na 0,50 €); na web se nepíše"""
    return float((minimum(cost) * 2).to_integral_value(rounding=ROUND_CEILING) / 2)


def problem(retail, currency='EUR', cost=None):
    """proč cenu z Printfulu nejde převzít; None = v pořádku. cost None = náklad neznámý, minimum se nekontroluje"""
    if currency != 'EUR': return 'cena není v EUR (%s)' % currency
    if not retail or float(retail) <= 0: return 'v Printfulu není cena'
    if cost is not None and Decimal(str(retail)) < minimum(cost): return 'pod minimem, v Printfulu nastavit aspoň %.2f' % suggest(cost)
    return None

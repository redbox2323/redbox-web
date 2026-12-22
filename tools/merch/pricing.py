# Pravidlo cen merche (potvrdil majitel 22. 12. 2026): náklad Printfulu bez DPH × 1,21 (DPH) × 1,30 (30 % k nákladu s DPH),
# nahoru na 0,50 €. Každá varianta (barva + velikost) se počítá z vlastního nákladu, nikdy z rozmezí produktu.
from decimal import Decimal, ROUND_CEILING


def price(cost):
    return float((Decimal(str(cost)) * Decimal('1.21') * Decimal('1.30') * 2).to_integral_value(rounding=ROUND_CEILING) / 2)

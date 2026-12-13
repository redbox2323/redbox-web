// Ceník a mapování na Printful – ZDROJ PRAVDY PRO CENY (prohlížeči se nevěří).
// price = cena v Kč (celé koruny); prices = volitelné ceny pro konkrétní velikosti. variants: velikost -> Printful "sync variant id"
// (Printful > Stores > [API store] > produkt > varianta; nebo GET /store/products/{id}).
// Produkt bez velikostí má jedinou položku pod klíčem "".
// Produkt se dá koupit, jen když má vyplněné variant id (jinak API vrátí 400).
export const CATALOG = {
  "varsity-bomber-jacket": {
    // Cena vč. dopravy (doprava zdarma). Náklady Printful do CZ vč. DPH: S–XL 78,09 €, 2XL 82,39 €, 3XL 84,50 €
    // (kurz ČNB 24,50 + rezerva → 25 Kč/€) + 30 % marže + poplatek Stripe.
    name: "Unisex Varsity Bomber Jacket", price: 2590, prices: { "2XL": 2730, "3XL": 2800 },
    variants: { S: 5713950012, M: 5713950013, L: 5713950014, XL: 5713950015, "2XL": 5713950016, "3XL": 5713950017 },
  },
  "unisex-hoodie": { name: "Unisex Hoodie", price: 866, variants: { "": null } },
  "unisex-sports-jersey": {
    name: "Unisex Sports Jersey", price: 393,
    variants: { S: null, M: null, L: null, XL: null, "2XL": null },
  },
  "trucker-cap": { name: "Trucker Cap", price: 500, variants: { "": null } },
  "mens-premium-cotton-t-shirt": {
    name: "Men's Premium Cotton T-Shirt", price: 706,
    variants: { XS: null, S: null, M: null, L: null, XL: null, "2XL": null, "3XL": null, "4XL": null, "5XL": null },
  },
};

// Země, kam se doručuje (Printful EU fulfillment). Uprav dle potřeby.
export const SHIP_COUNTRIES = [
  "CZ", "SK", "PL", "DE", "AT", "HU", "SI", "HR", "IT", "FR", "BE", "NL", "LU", "DK", "SE", "FI",
  "IE", "ES", "PT", "EE", "LV", "LT", "RO", "BG", "GR", "GB", "CH", "NO",
];

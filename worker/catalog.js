// Ceník a mapování na Printful – ZDROJ PRAVDY PRO CENY (prohlížeči se nevěří).
// price = cena v Kč (celé koruny). variants: velikost -> Printful "sync variant id"
// (Printful > Stores > [API store] > produkt > varianta; nebo GET /store/products/{id}).
// Produkt bez velikostí má jedinou položku pod klíčem "".
// Produkt se dá koupit, jen když má vyplněné variant id (jinak API vrátí 400).
export const CATALOG = {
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

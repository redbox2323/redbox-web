// Ceny a varianty merche jsou ve worker/products.js (generované z Printfulu).
// Země, kam se doručuje: všechny země z Printful /countries, kromě těch, které Stripe Checkout
// neumí jako doručovací adresu (a sankčních / neobydlených území).
export const SHIP_COUNTRIES = [
  "AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AR", "AT", "AU", "AW", "AZ", "BA", "BB", "BD",
  "BE", "BF", "BG", "BH", "BI", "BJ", "BM", "BN", "BO", "BR", "BS", "BT", "BW", "BZ", "CA", "CD",
  "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CV", "CW", "CY", "CZ", "DE", "DJ",
  "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FK", "FO", "FR",
  "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GT", "GW",
  "GY", "HK", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IM", "IN", "IQ", "IS", "IT", "JE", "JM",
  "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI",
  "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MK", "ML", "MM",
  "MN", "MO", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NG",
  "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM",
  "PN", "PR", "PS", "PT", "PY", "QA", "RE", "RO", "RS", "RW", "SA", "SB", "SC", "SE", "SG", "SH",
  "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "ST", "SV", "SX", "SZ", "TC", "TD", "TG", "TH",
  "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "US", "UY", "UZ",
  "VA", "VC", "VE", "VG", "VN", "VU", "WF", "WS", "XK", "YE", "YT", "ZA", "ZM", "ZW",
];
// Printful potřebuje u těchto zemí stát/provincii; pro odhad dopravy před zadáním adresy bereme typický.
export const DEFAULT_STATE = { US: "NY", CA: "ON", AU: "NSW" };
// Sklad (worker/stock.js): produkty, u kterých web hlídá stav skladu v Printfulu: "all" = všechny, nebo seznam slugů.
export const STOCK_WATCH = "all";
// Kolik produktů se zkontroluje při jednom spuštění (limit dotazů workeru); cron běží každých 10 minut (celé kolo asi 3 hodiny).
export const STOCK_CHUNK = 12;
// Region výroby, podle kterého se bere stav skladu v katalogu Printfulu (EU = výroba pro Evropu).
export const STOCK_REGION = "EU";
// Po kolika dnech mimo sklad report navrhne náhradu.
export const LONG_OUT_DAYS = 14;

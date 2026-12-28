// Data webu pro worker: stejné soubory jako v prohlížeči, přibalené při nasazení.
// Načtou se jednou při startu workeru, který má vlastní limit (1 s) a nepočítá se do CPU limitu požadavku (10 ms v plánu Free).
// Dřív se četly a převáděly až při prvním požadavku (asi 180 ms CPU) a Cloudflare takové požadavky ukončoval.
// Na pořadí importů záleží: window.js první.
import "./window.js";
import "../js/data.js";
import "../js/lyrics.js";
import "../js/about.js";
import "../js/cz.js";
import "../js/withdraw.js";
import "../js/privacy.js";
import "../js/mezi-radky.js";
import "../js/merch.js";
import "../js/merch-editorial.js";
import "../js/merch-media.js";
import SPECS from "../assets/merch/specs.json" with { type: "json" };

export const DATA = globalThis.window;
export { SPECS };
delete globalThis.window; // ať si knihovny nemyslí, že běží v prohlížeči

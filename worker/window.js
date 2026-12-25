// Datové soubory webu (js/data.js, js/lyrics.js, …) zapisují do window, které ve workeru není.
// Musí se importovat jako první, viz worker/site-data.js.
globalThis.window = {};

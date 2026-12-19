// Loga interpretů pro filtr shopu: barevná SVG (assets/artists/logos/color, z RedBox brand) vyrenderovaná
// přesně na cílovou velikost (1x a 2x), aby se tenké tahy při zmenšení prohlížečem nerozpadaly.
// Spuštění z kořene repa: node tools/brand/render-filter-logos.js (potřebuje Playwright + Chromium)
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
// cílová výška v CSS px (šířka z poměru stran); dlaždice ve filtru má ~106 px na logo
const SIZES = { "maisha-ray": 34, "west-coast-mess": 24, "taylor-milles": 17, "ludwig-smith": 10, "red-box-music": 17 };
(async () => {
  const b = await chromium.launch(), out = "assets/artists/logos/filter";
  for (const dpr of [1, 2]) {
    const pg = await (await b.newContext({ deviceScaleFactor: dpr })).newPage();
    for (const [slug, h] of Object.entries(SIZES)) {
      const svg = fs.readFileSync(path.join("assets/artists/logos/color", slug + ".svg"), "utf8");
      const [, , vw, vh] = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number), w = Math.round((vw / vh) * h);
      await pg.setContent('<body style="margin:0;background:transparent"><img id="l" style="display:block;width:' + w + "px;height:" + h + 'px" src="data:image/svg+xml;base64,' + Buffer.from(svg).toString("base64") + '"></body>');
      await pg.waitForTimeout(50);
      await pg.locator("#l").screenshot({ path: path.join(out, slug + (dpr === 2 ? "@2x" : "") + ".png"), omitBackground: true });
      if (dpr === 1) console.log(slug, w + "x" + h);
    }
  }
  await b.close();
})();

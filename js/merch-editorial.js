/* Merch – REDAKČNÍ VRSTVA (edituje se ručně, build.py ji nepřepisuje).
   Výrobní data (varianty, ceny, ID pro Printful) jsou v js/merch.js + worker/products.js a generuje je tools/merch/build.py.
   Parametry výrobků (materiál, rozměry, tabulka velikostí) jsou v assets/merch/specs.json (tools/merch/specs.py).
   Tady je jen to, o čem rozhoduje Red Box: texty, pořadí a výběr barev, fotky, hudební vazby, doporučení, zveřejnění.

   Klíč = slug produktu z js/merch.js. Barva = přesný název barvy z js/merch.js (např. "Ivory"); stejný název nese košík.
   Produkt bez záznamu tady se zobrazí s výchozími hodnotami (všechny barvy v pořadí z Printfulu, první mockup).

   Pole (všechna volitelná):
     published      false = produkt se v katalogu nezobrazí (detail funguje jen s ?preview=1)
     featured, sortOrder   zařazení do výběru a místní pořadí (zatím jen evidence, použije etapa 2)
     collections    ["magic-fragments"] – slug kolekce / alba
     description    krátký text na kartě místo textu z build.py
     idea           1–3 věty „The Design“ na detailu
     print          { front: "přesný přepis motivu", back: "…" }
     styles         ["slug", …] – stejný motiv v jiném střihu (Choose your style); každý zůstává samostatný produkt
     presentation:
       defaultColor   barva, kterou karta a detail ukážou jako první
       fallbackColor  když výchozí barva není dostupná
       visibleColors  povolené barvy (ostatní se neukážou); chybí = všechny dostupné
       colorOrder     pořadí vzorků (nezávislé na výchozí barvě)
       byColor        { "Ivory": { primary: "id", hover: "id", gallery: ["id", …] } }
                      id = klíč z media, nebo "mockup" (mockup barvy z Printfulu)
     media          { id: { src, color, role: front|back|detail|model|lifestyle|scale, alt, w, h } }
     music          { release: "slug alba", track: "spotify id skladby" }
     related        ["slug", …] – You May Also Like (doplní se ze stejného interpreta)
     todo           seznam chybějících podkladů – vidí ho jen redakce v náhledu (?preview=1)
*/
window.MERCH_EDITORIAL = {
  version: "2026-12-18",
  products: {
    // ---- Pilot etapy 1: vícebarevné tričko ----
    "mr-magic-tee": {
      published: true,
      featured: true,
      sortOrder: 10,
      collections: ["magic-fragments"],
      description: "Heavyweight garment-dyed tee with the Maisha Ray sunrise emblem from the Magic Fragments cover.",
      idea: "The rising-sun emblem and the wordmark from the cover of Magic Fragments, on a soft heavyweight tee.",
      print: { front: "Maisha Ray, under a rising-sun emblem" },
      styles: ["mr-magic-tee", "mr-magic-tee-w"],
      presentation: {
        defaultColor: "Ivory",
        fallbackColor: "Sandstone",
        colorOrder: ["Ivory", "Sandstone", "Mustard", "Pepper", "Black"],
        cardStyle: "studio",
        byColor: {
          Ivory: { primary: "mockup", hover: "iv-detail", gallery: ["mockup", "iv-detail"] },
          Sandstone: { primary: "mockup", hover: "sa-detail", gallery: ["mockup", "sa-detail"] },
          Mustard: { primary: "mockup", hover: "mu-detail", gallery: ["mockup", "mu-detail"] },
          Pepper: { primary: "mockup", hover: "pe-detail", gallery: ["mockup", "pe-detail"] },
          Black: { primary: "mockup", hover: "bl-detail", gallery: ["mockup", "bl-detail"] },
        },
      },
      media: {
        "iv-detail": { src: "assets/merch/mr-magic-tee-ivory-detail.webp", color: "Ivory", role: "detail", alt: "Close-up of the front print on the Ivory tee: Maisha Ray wordmark under a rising-sun emblem", w: 540, h: 540 },
        "sa-detail": { src: "assets/merch/mr-magic-tee-sandstone-detail.webp", color: "Sandstone", role: "detail", alt: "Close-up of the front print on the Sandstone tee", w: 540, h: 540 },
        "mu-detail": { src: "assets/merch/mr-magic-tee-mustard-detail.webp", color: "Mustard", role: "detail", alt: "Close-up of the front print on the Mustard tee", w: 540, h: 540 },
        "pe-detail": { src: "assets/merch/mr-magic-tee-pepper-detail.webp", color: "Pepper", role: "detail", alt: "Close-up of the front print on the Pepper tee", w: 540, h: 540 },
        "bl-detail": { src: "assets/merch/mr-magic-tee-black-detail.webp", color: "Black", role: "detail", alt: "Close-up of the front print on the Black tee", w: 540, h: 540 },
      },
      music: { release: "magic-fragments" },
      related: ["mr-magic-tee-w", "mr-sunray-crew", "mr-lyric-tee", "mr-tourist-tote"],
      todo: [
        "Name vs. print: the print is the Maisha Ray logo, not the Magic Fragments artwork. Keep the name, or add the album title to the print?",
        "Photos: back view, person wearing it, real photo of the print (detail images are crops of the mockup)",
        "Print technique (DTG / embroidery) and print size on the garment",
        "Care instructions",
        "Composition per colour (Printful lists only 100% ring-spun cotton)",
        "Link to returns and complaints policy (no page on the site yet)",
      ],
    },

    // ---- Pilot etapy 1: položka bez velikostí ----
    "tm-enamel-mug": {
      published: true,
      featured: true,
      sortOrder: 20,
      collections: ["friendly-fire"],
      description: "White enamel camp mug with a line from No Parade for This on Friendly Fire.",
      idea: "A line from No Parade for This, from the Taylor Milles album Friendly Fire, on a light enamel camp mug.",
      print: { front: "…Till the man inside comes home. — Friendly Fire" },
      music: { release: "friendly-fire", track: "1ykoRPNF0wUPc1NRxDHOok" },
      related: ["tm-road-tee", "tm-trucker", "tm-patch", "tm-openland-poster"],
      todo: [
        "Check the full printed text against the print file (the mockup shows only “…the man inside comes home.” and “Friendly Fire”)",
        "Photos: second side, mug in use (scale)",
      ],
    },
  },
};

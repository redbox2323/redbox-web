/* ==========================================================
   RED BOX — VRÁCENÍ A REKLAMACE MERCHE
   Anglicky /returns, česky /cz/vraceni. Texty se mění jen tady,
   vykresluje je js/app-v2.js (pages.returns) a worker/seo.js.
   Obě jazykové verze musí říkat totéž.
   ========================================================== */

window.RETURNS = {
  // Prodávající: musí být vyplněný před zveřejněním (hlídá tools/seo/check.mjs)
  seller: { name: "", id: "", address: "" },

  en: {
    kicker: "Merch",
    title: "Returns & Refunds",
    desc: "How to return Red Box Records merch within 14 days, what to do if an item arrives damaged or misprinted, and when you get your money back.",
    lead: "Every piece is printed for you after you order. You can still change your mind, and if something arrives wrong, we'll put it right.",
    sections: [
      { h: "Changed your mind or wrong size", p: [
        "Wherever you live, you can withdraw from your purchase within 14 days of receiving it. You don't have to give a reason. If your order arrives in several parcels, the 14 days start with the last one.",
        "You can also withdraw before the parcel arrives. If the law in your country gives you more rights, they still apply."
      ] },
      { h: "How to return an item", ol: [
        "Tell us within the 14 days through our contact form or by e-mail. Include your name, the e-mail used for the order and the items you're returning. You can use the wording at the bottom of this page, but you don't have to.",
        "We'll confirm it by e-mail and send you the return address. Please don't use the sender's address on the parcel, that's the print facility.",
        "Send the items back within 14 days of telling us. You pay the return postage."
      ], p: ["Please send items back unworn, unwashed and undamaged. Trying them on as you would in a shop is fine. If an item has lost value because it was used more than that, we may reduce the refund accordingly."] },
      { h: "Your refund", p: [
        "We refund the price of the returned items within 14 days of you telling us. If you return the whole order, we also refund the standard shipping you paid.",
        "The money goes back to the payment method you used. We may wait until we have the items back or you send us proof of postage, whichever comes first.",
        "For orders outside the EU, your customs office may charge import duties or taxes. They don't go through us, so we can't refund them."
      ] },
      { h: "Exchanges", p: ["Because each piece is made to order, we don't exchange items directly. Return the one that doesn't fit and place a new order. Every product page has a size table with garment measurements."] },
      { h: "Damaged, misprinted or wrong item", p: [
        "Write to us with your order e-mail and a photo of the problem. We'll send a free replacement or refund you, and you usually won't need to send the item back.",
        "Please tell us within 30 days of delivery if you can, so we can sort it out with the print facility quickly. Your legal rights last longer: in the EU, you can claim for a defect that shows up within two years of delivery."
      ] },
      { h: "Parcel didn't arrive", p: ["Write to us and we'll trace it. If it's lost, we'll send a new one or refund you. If it came back because the address was incomplete or nobody picked it up, we'll agree on the next step with you. Sending it again may cost extra postage."] },
      { h: "If we can't agree", p: ["Write to us first, we'll try to find a fair solution. Consumers can also turn to the Czech Trade Inspection Authority (Česká obchodní inspekce, www.coi.cz), which handles out-of-court consumer disputes."] },
      { h: "Withdrawal wording you can copy", quote: "I withdraw from the contract for the following goods: [items]. Ordered on / received on: [dates]. Name: [your name]. Address: [your address]. E-mail used for the order: [e-mail]. Date: [date]." }
    ],
    sellerTitle: "Seller", idLabel: "Company ID", todo: "[to be completed before publishing]", contact: "Contact us", other: "Česky"
  },

  cs: {
    kicker: "Merch",
    title: "Vrácení a reklamace",
    desc: "Jak vrátit merch Red Box Records do 14 dnů, co dělat s poškozeným nebo špatně potištěným kusem a kdy dostanete peníze zpět.",
    lead: "Každý kus tiskneme až po objednání. Rozmyslet si to ale můžete, a když přijde něco špatně, napravíme to.",
    sections: [
      { h: "Rozmysleli jste si to nebo nesedí velikost", p: [
        "Ať bydlíte kdekoli, můžete od smlouvy odstoupit do 14 dnů od převzetí zboží. Důvod uvádět nemusíte. Pokud objednávka přijde ve více balících, lhůta běží od posledního z nich.",
        "Odstoupit můžete i dřív, než balík dorazí. Pokud vám zákon ve vaší zemi dává víc práv, platí i ta."
      ] },
      { h: "Jak zboží vrátit", ol: [
        "Do 14 dnů nám dejte vědět přes kontaktní formulář nebo e-mailem. Napište jméno, e-mail použitý v objednávce a co vracíte. Můžete použít vzor na konci stránky, ale nemusíte.",
        "Přijetí potvrdíme e-mailem a pošleme vám adresu pro vrácení. Neposílejte prosím zboží na adresu odesílatele z balíku, to je tiskárna.",
        "Zboží odešlete do 14 dnů od chvíle, kdy jste nám dali vědět. Poštovné za vrácení platíte vy."
      ], p: ["Zboží prosím vraťte nenošené, neprané a nepoškozené. Vyzkoušet si ho jako v obchodě je v pořádku. Pokud ztratilo hodnotu tím, že se používalo víc, můžeme o to vrácenou částku snížit."] },
      { h: "Vrácení peněz", p: [
        "Cenu vráceného zboží vám pošleme do 14 dnů od chvíle, kdy nám dáte vědět. Pokud vracíte celou objednávku, vrátíme i standardní dopravu, kterou jste zaplatili.",
        "Peníze přijdou stejnou cestou, jakou jste platili. Můžeme s nimi počkat, než zboží dostaneme nebo než nám pošlete doklad o odeslání, podle toho, co nastane dřív.",
        "U objednávek mimo EU může váš celní úřad vyměřit clo nebo daň. Neplatí se přes nás, proto je vrátit nemůžeme."
      ] },
      { h: "Výměna", p: ["Každý kus vyrábíme na objednávku, proto zboží přímo nevyměňujeme. Kus, který nesedí, vraťte a objednejte nový. U každého produktu najdete tabulku velikostí s rozměry."] },
      { h: "Poškozený, špatně potištěný nebo jiný kus", p: [
        "Napište nám e-mail použitý v objednávce a přiložte fotku. Pošleme vám zdarma nový kus nebo vrátíme peníze. Vadný kus většinou nebudete muset posílat zpět.",
        "Pokud můžete, ozvěte se do 30 dnů od doručení, ať to s tiskárnou vyřešíme rychle. Vaše zákonná práva trvají déle: vadu, která se projeví do dvou let od převzetí, můžete reklamovat."
      ] },
      { h: "Balík nedorazil", p: ["Napište nám a balík dohledáme. Pokud se ztratil, pošleme nový nebo vrátíme peníze. Pokud se vrátil kvůli neúplné adrese nebo proto, že si ho nikdo nevyzvedl, domluvíme se, co dál. Za nové odeslání se může platit další poštovné."] },
      { h: "Když se nedohodneme", p: ["Napište nejdřív nám, zkusíme najít férové řešení. Jako spotřebitel se můžete obrátit i na Českou obchodní inspekci (www.coi.cz), která řeší spotřebitelské spory mimosoudně."] },
      { h: "Vzor odstoupení, který můžete zkopírovat", quote: "Odstupuji od smlouvy o koupi tohoto zboží: [zboží]. Objednáno dne / převzato dne: [data]. Jméno: [vaše jméno]. Adresa: [vaše adresa]. E-mail použitý v objednávce: [e-mail]. Datum: [datum]." }
    ],
    sellerTitle: "Prodávající", idLabel: "IČO", todo: "[doplnit před zveřejněním]", contact: "Napište nám", other: "English"
  }
};

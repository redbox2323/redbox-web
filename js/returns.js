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
    desc: "What to do if your Red Box Records merch arrives damaged, misprinted or wrong, and when you can return an order you've changed your mind about.",
    lead: "Every piece is printed or embroidered for you after you order. Production, delivery and returned parcels are handled by our print partner Printful.",
    sections: [
      { h: "Damaged, misprinted or wrong item", p: [
        "Write to us within 30 days of delivery with your order e-mail and a clear photo of the problem. We'll send a free replacement or refund you. You don't need to send the item back.",
        "This doesn't limit your legal rights. In the EU, for example, you can claim for a defect that shows up within two years of delivery."
      ] },
      { h: "Parcel didn't arrive", p: [
        "If a parcel gets lost, write to us within 30 days of the estimated delivery date. We'll send a new one or refund you.",
        "If a parcel comes back because the address was wrong or nobody picked it up, we can send it again once you pay the new postage."
      ] },
      { h: "Changed your mind or wrong size", p: [
        "Because each piece is made to order, we don't accept returns or exchanges for a wrong size, a wrong colour or a change of mind. Please check the size table on the product page before you order.",
        "The exception is consumers in the EU, EEA and UK, who can withdraw from the purchase as described below. If the law in your country gives you a similar right, it applies too."
      ] },
      { h: "Withdrawal in the EU, EEA and UK", ol: [
        "Tell us within 14 days of receiving your order, through our contact form or by e-mail. You don't have to give a reason. If the order came in several parcels, the 14 days start with the last one. You can also withdraw before it arrives.",
        "Within 14 days of telling us, send the items to the return address on the parcel label. It belongs to the print facility. Put a note with your name and order e-mail inside. You pay the return postage.",
        "We refund the items within 14 days of you telling us, to the payment method you used. If you return the whole order, we also refund the standard shipping you paid. We may wait until the items arrive or you send us proof of postage."
      ], p: ["Please send items back unworn, unwashed and undamaged. Trying them on as you would in a shop is fine. If an item lost value because it was used more than that, we may reduce the refund accordingly."] },
      { h: "Customs", p: ["If your order crosses a customs border, you may be charged import duties or taxes. They don't go through us, so we can't refund them."] },
      { h: "If we can't agree", p: ["Write to us first, we'll try to find a fair solution. Consumers can also turn to the Czech Trade Inspection Authority (Česká obchodní inspekce, www.coi.cz), which handles out-of-court consumer disputes."] },
      { h: "Withdrawal wording you can copy", quote: "I withdraw from the contract for the following goods: [items]. Ordered on / received on: [dates]. Name: [your name]. Address: [your address]. E-mail used for the order: [e-mail]. Date: [date]." }
    ],
    sellerTitle: "Seller", idLabel: "Company ID", todo: "[to be completed before publishing]", contact: "Contact us", other: "Česky"
  },

  cs: {
    kicker: "Merch",
    title: "Vrácení a reklamace",
    desc: "Co dělat, když merch Red Box Records přijde poškozený, špatně potištěný nebo jiný, a kdy můžete vrátit objednávku, kterou jste si rozmysleli.",
    lead: "Každý kus tiskneme nebo vyšíváme až po objednání. Výrobu, dopravu i vrácené zásilky zajišťuje náš partner Printful.",
    sections: [
      { h: "Poškozený, špatně potištěný nebo jiný kus", p: [
        "Napište nám do 30 dnů od doručení, uveďte e-mail z objednávky a přiložte jasnou fotku. Pošleme vám zdarma nový kus nebo vrátíme peníze. Vadný kus posílat zpět nemusíte.",
        "Vaše zákonná práva tím nejsou omezená. V EU můžete například reklamovat vadu, která se projeví do dvou let od převzetí."
      ] },
      { h: "Balík nedorazil", p: [
        "Pokud se balík ztratí, napište nám do 30 dnů od předpokládaného doručení. Pošleme nový nebo vrátíme peníze.",
        "Pokud se balík vrátí kvůli špatné adrese nebo proto, že si ho nikdo nevyzvedl, pošleme ho znovu, jakmile uhradíte nové poštovné."
      ] },
      { h: "Rozmysleli jste si to nebo nesedí velikost", p: [
        "Každý kus vyrábíme na objednávku, proto zboží nevracíme ani nevyměňujeme kvůli velikosti, barvě nebo změně názoru. Před objednáním se prosím podívejte na tabulku velikostí u produktu.",
        "Výjimkou jsou spotřebitelé v EU, EHP a Velké Británii, kteří mohou od smlouvy odstoupit podle postupu níže. Pokud vám podobné právo dává zákon ve vaší zemi, platí také."
      ] },
      { h: "Odstoupení od smlouvy v EU, EHP a Velké Británii", ol: [
        "Do 14 dnů od převzetí nám dejte vědět přes kontaktní formulář nebo e-mailem. Důvod uvádět nemusíte. Pokud objednávka přišla ve více balících, lhůta běží od posledního. Odstoupit můžete i dřív, než zboží dorazí.",
        "Do 14 dnů od chvíle, kdy nám dáte vědět, odešlete zboží na adresu pro vrácení uvedenou na štítku balíku. Patří tiskárně. Dovnitř vložte lístek se jménem a e-mailem z objednávky. Poštovné za vrácení platíte vy.",
        "Peníze vám vrátíme do 14 dnů od chvíle, kdy nám dáte vědět, a to stejnou cestou, jakou jste platili. Pokud vracíte celou objednávku, vrátíme i standardní dopravu, kterou jste zaplatili. S penězi můžeme počkat, než zboží dorazí nebo než nám pošlete doklad o odeslání."
      ], p: ["Zboží prosím vraťte nenošené, neprané a nepoškozené. Vyzkoušet si ho jako v obchodě je v pořádku. Pokud ztratilo hodnotu tím, že se používalo víc, můžeme o to vrácenou částku snížit."] },
      { h: "Clo", p: ["Pokud zásilka překročí celní hranici, může vám být vyměřeno clo nebo daň. Neplatí se přes nás, proto je vrátit nemůžeme."] },
      { h: "Když se nedohodneme", p: ["Napište nejdřív nám, zkusíme najít férové řešení. Jako spotřebitel se můžete obrátit i na Českou obchodní inspekci (www.coi.cz), která řeší spotřebitelské spory mimosoudně."] },
      { h: "Vzor odstoupení, který můžete zkopírovat", quote: "Odstupuji od smlouvy o koupi tohoto zboží: [zboží]. Objednáno dne / převzato dne: [data]. Jméno: [vaše jméno]. Adresa: [vaše adresa]. E-mail použitý v objednávce: [e-mail]. Datum: [datum]." }
    ],
    sellerTitle: "Prodávající", idLabel: "IČO", todo: "[doplnit před zveřejněním]", contact: "Napište nám", other: "English"
  }
};

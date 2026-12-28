// Zpracování osobních údajů (/privacy), jen anglicky. Vykresluje js/app-v2.js (pages.privacy) a worker/seo.js.
// Musí odpovídat tomu, co web opravdu dělá: při nové službě, formuláři nebo cookies upravit i tady.
window.PRIVACY = {
  // Správce údajů: stejné údaje jako u prodávajícího, vyplnit před zveřejněním (hlídá tools/seo/check.mjs)
  seller: { name: "", id: "", address: "" },
  todo: "[to be completed before publishing]",
  idLabel: "Company ID",
  kicker: "Red Box Records",
  title: "Privacy",
  desc: "What personal data the Red Box Records website and merch shop use, why, who receives it, how long it is kept and what rights you have.",
  updated: "Last updated: 28 December 2026",
  lead: "We only use your data to run this website, deliver your orders and answer you. We don't sell it and we don't send newsletters.",
  sellerTitle: "Who is responsible",
  sellerText: "The controller of your personal data is:",
  small: "How we use your data",
  sections: [
    { h: "When you order merch", p: [
      "You enter your name, delivery address, e-mail, phone number and payment details on Stripe's checkout page. We don't receive your full card number.",
      "We use the data to make and deliver your order, answer you about it, and handle returns and refunds. The legal basis is our contract with you, and our legal duties for accounting, tax and consumer rights. Without this data we can't deliver the order. The phone number is for the carrier."
    ] },
    { h: "When you write to us", p: [
      "The contact form sends us your name, e-mail, message, and any link or file you add. We use them to answer you. The legal basis is our legitimate interest in replying to messages, or steps towards a contract if you ask about working with us.",
      "The withdrawal form sends us your name, e-mail and order details, with the date and time. We use them to handle your withdrawal and confirm it, because the law requires it."
    ] },
    { h: "When you visit the website", p: [
      "Cloudflare hosts the website and its music files. Like any host, it processes your IP address and basic technical data to deliver pages and protect them from abuse. The form for withdrawals also uses your IP address to limit repeated sending. The legal basis is our legitimate interest in a working and secure website.",
      "Fonts load from Google, so Google receives your IP address. The legal basis is our legitimate interest in a consistent look.",
      "Some releases play through YouTube or Spotify. Their player loads only after you press play, and they then process your data under their own terms."
    ] },
    { h: "Analytics and cookies", p: [
      "We use Google Analytics to see which pages people visit, but only if you allow it. It sets cookies whose names start with _ga and which last up to two years. Google Analytics keeps user-level data for up to 14 months. The legal basis is your consent, and you can change your choice below at any time.",
      "Your browser also stores what the website needs to work: your cart, delivery country, shop filters, lyrics text size, player settings, a short playback log used to fix player errors, and your analytics choice. This stays in your browser."
    ], consent: true },
    { h: "Who receives your data", p: ["These companies process data for us or as part of their own service:"], links: [
      ["Stripe", "payments", "https://stripe.com/privacy"],
      ["Printful", "production, delivery and returns, together with its carriers", "https://www.printful.com/policies"],
      ["Cloudflare", "website hosting and e-mail delivery", "https://www.cloudflare.com/privacypolicy/"],
      ["Google", "our Gmail inbox, fonts, and analytics if you allow it", "https://policies.google.com/privacy"]
    ], after: ["Some of them process data outside the EU, for example in the USA. Such transfers rely on a European Commission adequacy decision or on standard contractual clauses. Write to us if you want to know more about them."] },
    { h: "How long we keep it", p: [
      "We keep order and payment records for as long as tax and accounting law requires. We keep messages, returns and withdrawals until they are settled and any related legal claims have expired. Then we delete them."
    ] },
    { h: "Your rights", p: [
      "You can ask us for a copy of your data, and to correct it, delete it, limit its use or transfer it. You can object to processing based on our legitimate interest, and you can withdraw your consent at any time without affecting what happened before. We don't make automated decisions about you.",
      "You can complain to the Czech Office for Personal Data Protection (uoou.gov.cz) or to the authority in your country."
    ] }
  ],
  consentOn: "Analytics is allowed in this browser.",
  consentOff: "Analytics is off in this browser.",
  allow: "Allow analytics",
  deny: "No thanks",
  turnOff: "Turn analytics off",
  bar: "May we use Google Analytics cookies to see which pages people visit?",
  more: "Privacy",
  contactLabel: "Contact"
};

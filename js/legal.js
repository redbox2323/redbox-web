/* ==========================================================
   RED BOX — PRÁVNÍ TEXTY (/legal, jen anglicky) + údaje o firmě
   Jedno místo pro web (js/app-v2.js) i server (worker/seo.js). Texty a firmu měnit jen tady.
   Změna podmínek: upravit i datum UPDATED.
   {mail} = e-mail labelu (skládá se až v prohlížeči, viz SITE.emailCode)
   ========================================================== */
(function () {
  var CO = {
    name: "master market s.r.o.",
    id: "09913033",
    // zkrácené sídlo podle majitele; v rejstříku je Jaurisova 515/4, Michle, 140 00 Praha 4
    address: "Jaurisova 515/4, Prague, Czech Republic, EU",
    file: "C 344543",
    phone: "", // telefon pro zákazníky (povinný údaj, § 1820 občanského zákoníku); prázdné = řádek se neukáže
  };
  var UPDATED = "2026-12-29";
  var a = function (href, t) { return '<a href="' + href + '"' + (/^https/.test(href) ? ' target="_blank" rel="noopener"' : "") + ">" + t + "</a>"; };
  var p = function (t) { return "<p>" + t + "</p>"; };
  var ul = function (l) { return "<ul>" + l.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; };
  var h = function (t) { return "<h3>" + t + "</h3>"; };
  var ADR = "https://www.coi.cz/informace-o-adr/";

  var EN = [
    ["terms", "Terms of sale",
      p("These terms apply when you buy merch on redboxrecords.com. The seller is " + CO.name + " (details below).") +
      h("Order and contract") +
      p("Put items in the cart, choose the country, check the order and continue to payment. You can change or remove items until you pay. By paying you place a binding order. The contract is concluded when the payment goes through. Contracts are concluded in English. We keep the order details, and you can save or print these terms.") +
      h("Price and payment") +
      p("Prices are in euros. Shipping is added in the cart, so you see the total before you pay. You pay online through Stripe. If you ship outside the European Union, your country may charge import duty or tax, which you pay.") +
      h("Production and delivery") +
      p("Every piece is printed after you order. Production usually takes 2–5 business days, and the cart shows the estimated shipping time for your country. Our partner Printful makes and ships the goods. We deliver within 30 days of the order at the latest unless we agree otherwise with you. We are responsible for the goods until you receive them.") +
      p("Please check the address before you pay. If a parcel comes back because the address was wrong or nobody collected it, we can send it again once you pay the new shipping cost.") +
      h("Disputes") +
      p("Write to us first and we will try to solve it. Consumers can also use out-of-court dispute resolution by the Czech Trade Inspection Authority (Česká obchodní inspekce), " + a(ADR, "www.coi.cz/informace-o-adr") + ". These terms do not limit the rights that the law of your country gives you as a consumer.")],
    ["returns", "Returns and complaints",
      p("Return conditions depend on the country you ordered from. We accept returns only where the law requires it.") +
      h("Damaged, misprinted, wrong or lost") +
      p("Send a photo and your order date to {mail}, ideally within 30 days of delivery. We will send a new piece or refund you. Usually you do not need to send anything back. In the EU, we are liable by law for defects that appear within two years of delivery.") +
      h("EU, EEA and UK") +
      p("Consumers can withdraw from the contract within 14 days of receiving the goods, without giving a reason, online or by e-mail to {mail}:") +
      p('<a class="btn small" href="/withdraw">Withdraw from contract</a>') +
      ul(["Goods go back to a return centre of our production partner Printful. We will e-mail you the address, so please do not send anything before that.", "You must send them within 14 days of withdrawing, and you pay the return shipping.", "If the goods were worn, washed or damaged, we reduce the refund by the value they lost.", "We refund the price and the cheapest standard shipping within 14 days of your withdrawal, but not before we receive the goods or proof that you sent them."]) +
      h("Other countries") +
      p("No returns for a changed mind or wrong size, unless your local law gives you that right.") +
      // adresát má mít firmu, sídlo a e-mail (příloha nařízení vlády č. 29/2023 Sb.); sídlo je na přání majitele jen odkazem na údaje o firmě
      "<details><summary>Model withdrawal form</summary><blockquote>To " + CO.name + " (" + a("/legal?s=company", "company details") + "), {mail}: I withdraw from my contract of sale of these goods: …<br>Ordered on / received on: …<br>Name, address, date: …</blockquote></details>"],
    ["privacy", "Personal data",
      p("The controller of your data is " + CO.name + " (details below). For anything about your data write to {mail}.") +
      h("Contact form") +
      p("The website does not store your message in any database. It goes straight to our e-mail inbox. We use your name, e-mail, message and attachment only to answer you and deal with your request (our legitimate interest, or steps before a contract). We keep the message only as long as we need it for that.") +
      h("Orders") +
      p("We need your name, address, e-mail, phone and order details to make and deliver the goods and handle complaints (contract), and to keep accounts (legal duty). We keep order records as long as accounting and tax law requires and while claims can be made. We never see your full card number, only Stripe does. The same applies to data in a withdrawal or complaint.") +
      h("Who receives data") +
      ul(["Stripe: payments", "Printful: production, shipping and returns, including the carriers", "Cloudflare: website hosting and e-mail delivery", "Google: our e-mail inbox and website fonts, and Google Analytics if you allow it", "YouTube and Spotify: only when you start their player"]) +
      p("Some of them also process data in the USA. Transfers rely on the EU–US Data Privacy Framework or standard contractual clauses. We do not sell data or make automated decisions.") +
      h("Your rights") +
      p("You can ask for access, correction, deletion, restriction or transfer of your data, object to its use, and withdraw consent at any time. You can complain to the Czech Office for Personal Data Protection, " + a("https://uoou.gov.cz/", "uoou.gov.cz") + ".")],
    ["cookies", "Cookies",
      p("Without your consent we use only what the site needs: browser storage for your cart, country, player and display settings, and your cookie choice.") +
      p("If you agree, Google Analytics measures visits with the cookies _ga and _ga_H579SRKBMM, which last up to two years. We ask again after 12 months. YouTube and Spotify may store their own cookies when you start their player.") +
      '<p><button type="button" class="btn small" data-consent-open>Cookie settings</button></p>'],
    ["company", "Company details",
      p("Red Box Records is a brand of <b>" + CO.name + "</b>, which runs this website and is the seller of the merch.") +
      ul(["Registered office: " + CO.address, "Company ID (IČO): " + CO.id, "Registered in the Commercial Register kept by the Municipal Court in Prague, file no. " + CO.file, "Not registered for VAT in the Czech Republic", "E-mail: {mail}"].concat(CO.phone ? ["Phone: " + CO.phone] : []))],
  ];

  globalThis.RB_LEGAL = {
    company: CO,
    ids: EN.map(function (s) { return s[0]; }),
    // celá stránka; mail = HTML odkaz na e-mail
    page: function (mail) {
      return '<div class="wrap legal-page"><header class="page-head"><h1 class="display h2">Legal</h1><p class="muted small">Last updated ' + UPDATED + "</p>" +
        '<p class="legal-toc">' + EN.filter(function (s) { return s[0] !== "company"; }).map(function (s) { return '<a href="/legal?s=' + s[0] + '">' + s[1] + "</a>"; }).join("") + "</p></header>" +
        EN.map(function (s) { return '<section id="l-' + s[0] + '"><h2 class="display h3">' + s[1] + "</h2>" + s[2] + "</section>"; }).join("").split("{mail}").join(mail) + "</div>";
    },
  };
})();

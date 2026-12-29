/* ==========================================================
   RED BOX — PRÁVNÍ TEXTY (/legal, česky /legal/cs) + údaje o firmě
   Jedno místo pro web (js/app-v2.js) i server (worker/seo.js). Texty a firmu měnit jen tady.
   Změna podmínek: upravit obě jazykové verze a datum "updated".
   {mail} = e-mail labelu (skládá se až v prohlížeči, viz SITE.emailCode)
   ========================================================== */
(function () {
  var CO = {
    name: "master market s.r.o.",
    id: "09913033",
    street: "Jaurisova 515/4, Michle",
    city: "140 00 Praha 4",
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
    ["company", "Company details",
      p("Red Box Records is a brand of <b>" + CO.name + "</b>, which runs this website and is the seller of the merch.") +
      ul(["Registered office: " + CO.street + ", " + CO.city + ", Czech Republic", "Company ID (IČO): " + CO.id, "Registered in the Commercial Register kept by the Municipal Court in Prague, file no. " + CO.file, "Not registered for VAT in the Czech Republic", "E-mail: {mail}"].concat(CO.phone ? ["Phone: " + CO.phone] : []))],
    ["terms", "Terms of sale",
      p("These terms apply when you buy merch on redboxrecords.com. The seller is " + CO.name + " (details above).") +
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
      h("Damaged, misprinted, wrong or lost") +
      p("Write to {mail} with your order date or number, a short description and a photo of the problem. Usually you do not need to send anything back. We will send a new piece free of charge. If that is not possible or would take too long, we will refund you.") +
      p("Please write within 30 days of delivery (or of the estimated delivery date if the parcel is lost), because that is when we can have it reprinted fastest. This is a request, not a limit on your legal rights: <b>if you are a consumer in the EU, we are liable for defects that appear within two years of delivery</b>. You can ask for repair or replacement, or, where the law allows, a discount or your money back. We confirm every complaint and settle it within 30 days.") +
      h("Changed your mind or wrong size (EU, EEA and UK consumers)") +
      p("You can withdraw from the contract within <b>14 days</b> of receiving the goods (the last piece, if they arrive separately), without giving a reason. Use the " + a("/withdraw", "Withdraw from contract") + " button, which is in the footer of every page, or send us any clear statement by e-mail or post before the 14 days end.") +
      ul(["Send the goods back within 14 days of withdrawing. <b>You pay the return shipping.</b>", "We will send you the return address. It is usually a Printful return centre, not our registered office, so please wait for our e-mail before you send the parcel.", "We refund the price and the standard shipping cost within 14 days of your withdrawal, by the payment method you used. We may wait until we have the goods or proof that you sent them.", "You are liable for any loss of value caused by handling the goods more than needed to check them, for example wearing or washing them."]) +
      p("We do not exchange sizes. Withdraw and order the right size.") +
      p("Outside the EU, EEA and UK we do not accept returns for a changed mind or a wrong size, unless the law of your country says otherwise.") +
      h("Model withdrawal form") +
      p("You can copy this text, but you do not have to use it:") +
      "<blockquote>To " + CO.name + ", " + CO.street + ", " + CO.city + ", Czech Republic, {mail}:<br>I hereby give notice that I withdraw from my contract of sale of the following goods: …<br>Ordered on / received on: …<br>Name and address: …<br>Date and signature (signature only on paper): …</blockquote>"],
    ["privacy", "Personal data",
      p("The controller of your data is " + CO.name + " (details above). For anything about your data write to {mail}.") +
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
  ];

  var CS = [
    ["company", "Údaje o firmě",
      p("Red Box Records je značka společnosti <b>" + CO.name + "</b>, která provozuje tento web a prodává merch.") +
      ul(["Sídlo: " + CO.street + ", " + CO.city, "IČO: " + CO.id, "Zapsáno v obchodním rejstříku u Městského soudu v Praze, sp. zn. " + CO.file, "Nejsme plátci DPH v České republice", "E-mail: {mail}"].concat(CO.phone ? ["Telefon: " + CO.phone] : []))],
    ["terms", "Obchodní podmínky",
      p("Podmínky platí pro nákup merche na redboxrecords.com. Prodávajícím je " + CO.name + " (údaje výše).") +
      h("Objednávka a smlouva") +
      p("Zboží vložte do košíku, zvolte zemi, objednávku zkontrolujte a pokračujte k platbě. Dokud nezaplatíte, můžete položky měnit i odebrat. Zaplacením odesíláte závaznou objednávku a smlouva je uzavřená, jakmile platba projde. Smlouvu uzavíráme v angličtině. Údaje o objednávce uchováváme a tyto podmínky si můžete uložit nebo vytisknout.") +
      h("Cena a platba") +
      p("Ceny jsou v eurech. Doprava se připočte v košíku, takže celkovou cenu vidíte před zaplacením. Platí se online přes Stripe. Při doručení mimo Evropskou unii může vaše země vybrat clo nebo daň, které hradíte vy.") +
      h("Výroba a doručení") +
      p("Každý kus tiskneme až po objednání. Výroba trvá obvykle 2–5 pracovních dnů a odhad dopravy do vaší země ukazuje košík. Zboží vyrábí a posílá náš partner Printful. Doručíme nejpozději do 30 dnů od objednávky, pokud se s vámi nedomluvíme jinak. Za zboží odpovídáme, dokud ho nepřevezmete.") +
      p("Před zaplacením prosím zkontrolujte adresu. Když se zásilka vrátí kvůli chybné adrese nebo nevyzvednutí, pošleme ji znovu, jakmile uhradíte novou dopravu.") +
      h("Spory") +
      p("Nejdřív nám napište, zkusíme to vyřešit. Spotřebitel se může obrátit i na mimosoudní řešení sporů u České obchodní inspekce, " + a(ADR, "www.coi.cz/informace-o-adr") + ". Podmínky neomezují práva, která vám jako spotřebiteli dává zákon.")],
    ["returns", "Reklamace a vrácení",
      h("Poškozené, špatně potištěné, zaměněné nebo ztracené zboží") +
      p("Napište na {mail} datum nebo číslo objednávky, krátký popis a přiložte fotku vady. Obvykle nemusíte nic posílat zpět. Zdarma vám pošleme nový kus. Když to nejde nebo by to trvalo příliš dlouho, vrátíme peníze.") +
      p("Ozvěte se prosím do 30 dnů od doručení (u ztracené zásilky od předpokládaného doručení), protože tehdy zařídíme nový kus nejrychleji. Je to prosba, vaše zákonná práva tím neomezujeme: <b>spotřebitelům v EU odpovídáme za vady, které se projeví do dvou let od převzetí</b>. Můžete chtít opravu nebo výměnu a v zákonem daných případech slevu nebo vrácení peněz. Každou reklamaci potvrdíme a vyřídíme do 30 dnů.") +
      h("Rozmysleli jste si to nebo nesedí velikost (spotřebitelé v EU, EHP a Velké Británii)") +
      p("Od smlouvy můžete odstoupit do <b>14 dnů</b> od převzetí zboží (posledního kusu, když přijde po částech), bez udání důvodu. Použijte tlačítko " + a("/withdraw/cs", "Odstoupit od smlouvy") + ", které je v patičce každé stránky, nebo nám před koncem lhůty pošlete jakékoli jasné prohlášení e-mailem či poštou.") +
      ul(["Zboží pošlete zpět do 14 dnů od odstoupení. <b>Náklady na vrácení hradíte vy.</b>", "Adresu pro vrácení vám pošleme. Obvykle je to vratkové centrum Printfulu, ne naše sídlo, proto s odesláním počkejte na náš e-mail.", "Cenu a nejlevnější běžnou dopravu vrátíme do 14 dnů od odstoupení stejným způsobem, jakým jste platili. Můžeme počkat, až zboží dostaneme nebo doložíte jeho odeslání.", "Odpovídáte za snížení hodnoty, když se zbožím zacházíte jinak, než je nutné k jeho vyzkoušení, například ho nosíte nebo vyperete."]) +
      p("Velikosti neměníme. Od smlouvy odstupte a objednejte si správnou velikost.") +
      p("Mimo EU, EHP a Velkou Británii vrácení kvůli změně názoru nebo velikosti nepřijímáme, pokud zákon vaší země neurčuje jinak.") +
      h("Vzorový formulář pro odstoupení") +
      p("Text můžete zkopírovat, ale nemusíte ho použít:") +
      "<blockquote>Adresát: " + CO.name + ", " + CO.street + ", " + CO.city + ", {mail}<br>Oznamuji, že odstupuji od smlouvy o nákupu tohoto zboží: …<br>Datum objednání / datum obdržení: …<br>Jméno a adresa: …<br>Datum a podpis (podpis jen na papíře): …</blockquote>"],
    ["privacy", "Osobní údaje",
      p("Správcem vašich údajů je " + CO.name + " (údaje výše). Ve věcech osobních údajů pište na {mail}.") +
      h("Kontaktní formulář") +
      p("Web vaši zprávu neukládá do žádné databáze, jde rovnou do naší e-mailové schránky. Jméno, e-mail, zprávu a přílohu použijeme jen k odpovědi a vyřízení vaší žádosti (oprávněný zájem nebo jednání o smlouvě). Zprávu si necháváme jen po dobu, kdy ji k tomu potřebujeme.") +
      h("Objednávky") +
      p("Jméno, adresu, e-mail, telefon a údaje o objednávce potřebujeme k výrobě, doručení a reklamacím (plnění smlouvy) a pro účetnictví (zákonná povinnost). Uchováváme je po dobu, kterou vyžadují účetní a daňové předpisy a po kterou lze uplatnit nároky. Celé číslo karty nevidíme, má ho jen Stripe. Stejně nakládáme s údaji z odstoupení a reklamací.") +
      h("Komu údaje předáváme") +
      ul(["Stripe: platby", "Printful: výroba, doprava a vratky, včetně dopravců", "Cloudflare: provoz webu a doručení e-mailu", "Google: naše e-mailová schránka a písma na webu, se souhlasem i Google Analytics", "YouTube a Spotify: jen když spustíte jejich přehrávač"]) +
      p("Někteří z nich zpracovávají údaje i v USA. Předání se opírá o rámec EU–USA pro ochranu údajů nebo standardní smluvní doložky. Údaje neprodáváme a nerozhodujeme automatizovaně.") +
      h("Vaše práva") +
      p("Můžete chtít přístup k údajům, opravu, výmaz, omezení nebo přenos, vznést námitku a kdykoli odvolat souhlas. Stížnost můžete podat u Úřadu pro ochranu osobních údajů, " + a("https://uoou.gov.cz/", "uoou.gov.cz") + ".")],
    ["cookies", "Cookies",
      p("Bez souhlasu používáme jen to, co web potřebuje: úložiště prohlížeče pro košík, zemi, nastavení přehrávače a zobrazení a vaši volbu cookies.") +
      p("Když souhlasíte, měří návštěvnost Google Analytics pomocí cookies _ga a _ga_H579SRKBMM s platností až dva roky. Znovu se zeptáme po 12 měsících. YouTube a Spotify mohou uložit vlastní cookies, když spustíte jejich přehrávač.") +
      '<p><button type="button" class="btn small" data-consent-open>Nastavení cookies</button></p>'],
  ];

  globalThis.RB_LEGAL = {
    company: CO,
    ids: EN.map(function (s) { return s[0]; }),
    // celá stránka; mail = HTML odkaz na e-mail
    page: function (lang, mail) {
      var cs = lang === "cs", L = cs ? CS : EN, d = UPDATED.split("-");
      var base = cs ? "/legal/cs" : "/legal";
      return '<div class="wrap legal-page"' + (cs ? ' lang="cs"' : "") + '><header class="page-head"><h1 class="display h2">' + (cs ? "Právní informace" : "Legal") + "</h1>" +
        '<p class="muted small">' + (cs ? "Platí od " + +d[2] + ". " + +d[1] + ". " + d[0] : "Last updated " + UPDATED) + " · " + (cs ? '<a href="/legal" lang="en" hreflang="en">English</a>' : '<a href="/legal/cs" lang="cs" hreflang="cs">Česky</a>') + "</p>" +
        '<p class="legal-toc">' + L.map(function (s) { return '<a href="' + base + "?s=" + s[0] + '">' + s[1] + "</a>"; }).join("") + "</p></header>" +
        L.map(function (s) { return '<section id="l-' + s[0] + '"><h2 class="display h3">' + s[1] + "</h2>" + s[2] + "</section>"; }).join("").split("{mail}").join(mail) + "</div>";
    },
  };
})();

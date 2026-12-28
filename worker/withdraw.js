// Odstoupení od smlouvy přes web: POST /api/withdraw (§ 1830a občanského zákoníku, od 1. 1. 2027).
// 1) oznámení nám (CONTACT_MAIL), 2) potvrzení zákazníkovi s obsahem, datem a časem (CUSTOMER_MAIL).
// Zákazníkovi se posílá jen s WITHDRAW_CONFIRM="true" a bindingem CUSTOMER_MAIL (Workers Paid + doména v Email Sending).
// Jinak dostaneme v oznámení hotový text a potvrzení musíme poslat sami. Zákazníkovi se vždy řekne, jak to dopadlo.
const clip = (v, n) => String(v || "").replace(/\r/g, "").trim().slice(0, n);
const oneLine = (v, n) => clip(v, n).replace(/\s+/g, " ");
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

const T = {
  en: {
    subject: "Confirmation: we received your withdrawal from contract",
    hello: "Hello,\n\nthis confirms that we received your withdrawal from contract. Its full content:",
    statement: "I hereby withdraw from the contract for the goods below.",
    name: "Name", email: "E-mail", order: "Order", at: "Sent",
    next: "Then send the goods within 14 days to the return address on the parcel label, with a note inside giving your name and order e-mail. You pay the return postage.\n\nRed Box Records\nhttps://redboxrecords.com",
  },
  cs: {
    subject: "Potvrzení: přijali jsme vaše odstoupení od smlouvy",
    hello: "Dobrý den,\n\npotvrzujeme, že jsme přijali vaše odstoupení od smlouvy. Jeho celé znění:",
    statement: "Oznamuji, že odstupuji od smlouvy o koupi níže uvedeného zboží.",
    name: "Jméno", email: "E-mail", order: "Objednávka", at: "Odesláno",
    next: "Zboží pak do 14 dnů odešlete na adresu pro vrácení uvedenou na štítku balíku a dovnitř vložte lístek se jménem a e-mailem z objednávky. Poštovné za vrácení platíte vy.\n\nRed Box Records\nhttps://redboxrecords.com",
  },
};

export const stamp = (d, lang) =>
  new Intl.DateTimeFormat(lang === "cs" ? "cs-CZ" : "en-GB", { timeZone: "Europe/Prague", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", timeZoneName: "short" }).format(d);

// Limit na IP i na adresu příjemce, aby přes formulář nešlo zahltit cizí schránku
async function limited(request, env, email) {
  if (!env.WITHDRAW_LIMIT) return false;
  try {
    for (const key of ["ip:" + (request.headers.get("cf-connecting-ip") || "-"), "to:" + email.toLowerCase()])
      if (!(await env.WITHDRAW_LIMIT.limit({ key })).success) return true;
  } catch (e) { console.log("withdraw limit error", e && e.message); }
  return false;
}

export async function withdraw(request, env, url) {
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) return json({ error: "forbidden" }, 403);
  let form;
  try { form = await request.formData(); } catch { return json({ error: "bad request" }, 400); }
  // Na rozdíl od kontaktního formuláře se robotovi netvrdí, že je hotovo: skryté pole může vyplnit i prohlížeč skutečného zákazníka
  if (form.get("website")) return json({ error: "rejected" }, 400);

  const name = oneLine(form.get("name"), 120), email = oneLine(form.get("email"), 200), order = clip(form.get("order"), 2000);
  const lang = form.get("lang") === "cs" ? "cs" : "en", L = T[lang];
  if (!name || !order || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return json({ error: "missing fields" }, 400);
  if (!env.CONTACT_MAIL) return json({ error: "mail not configured" }, 503);
  if (await limited(request, env, email)) return json({ error: "too many requests" }, 429);

  const at = stamp(new Date(), lang);
  const content = [L.statement, "", L.name + ": " + name, L.email + ": " + email, L.order + ":", order, "", L.at + ": " + at].join("\n");
  const confirmation = L.hello + "\n\n----------\n" + content + "\n----------\n\n" + L.next;
  const auto = env.WITHDRAW_CONFIRM === "true" && !!env.CUSTOMER_MAIL;
  const from = { email: env.CONTACT_FROM || "web@redboxrecords.com", name: "Red Box Records" };
  const manual = "Zákazník potvrzení NEDOSTAL. Zákon ho vyžaduje bez zbytečného odkladu: odpovězte na tento e-mail a vložte text níže.\n\n" + L.subject + "\n\n" + confirmation;
  const toOwner = (subject, text) => env.CONTACT_MAIL.send({ from, to: env.CONTACT_TO, replyTo: { email, name }, subject, text });

  // Nejdřív my: bez doručeného oznámení se zákazníkovi nic nepotvrzuje
  try {
    await toOwner((auto ? "[Odstoupení] " : "[Odstoupení, POTVRDIT RUČNĚ] ") + name,
      "Zákazník odstoupil od smlouvy přes " + url.origin + ".\n\n" + content + "\n\n==========\n" + (auto ? "Potvrzení zákazníkovi posílá web automaticky." : manual));
  } catch (e) {
    console.log("withdraw owner mail error", e && e.code, e && e.message);
    return json({ error: "send failed" }, 502);
  }

  let confirmed = false;
  if (auto) {
    try {
      await env.CUSTOMER_MAIL.send({ from, to: email, replyTo: { email: env.CONTACT_TO, name: "Red Box Records" }, subject: L.subject, text: confirmation });
      confirmed = true;
    } catch (e) {
      console.log("withdraw customer mail error", e && e.code, e && e.message);
      try { await toOwner("[Odstoupení, POTVRDIT RUČNĚ] " + name, manual); } catch (e2) { console.log("withdraw warning mail error", e2 && e2.code, e2 && e2.message); }
    }
  }
  return json({ ok: true, confirmed, at, content });
}

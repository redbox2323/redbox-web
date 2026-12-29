// Cloudflare Worker: statický web (ASSETS) + /api/checkout (Stripe) + /api/stripe-webhook (-> Printful).
// Tajné proměnné (wrangler secret / dashboard > Settings > Variables):
//   STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, PRINTFUL_API_TOKEN, PRINTFUL_STORE_ID
// KV MERCH_STOCK (snímek skladu, worker/stock.js). Cron: každých 10 minut další dávka produktů, jednou týdně e-mail, když je o čem rozhodnout.
// Běžné proměnné (wrangler.jsonc "vars"): EUR_CZK (kurz pro dopravu), PRINTFUL_AUTO_CONFIRM ("true" = rovnou do výroby),
//   CONTACT_TO, CONTACT_FROM (kontaktní formulář /api/contact, binding send_email CONTACT_MAIL)
import { SHIP_COUNTRIES, DEFAULT_STATE } from "./catalog.js";
import { PRODUCTS } from "./products.js";
import { seo } from "./seo.js";
import { stockResponse, outOfStock, updateStock, weeklyReport, loadSnap, stockReport } from "./stock.js";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });

const WEEKLY_CRON = "0 6 * * 1";

export default {
  async scheduled(event, env, ctx) {
    if (!env.PRINTFUL_API_TOKEN) return;
    const snap = await updateStock(env);
    if (event.cron === WEEKLY_CRON) await weeklyReport(env, snap);
  },
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/checkout" && request.method === "POST") return checkout(request, env, url);
    if (url.pathname === "/api/shipping" && request.method === "POST") return shippingQuote(request, env);
    if (url.pathname === "/api/stripe-webhook" && request.method === "POST") return webhook(request, env);
    if (url.pathname === "/api/stock" && request.method === "GET") return stockResponse(env, ctx);
    if (url.pathname === "/api/stock-report" && request.method === "GET") return stockReportPage(env);
    if (url.pathname === "/api/printful-products" && request.method === "GET") return pfProducts(env);
    if (url.pathname === "/api/contact" && request.method === "POST") return contact(request, env, url);
    if (url.pathname === "/api/withdraw" && request.method === "POST") return withdraw(request, env, url);
    if (url.pathname.startsWith("/api/")) return json({ error: "not found" }, 404);
    // Stránky s textem pro vyhledávače a AI (/artist/x, /release/x, /lyrics/…, sitemap.xml, llms.txt), viz worker/seo.js
    try { const page = await seo(request, env); if (page) return page; } catch (e) { console.error("seo", e); }
    return env.ASSETS.fetch(request);
  },
};

// ---------- Kontaktní formulář -> e-mail (Cloudflare Email Routing, binding CONTACT_MAIL) ----------
// Posílá na ověřenou adresu (destination_address ve wrangler.jsonc) z adresy CONTACT_FROM na doméně webu.
// Odpověď v Gmailu jde rovnou odesílateli (Reply-To). Ochrana proti spamu: skryté pole "website" + časová past.
const MAX_FILE = 15 * 1024 * 1024; // base64 příloha musí vejít do 25 MiB e-mailu
const clip = (v, n) => String(v || "").replace(/\r/g, "").trim().slice(0, n);
const oneLine = (v, n) => clip(v, n).replace(/\s+/g, " ");

async function contact(request, env, url) {
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) return json({ error: "forbidden" }, 403);
  let form;
  try { form = await request.formData(); } catch { return json({ error: "bad request" }, 400); }

  // robot: vyplnil skryté pole nebo odeslal dřív než za 3 s -> tváříme se, že je hotovo, a nic neposíláme
  const started = Number(form.get("ts")) || 0;
  if (form.get("website") || (started && Date.now() - started < 3000)) return json({ ok: true });

  const name = oneLine(form.get("name"), 120);
  const email = oneLine(form.get("email"), 200);
  const topic = oneLine(form.get("topic"), 120) || "Message";
  const link = oneLine(form.get("link"), 500);
  const message = clip(form.get("message"), 10000);
  const lang = form.get("lang") === "cs" ? "cs" : "en";
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "missing fields" }, 400);
  if (!env.CONTACT_MAIL) return json({ error: "mail not configured" }, 503);

  const attachments = [];
  const file = form.get("file");
  if (file && typeof file === "object" && file.size) {
    if (file.size > MAX_FILE) return json({ error: "file too large" }, 413);
    attachments.push({ content: await file.arrayBuffer(), filename: oneLine(file.name, 150) || "attachment", type: file.type || "application/octet-stream", disposition: "attachment" });
  }

  const L = lang === "cs" ? ["Jméno", "E-mail", "Téma", "Odkaz", "Odesláno z"] : ["Name", "E-mail", "Topic", "Link", "Sent from"];
  const text = [L[0] + ": " + name, L[1] + ": " + email, L[2] + ": " + topic, L[3] + ": " + (link || "-"), "", message, "", "--", L[4] + ": " + url.origin + (lang === "cs" ? "/cz" : "/contact")].join("\n");
  const mail = {
    from: { email: env.CONTACT_FROM || "web@redboxrecords.com", name: "Red Box web" },
    to: env.CONTACT_TO,
    replyTo: { email, name },
    subject: (lang === "cs" ? "[Web CZ] " : "[Web] ") + topic + " – " + name,
    text,
  };
  if (attachments.length) mail.attachments = attachments;
  try {
    await env.CONTACT_MAIL.send(mail);
  } catch (e) {
    console.log("contact mail error", e && e.code, e && e.message);
    return json({ error: "send failed" }, 502);
  }
  return json({ ok: true });
}

// ---------- Odstoupení od smlouvy (§ 1830a občanského zákoníku) ----------
// Prohlášení přijde na e-mail labelu, zákazník hned dostane potvrzení s obsahem a časem ke stažení.
// Potvrzení musí odejít i na e-mail zákazníka. Free plán Cloudflare neposílá na cizí adresy, proto label
// jen odpoví (Reply-To = zákazník) a připravený text pošle dál.
async function withdraw(request, env, url) {
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) return json({ error: "forbidden" }, 403);
  let d;
  try { d = await request.json(); } catch { return json({ error: "bad request" }, 400); }
  if (!d || typeof d !== "object" || d.website) return json({ error: "bad request" }, 400); // robot; nikdy nepředstírat úspěch, jde o právní úkon
  const name = oneLine(d.name, 120), email = oneLine(d.email, 200), order = oneLine(d.order, 200), items = oneLine(d.items, 1000), cs = d.lang === "cs";
  if (!name || !order || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "missing fields" }, 400);
  if (!env.CONTACT_MAIL) return json({ error: "mail not configured" }, 503);

  const now = new Date(), co = globalThis.RB_LEGAL.company;
  const at = now.toLocaleString(cs ? "cs-CZ" : "en-GB", { timeZone: "Europe/Prague", dateStyle: "long", timeStyle: "medium" }) + (cs ? " (čas v Praze)" : " (Prague time)");
  const seller = co.name + " (Red Box Records), " + (cs ? co.addressCs : co.address) + ", IČO " + co.id;
  const text = (cs
    ? ["Potvrzení o přijetí odstoupení od smlouvy", "", "Prohlášení: Odstupuji od kupní smlouvy.", "Jméno: " + name, "E-mail: " + email, "Objednávka: " + order, "Zboží: " + (items || "celá objednávka"), "Odesláno: " + at, "", "Prodávající: " + seller]
    : ["Confirmation of receipt of withdrawal from contract", "", "Statement: I withdraw from the contract of sale.", "Name: " + name, "E-mail: " + email, "Order: " + order, "Items: " + (items || "the whole order"), "Sent: " + at, "", "Seller: " + seller]).join("\n");
  try {
    await env.CONTACT_MAIL.send({
      from: { email: env.CONTACT_FROM || "web@redboxrecords.com", name: "Red Box web" },
      to: env.CONTACT_TO,
      replyTo: { email, name },
      subject: (cs ? "Odstoupení od smlouvy" : "Withdrawal from contract") + " – " + order.slice(0, 80) + " – " + name,
      text: "CO TEĎ: bez zbytečného odkladu dejte Odpovědět, text pod čarou nechte a doplňte adresu pro vrácení (vratkové centrum Printfulu). Tento odstavec smažte.\nPeníze vraťte ve Stripu do 14 dnů od odstoupení, můžete počkat na zboží nebo doklad o odeslání.\n\n----------\n\n" + text,
    });
  } catch (e) {
    console.log("withdraw mail error", e && e.code, e && e.message);
    return json({ error: "send failed" }, 502);
  }
  return json({ ok: true, sentAt: now.toISOString(), text });
}

// ---------- Košík: ověření položek a doprava ----------
// Ceny a ID variant bere jen z worker/products.js, z prohlížeče jen slug, barvu, velikost a počet kusů.
const MAX_ITEMS = 20;
function cartLines(body) {
  const items = Array.isArray(body && body.items) ? body.items : [];
  const lines = [];
  for (const it of items) {
    const p = PRODUCTS[it && it.slug];
    const v = p && p.v[(it.color || "") + "|" + (it.size || "")];
    const qty = Math.floor(Number(it && it.qty));
    if (!v || !(qty >= 1 && qty <= 10)) return null;
    const label = [it.color, it.size].filter((x) => x && x !== "One size").join(" / ");
    lines.push({ name: p.name + (label ? " – " + label : ""), syncId: v[0], price: v[1], variantId: v[2], qty, slug: it.slug, color: it.color || "", size: it.size || "", key: (it.color || "") + "|" + (it.size || "") });
  }
  if (!lines.length || lines.reduce((t, l) => t + l.qty, 0) > MAX_ITEMS) return null;
  return lines;
}
const country = (body) => String((body && body.country) || "").toUpperCase();

// Doprava = sazba Printfulu (STANDARD) do dané země v EUR, beze změny (žádné DPH ani přepočet).
async function shippingEur(env, lines, cc) {
  const r = await fetch("https://api.printful.com/shipping/rates", {
    method: "POST",
    headers: { Authorization: "Bearer " + env.PRINTFUL_API_TOKEN, ...pfStore(env), "content-type": "application/json" },
    body: JSON.stringify({ recipient: { country_code: cc, ...(DEFAULT_STATE[cc] ? { state_code: DEFAULT_STATE[cc] } : {}) }, items: lines.map((l) => ({ variant_id: l.variantId, quantity: l.qty })), currency: "EUR" }),
  });
  const d = await r.json().catch(() => ({}));
  const rates = (r.ok && d.result) || [];
  const rate = rates.find((x) => x.id === "STANDARD") || rates[0];
  if (!rate) { console.log("printful shipping error", r.status, JSON.stringify(d.error || d.result)); return null; }
  return { eur: Math.round(Number(rate.rate) * 100) / 100, days: rate.minDeliveryDays && rate.maxDeliveryDays ? rate.minDeliveryDays + "–" + rate.maxDeliveryDays : "" };
}

async function shippingQuote(request, env) {
  if (!env.PRINTFUL_API_TOKEN) return json({ error: "not configured" }, 503);
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad request" }, 400); }
  const lines = cartLines(body), cc = country(body);
  if (!lines || !SHIP_COUNTRIES.includes(cc)) return json({ error: "bad cart" }, 400);
  const s = await shippingEur(env, lines, cc);
  return s ? json(s) : json({ error: "shipping unavailable" }, 502);
}

// ---------- Stripe Checkout ----------
async function checkout(request, env, url) {
  if (!env.STRIPE_SECRET_KEY) return json({ error: "checkout not configured" }, 503);
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad request" }, 400); }
  const lines = cartLines(body), cc = country(body);
  if (!lines || !SHIP_COUNTRIES.includes(cc)) return json({ error: "product not available" }, 400);
  // těsně před platbou ověřit sklad v Printfulu; nic se nezamění, zákazník dostane seznam a rozhodne sám
  const out = await outOfStock(env, lines);
  if (out.length) return json({ error: "out of stock", items: out }, 409);
  const ship = await shippingEur(env, lines, cc);
  if (!ship) return json({ error: "shipping unavailable" }, 502);

  const origin = url.origin;
  const f = new URLSearchParams();
  f.set("mode", "payment");
  f.set("locale", "auto");
  f.set("success_url", origin + "/shop?paid=1");
  f.set("cancel_url", origin + "/shop");
  lines.forEach((l, i) => {
    f.set(`line_items[${i}][quantity]`, String(l.qty));
    f.set(`line_items[${i}][price_data][currency]`, "eur");
    f.set(`line_items[${i}][price_data][unit_amount]`, String(Math.round(l.price * 100)));
    f.set(`line_items[${i}][price_data][product_data][name]`, l.name);
  });
  // adresa jen v zemi, pro kterou byla spočítaná doprava
  f.set("shipping_address_collection[allowed_countries][0]", cc);
  f.set("phone_number_collection[enabled]", "true");
  f.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  f.set("shipping_options[0][shipping_rate_data][display_name]", "Shipping" + (ship.days ? " (" + ship.days + " business days after production)" : ""));
  f.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(Math.round(ship.eur * 100)));
  f.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "eur");
  // podmínky musí být vidět před zaplacením; odkazy přímo u tlačítka Zaplatit
  f.set("custom_text[submit][message]", `By paying you place a binding order and accept our [terms of sale](${origin}/legal?s=terms). See also [returns and withdrawal](${origin}/legal?s=returns) and [personal data](${origin}/legal?s=privacy).`);
  f.set("metadata[items]", lines.map((l) => l.syncId + ":" + l.qty).join(","));

  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: "Bearer " + env.STRIPE_SECRET_KEY, "content-type": "application/x-www-form-urlencoded" },
    body: f,
  });
  const s = await r.json();
  if (!r.ok) { console.log("stripe error", JSON.stringify(s.error)); return json({ error: "payment error" }, 502); }
  return json({ url: s.url });
}

// ---------- Stripe webhook -> Printful order ----------
async function webhook(request, env) {
  const raw = await request.text();
  if (!(await verifyStripe(raw, request.headers.get("stripe-signature"), env.STRIPE_WEBHOOK_SECRET)))
    return json({ error: "bad signature" }, 400);
  const event = JSON.parse(raw);
  if (event.type !== "checkout.session.completed") return json({ ok: true, ignored: event.type });
  const s = event.data.object;
  if (s.payment_status !== "paid") return json({ ok: true, unpaid: true });

  const ship = (s.collected_information && s.collected_information.shipping_details) || s.shipping_details || {};
  const a = ship.address || {};
  const cd = s.customer_details || {};
  const order = {
    external_id: s.id.slice(-32), // Printful povolí max. 32 znaků; zabrání duplicitám při opakování webhooku
    shipping: "STANDARD",
    recipient: {
      name: ship.name || cd.name,
      address1: a.line1, address2: a.line2 || undefined,
      city: a.city, state_code: a.state || undefined, country_code: a.country, zip: a.postal_code,
      email: cd.email, phone: cd.phone || undefined,
    },
    items: orderItems(s.metadata || {}),
  };
  const confirm = env.PRINTFUL_AUTO_CONFIRM === "true" ? "true" : "false";
  const r = await fetch("https://api.printful.com/orders?confirm=" + confirm, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + env.PRINTFUL_API_TOKEN,
      ...pfStore(env),
      "content-type": "application/json",
    },
    body: JSON.stringify(order),
  });
  if (r.ok) return json({ ok: true });
  const err = await r.text();
  if (r.status === 400 && /external.?id/i.test(err) && /exist|unique|already/i.test(err)) return json({ ok: true, duplicate: true });
  console.log("printful error", r.status, err);
  return json({ error: "printful error" }, 500); // Stripe to zkusí znovu
}

// metadata.items = "syncId:ks,syncId:ks" (starší objednávky: sync_variant_id = 1 kus)
const orderItems = (m) => m.items
  ? m.items.split(",").map((x) => x.split(":")).map(([id, q]) => ({ sync_variant_id: Number(id), quantity: Number(q) || 1 }))
  : [{ sync_variant_id: Number(m.sync_variant_id), quantity: 1 }];

const pfStore = (env) => (env.PRINTFUL_STORE_ID ? { "X-PF-Store-Id": String(env.PRINTFUL_STORE_ID) } : {});

// Celý přehled skladu (e-mailem chodí jen část k rozhodnutí; jen veřejné informace o merchi)
async function stockReportPage(env) {
  if (!env.PRINTFUL_API_TOKEN) return json({ error: "PRINTFUL_API_TOKEN not set" }, 503);
  const snap = (await loadSnap(env)) || (await updateStock(env));
  return new Response(stockReport(snap, !!env.MERCH_STOCK), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}

// Pomocník pro nastavení: vypíše produkty a varianty z Printful API store (veřejné info o merchi, nic tajného).
async function pfProducts(env) {
  if (!env.PRINTFUL_API_TOKEN) return json({ error: "PRINTFUL_API_TOKEN not set" }, 503);
  const h = { Authorization: "Bearer " + env.PRINTFUL_API_TOKEN, ...pfStore(env) };
  const r = await fetch("https://api.printful.com/store/products?limit=100", { headers: h });
  const list = await r.json();
  if (!r.ok) return json({ error: "printful", status: r.status, detail: list.error || list.result }, 502);
  const out = [];
  for (const p of list.result || []) {
    const d = await (await fetch("https://api.printful.com/store/products/" + p.id, { headers: h })).json();
    out.push({
      id: p.id, name: p.name, thumbnail: p.thumbnail_url,
      variants: ((d.result && d.result.sync_variants) || []).map((v) => ({
        sync_variant_id: v.id, name: v.name, size: v.size, color: v.color, retail_price: v.retail_price, currency: v.currency,
      })),
    });
  }
  return json(out);
}

async function verifyStripe(payload, header, secret) {
  if (!header || !secret) return false;
  const items = header.split(",").map((x) => x.trim());
  const t = (items.find((x) => x.startsWith("t=")) || "").slice(2);
  const sigs = items.filter((x) => x.startsWith("v1=")).map((x) => x.slice(3));
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(t + "." + payload));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return sigs.some((s) => timingSafeEqual(s, hex));
}
function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

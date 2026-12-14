// Cloudflare Worker: statický web (ASSETS) + /api/checkout (Stripe) + /api/stripe-webhook (-> Printful).
// Tajné proměnné (wrangler secret / dashboard > Settings > Variables):
//   STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, PRINTFUL_API_TOKEN, PRINTFUL_STORE_ID
// Běžné proměnné (wrangler.jsonc "vars"): SHIPPING_CZK, PRINTFUL_AUTO_CONFIRM ("true" = rovnou do výroby),
//   CONTACT_TO, CONTACT_FROM (kontaktní formulář /api/contact, binding send_email CONTACT_MAIL)
import { CATALOG, SHIP_COUNTRIES } from "./catalog.js";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/checkout" && request.method === "POST") return checkout(request, env, url);
    if (url.pathname === "/api/stripe-webhook" && request.method === "POST") return webhook(request, env);
    if (url.pathname === "/api/printful-products" && request.method === "GET") return pfProducts(env);
    if (url.pathname === "/api/printful-costs" && request.method === "GET") return pfCosts(env, url);
    if (url.pathname === "/api/contact" && request.method === "POST") return contact(request, env, url);
    if (url.pathname.startsWith("/api/")) return json({ error: "not found" }, 404);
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
  const text = [L[0] + ": " + name, L[1] + ": " + email, L[2] + ": " + topic, L[3] + ": " + (link || "-"), "", message, "", "--", L[4] + ": " + url.origin + (lang === "cs" ? "/#/cz" : "/#/contact")].join("\n");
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

// ---------- Stripe Checkout ----------
async function checkout(request, env, url) {
  if (!env.STRIPE_SECRET_KEY) return json({ error: "checkout not configured" }, 503);
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad request" }, 400); }
  const p = CATALOG[body.slug];
  const size = body.size || "";
  const variantId = p && p.variants[size];
  if (!p || !variantId) return json({ error: "product not available" }, 400);

  const origin = url.origin;
  const f = new URLSearchParams();
  f.set("mode", "payment");
  f.set("locale", "auto");
  f.set("success_url", origin + "/?paid=1#/shop");
  f.set("cancel_url", origin + "/#/shop");
  f.set("line_items[0][quantity]", "1");
  f.set("line_items[0][price_data][currency]", "czk");
  f.set("line_items[0][price_data][unit_amount]", String(Math.round(((p.prices && p.prices[size]) || p.price) * 100)));
  f.set("line_items[0][price_data][product_data][name]", p.name + (size ? " – " + size : ""));
  SHIP_COUNTRIES.forEach((c, i) => f.set(`shipping_address_collection[allowed_countries][${i}]`, c));
  f.set("phone_number_collection[enabled]", "true");
  f.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  const ship = Number(env.SHIPPING_CZK || 0);
  f.set("shipping_options[0][shipping_rate_data][display_name]", ship ? "Shipping" : "Free shipping");
  f.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(Math.round(ship * 100)));
  f.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "czk");
  f.set("metadata[slug]", body.slug);
  f.set("metadata[size]", size);
  f.set("metadata[sync_variant_id]", String(variantId));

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
    items: [{ sync_variant_id: Number(s.metadata.sync_variant_id), quantity: 1 }],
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

const pfStore = (env) => (env.PRINTFUL_STORE_ID ? { "X-PF-Store-Id": String(env.PRINTFUL_STORE_ID) } : {});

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

// Pomocník pro ceny: odhad nákladů Printfulu (výroba + doprava + DPH) pro každou variantu z katalogu.
async function pfCosts(env, url) {
  if (!env.PRINTFUL_API_TOKEN) return json({ error: "PRINTFUL_API_TOKEN not set" }, 503);
  const country = (url.searchParams.get("country") || "CZ").toUpperCase().slice(0, 2);
  const h = { Authorization: "Bearer " + env.PRINTFUL_API_TOKEN, ...pfStore(env), "content-type": "application/json" };
  const out = [];
  for (const [slug, p] of Object.entries(CATALOG)) {
    for (const [size, id] of Object.entries(p.variants)) {
      if (!id) continue;
      const r = await fetch("https://api.printful.com/orders/estimate-costs", {
        method: "POST", headers: h,
        body: JSON.stringify({ recipient: { country_code: country, zip: "11000", city: "Praha", address1: "Test 1" }, items: [{ sync_variant_id: id, quantity: 1 }] }),
      });
      const d = await r.json();
      out.push({ slug, size, status: r.status, costs: d.result && d.result.costs, error: d.error });
    }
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

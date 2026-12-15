// POST /api/create-order  { plan: "test" | "basic_m" | ... }  ->  { order_id, amount, currency, key_id }
import { PRICES, PLAN_INFO } from "./_plans.js";
import { dbReady, insertOrder } from "./_db.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const clean = (v) => String(v || "").trim().replace(/^["']|["']$/g, "").trim();
  const keyId = clean(process.env.RAZORPAY_KEY_ID), keySecret = clean(process.env.RAZORPAY_KEY_SECRET);
  if (!keyId || !keySecret) return res.status(500).json({ error: "Payment keys are not configured on the server" });

  const body = typeof req.body === "string" ? safeJson(req.body) : (req.body || {});
  const plan = String(body.plan || "");
  const amount = PRICES[plan];
  if (!amount || amount < 100) return res.status(400).json({ error: "Invalid plan or amount (minimum 100 paise)" });

  const email = String(body.email || "").trim().toLowerCase();
  const info = PLAN_INFO[plan];
  if (plan !== "test") {
    if (!info) return res.status(400).json({ error: "Invalid plan" });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) return res.status(400).json({ error: "Please enter a valid email" });
    if (!dbReady()) return res.status(500).json({ error: "Payment is not fully set up yet" });
  }

  try {
    const r = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic " + Buffer.from(keyId + ":" + keySecret).toString("base64")
      },
      body: JSON.stringify({ amount, currency: "INR", receipt: ("sa_" + plan + "_" + Date.now()).slice(0, 40), notes: { plan, email } })
    });
    const data = await r.json().catch(() => ({}));
    if (r.status === 401) {
      const kind = keyId.indexOf("rzp_test_") === 0 ? "test" : keyId.indexOf("rzp_live_") === 0 ? "live" : "unknown";
      return res.status(401).json({ error: "Razorpay authentication failed (key type: " + kind + ", id length " + keyId.length + ", secret length " + keySecret.length + "). Key ID and Secret must be from the same key pair." });
    }
    if (!r.ok || !data.id) return res.status(500).json({ error: (data.error && data.error.description) || "Could not create order" });
    if (plan !== "test") await insertOrder({ order_id: data.id, email, plan: info.plan, days: info.days, amount_paise: amount });
    return res.status(200).json({ order_id: data.id, amount: data.amount, currency: data.currency, key_id: keyId });
  } catch (e) {
    const m = String(e && e.message || "");
    console.error("create-order", m);
    // db errors are safe to show (no secrets): status code + Supabase message
    if (m.indexOf("db ") === 0) return res.status(500).json({ error: "Database problem: " + m.slice(0, 140) });
    return res.status(500).json({ error: "Could not create order. Please try again." });
  }
}
function safeJson(s) { try { return JSON.parse(s); } catch (e) { return {}; } }

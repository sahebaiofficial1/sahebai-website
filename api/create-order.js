// POST /api/create-order  { plan: "test" | "basic_m" | ... }  ->  { order_id, amount, currency, key_id }
import { PRICES } from "./_plans.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const keyId = process.env.RAZORPAY_KEY_ID, keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return res.status(500).json({ error: "Payment keys are not configured on the server" });

  const body = typeof req.body === "string" ? safeJson(req.body) : (req.body || {});
  const plan = String(body.plan || "");
  const amount = PRICES[plan];
  if (!amount || amount < 100) return res.status(400).json({ error: "Invalid plan or amount (minimum 100 paise)" });

  try {
    const r = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic " + Buffer.from(keyId + ":" + keySecret).toString("base64")
      },
      body: JSON.stringify({ amount, currency: "INR", receipt: ("sa_" + plan + "_" + Date.now()).slice(0, 40), notes: { plan } })
    });
    const data = await r.json().catch(() => ({}));
    if (r.status === 401) return res.status(401).json({ error: "Razorpay authentication failed" });
    if (!r.ok || !data.id) return res.status(500).json({ error: (data.error && data.error.description) || "Could not create order" });
    return res.status(200).json({ order_id: data.id, amount: data.amount, currency: data.currency, key_id: keyId });
  } catch (e) {
    return res.status(500).json({ error: "Could not reach Razorpay" });
  }
}
function safeJson(s) { try { return JSON.parse(s); } catch (e) { return {}; } }

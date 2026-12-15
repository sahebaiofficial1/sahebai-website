// POST /api/verify-payment  { razorpay_order_id, razorpay_payment_id, razorpay_signature }
import crypto from "node:crypto";

export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return res.status(500).json({ error: "Payment keys are not configured on the server" });

  const b = typeof req.body === "string" ? safeJson(req.body) : (req.body || {});
  const oid = b.razorpay_order_id, pid = b.razorpay_payment_id, sig = b.razorpay_signature;
  if (!oid || !pid || !sig) return res.status(400).json({ success: false, error: "Missing fields" });

  const expected = crypto.createHmac("sha256", secret).update(oid + "|" + pid).digest("hex");
  const a = Buffer.from(expected), c = Buffer.from(String(sig));
  if (a.length !== c.length || !crypto.timingSafeEqual(a, c)) {
    return res.status(400).json({ success: false, error: "Signature mismatch" });
  }
  // TODO (later): mark the plan as paid for this user in the database.
  return res.status(200).json({ success: true, payment_id: pid, order_id: oid });
}
function safeJson(s) { try { return JSON.parse(s); } catch (e) { return {}; } }

// POST /api/verify-payment  { razorpay_order_id, razorpay_payment_id, razorpay_signature }
import crypto from "node:crypto";
import { dbReady, grant } from "./_db.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const secret = String(process.env.RAZORPAY_KEY_SECRET || "").trim().replace(/^["']|["']$/g, "").trim();
  if (!secret) return res.status(500).json({ error: "Payment keys are not configured on the server" });

  const b = typeof req.body === "string" ? safeJson(req.body) : (req.body || {});
  const oid = b.razorpay_order_id, pid = b.razorpay_payment_id, sig = b.razorpay_signature;
  if (!oid || !pid || !sig) return res.status(400).json({ success: false, error: "Missing fields" });

  const expected = crypto.createHmac("sha256", secret).update(oid + "|" + pid).digest("hex");
  const a = Buffer.from(expected), c = Buffer.from(String(sig));
  if (a.length !== c.length || !crypto.timingSafeEqual(a, c)) {
    return res.status(400).json({ success: false, error: "Signature mismatch" });
  }
  // test order (no DB row) -> only verify
  if (!dbReady()) return res.status(200).json({ success: true, payment_id: pid, order_id: oid, status: "verified" });
  try {
    const st = await grant(oid, pid); // "granted" or "pending" (no app account with this email yet)
    return res.status(200).json({ success: true, payment_id: pid, order_id: oid, status: st });
  } catch (e) {
    const m = String(e && e.message || "");
    if (m.indexOf("noorder") > -1) return res.status(200).json({ success: true, payment_id: pid, order_id: oid, status: "verified" });
    console.error("verify-payment grant failed", oid, pid, m); // payment is real; admin can grant by hand
    return res.status(200).json({ success: true, payment_id: pid, order_id: oid, status: "error" });
  }
}
function safeJson(s) { try { return JSON.parse(s); } catch (e) { return {}; } }

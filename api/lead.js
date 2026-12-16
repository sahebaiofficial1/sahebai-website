// POST /api/lead { name, phone, who, consent, s, r, hp } -> { ok: true }
import { classify } from "./_src.js";
const URL_ = process.env.SUPABASE_URL || "https://zxyibxjceatrgdpdwfiu.supabase.co";
function key() { return String(process.env.SUPABASE_SERVICE_KEY || "").trim().replace(/^["']|["']$/g, "").trim(); }
const WHO = ["student", "parent", "teacher", "school", "other"];

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!key()) return res.status(500).json({ error: "Not configured" });
  let b = req.body; if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } } b = b || {};
  if (b.hp) return res.status(200).json({ ok: true }); // bots fill the hidden field
  const name = String(b.name || "").replace(/\s+/g, " ").trim().slice(0, 60);
  let phone = String(b.phone || "").replace(/[^\d]/g, "");
  if (phone.length === 12 && phone.startsWith("91")) phone = phone.slice(2);
  if (phone.length === 11 && phone.startsWith("0")) phone = phone.slice(1);
  const who = WHO.includes(b.who) ? b.who : "student";
  if (name.length < 2) return res.status(400).json({ error: "Please enter your name" });
  if (!/^[6-9]\d{9}$/.test(phone)) return res.status(400).json({ error: "Please enter a valid 10-digit mobile number" });
  if (b.consent !== true) return res.status(400).json({ error: "Please tick the consent box" });
  const ua = String(req.headers["user-agent"] || "");
  const source = classify(b.s, b.r, ua, String(req.headers.host || ""));
  const k = key();
  const h = { apikey: k, "Content-Type": "application/json" };
  if (k.indexOf("sb_") !== 0) h.Authorization = "Bearer " + k;
  try {
    const r = await fetch(URL_ + "/rest/v1/rpc/lead_add", { method: "POST", headers: h, body: JSON.stringify({ p_name: name, p_phone: phone, p_who: who, p_source: source }) });
    if (!r.ok) { console.error("lead", r.status, (await r.text()).slice(0, 150)); return res.status(500).json({ error: "Could not save. Please try again." }); }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("lead", e && e.message);
    return res.status(500).json({ error: "Could not save. Please try again." });
  }
}

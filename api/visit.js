import { classify } from "./_src.js";
// GET /api/visit -> { n } (count only) | POST /api/visit {s, r} -> counts one visit (with source), returns { n }
const URL_ = process.env.SUPABASE_URL || "https://zxyibxjceatrgdpdwfiu.supabase.co";
function key() { return String(process.env.SUPABASE_SERVICE_KEY || "").trim().replace(/^["']|["']$/g, "").trim(); }

async function visit(hit, source) {
  const k = key();
  const h = { apikey: k, "Content-Type": "application/json" };
  if (k.indexOf("sb_") !== 0) h.Authorization = "Bearer " + k;
  const r = await fetch(URL_ + "/rest/v1/rpc/site_visit", { method: "POST", headers: h, body: JSON.stringify({ p_hit: !!hit, p_source: source }) });
  if (!r.ok) throw new Error("db " + r.status);
  return Number(await r.json()) || 0;
}
export default async function handler(req, res) {
  if (!key()) return res.status(200).json({ n: null });
  const ua = String(req.headers["user-agent"] || "");
  const bot = !ua || /bot|crawl|spider|slurp|headless|preview|lighthouse|monitor|curl|wget|python|node-fetch/i.test(ua);
  try {
    const hit = req.method === "POST" && !bot;
    let b = req.body; if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } } b = b || {};
    const source = hit ? classify(b.s, b.r, ua, String(req.headers.host || "")) : "direct";
    const n = await visit(hit, source);
    res.setHeader("Cache-Control", hit ? "no-store" : "public, s-maxage=20, stale-while-revalidate=60");
    return res.status(200).json({ n });
  } catch (e) {
    console.error("visit", e && e.message);
    return res.status(200).json({ n: null });
  }
}

// GET /api/visit  -> { n }  (count only)   |   POST /api/visit -> counts one visit, returns { n }
const URL_ = process.env.SUPABASE_URL || "https://zxyibxjceatrgdpdwfiu.supabase.co";
function key() { return String(process.env.SUPABASE_SERVICE_KEY || "").trim().replace(/^["']|["']$/g, "").trim(); }
async function visit(hit) {
  const k = key();
  const h = { apikey: k, "Content-Type": "application/json" };
  if (k.indexOf("sb_") !== 0) h.Authorization = "Bearer " + k;
  const r = await fetch(URL_ + "/rest/v1/rpc/site_visit", { method: "POST", headers: h, body: JSON.stringify({ p_hit: !!hit }) });
  if (!r.ok) throw new Error("db " + r.status);
  return Number(await r.json()) || 0;
}
export default async function handler(req, res) {
  if (!key()) return res.status(200).json({ n: null });
  const ua = String(req.headers["user-agent"] || "");
  const bot = !ua || /bot|crawl|spider|slurp|headless|preview|lighthouse|monitor|curl|wget|python|node-fetch/i.test(ua);
  try {
    const hit = req.method === "POST" && !bot;
    const n = await visit(hit);
    res.setHeader("Cache-Control", hit ? "no-store" : "public, s-maxage=20, stale-while-revalidate=60");
    return res.status(200).json({ n });
  } catch (e) {
    console.error("visit", e && e.message);
    return res.status(200).json({ n: null });
  }
}

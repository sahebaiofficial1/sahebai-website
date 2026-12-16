// GET /api/visit -> { n } (count only) | POST /api/visit {s, r} -> counts one visit (with source), returns { n }
const URL_ = process.env.SUPABASE_URL || "https://zxyibxjceatrgdpdwfiu.supabase.co";
function key() { return String(process.env.SUPABASE_SERVICE_KEY || "").trim().replace(/^["']|["']$/g, "").trim(); }

// where did the visitor come from? ?s= / utm_source > referrer site > in-app browser > direct
const NAMES = [
  ["instagram", /instagram|^ig$|^insta$/], ["whatsapp", /whatsapp|wa\.me|^wa$/], ["facebook", /facebook|^fb$|fb\.com|fb\.me|messenger/],
  ["youtube", /youtube|youtu\.be|^yt$/], ["google", /google|bing|duckduckgo|yahoo/], ["telegram", /telegram|^t\.me$|^tg$/],
  ["twitter", /twitter|^x$|x\.com|t\.co$/], ["linkedin", /linkedin|lnkd/]
];
function classify(s, r, ua, host) {
  const tag = String(s || "").toLowerCase().slice(0, 40);
  if (tag) { for (const [k, re] of NAMES) if (re.test(tag)) return k; return "other"; }
  let h = "";
  try { h = new URL(String(r || "")).hostname.toLowerCase(); } catch (e) {}
  if (h && h !== host && h.replace(/^www\./, "") !== String(host).replace(/^www\./, "")) {
    for (const [k, re] of NAMES) if (re.test(h)) return k;
    return "other";
  }
  if (/Instagram/i.test(ua)) return "instagram";
  if (/FBAN|FBAV|FB_IAB|FBIOS/i.test(ua)) return "facebook";
  return "direct";
}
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

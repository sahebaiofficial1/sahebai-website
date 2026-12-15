// Supabase server helper (service key - fakt Vercel env ma, kyarey code ma nahi)
const URL_ = process.env.SUPABASE_URL || "https://zxyibxjceatrgdpdwfiu.supabase.co";
export function dbReady() { return !!key(); }
function key() { return String(process.env.SUPABASE_SERVICE_KEY || "").trim().replace(/^["']|["']$/g, "").trim(); }
function h() {
  const k = key();
  const o = { apikey: k, "Content-Type": "application/json" };
  if (k.indexOf("sb_") !== 0) o.Authorization = "Bearer " + k; // new sb_secret keys: apikey header only
  return o;
}
export async function insertOrder(row) {
  const r = await fetch(URL_ + "/rest/v1/web_orders", { method: "POST", headers: { ...h(), Prefer: "return=minimal" }, body: JSON.stringify(row) });
  if (!r.ok) throw new Error("db insert " + r.status + " " + (await r.text()).slice(0, 150));
}
export async function grant(order, payment) {
  const r = await fetch(URL_ + "/rest/v1/rpc/web_pay_grant", { method: "POST", headers: h(), body: JSON.stringify({ p_order: order, p_payment: payment }) });
  if (!r.ok) throw new Error("db grant " + r.status + " " + (await r.text()).slice(0, 150));
  return r.json(); // "granted" | "pending"
}

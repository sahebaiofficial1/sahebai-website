// Server-side price list (paise). The browser only sends a plan id; the amount is decided here.
export const PRICES = {
  test: 100, // Rs 1 - only for testing the payment flow
  basic_d: 1500, plus_d: 2100, pro_d: 3100, promax_d: 5100, platinum_d: 10000,
  basic_m: 14900, plus_m: 29900, pro_m: 59900, promax_m: 74900, platinum_m: 99900,
  basic_y: 169900, plus_y: 349900, pro_y: 709900, promax_y: 889900, platinum_y: 1189900
};

// plan id -> database plan + days (Supabase profiles.plan names)
export const PLAN_INFO = (() => {
  const names = { basic: "basic", plus: "plus", pro: "pro", promax: "promax", platinum: "platinum" };
  const days = { d: 1, m: 30, y: 365 };
  const out = {};
  for (const k of Object.keys(names)) for (const p of Object.keys(days)) out[k + "_" + p] = { plan: names[k], days: days[p] };
  return out;
})();

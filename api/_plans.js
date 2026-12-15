// Server-side price list (paise). The browser only sends a plan id; the amount is decided here.
export const PRICES = {
  test: 100, // Rs 1 - only for testing the payment flow
  basic_d: 1500, plus_d: 2100, pro_d: 3100, promax_d: 5100, platinum_d: 10000,
  basic_m: 14900, plus_m: 29900, pro_m: 59900, promax_m: 74900, platinum_m: 99900,
  basic_y: 169900, plus_y: 349900, pro_y: 709900, promax_y: 889900, platinum_y: 1189900
};

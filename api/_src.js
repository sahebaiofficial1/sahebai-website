// where did the visitor come from? ?s= / utm_source > referrer site > in-app browser > direct
const NAMES = [
  ["instagram", /instagram|^ig$|^insta$/], ["whatsapp", /whatsapp|wa\.me|^wa$/], ["facebook", /facebook|^fb$|fb\.com|fb\.me|messenger/],
  ["youtube", /youtube|youtu\.be|^yt$/], ["google", /google|bing|duckduckgo|yahoo/], ["telegram", /telegram|^t\.me$|^tg$/],
  ["twitter", /twitter|^x$|x\.com|t\.co$/], ["linkedin", /linkedin|lnkd/]
];
export function classify(s, r, ua, host) {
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

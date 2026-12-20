// Helpers for the visitor log: request metadata extraction and a tiny
// dependency-free user-agent parser (device type, browser, OS).

const BOT_RE =
  /bot|crawler|spider|crawling|slurp|bingpreview|facebookexternalhit|headlesschrome|phantomjs|python|curl|wget|axios|node-fetch|go-http-client|postmanruntime|insomnia/i;

function firstHeader(value) {
  if (Array.isArray(value)) value = value[0];
  return String(value || "")
    .split(",")[0]
    .trim();
}

export function clean(value, max = 200) {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, max);
}

export function isBotAgent(userAgent) {
  return BOT_RE.test(String(userAgent || ""));
}

export function detectDeviceType(userAgent) {
  const ua = String(userAgent || "");
  if (!ua) return "Unknown";
  if (isBotAgent(ua)) return "Bot";
  if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) {
    return "Tablet";
  }
  if (/Mobi|iPhone|iPod|Android.*Mobile|Windows Phone|BlackBerry|Opera Mini|IEMobile/i.test(ua)) {
    return "Mobile";
  }
  return "Desktop";
}

export function detectBrowser(userAgent) {
  const ua = String(userAgent || "");
  if (!ua) return "Unknown";
  if (/Edg\//i.test(ua)) return "Edge";
  if (/OPR\/|Opera/i.test(ua)) return "Opera";
  if (/SamsungBrowser\//i.test(ua)) return "Samsung Internet";
  if (/YaBrowser\//i.test(ua)) return "Yandex";
  if (/Firefox\/|FxiOS\//i.test(ua)) return "Firefox";
  if (/Chrome\/|CriOS\//i.test(ua)) return "Chrome";
  if (/Safari\//i.test(ua)) return "Safari";
  if (/MSIE|Trident\//i.test(ua)) return "Internet Explorer";
  if (/curl\//i.test(ua)) return "curl";
  if (/PostmanRuntime/i.test(ua)) return "Postman";
  if (/python|axios|node-fetch|go-http-client/i.test(ua)) return "Script";
  return "Other";
}

export function detectOs(userAgent) {
  const ua = String(userAgent || "");
  if (!ua) return "Unknown";
  if (/Windows NT 10\.0/i.test(ua)) return "Windows 10/11";
  if (/Windows NT/i.test(ua)) return "Windows";
  if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";
  if (/Android/i.test(ua)) return "Android";
  if (/Mac OS X|Macintosh/i.test(ua)) return "macOS";
  if (/CrOS/i.test(ua)) return "ChromeOS";
  if (/Linux/i.test(ua)) return "Linux";
  return "Other";
}

/** Best-effort client IP from proxy headers, falling back to the socket. */
export function getClientIp(req) {
  const headers = req?.headers || {};
  const forwarded =
    firstHeader(headers["x-vercel-forwarded-for"]) ||
    firstHeader(headers["x-forwarded-for"]) ||
    firstHeader(headers["x-real-ip"]);
  const raw = forwarded || req?.socket?.remoteAddress || req?.connection?.remoteAddress || "";
  let ip = String(raw).split(",")[0].trim();
  if (ip.startsWith("::ffff:")) ip = ip.slice(7);
  if (ip === "::1") ip = "127.0.0.1";
  return clean(ip, 100);
}

function decodeHeader(value) {
  const raw = firstHeader(value);
  if (!raw) return "";
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/**
 * Approximate location. On Vercel these headers are populated at the edge
 * for every request; on other hosts they are absent and stay blank.
 */
export function getGeo(req) {
  const headers = req?.headers || {};
  const lat = Number(firstHeader(headers["x-vercel-ip-latitude"]));
  const lon = Number(firstHeader(headers["x-vercel-ip-longitude"]));
  return {
    country: clean(firstHeader(headers["x-vercel-ip-country"]), 80),
    region: clean(decodeHeader(headers["x-vercel-ip-country-region"]), 120),
    city: clean(decodeHeader(headers["x-vercel-ip-city"]), 120),
    latitude: Number.isFinite(lat) && lat !== 0 ? lat : null,
    longitude: Number.isFinite(lon) && lon !== 0 ? lon : null,
  };
}

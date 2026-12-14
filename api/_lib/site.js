const FALLBACK_HOST = "ramdas-hembram.vercel.app";

function firstHeader(value) {
  return String(Array.isArray(value) ? value[0] || "" : value || "")
    .split(",")[0]
    .trim();
}

function stripTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

/**
 * Absolute base URL for sitemap `<loc>`s and the robots.txt Sitemap line.
 * `SITE_URL` wins when set (custom domain / canonical host); otherwise the
 * host the request actually arrived on, so preview deployments stay correct.
 */
export function getSiteUrl(req) {
  const configured = stripTrailingSlash(
    String(process.env.SITE_URL || process.env.VITE_SITE_URL || "").trim(),
  );
  if (configured) {
    return /^https?:\/\//.test(configured) ? configured : `https://${configured}`;
  }

  const headers = req?.headers || {};
  const host =
    stripTrailingSlash(
      firstHeader(headers["x-forwarded-host"] || headers.host).replace(
        /^https?:\/\//,
        "",
      ),
    ) || FALLBACK_HOST;
  const forwardedProto = firstHeader(headers["x-forwarded-proto"]);
  const proto =
    forwardedProto ||
    (/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(host) ? "http" : "https");
  return `${proto}://${host}`;
}

export function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

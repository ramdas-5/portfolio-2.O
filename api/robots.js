import { getSiteUrl } from "./_lib/site.js";

export default function handler(req, res) {
  if (req.method && req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    res.statusCode = 405;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.end("Method not allowed");
  }

  // Deliberately no `Disallow: /api/`: the blog pages fetch post content
  // from /api while rendering, and blocking it would hide that content
  // from crawlers that execute the page's JavaScript.
  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /admin/",
    "",
    `Sitemap: ${getSiteUrl(req)}/sitemap.xml`,
    "",
  ].join("\n");

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=86400");
  res.end(body);
}

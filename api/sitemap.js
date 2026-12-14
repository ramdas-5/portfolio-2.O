import { ensureSchema, getSql } from "./_lib/db.js";
import { escapeXml, getSiteUrl } from "./_lib/site.js";

// Static, crawlable routes. `/admin` is deliberately absent: it is the
// private owner console, and robots.txt disallows it too. The portfolio's
// `#anchor` sections are not listed either — crawlers treat a URL fragment
// as part of the same page, so `/#about` would just duplicate `/`.
const STATIC_ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/blog", changefreq: "weekly", priority: "0.9" },
  { path: "/contact", changefreq: "monthly", priority: "0.5" },
];

function urlEntry(base, route, lastmod) {
  const lines = [
    "  <url>",
    `    <loc>${escapeXml(base + route.path)}</loc>`,
  ];
  if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
  lines.push(`    <changefreq>${route.changefreq}</changefreq>`);
  lines.push(`    <priority>${route.priority}</priority>`);
  lines.push("  </url>");
  return lines.join("\n");
}

function toLastmod(value) {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toISOString() : "";
}

async function publishedPosts() {
  try {
    await ensureSchema();
    const sql = getSql();
    return await sql`
      select slug, created_at, updated_at
      from posts
      where published = true and slug <> ''
      order by coalesce(updated_at, created_at) desc
    `;
  } catch (error) {
    // A sitemap that stops at the static pages beats a 500: crawlers still
    // rediscover /blog, and the full list returns once the DB is back.
    console.error("[api/sitemap]", error);
    return [];
  }
}

export default async function handler(req, res) {
  if (req.method && req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    res.statusCode = 405;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.end("Method not allowed");
  }

  const base = getSiteUrl(req);
  const posts = await publishedPosts();

  const entries = [
    ...STATIC_ROUTES.map((route) => urlEntry(base, route)),
    ...posts.map((post) =>
      urlEntry(
        base,
        {
          path: `/blog/${encodeURIComponent(post.slug)}`,
          changefreq: "monthly",
          priority: "0.7",
        },
        toLastmod(post.updated_at || post.created_at),
      ),
    ),
  ];

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...entries,
    `</urlset>`,
    ``,
  ].join("\n");

  res.statusCode = 200;
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, max-age=3600, stale-while-revalidate=86400",
  );
  return res.end(xml);
}

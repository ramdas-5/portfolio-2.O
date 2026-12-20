import { ensureSchema, getSql } from "./_lib/db.js";
import { isAdmin } from "./_lib/auth.js";
import { sendJson } from "./_lib/http.js";

// Admin-only visitor log feed used by the "Visitors" tab in /admin.
export default async function handler(req, res) {
  if (!isAdmin(req)) return sendJson(res, 401, { error: "Unauthorized" });

  try {
    await ensureSchema();
    const sql = getSql();

    if (req.method === "GET") {
      const limit = Math.min(200, Math.max(1, Number(req.query?.limit) || 100));
      const offset = Math.max(0, Number(req.query?.offset) || 0);

      const [visits, statsRows, deviceRows, pageRows] = await Promise.all([
        sql`
          select id, visitor_id, ip, user_agent, device_type, browser, os,
                 path, referrer, language, timezone, screen, viewport,
                 country, region, city, latitude, longitude, is_bot, created_at
          from site_visits
          order by created_at desc
          limit ${limit} offset ${offset}
        `,
        sql`
          select
            count(*)::int as total,
            count(distinct visitor_id)::int as unique_visitors,
            count(*) filter (where created_at >= now() - interval '24 hours')::int as last_24h,
            count(distinct visitor_id) filter (where created_at >= now() - interval '24 hours')::int as unique_24h
          from site_visits
        `,
        sql`
          select device_type, count(*)::int as count
          from site_visits
          group by device_type
          order by count desc
        `,
        sql`
          select path, count(*)::int as count
          from site_visits
          group by path
          order by count desc
          limit 6
        `,
      ]);

      return sendJson(res, 200, {
        visits,
        stats: statsRows[0] || {
          total: 0,
          unique_visitors: 0,
          last_24h: 0,
          unique_24h: 0,
        },
        devices: deviceRows,
        pages: pageRows,
      });
    }

    if (req.method === "DELETE") {
      await sql`delete from site_visits`;
      return sendJson(res, 200, { ok: true });
    }

    res.setHeader("Allow", "GET, DELETE");
    return sendJson(res, 405, { error: "Method not allowed" });
  } catch (error) {
    console.error("[api/visits]", error);
    const message = String(error?.message || "");
    return sendJson(res, 500, {
      error: message.includes("DATABASE_URL is not set")
        ? message
        : "Could not load visits",
    });
  }
}

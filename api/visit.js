import crypto from "node:crypto";
import { ensureSchema, getSql } from "./_lib/db.js";
import { readJson, sendJson } from "./_lib/http.js";
import {
  clean,
  detectBrowser,
  detectDeviceType,
  detectOs,
  getClientIp,
  getGeo,
  isBotAgent,
} from "./_lib/visitors.js";

// Public endpoint called by the browser once per page view. Records what a
// visit looks like for the admin panel: server-side headers (IP, user agent,
// geo) plus a few anonymous browser details sent by the client.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed" });
  }

  try {
    const body = await readJson(req);
    const userAgent = clean(req.headers?.["user-agent"], 500);
    const ip = getClientIp(req);
    const geo = getGeo(req);
    const path = clean(body.path, 300).startsWith("/") ? clean(body.path, 300) : "/";
    const visitorId = clean(body.visitorId, 80) || ip || "anonymous";

    await ensureSchema();
    const sql = getSql();

    await sql`
      insert into site_visits (
        id, visitor_id, ip, user_agent, device_type, browser, os,
        path, referrer, language, timezone, screen, viewport,
        country, region, city, latitude, longitude, is_bot
      ) values (
        ${crypto.randomUUID()},
        ${visitorId},
        ${ip},
        ${userAgent},
        ${detectDeviceType(userAgent)},
        ${detectBrowser(userAgent)},
        ${detectOs(userAgent)},
        ${path},
        ${clean(body.referrer, 500)},
        ${clean(body.language, 40)},
        ${clean(body.timezone, 80)},
        ${clean(body.screen, 40)},
        ${clean(body.viewport, 40)},
        ${geo.country},
        ${geo.region},
        ${geo.city},
        ${geo.latitude},
        ${geo.longitude},
        ${isBotAgent(userAgent)}
      )
    `;

    return sendJson(res, 201, { ok: true });
  } catch (error) {
    console.error("[api/visit]", error);
    return sendJson(res, 500, { error: "Could not record visit" });
  }
}

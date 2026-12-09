import { ensureSchema, getSql } from "../_lib/db.js";
import { sendJson } from "../_lib/http.js";

// Serves images stored in Neon by /api/upload when Cloudinary is not set up.
// URLs are immutable (new upload = new id), so they can be cached forever.
export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return sendJson(res, 405, { error: "Method not allowed" });
  }

  const id = String(req.query?.id || "").trim();
  if (!id) return sendJson(res, 400, { error: "Missing image id" });

  try {
    await ensureSchema();
    const sql = getSql();
    const rows = await sql`
      select mime, data from blog_images where id = ${id} limit 1
    `;
    if (!rows.length) return sendJson(res, 404, { error: "Image not found" });

    const buffer = Buffer.isBuffer(rows[0].data)
      ? rows[0].data
      : Buffer.from(rows[0].data);

    res.statusCode = 200;
    res.setHeader("Content-Type", rows[0].mime || "image/jpeg");
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.setHeader("Content-Length", String(buffer.length));
    if (req.method === "HEAD") return res.end();
    return res.end(buffer);
  } catch (error) {
    console.error("[api/images/:id]", error);
    return sendJson(res, 500, { error: "Could not load image" });
  }
}

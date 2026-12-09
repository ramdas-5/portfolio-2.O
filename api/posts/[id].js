import { ensureSchema, getSql } from "../_lib/db.js";
import { isAdmin } from "../_lib/auth.js";
import { readJson, sendJson } from "../_lib/http.js";
import { normalizePost, slugify, uniqueSlug } from "../_lib/posts.js";

export default async function handler(req, res) {
  const key = String(req.query?.id || "").trim();
  if (!key) return sendJson(res, 400, { error: "Missing post id" });

  try {
    await ensureSchema();
    const sql = getSql();
    const admin = isAdmin(req);

    if (req.method === "GET") {
      const rows = admin
        ? await sql`select * from posts where id = ${key} or slug = ${key} limit 1`
        : await sql`select * from posts where (id = ${key} or slug = ${key}) and published = true limit 1`;
      if (!rows.length) return sendJson(res, 404, { error: "Post not found" });
      return sendJson(res, 200, { post: rows[0] });
    }

    if (!admin) return sendJson(res, 401, { error: "Unauthorized" });

    if (req.method === "PUT" || req.method === "PATCH") {
      const existing = await sql`select id, slug from posts where id = ${key} limit 1`;
      if (!existing.length) return sendJson(res, 404, { error: "Post not found" });

      const post = normalizePost(await readJson(req));
      if (!post.title) return sendJson(res, 400, { error: "Title is required" });

      const base = slugify(post.requestedSlug || post.title);
      const slug =
        base === existing[0].slug
          ? base
          : await uniqueSlug(sql, base, existing[0].id);

      const rows = await sql`
        update posts set
          title = ${post.title},
          slug = ${slug},
          excerpt = ${post.excerpt},
          content = ${post.content},
          cover_image = ${post.cover_image},
          images = ${JSON.stringify(post.images)}::jsonb,
          published = ${post.published},
          updated_at = now()
        where id = ${key}
        returning *
      `;
      return sendJson(res, 200, { post: rows[0] });
    }

    if (req.method === "DELETE") {
      await sql`delete from posts where id = ${key}`;
      return sendJson(res, 200, { ok: true });
    }

    res.setHeader("Allow", "GET, PUT, PATCH, DELETE");
    return sendJson(res, 405, { error: "Method not allowed" });
  } catch (error) {
    console.error("[api/posts/:id]", error);
    const message = String(error?.message || "");
    return sendJson(res, 500, {
      error: message.includes("DATABASE_URL is not set")
        ? message
        : "Could not complete that request",
    });
  }
}

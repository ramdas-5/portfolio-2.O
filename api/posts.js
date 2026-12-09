import crypto from "node:crypto";
import { ensureSchema, getSql } from "./_lib/db.js";
import { isAdmin } from "./_lib/auth.js";
import { readJson, sendJson } from "./_lib/http.js";
import { normalizePost, slugify, uniqueSlug } from "./_lib/posts.js";

export default async function handler(req, res) {
  try {
    await ensureSchema();
    const sql = getSql();

    if (req.method === "GET") {
      const wantsAll = String(req.query?.all || "") === "1" && isAdmin(req);
      const posts = wantsAll
        ? await sql`select * from posts order by created_at desc`
        : await sql`
            select id, title, slug, excerpt, cover_image, published,
                   greatest(1, ceil(length(content) / 1000.0))::int as read_minutes,
                   created_at, updated_at
            from posts
            where published = true
            order by created_at desc
          `;
      return sendJson(res, 200, { posts });
    }

    if (req.method === "POST") {
      if (!isAdmin(req)) return sendJson(res, 401, { error: "Unauthorized" });

      const post = normalizePost(await readJson(req));
      if (!post.title) return sendJson(res, 400, { error: "Title is required" });

      const base = slugify(post.requestedSlug || post.title);
      const slug = await uniqueSlug(sql, base);
      const id = crypto.randomUUID();

      const rows = await sql`
        insert into posts (id, title, slug, excerpt, content, cover_image, images, published)
        values (
          ${id}, ${post.title}, ${slug}, ${post.excerpt}, ${post.content},
          ${post.cover_image}, ${JSON.stringify(post.images)}::jsonb, ${post.published}
        )
        returning *
      `;
      return sendJson(res, 201, { post: rows[0] });
    }

    res.setHeader("Allow", "GET, POST");
    return sendJson(res, 405, { error: "Method not allowed" });
  } catch (error) {
    console.error("[api/posts]", error);
    const message = String(error?.message || "");
    return sendJson(res, 500, {
      error: message.includes("DATABASE_URL is not set")
        ? message
        : "Could not load posts",
    });
  }
}

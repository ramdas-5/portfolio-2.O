import crypto from "node:crypto";
import { ensureSchema, getSql } from "./_lib/db.js";
import { isAdmin } from "./_lib/auth.js";
import { readJson, sendJson } from "./_lib/http.js";

// Images are uploaded from the browser as a compressed data URL. If Cloudinary
// credentials are present the file is signed and uploaded there; otherwise it is
// stored in Neon and served by /api/images/:id, so image uploads work with just
// DATABASE_URL. Either way, posts only store the URL.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed" });
  }
  if (!isAdmin(req)) return sendJson(res, 401, { error: "Unauthorized" });

  const body = await readJson(req);
  const file = typeof body.file === "string" ? body.file : "";
  const match = /^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i.exec(file);
  if (!match) {
    return sendJson(res, 400, { error: "Expected a base64 image data URL" });
  }
  // Vercel caps a function body at 4.5 MB; 3.2 MB of base64 leaves headroom.
  if (file.length > 3_400_000) {
    return sendJson(res, 413, { error: "Image is too large after compression" });
  }

  const mime = match[1].toLowerCase();
  const bytes = Buffer.from(match[2], "base64");
  if (bytes.length > 2_500_000) {
    return sendJson(res, 413, { error: "Image is too large after compression" });
  }

  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const folder = `portfolio-blog/${body.folder === "thumbnails" ? "thumbnails" : "posts"}`;

  if (cloud && apiKey && apiSecret) {
    const timestamp = Math.floor(Date.now() / 1000);
    const toSign = `folder=${folder}&timestamp=${timestamp}`;
    const signature = crypto
      .createHash("sha1")
      .update(toSign + apiSecret)
      .digest("hex");

    const form = new FormData();
    form.set("file", file);
    form.set("api_key", apiKey);
    form.set("timestamp", String(timestamp));
    form.set("folder", folder);
    form.set("signature", signature);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloud}/image/upload`,
      { method: "POST", body: form },
    );
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return sendJson(res, 502, {
        error: data?.error?.message || "Cloudinary upload failed",
      });
    }
    return sendJson(res, 200, {
      url: data.secure_url,
      publicId: data.public_id,
      width: data.width,
      height: data.height,
      storage: "cloudinary",
    });
  }

  await ensureSchema();
  const sql = getSql();
  const id = crypto.randomUUID();
  await sql`
    insert into blog_images (id, mime, data, size)
    values (${id}, ${mime}, ${bytes}, ${bytes.length})
  `;

  return sendJson(res, 200, {
    url: `/api/images/${id}`,
    publicId: id,
    storage: "neon",
  });
}

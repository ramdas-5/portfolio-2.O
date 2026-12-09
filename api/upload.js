import crypto from "node:crypto";
import { isAdmin } from "./_lib/auth.js";
import { readJson, sendJson } from "./_lib/http.js";

// Images are uploaded from the browser as a compressed data URL and signed
// here, so the Cloudinary API secret never reaches the client. Neon stores the
// returned URL, not the image bytes.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed" });
  }
  if (!isAdmin(req)) return sendJson(res, 401, { error: "Unauthorized" });

  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud || !apiKey || !apiSecret) {
    return sendJson(res, 501, {
      error:
        "Image upload is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET, or paste an image URL instead.",
    });
  }

  const body = await readJson(req);
  const file = typeof body.file === "string" ? body.file : "";
  if (!/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(file)) {
    return sendJson(res, 400, { error: "Expected a base64 image data URL" });
  }
  // Vercel caps a function body at 4.5 MB; 3.2 MB of base64 leaves headroom.
  if (file.length > 3_400_000) {
    return sendJson(res, 413, { error: "Image is too large after compression" });
  }

  const folder = `portfolio-blog/${body.folder === "thumbnails" ? "thumbnails" : "posts"}`;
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
  });
}

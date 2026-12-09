/** URL-safe slug from a title or an explicit slug field. */
export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "post";
}

/** Same slug, but with -2, -3 … appended until it is free. */
export async function uniqueSlug(sql, base, excludeId = null) {
  let slug = base;
  let suffix = 1;
  for (;;) {
    const params = excludeId
      ? await sql`select id from posts where slug = ${slug} and id <> ${excludeId} limit 1`
      : await sql`select id from posts where slug = ${slug} limit 1`;
    if (!params.length) return slug;
    suffix += 1;
    slug = `${base}-${suffix}`;
  }
}

export function normalizePost(input = {}) {
  const images = Array.isArray(input.images)
    ? input.images.filter((item) => typeof item === "string" && item.length).slice(0, 24)
    : [];
  return {
    title: String(input.title || "").trim().slice(0, 200),
    requestedSlug: String(input.slug || "").trim().slice(0, 80),
    excerpt: String(input.excerpt || "").trim().slice(0, 400),
    content: String(input.content || "").slice(0, 100000),
    cover_image: input.cover_image ? String(input.cover_image).trim() : null,
    images,
    published: Boolean(input.published),
  };
}

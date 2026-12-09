import { neon } from "@neondatabase/serverless";

let client = null;

/** The Neon serverless client is created once per warm lambda. */
export function getSql() {
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.NEON_DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Add your Neon connection string to .env (see .env.example).",
    );
  }
  if (!client) client = neon(url);
  return client;
}

let schemaReady = null;

/**
 * Creates the posts table on first use. Runs once per warm lambda; the
 * `create ... if not exists` statements are safe to repeat.
 */
export function ensureSchema() {
  if (!schemaReady) {
    const sql = getSql();
    schemaReady = (async () => {
      await sql`
        create table if not exists posts (
          id          text primary key,
          title       text not null,
          slug        text not null unique,
          excerpt     text not null default '',
          content     text not null default '',
          cover_image text,
          images      jsonb not null default '[]'::jsonb,
          published   boolean not null default false,
          created_at  timestamptz not null default now(),
          updated_at  timestamptz not null default now()
        )
      `;
      await sql`
        create index if not exists posts_published_created_idx
        on posts (published, created_at desc)
      `;
      // Fallback image store used when Cloudinary is not configured. Images are
      // compressed in the browser first, so rows stay small.
      await sql`
        create table if not exists blog_images (
          id         text primary key,
          mime       text not null,
          data       bytea not null,
          size       integer not null,
          created_at timestamptz not null default now()
        )
      `;
    })().catch((error) => {
      schemaReady = null;
      throw error;
    });
  }
  return schemaReady;
}

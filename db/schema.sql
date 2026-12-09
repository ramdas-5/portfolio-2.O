-- Blog schema for Neon Postgres.
-- The API creates this automatically on the first request; run it manually only
-- if you prefer to set the database up yourself.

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
);

create index if not exists posts_published_created_idx
  on posts (published, created_at desc);

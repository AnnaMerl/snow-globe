-- Pictures painted for the globes. The image file itself lives in Vercel Blob;
-- this table keeps its address and what it was painted from.
create table if not exists snow_globe_objects (
  id uuid primary key,
  description text not null,
  image_url text not null,
  created_at timestamptz not null default now()
);

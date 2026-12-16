-- Every snow globe. Its share link is /g/<share_token>. The picture inside is
-- a row in snow_globe_objects; empty means the original cabin.
create table if not exists snow_globes (
  id uuid primary key default gen_random_uuid(),
  share_token text not null unique,
  title text not null default 'Untitled globe',
  picture_id uuid references snow_globe_objects(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

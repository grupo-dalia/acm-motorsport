create table if not exists public.central_updates (
  id uuid primary key default gen_random_uuid(),
  item_key text not null unique check (item_key ~ '^[a-z0-9][a-z0-9-]{2,100}$'),
  category text not null check (category in ('idea', 'avance', 'decision')),
  title text not null check (length(btrim(title)) between 1 and 160),
  body text not null check (length(btrim(body)) between 1 and 5000),
  created_at timestamptz not null default now(),
  read_at timestamptz
);
alter table public.central_updates enable row level security;
revoke all on table public.central_updates from public, anon, authenticated;
grant select, insert, update on table public.central_updates to service_role;

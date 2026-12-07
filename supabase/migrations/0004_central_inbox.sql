-- Optional private feed for selected sponsor follow-ups. No raw messages or credentials.
create table if not exists public.central_inbox (
  id uuid primary key default gen_random_uuid(),
  source text not null check (source = 'gmail'),
  source_key text not null check (source_key ~ '^[0-9a-f]{12,40}$'),
  title text not null check (length(btrim(title)) between 1 and 160),
  summary text not null default '' check (length(summary) <= 500),
  status text not null default 'open' check (status in ('open', 'done')),
  observed_at timestamptz not null default now(),
  unique (source, source_key)
);
alter table public.central_inbox enable row level security;
revoke all on table public.central_inbox from public, anon, authenticated;
grant select, insert, update on table public.central_inbox to service_role;

create table if not exists public.central_editorial_events (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(btrim(title)) between 1 and 150),
  category text not null default 'agenda' check (category in ('rodaje','directo','publicacion','agenda')),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  google_event_id text unique,
  google_updated_at timestamptz,
  state text not null default 'queued' check (state in ('queued','synced','conflict','unscheduled')),
  idea_id uuid references public.central_updates(id) on delete set null,
  created_at timestamptz not null default now(),
  changed_at timestamptz not null default now(),
  check (ends_at > starts_at and ends_at <= starts_at + interval '36 hours')
);
alter table public.central_editorial_events enable row level security;
revoke all on public.central_editorial_events from public, anon, authenticated;
grant select,insert,update on public.central_editorial_events to service_role;
create index if not exists central_editorial_events_starts on public.central_editorial_events(starts_at);

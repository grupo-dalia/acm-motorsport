create table if not exists public.central_payout_notices (
  id uuid primary key default gen_random_uuid(),
  platform text not null check (platform in ('youtube_adsense')),
  source_thread text not null unique check (source_thread ~ '^[0-9a-f]{12,40}$'),
  notice_date date not null,
  created_at timestamptz not null default now()
);
alter table public.central_payout_notices enable row level security;
revoke all on public.central_payout_notices from public, anon, authenticated;
grant select,insert,update on public.central_payout_notices to service_role;

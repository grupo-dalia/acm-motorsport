create table if not exists public.central_service_drafts (
  id uuid primary key default gen_random_uuid(),
  source_key text not null unique,
  issuer_name text not null,
  issuer_nif text not null check (issuer_nif ~ '^[0-9]{8}[A-Z]$'),
  issuer_address text not null,
  client_name text not null,
  client_nif text not null,
  client_address text not null,
  concept text not null,
  service_dates date[] not null check (cardinality(service_dates) between 1 and 31),
  base_cents integer not null check (base_cents between 1 and 100000000),
  vat_bps integer not null check (vat_bps between 0 and 10000),
  withholding_bps integer not null check (withholding_bps between 0 and 10000),
  created_at timestamptz not null default now()
);
create table if not exists public.central_service_series (
  issuer_nif text not null,
  fiscal_year integer not null check (fiscal_year = 2026),
  prefix text not null check (prefix ~ '^[A-Z0-9][A-Z0-9-]{0,20}$'),
  last_number integer not null check (last_number between 0 and 999999),
  configured_by uuid not null,
  configured_at timestamptz not null default now(),
  primary key (issuer_nif, fiscal_year)
);
create table if not exists public.central_service_invoices (
  id uuid primary key default gen_random_uuid(),
  draft_id uuid not null unique references public.central_service_drafts(id),
  issuer_nif text not null,
  fiscal_year integer not null,
  number integer not null,
  display_number text not null,
  issued_on date not null,
  issued_at timestamptz not null default now(),
  issued_by uuid not null,
  snapshot jsonb not null,
  vat_cents integer not null,
  withholding_cents integer not null,
  total_cents integer not null,
  unique (issuer_nif, fiscal_year, number),
  unique (issuer_nif, display_number),
  foreign key (issuer_nif, fiscal_year) references public.central_service_series(issuer_nif,fiscal_year)
);
alter table public.central_service_drafts enable row level security;
alter table public.central_service_series enable row level security;
alter table public.central_service_invoices enable row level security;
revoke all on table public.central_service_drafts, public.central_service_series, public.central_service_invoices from public, anon, authenticated, service_role;
grant select,insert on table public.central_service_drafts, public.central_service_series to service_role;
grant select on table public.central_service_invoices to service_role;
create or replace function public.central_issue_service_invoice(p_draft uuid, p_admin uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  d public.central_service_drafts%rowtype;
  config public.central_service_series%rowtype;
  found_id uuid;
  today_es date := (pg_catalog.now() at time zone 'Europe/Madrid')::date;
  issue_year integer;
  vat integer;
  withholding integer;
begin
  if p_admin is null or not exists (select 1 from public.admin_users where user_id = p_admin) then raise exception 'Administrator required'; end if;
  select * into d from public.central_service_drafts where id = p_draft for update;
  if not found then raise exception 'Draft not found'; end if;
  select id into found_id from public.central_service_invoices where draft_id = d.id;
  if found then return found_id; end if;
  issue_year := extract(year from today_es)::integer;
  if issue_year <> 2026 then raise exception 'Use a supported fiscal issuance system for this year'; end if;
  if exists (select 1 from unnest(d.service_dates) dt where dt is null or dt > today_es) then raise exception 'Invalid service dates'; end if;
  update public.central_service_series set last_number = last_number + 1
   where issuer_nif = d.issuer_nif and fiscal_year = issue_year
   returning * into config;
  if not found then raise exception 'Set the confirmed invoice series first'; end if;
  vat := round(d.base_cents::numeric * d.vat_bps / 10000);
  withholding := round(d.base_cents::numeric * d.withholding_bps / 10000);
  insert into public.central_service_invoices
    (draft_id,issuer_nif,fiscal_year,number,display_number,issued_on,issued_by,snapshot,vat_cents,withholding_cents,total_cents)
  values
    (d.id,d.issuer_nif,issue_year,config.last_number,config.prefix || '-' || case when config.last_number < 1000 then lpad(config.last_number::text,3,'0') else config.last_number::text end,today_es,p_admin,to_jsonb(d),vat,withholding,d.base_cents+vat-withholding)
  returning id into found_id;
  return found_id;
end $$;
revoke all on function public.central_issue_service_invoice(uuid,uuid) from public, anon, authenticated;
grant execute on function public.central_issue_service_invoice(uuid,uuid) to service_role;

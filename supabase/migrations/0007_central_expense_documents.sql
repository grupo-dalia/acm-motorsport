create table if not exists public.central_expense_documents (
  id uuid primary key default gen_random_uuid(),
  source_message text not null check (source_message ~ '^[0-9a-f]{12,40}$'),
  source_thread text not null check (source_thread ~ '^[0-9a-f]{12,40}$'),
  filename text not null,
  sha256 text not null unique check (sha256 ~ '^[0-9a-f]{64}$'),
  kind text not null check (kind in ('purchase','credit','self_billing')),
  identity_match text not null check (identity_match in ('tax_id','full_name','account_only','supplier_tax_id')),
  provider text not null, provider_tax_id text,
  invoice_number text not null, issue_date date not null, currency text not null check (currency ~ '^[A-Z]{3}$'),
  base_minor bigint, tax_minor bigint, total_minor bigint, vat_bps integer,
  fiscal_review text not null default 'pending' check (fiscal_review in ('pending','reviewed','excluded')),
  notes text not null default '',
  created_at timestamptz not null default now(),
  unique (source_message,filename)
);
alter table public.central_expense_documents enable row level security;
revoke all on public.central_expense_documents from public, anon, authenticated;
grant select,insert,update on public.central_expense_documents to service_role;

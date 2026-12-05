-- ACM MOTORSPORT · Patrocinio 2027 (fase 1). Migración solo aditiva: no toca tablas existentes.
-- Lectura y escritura desde el servidor (service_role). El panel accede con is_admin().
-- Nada de estas tablas es público por RLS: la web pinta solo los campos autorizados desde el servidor.

-- ───────── Temporadas ─────────
create table if not exists sp_seasons (
  id               text primary key,                 -- '2027'
  title            text not null,
  target_cents     integer,                          -- objetivo económico (provisional)
  target_published boolean not null default false,   -- no se enseña hasta que Andrés lo valide
  active           boolean not null default true,
  created_at       timestamptz not null default now()
);

-- ───────── Paquetes ─────────
create table if not exists sp_packages (
  id              text primary key,                  -- 'aficionado', 'club', ...
  season_id       text not null references sp_seasons(id),
  position        smallint not null default 0,
  price_cents     integer,                           -- null = precio a medida
  min_cents       integer,                           -- 'desde' (patrocinador principal)
  direct_checkout boolean not null default false,    -- true = se paga en la web; false = bajo consulta
  physical        boolean not null default false,    -- implica espacio en el coche
  slots_total     integer,                           -- null = sin límite
  active          boolean not null default true,
  i18n            jsonb not null default '{}',       -- { es: {name, perk, details[]}, en: {...} }
  updated_at      timestamptz not null default now()
);

-- ───────── Aportaciones ─────────
create table if not exists sp_contributions (
  id                 uuid primary key default gen_random_uuid(),
  reference          text not null unique,            -- 'SP-XXXXXX'
  season_id          text not null references sp_seasons(id),
  package_id         text references sp_packages(id), -- null = aportación libre
  kind               text not null default 'money' check (kind in ('money','in_kind')),
  status             text not null default 'pending_payment'
                     check (status in ('pending_payment','paid','payment_failed','cancelled','refunded','disputed')),
  mode               text not null check (mode in ('test','live','manual')),
  amount_cents       integer not null check (amount_cents >= 0),
  currency           text not null default 'eur',
  -- quién
  party              text not null check (party in ('person','company')),
  name               text not null,
  email              text not null,
  company            text,
  tax_id             text,                            -- NIF/CIF/VAT (empresas o factura)
  address            jsonb,                           -- facturación
  country            text,
  -- publicación
  display            text not null default 'name' check (display in ('name','company','anonymous')),
  public_name        text,
  publish_consent_at timestamptz,
  terms_accepted_at  timestamptz not null,
  terms_version      text not null,
  marketing_consent_at timestamptz,
  -- pago
  payment_session_id text unique,
  payment_intent_id  text unique,
  paid_at            timestamptz,
  -- facturación (la emite Andrés como autónomo desde su programa)
  invoice_status     text not null default 'pending' check (invoice_status in ('pending','issued','not_needed')),
  invoice_number     text,
  -- seguimiento
  perks_status       text not null default 'pending' check (perks_status in ('pending','partial','done')),
  source             jsonb,                           -- utm_*, ref, landing
  lang               text not null default 'es',
  notes              text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);
create index if not exists sp_contributions_status on sp_contributions (season_id, status, mode);
create index if not exists sp_contributions_created on sp_contributions (created_at desc);

-- ───────── Solicitudes comerciales (CRM) ─────────
create table if not exists sp_requests (
  id          uuid primary key default gen_random_uuid(),
  season_id   text references sp_seasons(id),
  package_id  text references sp_packages(id),
  kind        text not null default 'package' check (kind in ('package','technical','race','event','custom')),
  status      text not null default 'new'
              check (status in ('new','contacted','negotiating','proposal_sent','confirmed','rejected','renewal_pending')),
  name        text not null,
  company     text,
  email       text not null,
  phone       text,
  country     text,
  budget_cents integer,
  message     text not null,
  source      jsonb,
  lang        text not null default 'es',
  consent_at  timestamptz not null,
  notes       text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ───────── Audiencia (media kit) ─────────
create table if not exists sp_metrics (
  id          bigserial primary key,
  platform    text not null,             -- instagram | facebook | youtube | tiktok | total
  metric      text not null,             -- followers | views_day
  value       bigint not null,
  measured_on date not null,
  source      text not null default 'metricool',
  note        text,
  created_at  timestamptz not null default now(),
  unique (platform, metric, measured_on)
);

-- ───────── Presupuesto ─────────
create table if not exists sp_budget_items (
  id          bigserial primary key,
  season_id   text not null references sp_seasons(id),
  category    text not null,             -- inscripciones, neumaticos, frenos, ...
  amount_cents integer not null,
  position    smallint not null default 0,
  published   boolean not null default false
);

-- ───────── RLS ─────────
alter table sp_seasons enable row level security;
alter table sp_packages enable row level security;
alter table sp_contributions enable row level security;
alter table sp_requests enable row level security;
alter table sp_metrics enable row level security;
alter table sp_budget_items enable row level security;
do $$
declare t text;
begin
  foreach t in array array['sp_seasons','sp_packages','sp_contributions','sp_requests','sp_metrics','sp_budget_items'] loop
    execute format('create policy "admin all %1$s" on %1$I for all using (is_admin()) with check (is_admin())', t);
  end loop;
end $$;
grant all on sp_seasons, sp_packages, sp_contributions, sp_requests, sp_metrics, sp_budget_items to service_role;
grant all on all sequences in schema public to service_role;

-- ───────── Datos iniciales ─────────
insert into sp_seasons (id, title, target_cents, target_published) values
  ('2027', 'Temporada 2027 · CERTT', 2000000, false)
on conflict (id) do nothing;

insert into sp_packages (id, season_id, position, price_cents, min_cents, direct_checkout, physical, i18n) values
  ('aficionado', '2027', 1, 1000, null, true, false, '{"es":{"name":"Aficionado","perk":"Tu nombre en el muro digital de colaboradores."},"en":{"name":"Fan","perk":"Your name on the digital supporters wall."}}'),
  ('club', '2027', 2, 2500, null, true, false, '{"es":{"name":"Club ACM","perk":"Reconocimiento en el muro y agradecimiento en nuestras redes al equipo de colaboradores."},"en":{"name":"ACM Club","perk":"Recognition on the wall and a group thank-you on our social channels."}}'),
  ('amigo', '2027', 3, 5000, null, true, true, '{"es":{"name":"Amigo del equipo","perk":"Tu nombre en la zona colectiva del coche, además de todo lo anterior."},"en":{"name":"Team friend","perk":"Your name on the car''s collective area, plus everything above."}}'),
  ('local', '2027', 4, 10000, null, false, true, '{"es":{"name":"Colaborador local","perk":"Logotipo pequeño en el coche y presencia en la web."},"en":{"name":"Local partner","perk":"Small logo on the car and presence on the website."}}'),
  ('bronce', '2027', 5, 25000, null, false, true, '{"es":{"name":"Bronce","perk":"Logotipo en el coche y agradecimiento en redes."},"en":{"name":"Bronze","perk":"Logo on the car and a thank-you on social media."}}'),
  ('plata', '2027', 6, 50000, null, false, true, '{"es":{"name":"Plata","perk":"Mayor presencia en el coche y en el contenido digital."},"en":{"name":"Silver","perk":"Bigger presence on the car and in digital content."}}'),
  ('oro', '2027', 7, 100000, null, false, true, '{"es":{"name":"Oro","perk":"Presencia destacada e integración en el contenido."},"en":{"name":"Gold","perk":"Featured presence and integration in our content."}}'),
  ('platinum', '2027', 8, 250000, null, false, true, '{"es":{"name":"Platinum","perk":"Activaciones comerciales a medida."},"en":{"name":"Platinum","perk":"Tailored commercial activations."}}'),
  ('principal', '2027', 9, null, 500000, false, true, '{"es":{"name":"Patrocinador principal","perk":"Espacios preferentes y una campaña específica."},"en":{"name":"Main sponsor","perk":"Preferred spaces and a dedicated campaign."}}'),
  ('title', '2027', 10, null, null, false, true, '{"es":{"name":"Title Partner","perk":"Asociación principal con el proyecto. A medida."},"en":{"name":"Title Partner","perk":"Lead partnership with the project. Bespoke."}}')
on conflict (id) do nothing;

-- Audiencia: datos de Metricool facilitados por Andrés (TikTok a 3 de dic., resto a 4 de dic. de 2026)
insert into sp_metrics (platform, metric, value, measured_on, note) values
  ('instagram', 'followers', 20413, '2026-12-04', null),
  ('facebook',  'followers', 385,   '2026-12-04', null),
  ('youtube',   'followers', 9260,  '2026-12-04', 'suscriptores'),
  ('tiktok',    'followers', 4072,  '2026-12-03', null),
  ('instagram', 'views_day', 123176, '2026-12-04', 'pico de un día'),
  ('facebook',  'views_day', 213715, '2026-12-04', 'pico de un día')
on conflict (platform, metric, measured_on) do nothing;

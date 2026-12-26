-- Ranking del juego "Etapa del día": iniciales de 3 caracteres, como en las recreativas. Sin cuentas ni datos personales.
-- Se limpia solo: guarda 100 tiempos por etapa y borra los entrenamientos a la semana (en total, menos de 1 MB).
create table if not exists public.juego_tiempos (
  stage   text not null check (length(stage) between 1 and 24),
  player  uuid not null,                                  -- número al azar que genera el propio móvil
  name    text not null check (name ~ '^[A-Z0-9]{3}$'),
  tenths  integer not null check (tenths between 300 and 36000),
  at      timestamptz not null default now(),
  primary key (stage, player)
);
create index if not exists juego_tiempos_top on public.juego_tiempos (stage, tenths, at);
alter table public.juego_tiempos enable row level security;
revoke all on public.juego_tiempos from public, anon, authenticated;
grant select, insert, update, delete on public.juego_tiempos to service_role;

-- Guarda el tiempo si mejora el anterior de ese móvil y devuelve el puesto (null = fuera de los 100).
create or replace function public.juego_guardar(p_stage text, p_player uuid, p_name text, p_tenths integer)
returns integer language plpgsql security invoker set search_path = '' as $$
declare puesto integer;
begin
  insert into public.juego_tiempos as t (stage, player, name, tenths) values (p_stage, p_player, p_name, p_tenths)
  on conflict (stage, player) do update
    set name = excluded.name,
        at = case when excluded.tenths < t.tenths then pg_catalog.now() else t.at end,
        tenths = least(t.tenths, excluded.tenths);

  delete from public.juego_tiempos d using (
    select player from public.juego_tiempos where stage = p_stage order by tenths, at offset 100
  ) sobra where d.stage = p_stage and d.player = sobra.player;

  delete from public.juego_tiempos where (stage like 'e-%' or stage like 'prueba:%') and at < pg_catalog.now() - interval '8 days';

  select r.n into puesto from (
    select player, row_number() over (order by tenths, at) as n from public.juego_tiempos where stage = p_stage
  ) r where r.player = p_player;
  return puesto;
end $$;
revoke all on function public.juego_guardar(text, uuid, text, integer) from public, anon, authenticated;
grant execute on function public.juego_guardar(text, uuid, text, integer) to service_role;

create table if not exists public.company_database (
  id text primary key check (id = 'main'),
  data jsonb not null
);

alter table public.company_database enable row level security;

revoke all on public.company_database from anon, authenticated;
grant all on public.company_database to service_role;

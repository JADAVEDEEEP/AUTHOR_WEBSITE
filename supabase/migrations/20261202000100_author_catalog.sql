-- Back up the existing database before applying. No data is deleted.
create table if not exists public.kv_store_496a46c9 (key text primary key, value jsonb not null);
alter table public.kv_store_496a46c9 enable row level security;
revoke all on table public.kv_store_496a46c9 from anon, authenticated;
-- Edge functions use the service role, never exposed in a browser.
grant select, insert, update, delete on public.kv_store_496a46c9 to service_role;

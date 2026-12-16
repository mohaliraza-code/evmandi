-- New Supabase projects no longer grant table access to the API roles by default.
-- The app talks to the database only from the server, with the service_role key,
-- so that role (and only that role) gets access. anon/authenticated stay locked out.
grant usage on schema public to service_role;
grant select, insert, update, delete on public.listings to service_role;
grant select on public.public_listings, public.category_counts to service_role;
grant execute on function public.increment_views(uuid) to service_role;
alter default privileges in schema public grant select, insert, update, delete on tables to service_role;

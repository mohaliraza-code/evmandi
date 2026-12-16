-- Battery health: the seller's % and a "Verified by EV Mandi" flag the admin sets.
alter table public.listings add column if not exists battery_health smallint check (battery_health between 1 and 100);
alter table public.listings add column if not exists battery_verified boolean not null default false;

-- Views list their columns when created, so recreate them to pick up the new ones.
drop view if exists public.public_listings;
create view public.public_listings with (security_invoker = true) as
  select *, (featured_until is not null and featured_until > now()) as is_featured
  from public.listings where status = 'active';
grant select on public.public_listings to service_role;

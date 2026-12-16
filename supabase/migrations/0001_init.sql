-- EV Mandi: initial schema. Run once in Supabase (SQL Editor > paste > Run).

create extension if not exists pg_trgm;

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null check (category in ('e-bikes','e-scooty','e-cars','spare-parts')),
  title text not null check (char_length(title) between 5 and 90),
  brand text not null default '',
  model text not null default '',
  year int check (year between 2000 and 2100),
  condition text not null check (condition in ('new','used')),
  price int not null check (price > 0),
  city text not null,
  area text not null default '',
  battery_type text check (battery_type in ('lithium','lead-acid','graphene')),
  battery_capacity text not null default '',
  range_km int,
  top_speed int,
  motor_watts int,
  mileage_km int,
  description text not null default '',
  images text[] not null default '{}',
  seller_name text not null,
  seller_phone text not null check (seller_phone ~ '^03[0-9]{9}$'),
  seller_type text not null default 'individual' check (seller_type in ('individual','dealer')),
  status text not null default 'pending' check (status in ('pending','active','rejected','sold')),
  featured_days int check (featured_days in (7,15,30)),
  featured_until timestamptz,
  payment_status text not null default 'none' check (payment_status in ('none','awaiting','submitted','verified')),
  payment_ref text not null default '',
  payment_proof text not null default '',
  views int not null default 0,
  created_at timestamptz not null default now(),
  search_text text generated always as (lower(title || ' ' || brand || ' ' || model || ' ' || city || ' ' || description)) stored
);

create index if not exists listings_browse on public.listings (status, category, created_at desc);
create index if not exists listings_price on public.listings (category, price) where status = 'active';
create index if not exists listings_city on public.listings (city) where status = 'active';
create index if not exists listings_search on public.listings using gin (search_text gin_trgm_ops);

-- What the public site reads: live ads only, with a featured flag that expires by itself.
create or replace view public.public_listings with (security_invoker = true) as
  select *, (featured_until is not null and featured_until > now()) as is_featured
  from public.listings where status = 'active';

create or replace view public.category_counts with (security_invoker = true) as
  select category, count(*)::int as n from public.listings where status = 'active' group by category;

create or replace function public.increment_views(listing_id uuid) returns void
language sql security definer set search_path = public as $$
  update public.listings set views = views + 1 where id = listing_id and status = 'active';
$$;

-- Row level security: the website server uses the service role key, so the
-- public (anon) key can only ever read live ads.
alter table public.listings enable row level security;
drop policy if exists "read live ads" on public.listings;
create policy "read live ads" on public.listings for select to anon, authenticated using (status = 'active');

-- Storage: ad photos are public, payment screenshots are private.
insert into storage.buckets (id, name, public) values ('listing-photos', 'listing-photos', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('payment-proofs', 'payment-proofs', false) on conflict (id) do nothing;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null default auth.uid(),
  name text not null,
  producer text not null,
  zone text not null,
  origin text not null,
  price numeric not null,
  unit text not null,
  quantity integer not null,
  contact text not null,
  image text,
  updated text default 'Ahora',
  created_at timestamptz not null default now()
);

alter table public.products
add column if not exists user_id uuid references auth.users(id) on delete set null default auth.uid();

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'minorista',
  created_at timestamptz not null default now()
);

create table if not exists public.restaurants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  district text not null,
  cuisine text not null,
  address text not null,
  contact text not null,
  status text not null default 'Activo',
  image text,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.profiles enable row level security;
alter table public.restaurants enable row level security;

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    coalesce(new.raw_user_meta_data ->> 'role', 'minorista')
  )
  on conflict (id) do update
  set full_name = excluded.full_name,
      role = excluded.role;

  return new;
end;
$$;

drop trigger if exists create_profile_after_signup on auth.users;
create trigger create_profile_after_signup
after insert on auth.users
for each row execute function public.create_profile_for_new_user();

drop policy if exists "Public products are readable" on public.products;
create policy "Public products are readable"
on public.products for select
using (true);

drop policy if exists "Anyone can publish products" on public.products;
create policy "Anyone can publish products"
on public.products for insert
with check (true);

drop policy if exists "Product owners can delete products" on public.products;
create policy "Product owners can delete products"
on public.products for delete
to authenticated
using (auth.uid() = user_id or user_id is null);

drop policy if exists "Profiles are readable by owner" on public.profiles;
create policy "Profiles are readable by owner"
on public.profiles for select
to authenticated
using (auth.uid() = id);

drop policy if exists "Profiles are insertable by owner" on public.profiles;
create policy "Profiles are insertable by owner"
on public.profiles for insert
to authenticated
with check (auth.uid() = id);

drop policy if exists "Public restaurants are readable" on public.restaurants;
create policy "Public restaurants are readable"
on public.restaurants for select
using (true);

drop policy if exists "Anyone can register restaurants" on public.restaurants;
create policy "Anyone can register restaurants"
on public.restaurants for insert
with check (true);

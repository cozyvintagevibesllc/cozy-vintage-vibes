-- Cozy Vintage Vibes storefront product catalog
create table if not exists public.products (
  id text primary key,
  title text not null,
  price numeric(10,2) not null default 8.99,
  currency text not null default 'USD',
  category text not null,
  tags text,
  image text,
  images jsonb not null default '[]'::jsonb,
  etsy_url text,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.products enable row level security;

-- Storefront visitors may read active listings only. Writes remain private/admin-only.
drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products"
  on public.products for select
  to anon, authenticated
  using (active = true);

create index if not exists products_category_idx on public.products(category);
create index if not exists products_sort_order_idx on public.products(sort_order);

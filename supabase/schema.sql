-- Real Estate Udhampur — Supabase schema
-- Run this once in your Supabase project's SQL Editor (Dashboard → SQL
-- Editor → New query → paste this whole file → Run). Safe to re-run: the
-- `if not exists` / `on conflict` clauses mean running it twice won't
-- duplicate anything or error out.

create table if not exists projects (
  id text primary key,
  name text not null,
  description text default '',
  lat double precision not null,
  lng double precision not null,
  address text,
  image text,
  is_demo boolean default false,
  created_at timestamptz default now()
);

create table if not exists properties (
  id text primary key,
  project_id text references projects(id) on delete cascade,
  title text not null,
  size_category text not null check (size_category in ('under-5', '5-10', '10-plus')),
  size_label text default '',
  location text default '',
  status text not null check (status in ('Available', 'Reserved', 'Sold')),
  image text,
  lat double precision,
  lng double precision,
  address text,
  price text,
  is_demo boolean default false,
  created_at timestamptz default now()
);

alter table properties add column if not exists address text;

create index if not exists properties_project_id_idx on properties(project_id);

-- Row Level Security is enabled with NO policies defined, on purpose: the
-- app only ever talks to Supabase from the server using the service role
-- key (which bypasses RLS entirely), never directly from the browser. This
-- is defense-in-depth — if a different key were ever exposed to the
-- browser by mistake, it still couldn't read or write anything here.
alter table projects enable row level security;
alter table properties enable row level security;

-- Demo seed data — shows up on the site tagged "Demo" until you delete it
-- from /admin. Matches what shipped in the original JSON-file version, so
-- nothing changes visually by switching to Supabase.
insert into projects (id, name, description, lat, lng, address, image, is_demo)
values (
  'demo-project-1',
  'Real Estate Udhampur — Phase 1 (Demo)',
  'This is demo project data so you can see how projects and pins look on the site. Edit or delete it from /admin once you add your real project.',
  32.916,
  75.1419,
  'Udhampur, Jammu & Kashmir, India',
  '/images/vision-frame.jpg',
  true
)
on conflict (id) do nothing;

insert into properties (id, project_id, title, size_category, size_label, location, status, image, lat, lng, is_demo)
values
  ('demo-plot-1', 'demo-project-1', 'Plot A-12 (Demo)', '5-10', '7 Marla', 'Sector A, Udhampur', 'Available', '/images/hero-poster.jpg', 32.9145, 75.1405, true),
  ('demo-plot-2', 'demo-project-1', 'Plot B-04 (Demo)', 'under-5', '3 Marla', 'Sector B, Udhampur', 'Reserved', '/images/location-frame.jpg', 32.918, 75.1442, true),
  ('demo-plot-3', 'demo-project-1', 'Plot C-21 (Demo)', '10-plus', '12 Marla', 'Sector C, Udhampur', 'Available', '/images/vision-frame.jpg', 32.9125, 75.1455, true)
on conflict (id) do nothing;

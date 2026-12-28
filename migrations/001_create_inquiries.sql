create table if not exists inquiries (
  id uuid primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  property_interest text not null,
  home_type text not null,
  move_timeline text not null,
  mortgage_interest text not null,
  preferred_area text not null,
  notes text not null default ''
);

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);

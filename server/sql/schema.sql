create table if not exists kart_types (
  id text primary key,
  name text not null,
  icon text not null
);

create table if not exists karts (
  id serial primary key,
  title text not null,
  kart_type_id text not null references kart_types(id),
  price integer not null,
  max_speed text not null,
  min_age integer not null,
  description text not null,
  accent text not null,
  image_url text not null
);

create table if not exists bookings (
  id bigserial primary key,
  full_name text not null,
  phone text not null,
  comment text not null default '',
  start_time timestamptz not null,
  duration_minutes integer not null default 30,
  created_at timestamptz not null default now()
);

create table if not exists booking_items (
  id bigserial primary key,
  booking_id bigint not null references bookings(id) on delete cascade,
  kart_id integer not null references karts(id),
  qty integer not null,
  price integer not null
);

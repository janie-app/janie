-- ============ PROFILES ============
create table profiles (
  id uuid references auth.users(id) primary key,
  username text unique not null,
  display_name text,
  bio text,
  avatar_url text,
  collector_type text check (collector_type in ('amateur','professional','investor','dealer','gallery','museum')),
  is_public boolean default true,
  location text,
  created_at timestamptz default now()
);

-- ============ INTERESTS (user-facing tags) ============
create table interests (
  id uuid primary key default gen_random_uuid(),
  label text unique not null,
  category text
);

create table profile_interests (
  profile_id uuid references profiles(id) on delete cascade,
  interest_id uuid references interests(id) on delete cascade,
  primary key (profile_id, interest_id)
);

-- ============ ART CATEGORIES (fixed curated list) ============
create table art_categories (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  sort_order int
);

insert into art_categories (name, sort_order) values
  ('Contemporary', 1),
  ('Renaissance', 2),
  ('African', 3),
  ('Oceanic', 4),
  ('Latin American', 5),
  ('Modern', 6);

-- ============ ARTWORKS ============
create table artworks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id) on delete cascade,
  category_id uuid references art_categories(id),
  title text not null,
  artist text,
  date_created text,
  medium text,
  provenance text,
  acquisition_price numeric,
  estimated_value numeric,
  price_currency text default 'USD',
  price_visible boolean default true,
  description text,
  is_public boolean default true,
  created_at timestamptz default now()
);

create table artwork_tags (
  artwork_id uuid references artworks(id) on delete cascade,
  interest_id uuid references interests(id) on delete cascade,
  primary key (artwork_id, interest_id)
);

create table artwork_files (
  id uuid primary key default gen_random_uuid(),
  artwork_id uuid references artworks(id) on delete cascade,
  file_url text not null,
  file_type text check (file_type in ('image','document')),
  label text,
  uploaded_at timestamptz default now()
);

-- ============ SOCIAL GRAPH ============
create table follows (
  follower_id uuid references profiles(id) on delete cascade,
  followee_id uuid references profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (follower_id, followee_id)
);

-- ============ MESSAGING ============
create table conversations (
  id uuid primary key default gen_random_uuid(),
  type text check (type in ('direct','group')) default 'direct',
  name text,
  created_by uuid references profiles(id),
  created_at timestamptz default now()
);

create table conversation_participants (
  conversation_id uuid references conversations(id) on delete cascade,
  profile_id uuid references profiles(id) on delete cascade,
  status text check (status in ('pending','accepted','declined')) default 'pending',
  invited_by uuid references profiles(id),
  primary key (conversation_id, profile_id)
);

create table messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references conversations(id) on delete cascade,
  sender_id uuid references profiles(id),
  content text,
  created_at timestamptz default now()
);

-- ============ ORGANIZATIONS & EVENTS (monetization layer) ============
create table organizations (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id),
  org_type text check (org_type in ('dealer','gallery','museum','cultural_org')),
  verified boolean default false,
  website text
);

create table events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  title text,
  description text,
  start_date timestamptz,
  end_date timestamptz,
  location text,
  is_public boolean default true
);

create table event_tags (
  event_id uuid references events(id) on delete cascade,
  interest_id uuid references interests(id) on delete cascade,
  primary key (event_id, interest_id)
);

-- Seed interests for onboarding
insert into interests (label, category) values
  ('Contemporary Art', 'Movement'),
  ('Impressionism', 'Movement'),
  ('Abstract Expressionism', 'Movement'),
  ('Photography', 'Medium'),
  ('Sculpture', 'Medium'),
  ('Printmaking', 'Medium'),
  ('African Art', 'Region'),
  ('Latin American Art', 'Region'),
  ('Asian Art', 'Region'),
  ('Emerging Artists', 'Focus'),
  ('Blue-Chip', 'Focus'),
  ('Street Art', 'Movement');

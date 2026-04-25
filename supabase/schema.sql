-- Gewest Foefel scoreboard schema
-- Run this in Supabase SQL editor.

create extension if not exists "pgcrypto";

create table if not exists chiros (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists awards (
  id uuid primary key default gen_random_uuid(),
  chiro_id uuid not null references chiros(id) on delete cascade,
  task text not null,
  points integer not null,
  note text,
  created_at timestamptz not null default now()
);

create index if not exists awards_chiro_id_created_at_idx
  on awards (chiro_id, created_at desc);

create index if not exists awards_created_at_idx
  on awards (created_at desc);

-- Aggregated leaderboard view: every chiro listed, even with zero awards.
create or replace view chiro_scores as
select
  c.id,
  c.name,
  c.image_url,
  c.created_at,
  coalesce(sum(a.points), 0)::int as total_points,
  count(a.id)::int as award_count
from chiros c
left join awards a on a.chiro_id = c.id
group by c.id;

-- Row level security: leaderboard data is public read-only.
-- All writes go through the Next.js server using the secret key,
-- which bypasses RLS, so we do not need write policies.
alter table chiros enable row level security;
alter table awards enable row level security;

drop policy if exists "chiros are public" on chiros;
create policy "chiros are public" on chiros for select using (true);

drop policy if exists "awards are public" on awards;
create policy "awards are public" on awards for select using (true);

-- ---------------------------------------------------------------------------
-- Storage bucket for chiro pictures.
-- Run this once via the Supabase dashboard OR via the SQL below.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('chiros', 'chiros', true)
on conflict (id) do nothing;

-- Public read on the chiros bucket (uploads are server-only via secret key).
drop policy if exists "chiro images are public" on storage.objects;
create policy "chiro images are public"
  on storage.objects for select
  using (bucket_id = 'chiros');

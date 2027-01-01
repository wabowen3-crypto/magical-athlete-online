# Online multiplayer setup — Supabase

Online rooms are not active in this source yet. Supabase must be configured before room creation, join codes, remote drafting, and synchronized turns can work.

## Create the project
1. Create a project at https://supabase.com/dashboard.
2. In Project Settings → API, copy the Project URL and anon/public key.
3. In the project SQL Editor, run the SQL below.
4. Add the values as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the hosting provider's environment settings (and in a local `.env` for development). Never use a service-role key in browser code.

## Initial room schema
```sql
create table if not exists public.game_rooms (
  id uuid primary key default gen_random_uuid(),
  room_code text not null unique,
  host_id uuid not null,
  status text not null default 'lobby' check (status in ('lobby','drafting','racing','finished')),
  game_state jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.game_players (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.game_rooms(id) on delete cascade,
  player_key text not null,
  display_name text not null,
  racer_id text,
  is_ready boolean not null default false,
  joined_at timestamptz not null default now(),
  unique(room_id, player_key)
);

alter table public.game_rooms enable row level security;
alter table public.game_players enable row level security;

-- Prototype policies: permit anonymous room discovery/joining. Replace with
-- authenticated, membership-scoped policies before a public production launch.
create policy "prototype read rooms" on public.game_rooms for select to anon using (true);
create policy "prototype create rooms" on public.game_rooms for insert to anon with check (true);
create policy "prototype update rooms" on public.game_rooms for update to anon using (true) with check (true);
create policy "prototype read players" on public.game_players for select to anon using (true);
create policy "prototype join players" on public.game_players for insert to anon with check (true);
create policy "prototype update players" on public.game_players for update to anon using (true) with check (true);

alter publication supabase_realtime add table public.game_rooms;
alter publication supabase_realtime add table public.game_players;
```

These permissive policies are only for a private prototype test. They are not suitable for a public game because users could read or modify other rooms. The production implementation should use authenticated membership and server-validated actions so clients cannot forge dice rolls, positions, or ability outcomes.

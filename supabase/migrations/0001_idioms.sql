-- Idioms submitted by users + admin moderation, enforced with RLS.
-- Non-destructive: only CREATE ... IF NOT EXISTS; never drops existing data.

create extension if not exists pgcrypto;

-- Admins are kept in a separate table with no write policies, so users can
-- never make themselves admin. Manage it only from the Supabase SQL Editor /
-- dashboard (service role).
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

create table if not exists public.idioms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  idiom text not null check (length(btrim(idiom)) between 1 and 200),
  persian_meaning text not null check (length(btrim(persian_meaning)) between 1 and 1000),
  example text not null check (length(btrim(example)) between 1 and 2000),
  category text not null default 'daily-life'
    check (category in ('daily-life', 'business', 'lovely', 'travel', 'phrasal-verbs')),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idioms_status_idx on public.idioms (status);
create index if not exists idioms_owner_idx on public.idioms (owner_id);

alter table public.idioms enable row level security;

-- SELECT: public sees approved; users also see all their own rows; admins see all.
drop policy if exists "idioms_select_public_approved" on public.idioms;
create policy "idioms_select_public_approved" on public.idioms
  for select to anon, authenticated
  using (status = 'approved');

drop policy if exists "idioms_select_own" on public.idioms;
create policy "idioms_select_own" on public.idioms
  for select to authenticated
  using (owner_id = auth.uid());

drop policy if exists "idioms_select_admin" on public.idioms;
create policy "idioms_select_admin" on public.idioms
  for select to authenticated
  using (public.is_admin());

-- INSERT: a user may only insert their own row with status = pending.
drop policy if exists "idioms_insert_own_pending" on public.idioms;
create policy "idioms_insert_own_pending" on public.idioms
  for insert to authenticated
  with check (owner_id = auth.uid() and status = 'pending');

-- UPDATE (owner): own rows only while not approved; the new row must stay
-- owned by the user and pending (editing a rejected row re-queues it).
drop policy if exists "idioms_update_own_unapproved" on public.idioms;
create policy "idioms_update_own_unapproved" on public.idioms
  for update to authenticated
  using (owner_id = auth.uid() and status <> 'approved')
  with check (owner_id = auth.uid() and status = 'pending');

-- UPDATE (admin): admins can approve/reject/change any row.
drop policy if exists "idioms_update_admin" on public.idioms;
create policy "idioms_update_admin" on public.idioms
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- DELETE: own rows only while not approved, or admin.
drop policy if exists "idioms_delete_own_unapproved" on public.idioms;
create policy "idioms_delete_own_unapproved" on public.idioms
  for delete to authenticated
  using (owner_id = auth.uid() and status <> 'approved');

drop policy if exists "idioms_delete_admin" on public.idioms;
create policy "idioms_delete_admin" on public.idioms
  for delete to authenticated
  using (public.is_admin());

-- BEFORE UPDATE trigger: RLS policies cannot compare OLD and NEW, so this
-- enforces immutability of owner_id/status for normal users. It still allows
-- admins and dashboard / SQL Editor changes (auth.uid() is null there).
-- Editing a rejected idiom sets its status back to pending.
create or replace function public.idioms_guard_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null or public.is_admin() then
    new.updated_at := now();
    return new;
  end if;

  if new.owner_id is distinct from old.owner_id then
    raise exception 'owner_id cannot be changed' using errcode = '42501';
  end if;

  if old.status = 'rejected' then
    -- Re-submitting a rejected idiom puts it back in the moderation queue.
    new.status := 'pending';
  elsif new.status is distinct from old.status then
    raise exception 'status can only be changed by an admin' using errcode = '42501';
  end if;

  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists idioms_guard_update on public.idioms;
create trigger idioms_guard_update
  before update on public.idioms
  for each row execute function public.idioms_guard_update();

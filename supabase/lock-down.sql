-- Lock the site to one owner, and keep the AI limits in the database.
-- Applied to the live database on 2026-12-03 (migration lock_down_single_site_owner).
--
-- It only adds things: two small tables, two functions and extra rules that narrow who may write.
-- No existing data or rule is changed. To undo, see the end of this file.

begin;

-- 1. Who owns this site: the oldest account that has a named profile.
create table if not exists public.site_owner (
  only_row boolean primary key default true check (only_row),
  user_id uuid not null references auth.users(id) on delete cascade
);
-- No policies: the website's keys cannot read or change this table.
alter table public.site_owner enable row level security;

insert into public.site_owner (user_id)
select p.user_id
from public.owner_profiles p
join auth.users u on u.id = p.user_id
where p.name <> ''
order by u.created_at
limit 1
on conflict (only_row) do nothing;

do $$ begin
  if not exists (select 1 from public.site_owner) then
    raise exception 'No named profile found, so nothing was changed.';
  end if;
end $$;

create or replace function public.is_site_owner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.site_owner where user_id = (select auth.uid()))
$$;

-- 2. "Restrictive" rules apply on top of the existing ones: other signed-in accounts can no longer write.
do $$
declare t text;
begin
  foreach t in array array['owner_profiles', 'projects', 'experiences', 'stories', 'story_series', 'media', 'social_links'] loop
    execute format('drop policy if exists "Site owner only: add" on public.%I', t);
    execute format('drop policy if exists "Site owner only: change" on public.%I', t);
    execute format('drop policy if exists "Site owner only: remove" on public.%I', t);
    execute format('create policy "Site owner only: add" on public.%I as restrictive for insert to authenticated with check (public.is_site_owner())', t);
    execute format('create policy "Site owner only: change" on public.%I as restrictive for update to authenticated using (public.is_site_owner()) with check (public.is_site_owner())', t);
    execute format('create policy "Site owner only: remove" on public.%I as restrictive for delete to authenticated using (public.is_site_owner())', t);
  end loop;
end $$;

-- 3. Uploaded files: only the owner may add, replace or delete. Everyone may still view them.
drop policy if exists "Site owner only: add files" on storage.objects;
drop policy if exists "Site owner only: change files" on storage.objects;
drop policy if exists "Site owner only: remove files" on storage.objects;
create policy "Site owner only: add files" on storage.objects as restrictive for insert to authenticated
  with check (bucket_id <> 'portfolio-media' or public.is_site_owner());
create policy "Site owner only: change files" on storage.objects as restrictive for update to authenticated
  using (bucket_id <> 'portfolio-media' or public.is_site_owner())
  with check (bucket_id <> 'portfolio-media' or public.is_site_owner());
create policy "Site owner only: remove files" on storage.objects as restrictive for delete to authenticated
  using (bucket_id <> 'portfolio-media' or public.is_site_owner());

-- 4. Counting for the AI limits. Only the website's server may call this.
create table if not exists public.rate_limits (
  slot_key text primary key,
  window_start timestamptz not null,
  hits integer not null
);
alter table public.rate_limits enable row level security;

create or replace function public.take_rate_slot(p_key text, p_max integer, p_window integer) returns boolean
language plpgsql security definer set search_path = '' as $$
declare used integer;
begin
  delete from public.rate_limits where window_start < now() - interval '2 days';
  insert into public.rate_limits as r (slot_key, window_start, hits) values (p_key, now(), 1)
  on conflict (slot_key) do update set
    window_start = case when r.window_start < now() - make_interval(secs => p_window) then now() else r.window_start end,
    hits         = case when r.window_start < now() - make_interval(secs => p_window) then 1 else r.hits + 1 end
  returning r.hits into used;
  return used <= p_max;
end $$;

revoke execute on function public.take_rate_slot(text, integer, integer) from public, anon, authenticated;
grant execute on function public.take_rate_slot(text, integer, integer) to service_role;

commit;

-- To undo:
--   do $$ declare p record; begin
--     for p in select schemaname, tablename, policyname from pg_policies where policyname like 'Site owner only:%' loop
--       execute format('drop policy %I on %I.%I', p.policyname, p.schemaname, p.tablename);
--     end loop;
--   end $$;
--   drop function public.is_site_owner();
--   drop function public.take_rate_slot(text, integer, integer);
--   drop table public.site_owner, public.rate_limits;

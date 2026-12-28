-- Staff roles need a confirmed account owner, the database marks answers itself, and daily caps count arrival time.
-- Safe to run again; run it in the Supabase SQL Editor. (Running the whole of schema.sql does the same.)

-- ============================================================ unproven accounts and self-reported scores (safe to run again)
-- 1. Who really owns an account. self_signup is true for an account somebody registered on their own: nobody has checked that the address is theirs.
-- Such an account can never be given a staff role until an admin says they have checked (confirm_account_owner), whichever way the role is saved.
do $$ begin
  if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'profiles' and column_name = 'self_signup') then
    alter table public.profiles add column self_signup boolean not null default false;
    update public.profiles p set self_signup = true from auth.users u      -- existing member accounts that the member-admin function did not make
      where u.id = p.id and p.role = 'member' and coalesce(u.raw_app_meta_data ->> 'invited', '') <> 'true';
  end if;
end $$;

-- Runs as the caller: the app and the member-admin function are checked; the SQL Editor (the project owner) is not, so the first admin can always be made.
create or replace function public.staff_role_guard() returns trigger
  language plpgsql security invoker set search_path = public as
$$
begin
  if new.role <> 'member' and current_user in ('authenticated', 'service_role')
     and exists (select 1 from public.profiles where lower(email) = new.email and self_signup) then
    raise exception 'This account was registered by the person themselves. Confirm that they own the address before giving it a staff role.';
  end if;
  return new;
end $$;
drop trigger if exists staff_role_guard on public.allowed_emails;
create trigger staff_role_guard before insert or update on public.allowed_emails for each row execute function public.staff_role_guard();

create or replace function public.confirm_account_owner(p_email text) returns void
  language plpgsql security definer set search_path = public as
$$
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  update public.profiles set self_signup = false where lower(email) = lower(trim(p_email));
end $$;
revoke execute on function public.confirm_account_owner(text), public.staff_role_guard() from public, anon;
grant execute on function public.confirm_account_owner(text) to authenticated;

-- 2. The database marks each answer itself. What the browser says about right or wrong is ignored: only the choice counts, and no choice is never right.
create or replace function public.grade_guard() returns trigger
  language plpgsql security definer set search_path = public as
$$
begin
  if auth.uid() is null then return new; end if;                           -- the upload tool and the SQL Editor
  new.ok := coalesce((select q.answer = new.chosen from public.questions q where q.id = new.question_id), false);
  return new;
end $$;
drop trigger if exists grade_guard on public.attempts;
create trigger grade_guard before insert on public.attempts for each row execute function public.grade_guard();
drop trigger if exists grade_guard on public.skill_attempts;
create trigger grade_guard before insert on public.skill_attempts for each row execute function public.grade_guard();

-- 3. The daily caps count when the database received a row, not the time the browser put on it (offline answers arrive with an earlier time, so that
-- time cannot be trusted for this). Rows from before this change have no received_at and are not counted.
alter table public.attempts       add column if not exists received_at timestamptz;
alter table public.skill_attempts add column if not exists received_at timestamptz;
alter table public.tests          add column if not exists received_at timestamptz;
create index if not exists attempts_received_idx       on public.attempts (user_id, received_at);
create index if not exists skill_attempts_received_idx on public.skill_attempts (user_id, received_at);
create index if not exists tests_received_idx          on public.tests (user_id, received_at);
create or replace function public.volume_guard() returns trigger
  language plpgsql security definer set search_path = public as
$$
declare n int;
begin
  if tg_op = 'UPDATE' then new.received_at := old.received_at; return new; end if;      -- saving a test again keeps its first time
  new.received_at := now();
  if auth.uid() is null then return new; end if;
  if tg_table_name = 'attempts' then
    select count(*) into n from public.attempts where user_id = auth.uid() and received_at > now() - interval '24 hours';
    if n >= 4000 then raise exception 'too many answers today'; end if;
  elsif tg_table_name = 'skill_attempts' then
    select count(*) into n from public.skill_attempts where user_id = auth.uid() and received_at > now() - interval '24 hours';
    if n >= 4000 then raise exception 'too many answers today'; end if;
  elsif tg_table_name = 'tests' then
    select count(*) into n from public.tests where user_id = auth.uid() and received_at > now() - interval '24 hours';
    if n >= 300 then raise exception 'too many tests today'; end if;
  end if;
  return new;
end $$;
drop trigger if exists volume_guard on public.tests;
create trigger volume_guard before insert or update on public.tests for each row execute function public.volume_guard();

-- 4. A new account remembers whether its owner registered it themselves
create or replace function public.handle_new_user() returns trigger
  language plpgsql security definer set search_path = public as
$$
declare
  a public.allowed_emails;
  invited boolean := coalesce(new.raw_app_meta_data ->> 'invited', '') = 'true';
  want text := new.raw_user_meta_data ->> 'program_id';      -- a self sign-up may ASK for a program; faculty must approve it
  pid text;
  listed boolean;
  staff_wait boolean;
begin
  select * into a from public.allowed_emails where email = lower(new.email);
  listed := found;                                             -- FOUND is reset by every SELECT, so keep this one
  select id into pid from public.programs where id = want and active;
  if listed and invited then
    insert into public.profiles (id, email, display_name, active, role, plan, pro_until, program_id, program_status)
      values (new.id, lower(new.email), a.full_name, true, a.role, a.plan, case when a.plan = 'pro' then a.pro_until end, a.program_id, case when a.program_id is null then null else 'approved' end);
  elsif public.signup_open() and not invited then
    if not listed then insert into public.allowed_emails (email, role, plan, note) values (lower(new.email), 'member', 'free', 'self sign-up'); end if;
    insert into public.profiles (id, email, active, role, plan, program_id, program_status, self_signup)
      values (new.id, lower(new.email), true, 'member', 'free', pid, case when pid is null then null else 'pending' end, true);
  else
    -- Sign-up is closed, but Supabase may still accept registrations. An account the member-admin function did not make never starts with a staff role
    -- once there is an admin to confirm who owns it: it comes in as a free member, and saving the role again in Admin asks for that confirmation.
    staff_wait := listed and not invited and a.role <> 'member' and exists (select 1 from public.profiles where role = 'admin' and active);
    if staff_wait then a.role := 'member'; a.plan := 'free'; a.program_id := null; end if;
    insert into public.profiles (id, email, display_name, active, role, plan, pro_until, program_id, program_status, self_signup)
      values (new.id, lower(new.email), a.full_name, a.email is not null, coalesce(a.role, 'member'), coalesce(a.plan, 'free'), case when a.plan = 'pro' then a.pro_until end, a.program_id, case when a.program_id is null then null else 'approved' end, not invited and coalesce(a.role, 'member') = 'member');
  end if;
  return new;
end $$;

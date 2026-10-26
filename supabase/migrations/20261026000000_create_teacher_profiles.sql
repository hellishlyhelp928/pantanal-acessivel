-- Teacher-only profile data. Child accounts and child progress are not stored here.
create table if not exists public.teacher_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Professor(a)',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint teacher_profiles_display_name_length
    check (char_length(trim(display_name)) between 2 and 120)
);

comment on table public.teacher_profiles is
  'Minimal teacher profile linked to Supabase Auth. No child, classroom, or progress data.';
comment on column public.teacher_profiles.display_name is
  'Name entered by the teacher; never use this field as an authorization role.';

alter table public.teacher_profiles enable row level security;

revoke all on table public.teacher_profiles from anon, authenticated;
grant select on public.teacher_profiles to authenticated;
grant update (display_name) on public.teacher_profiles to authenticated;

create policy "Teachers can read their own profile"
  on public.teacher_profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Teachers can update their own profile"
  on public.teacher_profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create or replace function public.set_teacher_profile_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger teacher_profiles_set_updated_at
  before update on public.teacher_profiles
  for each row execute function public.set_teacher_profile_updated_at();

create or replace function public.create_teacher_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  requested_name text;
begin
  requested_name := nullif(trim(new.raw_user_meta_data ->> 'display_name'), '');
  insert into public.teacher_profiles (id, display_name)
  values (new.id, coalesce(requested_name, 'Professor(a)'));
  return new;
end;
$$;

revoke execute on function public.create_teacher_profile_for_new_user() from public, anon, authenticated;

create trigger on_auth_user_created_teacher_profile
  after insert on auth.users
  for each row execute function public.create_teacher_profile_for_new_user();

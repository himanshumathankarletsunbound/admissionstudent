create table if not exists public.summer_program_admissions (
  id uuid primary key default gen_random_uuid(),
  student_name text not null check (char_length(trim(student_name)) >= 2),
  country text not null,
  grade text not null,
  summer_program text not null,
  summer_program_country text not null,
  attendance_type text not null check (attendance_type in ('Resident', 'Online')),
  created_at timestamptz not null default now()
);

alter table public.summer_program_admissions enable row level security;

create policy "Approved admins can view summer program admissions"
on public.summer_program_admissions for select to authenticated
using (public.is_approved_admin());

create policy "Approved admins can add summer program admissions"
on public.summer_program_admissions for insert to authenticated
with check (public.is_approved_admin());

create policy "Approved admins can update summer program admissions"
on public.summer_program_admissions for update to authenticated
using (public.is_approved_admin())
with check (public.is_approved_admin());

create policy "Approved admins can delete summer program admissions"
on public.summer_program_admissions for delete to authenticated
using (public.is_approved_admin());

create or replace function public.get_public_summer_program_admissions()
returns table (id uuid, student_name text, country text, grade text, summer_program text, summer_program_country text, attendance_type text, created_at timestamptz)
language sql stable security definer set search_path = public
as $$
  select a.id,
    (select string_agg(upper(left(word, 1)) || repeat('*', greatest(char_length(word) - 1, 3)), ' ' order by position)
       from regexp_split_to_table(trim(a.student_name), '\s+') with ordinality as w(word, position)) as student_name,
    a.country, a.grade, a.summer_program, a.summer_program_country, a.attendance_type, a.created_at
  from public.summer_program_admissions a
  order by a.created_at desc;
$$;

grant execute on function public.get_public_summer_program_admissions() to anon, authenticated;

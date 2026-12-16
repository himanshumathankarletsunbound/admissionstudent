create table if not exists public.competition_admissions (
  id uuid primary key default gen_random_uuid(),
  student_name text not null check (char_length(trim(student_name)) >= 2),
  country text not null,
  grade text not null,
  competition text not null,
  competition_country text not null,
  result_award text not null,
  created_at timestamptz not null default now()
);

alter table public.competition_admissions enable row level security;

create policy "Approved admins can view competition admissions"
on public.competition_admissions for select to authenticated
using (public.is_approved_admin());

create policy "Approved admins can add competition admissions"
on public.competition_admissions for insert to authenticated
with check (public.is_approved_admin());

create policy "Approved admins can update competition admissions"
on public.competition_admissions for update to authenticated
using (public.is_approved_admin())
with check (public.is_approved_admin());

create policy "Approved admins can delete competition admissions"
on public.competition_admissions for delete to authenticated
using (public.is_approved_admin());

create or replace function public.get_public_competition_admissions()
returns table (id uuid, student_name text, country text, grade text, competition text, competition_country text, result_award text, created_at timestamptz)
language sql stable security definer set search_path = public
as $$
  select a.id,
    (select string_agg(upper(left(word, 1)) || repeat('*', greatest(char_length(word) - 1, 3)), ' ' order by position)
       from regexp_split_to_table(trim(a.student_name), '\s+') with ordinality as w(word, position)) as student_name,
    a.country, a.grade, a.competition, a.competition_country, a.result_award, a.created_at
  from public.competition_admissions a
  order by a.created_at desc;
$$;

grant execute on function public.get_public_competition_admissions() to anon, authenticated;

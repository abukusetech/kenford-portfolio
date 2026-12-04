-- Kenford Abukuse portfolio project manager
create extension if not exists pgcrypto;

create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'WEB / SOFTWARE',
  description text not null default '',
  thumbnail_url text not null default '',
  project_url text not null default '',
  alt_text text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.portfolio_projects enable row level security;

drop policy if exists "Portfolio projects are publicly readable" on public.portfolio_projects;
create policy "Portfolio projects are publicly readable"
on public.portfolio_projects for select
to anon, authenticated
using (true);

drop policy if exists "Portfolio admin can insert projects" on public.portfolio_projects;
create policy "Portfolio admin can insert projects"
on public.portfolio_projects for insert
to authenticated
with check ((auth.jwt() ->> 'email') = 'abukusekenford@gmail.com');

drop policy if exists "Portfolio admin can update projects" on public.portfolio_projects;
create policy "Portfolio admin can update projects"
on public.portfolio_projects for update
to authenticated
using ((auth.jwt() ->> 'email') = 'abukusekenford@gmail.com')
with check ((auth.jwt() ->> 'email') = 'abukusekenford@gmail.com');

drop policy if exists "Portfolio admin can delete projects" on public.portfolio_projects;
create policy "Portfolio admin can delete projects"
on public.portfolio_projects for delete
to authenticated
using ((auth.jwt() ->> 'email') = 'abukusekenford@gmail.com');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-thumbnails', 'project-thumbnails', true, 10485760, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 10485760, allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "Project thumbnails are public" on storage.objects;
create policy "Project thumbnails are public"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'project-thumbnails');

drop policy if exists "Portfolio admin uploads thumbnails" on storage.objects;
create policy "Portfolio admin uploads thumbnails"
on storage.objects for insert
to authenticated
with check (bucket_id = 'project-thumbnails' and (auth.jwt() ->> 'email') = 'abukusekenford@gmail.com');

drop policy if exists "Portfolio admin deletes thumbnails" on storage.objects;
create policy "Portfolio admin deletes thumbnails"
on storage.objects for delete
to authenticated
using (bucket_id = 'project-thumbnails' and (auth.jwt() ->> 'email') = 'abukusekenford@gmail.com');

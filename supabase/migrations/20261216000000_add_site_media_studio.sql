-- Admin Media Studio: images and manufacturing videos for the tape-only website.
-- Run this migration in the correct Gunavathi Devi Supabase project.

create table if not exists public.site_media (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  category text not null check (category in ('Name Rope','Name Tape','Plain Tape')),
  media_type text not null check (media_type in ('image','video')),
  storage_path text not null unique,
  public_url text not null,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists site_media_published_created_idx
  on public.site_media (published, created_at desc);

alter table public.site_media enable row level security;

drop policy if exists "Published site media is publicly readable" on public.site_media;
create policy "Published site media is publicly readable"
  on public.site_media for select to anon, authenticated
  using (published = true);

drop policy if exists "Signed-in owners can read all site media" on public.site_media;
create policy "Signed-in owners can read all site media"
  on public.site_media for select to authenticated
  using (true);

drop policy if exists "Signed-in owners can add site media" on public.site_media;
create policy "Signed-in owners can add site media"
  on public.site_media for insert to authenticated
  with check (true);

drop policy if exists "Signed-in owners can update site media" on public.site_media;
create policy "Signed-in owners can update site media"
  on public.site_media for update to authenticated
  using (true) with check (true);

drop policy if exists "Signed-in owners can delete site media" on public.site_media;
create policy "Signed-in owners can delete site media"
  on public.site_media for delete to authenticated
  using (true);

-- Public bucket is required for website playback. Writes remain authenticated-only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-media',
  'site-media',
  true,
  52428800,
  array['image/jpeg','image/png','image/webp','image/avif','video/mp4','video/webm','video/quicktime']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Site media files are publicly readable" on storage.objects;
create policy "Site media files are publicly readable"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'site-media');

drop policy if exists "Signed-in owners can upload site media" on storage.objects;
create policy "Signed-in owners can upload site media"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'site-media');

drop policy if exists "Signed-in owners can update site media files" on storage.objects;
create policy "Signed-in owners can update site media files"
  on storage.objects for update to authenticated
  using (bucket_id = 'site-media') with check (bucket_id = 'site-media');

drop policy if exists "Signed-in owners can delete site media files" on storage.objects;
create policy "Signed-in owners can delete site media files"
  on storage.objects for delete to authenticated
  using (bucket_id = 'site-media');

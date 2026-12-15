-- Admin-only image uploads to the public "author" bucket (covers, author photo).
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.kv_store_496a46c9
    where key = 'user:' || auth.uid()::text
      and value->>'role' = 'admin'
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

update storage.buckets
set file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif']
where id = 'author';

drop policy if exists "author admin insert" on storage.objects;
drop policy if exists "author admin update" on storage.objects;
drop policy if exists "author admin delete" on storage.objects;

create policy "author admin insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'author' and public.is_admin());

create policy "author admin update" on storage.objects
  for update to authenticated
  using (bucket_id = 'author' and public.is_admin())
  with check (bucket_id = 'author' and public.is_admin());

create policy "author admin delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'author' and public.is_admin());

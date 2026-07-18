-- Storage buckets (create via CLI: supabase storage buckets create ...)
-- artwork-images (public)
-- artwork-documents (private)

-- Only the owner can access uploaded documents, even on public artworks
-- (assumes upload path: {owner_id}/{artwork_id}/filename)
create policy "owners access their own documents"
on storage.objects for select
using (
  bucket_id = 'artwork-documents'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "owners upload their own documents"
on storage.objects for insert
with check (
  bucket_id = 'artwork-documents'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "owners upload artwork images"
on storage.objects for insert
with check (
  bucket_id = 'artwork-images'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "artwork images are publicly readable"
on storage.objects for select
using (bucket_id = 'artwork-images');

-- World's Fair transcript inventory.
-- Run with Supabase execute_sql on project wkythqbofmckbuoothhn.
-- created_at is the upload time, not the talk's publication time.
-- This query returns names and sizes. It does not return the file text.
select
  regexp_replace(name, '^ai-dot-engineer/(.+)\.txt$', '\1') as video_id,
  name as object,
  created_at as uploaded_at,
  (metadata->>'size')::int as bytes
from storage.objects
where bucket_id = 'ai-engineer-transcripts'
  and name like 'ai-dot-engineer/%.txt'
order by created_at desc, name;

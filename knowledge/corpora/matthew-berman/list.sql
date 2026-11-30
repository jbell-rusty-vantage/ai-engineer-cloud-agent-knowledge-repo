-- List Matthew Berman transcript objects. Run with the Supabase connector
-- execute_sql on project wkythqbofmckbuoothhn. This returns names and sizes,
-- not the file text. stored time is the upload time, not the video date.
select
  regexp_replace(name, '^matthew-berman/(.+)\.txt$', '\1') as video_id,
  name as object,
  created_at as stored_at,
  (metadata->>'size')::int as bytes
from storage.objects
where bucket_id = 'matthew-berman-transcripts'
  and name like 'matthew-berman/%.txt'
order by name;

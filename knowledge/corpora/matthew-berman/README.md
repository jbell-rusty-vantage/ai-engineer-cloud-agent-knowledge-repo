# Matthew Berman transcripts

Private plain-text transcripts for one YouTube channel. This directory records the object inventory. It does not contain transcript text.

| | |
| --- | --- |
| Project | `supabase-blue-ocean` (`wkythqbofmckbuoothhn`) |
| Bucket | `matthew-berman-transcripts` (private) |
| Object | `matthew-berman/<video-id>.txt` |
| Inventory | [`index.jsonl`](index.jsonl) |
| Connector query | [`list.sql`](list.sql) |

`index.jsonl` was read through the Supabase connector on 2026-11-30: 1,095 files, 18,308,402 bytes. `stored_at` is when the object was uploaded, all on 2026-09-02. It is not the video publication date.

## How to read the list in this environment

This cloud environment has no `AIENG_DB_URL` or `AIENG_DB_SECRET_KEY`, and those values are not added as environment secrets. Use the Supabase connector.

Call `execute_sql` with project id `wkythqbofmckbuoothhn` and the statement in `list.sql`. That query reads `storage.objects`. It returns the video id, object path, upload time, and byte size.

The connector has no storage download tool. `storage.objects` does not contain the file body. The bucket policy `matthew_berman_transcripts_select_authenticated` allows the `authenticated` role only. The project's publishable key is the `anon` role, and a list with that key returns no objects. Do not widen that policy to `anon`: the publishable key is public, so the transcripts would become public.

## Optional download when storage keys exist

`npm run transcripts:matthew-berman` still downloads into `artifacts/runs/` when `AIENG_DB_URL` and `AIENG_DB_SECRET_KEY` are present. It refuses any other output path. Do not commit the downloaded text. This environment does not have those keys, so that command cannot retrieve the files here.

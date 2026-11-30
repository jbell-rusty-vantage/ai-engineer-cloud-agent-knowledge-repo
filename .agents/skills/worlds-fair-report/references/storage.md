# Storage

Read private objects with `npm run storage:context`. The command uses `AIENG_DB_URL` and `AIENG_DB_SECRET_KEY`. It does not open Postgres and it does not accept `AIENG_DB_ADMIN_DSN`.

Never print the URL, the key, object bytes, or transcript text. Writes from `get` and from `--output` stay inside `artifacts/`. Do not commit those files.

## Commands

List bucket names and the public flag. Confirm `ai-engineer-transcripts` exists and `public` is false:

```bash
npm run storage:context -- buckets
```

Choose the video. `--catalog` is the Drive `catalog.md` saved in the run directory. `--ledger` is `knowledge/ledger/videos.jsonl`.

```bash
npm run storage:context -- queue \
  --catalog=artifacts/runs/<uuid>/catalog.md \
  --ledger=knowledge/ledger/videos.jsonl \
  --output=artifacts/runs/<uuid>/queue.json
```

Download one transcript:

```bash
npm run storage:context -- get \
  --bucket=ai-engineer-transcripts \
  --object=ai-dot-engineer/<video-id>.txt \
  --output=artifacts/runs/<uuid>/inputs/transcript.txt
```

List metadata for a prefix. This does not download bytes:

```bash
npm run storage:context -- list \
  --bucket=ai-engineer-transcripts \
  --prefix=ai-dot-engineer \
  --order=created_at \
  --direction=desc \
  --limit=20
```

## Buckets

| Bucket | Session use |
| --- | --- |
| `ai-engineer-transcripts` | Transcripts at `ai-dot-engineer/<video-id>.txt`. Download the one selected object. |
| `research-reports` | Small stored research set. Download one named object only when the report cites it. |
| `ai-engineer-cloud-bucket` | Mission scratch. Cite `project`, `bucket`, and `object`. Do not treat it as the transcript corpus. |
| `research-ingestion-intents` | Intent archive. A list requires `--prefix`. Do not download the archive into the run. |

`matthew-berman-transcripts` is a different corpus. World's Fair `queue` rejects it. `list` and `get` accept it only for `matthew-berman/<video-id>.txt`, and `berman-next` is the other session's selector. Do not call those from a World's Fair session.

`public.research_starter_videos` was not in the schema cache on the last read. Do not block the session on that table. If a later read shows `published_at`, keep it distinct from storage `created_at`, and still do not write the table.

## Citation

A private transcript source uses `storage.project` `supabase-blue-ocean`, `storage.bucket`, and `storage.object`. The locator is the object path. Omit `sha256` unless the bytes were saved in the run directory. The committed bundle does not contain the bytes.

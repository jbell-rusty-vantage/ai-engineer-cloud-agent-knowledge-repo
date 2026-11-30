# Matthew Berman transcripts

Private plain-text transcripts for one YouTube channel. This directory records the object inventory. It does not contain transcript text.

| | |
| --- | --- |
| Project | `supabase-blue-ocean` (`wkythqbofmckbuoothhn`) |
| Bucket | `matthew-berman-transcripts` (private) |
| Object | `matthew-berman/<video-id>.txt` |
| Inventory | [`index.jsonl`](index.jsonl) |

`index.jsonl` was read from `storage.objects` on 2026-11-30: 1,095 files, 18,308,402 bytes. `stored_at` is when the object was uploaded, all on 2026-09-02. It is not the video publication date. There is no title or `published_at` column for these ids in the live database.

Download the private bytes into gitignored scratch. The command refuses any output path outside `artifacts/runs/`.

```bash
npm run transcripts:matthew-berman -- --output=artifacts/runs/<run-id>/matthew-berman
```

`AIENG_DB_URL` and `AIENG_DB_SECRET_KEY` are required. Optional `--video-id=<id>` downloads one file. Optional `--limit=<n>` downloads the first n names in alphabetical order. The download writes `manifest.jsonl` beside the text files. Do not commit those files.

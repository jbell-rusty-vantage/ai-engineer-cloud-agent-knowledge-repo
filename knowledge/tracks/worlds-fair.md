# Track: worlds-fair

Research on the AI Engineer World's Fair: talks, speakers, demos, tools, and claims that can be tied to a talk or to the conference record.

Video selection, preflight, and mission leases are the existing path in [`../../video-workspace/README.md`](../../video-workspace/README.md) and [`../../docs/OPERATING-GUIDE.md`](../../docs/OPERATING-GUIDE.md). Use that path when the assignment explicitly includes mission work. A report-only assignment still uses a bundle under `knowledge/reports/worlds-fair/` and leaves tables unchanged.

## Storage locator

Read on 2026-11-30 from Supabase project **supabase-blue-ocean** (`wkythqbofmckbuoothhn`) with a read-only `storage` query. No object bytes were downloaded. Counts describe that read; re-query before treating them as current.

The World's Fair transcripts and the small stored research set are private buckets in that project.

### Transcripts

| | |
| --- | --- |
| Bucket | `ai-engineer-transcripts` (private, created 2026-08-14) |
| Prefix | `ai-dot-engineer/` |
| Objects | 1,125 `.txt` files, about 20 MB |
| Size range | 51 bytes to 464,743 bytes |
| Example | `ai-dot-engineer/_-oIuRH4oGA.txt` |
| Activity | created from 2026-08-14, updated through 2026-10-01 |

The research CLI expects the same layout: `ai-engineer-transcripts/ai-dot-engineer/<video-id>.txt`. That command needs `AIENG_DB_*` and `public.research_starter_videos`. On 2026-11-30 the starter table was absent and this environment had no `AIENG_DB_*`.

List the objects with the Supabase connector and [`worlds-fair-transcripts.sql`](worlds-fair-transcripts.sql). `execute_sql` returns the video id, object path, upload time, and size. It does not return the file text. The policy `ai_engineer_transcripts_select_authenticated` allows the `authenticated` role only. The publishable key is `anon`. Do not widen the policy.

`created_at` on those rows is the upload time, from 2026-08-14 through 2026-10-01 on that read. It is not the talk's publication time. `catalog.work` and `catalog.entity` had 0 rows, so the database has no talk date to sort. The report automation resolves publication time from the public YouTube watch page or the conference page, newest first. The mission ranking in [`../../video-workspace/README.md`](../../video-workspace/README.md) stays oldest-first and is a different assignment.

### Minimal research already stored

| | |
| --- | --- |
| Bucket | `research-reports` (private, created 2026-09-13) |
| Objects | 5, totaling 4,767 bytes, all created 2026-09-13 |
| Prefix | `93000000-0000-7000-8000-000000000001/` |
| Types | 4 `application/json`, 1 `text/markdown` |

That prefix is the stored research set beside the transcripts. It is small. The 32,292 objects in `research-ingestion-intents` (about 528 MB, 2026-08-16 through 2026-08-30) are an intent archive, not this research set.

### Mission scratch in the same project

`ai-engineer-cloud-bucket` (private) held 252 objects, about 5.8 MB:

- 232 under `missions/`, including `missions/ai-engineer-video-u3nofyystay/`
- 4 under `intents/u3NofYYstaY/`
- 16 under two UUID prefixes

These are attempt archives and intents. Cite them by bucket and object path when a report uses them.

### Other buckets, so they are not mistaken for the transcript corpus

| Bucket | Objects on this read | Note |
| --- | ---: | --- |
| `matthew-berman-transcripts` | 1,095 | Different transcript corpus. Inventory and download command: [`../corpora/matthew-berman/README.md`](../corpora/matthew-berman/README.md) |
| `capability-bundles` | 106 | Capability bundles |
| `content-derivatives` | 3 | Tenant `00000000-0000-7000-8000-000000000001` |
| `source-captures` | 1 | Same tenant, one HTML capture |
| `ai-engineer-project-provenance` | 0 | Bucket exists, no objects |
| `aieng-workspaces` | 0 | Bucket exists, no objects |
| `mission-payloads` | 0 | Bucket exists, no objects |

All of these buckets are private. A report may cite `project`, `bucket`, and `object`. It does not paste transcript text or other object bytes into git.

## Source preference

Prefer the stored transcript, the speaker's primary materials, and the vendor pages a talk depends on. Conference listings and recap posts can date an event; they do not settle a technical claim on their own.

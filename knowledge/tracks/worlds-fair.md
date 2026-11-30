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

The research CLI expects the same layout: `ai-engineer-transcripts/ai-dot-engineer/<video-id>.txt`.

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
| `matthew-berman-transcripts` | 1,095 | Different corpus. Track [`matthew-berman`](matthew-berman.md). Not this queue |
| `capability-bundles` | 106 | Capability bundles |
| `content-derivatives` | 3 | Tenant `00000000-0000-7000-8000-000000000001` |
| `source-captures` | 1 | Same tenant, one HTML capture |
| `ai-engineer-project-provenance` | 0 | Bucket exists, no objects |
| `aieng-workspaces` | 0 | Bucket exists, no objects |
| `mission-payloads` | 0 | Bucket exists, no objects |

All of these buckets are private. A report may cite `project`, `bucket`, and `object`. It does not paste transcript text or other object bytes into git.

## Source preference

Prefer the stored transcript, the speaker's primary materials, the paper and its code repository, and the vendor pages a talk depends on. Conference listings and recap posts can date an event; they do not settle a technical claim on their own.

## Video completion

One automation session, one video, newest published first, no table writes. The session lead is [`.agents/skills/worlds-fair-report/SKILL.md`](../../.agents/skills/worlds-fair-report/SKILL.md). The procedure is [../automations/worlds-fair-video.md](../automations/worlds-fair-video.md). Progress is `knowledge/ledger/videos.jsonl`. Read objects with `npm run storage:context`. The Drive catalog and taxonomy in `knowledge/ledger/drive.json` are the pre-research corpus. Transcripts stored after that catalog still need a bundle. Re-query the bucket before treating any count in this file as current.

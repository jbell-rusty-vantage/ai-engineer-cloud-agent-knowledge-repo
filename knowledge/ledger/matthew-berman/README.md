# Matthew Berman ledger

Append-only progress for the Matthew Berman video automation. The procedure is [`../../automations/matthew-berman-video.md`](../../automations/matthew-berman-video.md).

This directory is not the World's Fair ledger. Do not append these videos to [`../videos.jsonl`](../videos.jsonl).

| File | Role |
| --- | --- |
| `catalog.json` | Where the order came from, and the 2026-11-30 full read of the bucket |
| `publication-order.jsonl` | Oldest upload first. One video id and title per line. The automation does not reorder it |
| `videos.jsonl` | Session progress. The latest line for a `video_id` wins |
| `drive.json` | Upload destination. Folder `matthew-berman-bundles`. Not the World's Fair folder |

`videos.jsonl` starts empty. The first session appends a `summarizing` line for index 1, `NH_dgSraJ2Y`.

## Line

| Field | Role |
| --- | --- |
| `video_id` | YouTube id |
| `title` | Watch-page title when known |
| `published_on` | `YYYY-MM-DD` from the watch page. Playlist order is not this date |
| `oldest_first_index` | Position in `publication-order.jsonl` |
| `status` | `summarizing`, `reported`, or `blocked` |
| `bundle_id` | Directory under `knowledge/reports/matthew-berman/` |
| `run_id` | UUID for the session |
| `resume_from` | `summary`, `context`, `bundle`, or `timeline` |
| `pr_url` | Pull request for this attempt |
| `recorded_at` | ISO-8601 time of this line |

A video is on the timeline only when the latest status is `reported`.

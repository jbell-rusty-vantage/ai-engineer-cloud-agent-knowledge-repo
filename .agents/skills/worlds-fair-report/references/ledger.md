# Ledger

`knowledge/ledger/videos.jsonl` is the progress record. `knowledge/ledger/README.md` defines the line. The latest line for a `video_id` wins. Do not rewrite earlier lines.

## Before a new video

Follow [merge](merge.md) first. A previous session's ledger line may be on an unmerged branch rather than on `main`. Read the ledger on `main` after those merges, and read the ledger at the tip of any unmerged report branch. Group by `video_id`.

| Latest status | What this session does |
| --- | --- |
| `researching` | Resume that video from `resume_from`. Do not select a newer video. |
| `bundle-ready` | Resume at verify or merge. Do not select a newer video. |
| `merged` | Transmit only, then append `transmitted`. Do not research again. |
| `transmitted` | Done. The queue skips it. |
| `blocked` | Leave it. The queue does not resume it and does not select it as new work. |
| no line | Eligible when the queue selects it. |

When more than one video is `researching`, `bundle-ready`, or `merged`, resume the one with the earliest `recorded_at`. Report the other open lines. Do not work them in this session.

`npm run storage:context -- queue` applies this table. The parent still reads the ledger file before trusting the command, and it reads `queue.json` before any web research.

## Lines this session may append

Append. Do not edit a previous line.

1. `researching` when the session stops early. Set `resume_from` to `intake`, `directions`, `synthesis`, `verify`, `merge`, or `transmit`. Set `handoff_path` to `knowledge/ledger/handoffs/<video-id>.json`.
2. `bundle-ready` when the bundle is committed and the pull request is open, if the session records that state before merge.
3. `merged` when the bundle pull request has merged and Drive has not received it.
4. `transmitted` only after `drive-transmitter` returns the folder id. Include `drive_folder_id`, `drive_folder_url`, and the manifest `sha256`.

A video is done only when the latest status is `transmitted`.

## Handoff file

`knowledge/ledger/handoffs/<video-id>.json` records:

- `video_id`
- `stage` (`intake`, `directions`, `synthesis`, `verify`, `merge`, or `transmit`)
- `finished_directions`
- `open_directions`
- `artifact_paths` under `artifacts/runs/<uuid>/`
- `continuity_matches` already written
- `next_action`

The next session reads that file after the ledger says `researching`. It does not rediscover finished directions.

## Dates

`published_on` comes from the Drive catalog `Published` column when the video is in the catalog. Storage `created_at` is a different field. Do not write storage time into `published_on`.

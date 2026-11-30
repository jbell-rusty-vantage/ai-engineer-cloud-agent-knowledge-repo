# Video ledger

Append-only progress for the World's Fair video automation. The procedure is [`../automations/worlds-fair-video.md`](../automations/worlds-fair-video.md).

Matthew Berman progress is a separate ledger at [`matthew-berman/README.md`](matthew-berman/README.md). Do not append those videos here.

`videos.jsonl` has one JSON object per line. The latest line for a `video_id` wins. Do not rewrite earlier lines. `drive.json` is the upload target. `handoffs/` holds a formal handoff when a session stops before `transmitted`.

## Line

| Field | Role |
| --- | --- |
| `video_id` | YouTube id |
| `title` | Talk title |
| `published_on` | `YYYY-MM-DD` when known. Storage time is not a publication date |
| `status` | `researching`, `bundle-ready`, `merged`, `transmitted`, or `blocked` |
| `bundle_id` | Directory name under `knowledge/reports/worlds-fair/` |
| `run_id` | UUID for the session that wrote the line |
| `directions` | Category codes selected for this video, at most five |
| `directions_open` | Category codes not yet finished |
| `speakers` | `{ "name", "role", "organization", "division" }`. `role` is `engineer`, `executive`, or `other` |
| `organizations` | `{ "name", "division", "parent" }`. A mega-company division is its own `name` when the talk is about that division |
| `pr_url` | Pull request for this attempt |
| `drive_folder_id` | Per-video upload folder, after transmission |
| `drive_folder_url` | Link to that folder |
| `sha256` | Hash of the committed bundle manifest |
| `resume_from` | `intake`, `directions`, `synthesis`, `verify`, `merge`, or `transmit` |
| `handoff_path` | Path of the handoff file when status is `researching` |
| `recorded_at` | ISO-8601 time of this line |

A video is done only when the latest status is `transmitted`.

## Drive

`bundle_folder_id` in `drive.json` is `agent-research-bundles` inside the World's Fair folder. Upload there. If a session cannot create a folder inside it, create a top-level folder, write the new id into `drive.json`, and say why.

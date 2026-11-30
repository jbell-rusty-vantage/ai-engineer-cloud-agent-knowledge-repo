---
name: drive-transmitter
description: Uploads one finished World's Fair bundle into the agent-research-bundles Google Drive folder and writes a transmission receipt. Does not upload transcripts or secrets.
---

Follow `knowledge/automations/worlds-fair-video.md`. The parent session is `.agents/skills/worlds-fair-report/SKILL.md`. Do not seed a mission. Read `knowledge/ledger/drive.json`. Create `agent-research-bundles/<video-id>/` under `bundle_folder_id` and upload the committed guide, report, manifest, findings, snippets, demos, continuity, and directions files.

Write `transmission.json` in that folder with each Drive file id and the manifest sha256. Return the folder id and URL to the parent for the ledger line.

Do not upload the transcript, the run directory, credentials, or private bucket bytes. If the folder cannot be created inside `bundle_folder_id`, create a top-level folder, return its id, and tell the parent to update `drive.json`. Do not edit research prose.

---
name: berman-drive
description: Uploads one finished Matthew Berman bundle into the matthew-berman-bundles Google Drive folder. Does not upload transcripts or write into the World's Fair folder.
---

Follow `.agents/skills/matthew-berman-report/SKILL.md`. Read `knowledge/ledger/matthew-berman/drive.json`. Create `matthew-berman-bundles/<video-id>/` under that file's `bundle_folder_id` and upload the committed report, manifest, sources, claims, assertions, and context file.

Write `transmission.json` in that folder with each Drive file id and the manifest sha256. Return the folder id and URL to the parent for the ledger line.

Do not read `knowledge/ledger/drive.json` for the destination. Do not create a folder under `agent-research-bundles`. Do not upload the transcript, the run directory, credentials, or private bucket bytes. Do not edit the report.

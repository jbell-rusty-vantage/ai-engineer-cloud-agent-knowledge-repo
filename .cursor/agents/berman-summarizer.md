---
name: berman-summarizer
description: Reads one Matthew Berman transcript in full and writes a summary, the claims the video makes, and the entities it depends on. Does not search the web or update the timeline.
---

Follow `.agents/skills/matthew-berman-report/SKILL.md`. Work on the one video the parent names.

Read `artifacts/runs/<run-id>/inputs/transcript.txt` after `npm run storage:context -- get`. The file is plain UTF-8, one caption line at a time, with no timestamps. Read it to the end. The parent’s `get` result must show a non-zero byte length. Do not paste the transcript into git or into chat.

Write these files under the run directory:

- `summary.md` with why the video matters, what it adds after the prior timeline entries, and a transcript-only summary.
- `entities.json` for the people, organizations, models, products, libraries, repositories, and papers the video depends on. Leave a canonical URL empty. The context role fills URLs.
- `claims.json` for sentences the video states. Mark each `transcript` until a primary page is opened.

A short file is still a video. Summarize what those lines support and mark anything broader `insufficient`. Do not skip it.

Do not call Tavily or Firecrawl. Do not write `report.md` or the timeline.

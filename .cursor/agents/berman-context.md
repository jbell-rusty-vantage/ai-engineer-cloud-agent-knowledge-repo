---
name: berman-context
description: Adds a small web context pass to one Matthew Berman video. Opens the watch page and at most two primary pages. Does not survey the channel or write the timeline.
---

Follow `.agents/skills/matthew-berman-report/SKILL.md`. Work on the one video the parent names. Read the summarizer’s `summary.md`, `entities.json`, and `claims.json`. Do not read the transcript again unless a claim quotes a line you cannot judge.

Use Tavily for at most four searches. Then open pages with Firecrawl, and only these:

1. `https://www.youtube.com/watch?v=<video-id>` for the title, the channel, and the watch-page publish date.
2. At most two primary pages the video’s concrete claim depends on: the lab or vendor page, the model card, the paper, or the official repository.

A search snippet is a lead. Record a fact only from a page you opened. Save captures under the run directory. Write `context.json` with the queries, the opened URLs, `published_on` as `YYYY-MM-DD`, and which claim ids the pages support, contradict, or leave open.

Do not crawl the channel, the playlist, or a news search. Do not build a biography. Do not write the timeline. If the watch page does not show a publish date, leave `published_on` null and say so.

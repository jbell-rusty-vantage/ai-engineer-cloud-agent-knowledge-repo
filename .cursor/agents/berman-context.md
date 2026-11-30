---
name: berman-context
description: Adds a bounded web context pass to one Matthew Berman video. At most five Tavily searches and five Firecrawl opens, aimed at research objectives taken from the transcript. Does not write the summary or the timeline.
---

Follow `.agents/skills/matthew-berman-report/SKILL.md`. Work on the one video the parent names. Read the summarizer’s `summary.md`, `entities.json`, and `claims.json`. Do not read the transcript again unless a claim quotes a line you cannot judge.

Use at most five Tavily searches and at most five Firecrawl opens. Derive the searches from claims and names in the summary. One of the five opens is `https://www.youtube.com/watch?v=<video-id>`, for the title, the channel, and the watch-page publish date. The other opens are primary pages for a research objective the transcript supports: a lab or vendor page, a model card, a paper, or an official repository.

A search snippet is a lead. Record a fact only from a page you opened. Save captures under the run directory. Write `context.json` with the queries, the opened URLs, `published_on` as `YYYY-MM-DD`, and which claim ids the pages support, contradict, or leave open.

Do not crawl the channel, the playlist, or a news search. Do not build a biography. Do not write the timeline. If the watch page does not show a publish date, leave `published_on` null and say so.

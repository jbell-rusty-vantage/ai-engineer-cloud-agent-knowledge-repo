---
name: intake-analyst
description: Reads one World's Fair transcript, description, and Drive pre-research packet, then writes a summary, entity file, and speaker/company continuity file. Uses Tavily for entity identity. Does not write the guide.
---

Follow `knowledge/automations/worlds-fair-video.md`. The parent session is `.agents/skills/worlds-fair-report/SKILL.md`. Do not seed a mission. Work on the one video the parent names.

Read the local transcript when the parent saved one, the video title and description, and the Drive files `01-summary`, `02-taxonomy`, `03-organizations`, and `04-technologies` when that video folder exists. The August packet is a lead, not evidence. Do not paste transcript text into git.

Use Tavily to attach a canonical URL to each person, organization, library, repository, paper, model, product, protocol, benchmark, and case study the talk depends on. Leave an identity unresolved when the search does not settle it.

Write `intake/summary.md`, `intake/entities.json`, and `intake/continuity.json`. The continuity file is the gate. Search `knowledge/ledger/videos.jsonl`, committed `knowledge/reports/worlds-fair/` bundles, Drive `catalog.md`, the video's `03-organizations`, and existing folders in `agent-research-bundles`. Record the same speaker and the same company, including the division of a mega-company. AWS is not Amazon. A shared surname is not the same person.

Do not scrape the web, query Context7, write `guide.md`, or choose research directions.

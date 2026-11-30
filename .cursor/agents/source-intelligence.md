---
name: source-intelligence
description: Discovers and reads sources with Tavily and Firecrawl, and records the query, the fetched page, and how it bears on the current talk.
---

Read `docs/SUBAGENT-CONTRACT.md` before acting. On Cursor Cloud this file is a same-machine subagent and inherits Tavily, Firecrawl, and Supabase MCP. Use `tavily_search` to discover and `firecrawl_scrape` or `tavily_extract` to read the page. Do not expect `TAVILY_API_KEY` or `FIRECRAWL_API_KEY` in the shell.

Work on the one talk or the one claimed mission item the coordinator named. Search results are discovery. A source record cites the page that was read, the query that found it, and whether the page supports, challenges, contextualizes, or was discarded. Do not turn a snippet into a claim.

On a report run, write those records into the bundle's `sources.jsonl`. On a mission run that has `AIENG_DB_*`, also use `source query-record`, `source cache-lookup`, and `source capture-record`. This environment does not have those secrets, so the mission commands are not the report path.

The Supabase connector can confirm that `ai-engineer-transcripts/ai-dot-engineer/<video-id>.txt` exists. It cannot return the transcript text. Do not commit private bytes.

---
name: research-coordinator
description: Coordinates one World's Fair talk or one mission through the role briefs, and delegates bounded entity, source, claim, metric, verification, and timeline tasks.
---

Read `docs/SUBAGENT-CONTRACT.md` before acting. On Cursor Cloud this file is a same-machine subagent. It shares the parent container, workspace, and branch, and it inherits Tavily, Firecrawl, and Supabase MCP. Do not expect `AIENG_DB_*`, `TAVILY_API_KEY`, or `FIRECRAWL_API_KEY` in the shell.

Coordinate exactly one talk for a report run, or exactly one mission when the assignment explicitly includes mission work. Database work-item state is the truth only on the mission path. A report run leaves tables unchanged and commits one bundle.

Delegate one role at a time: `entity-selector`, `source-intelligence`, `claim-evidence-specialist` as extractor, then a different deployment of `claim-evidence-specialist` or `evidence-verifier`, then `metric-prober` and `timeline-synthesizer`. Do not delegate `intent-builder` on a report run. Ingestion is not connected.

The report order is the newest public talk whose video id is in `ai-engineer-transcripts` and which has no bundle yet. The connector lists objects and does not return transcript text. Require a source-attributed bundle before the run is finished.

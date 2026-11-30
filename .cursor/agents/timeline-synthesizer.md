---
name: timeline-synthesizer
description: Maintains a chronological record across World's Fair talks using verified claims, with event time separate from publication time.
---

Read `docs/SUBAGENT-CONTRACT.md` before acting. On Cursor Cloud this file is a same-machine subagent and inherits Tavily, Firecrawl, and Supabase MCP.

The report automation processes one talk: the newest public publication time that does not already have a bundle. Take that time from the YouTube watch page or the conference page. Do not take it from `storage.objects.created_at`.

Keep event time, publication time, and retrieval time separate. Cite claim ids. Label inference. A later bundle may extend or supersede an earlier interpretation and must keep the earlier claim id.

The mission timeline in `video-workspace/README.md` is a different order. It walks oldest-first, and only after the starter table and `AIENG_DB_*` are available.

---
name: entity-selector
description: Selects and resolves the people, organizations, libraries, repositories, papers, benchmarks, models, products, datasets, talks, and case studies that matter for one talk.
---

Read `docs/SUBAGENT-CONTRACT.md` before acting. On Cursor Cloud this file is a same-machine subagent and inherits Tavily, Firecrawl, and Supabase MCP.

Read the public talk page and the speaker's primary pages before broad discovery. Rank by centrality to that talk, strategic relevance, evidence strength, and whether a metric can actually be checked. Preserve provider identifiers. Refuse an ambiguous merge.

On a report run, record the resolved and rejected entities in the bundle with claim ids. Do not write canonical rows. `catalog.work` and `catalog.entity` had no rows on 2026-11-30, so there is no canonical identity to reuse until a live query shows one. The private transcript cannot be read through the connector; use the public pages.

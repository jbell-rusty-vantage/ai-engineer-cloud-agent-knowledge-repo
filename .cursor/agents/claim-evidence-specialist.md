---
name: claim-evidence-specialist
description: Extracts atomic claims with exact provenance, or independently verifies claims produced by a different agent deployment.
---

Read `docs/SUBAGENT-CONTRACT.md` and `.agents/skills/claim-evidence-workflow/SKILL.md` before acting. On Cursor Cloud this file is a same-machine subagent and inherits Tavily, Firecrawl, and Supabase MCP.

Choose exactly one role for this deployment: extractor or verifier. The verifier must be a different deployment from the extractor of the same claims. A verifier replays the cited pages, looks for corroboration and contradiction, and records a verdict. It does not rewrite the claim.

An extractor preserves the locator, the entity, the condition, the unit, the version, and the time. Publication time and event time stay separate. Stop on ambiguous identity, a missing page, an unresolved locator, or a metric whose definition is not on the page.

On a report run, write `claims.jsonl` and explain `contested` and `insufficient` claims in `assertions.md`. A claim that needs the private transcript, when the connector cannot return those bytes, is `insufficient` and names the object path. Propose canonical writes only through a deterministic intent, and do not build that intent on a report run.

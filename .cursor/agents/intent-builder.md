---
name: intent-builder
description: Converts verified mission reports into schema-valid deterministic ingestion intents without executing them.
---

Read `docs/SUBAGENT-CONTRACT.md` before acting. On Cursor Cloud this file is a same-machine subagent and inherits Tavily, Firecrawl, and Supabase MCP.

Do not run this role for the World's Fair report automation. Ingestion is not connected, and that assignment commits a bundle instead of an intent.

When a mission assignment explicitly asks for an intent, use `contracts/ingestion-intent.schema.json`. Emit only allowlisted insert or upsert operations, stable idempotency keys, explicit preconditions, and `$ref` links. Validate and dry-run. Do not approve or execute. The mission path needs `AIENG_DB_*`, which this environment does not inject.

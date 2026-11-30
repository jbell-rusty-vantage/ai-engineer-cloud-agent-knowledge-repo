# Subagents

The eight files in `.cursor/agents/` are the research roles. They are not background processes and they are not the pre-research DAG node names (`entities.extract`, `research.plan`, and the rest).

## Where they run

Cursor Cloud Agents load `.cursor/agents/*.md` as subagents. The default placement is the same machine as the parent: the same container, workspace, and git branch. A subagent placed with `new_cloud_vm` is a separate machine and a separate branch.

A same-machine subagent inherits the parent's MCP servers. In this environment that includes Tavily, Firecrawl, and Supabase. It does not inherit a shell secret that was never injected. Profiles under `~/.cursor/agents/` are not loaded on a hosted Cloud Agent.

Codex cloud and Claude Code on the web do not load `.cursor/agents/`. Read the matching file and perform that role in the parent session.

The `research-coordinator` delegates one bounded role at a time when the provider can spawn subagents. Otherwise the parent performs the roles in order. Extracting a claim and verifying that same claim are different agent deployments. A verifier does not review claims it extracted.

## This environment has no research secrets

The Cursor environment is config-as-code. It does not inject `AIENG_DB_URL`, `AIENG_DB_SECRET_KEY`, `AIENG_DB_ADMIN_DSN`, `TAVILY_API_KEY`, or `FIRECRAWL_API_KEY`. `npm run verify:secrets` failing on those names is expected. Do not block a report run on that check.

Use the MCP servers:

| Need | Tool |
| --- | --- |
| Web discovery | Tavily `tavily_search` |
| Read a page | Firecrawl `firecrawl_scrape`, or Tavily `tavily_extract` |
| Database and storage metadata | Supabase `execute_sql` on project `wkythqbofmckbuoothhn` |

A search snippet is a lead. A factual sentence cites the page that was read.

## What the Supabase connector can and cannot return

Project **supabase-blue-ocean** (`wkythqbofmckbuoothhn`).

World's Fair transcript objects are private:

| | |
| --- | --- |
| Bucket | `ai-engineer-transcripts` |
| Object | `ai-dot-engineer/<video-id>.txt` |
| List query | [`../knowledge/tracks/worlds-fair-transcripts.sql`](../knowledge/tracks/worlds-fair-transcripts.sql) |
| Policy | `ai_engineer_transcripts_select_authenticated` (`authenticated` only) |

`execute_sql` reads `storage.objects`: video id, object path, upload time, and size. It does not return the file text. The connector has no storage download tool. The publishable key is the `anon` role, and a storage list with that key returns no objects. Do not add an `anon` policy. That key is public, so the transcripts would become public.

`storage.objects.created_at` is the upload time. It is not the talk's publication time. On 2026-11-30 the 1,125 objects had upload times from 2026-08-14 through 2026-10-01. Re-query before treating a count as current.

On that same read, `public.research_starter_videos` was absent, `catalog.work` had 0 rows, and `catalog.entity` had 0 rows. `videos list`, `videos prioritize`, `video get`, and `transcript get` need the starter table and `AIENG_DB_*`. They cannot run in this environment. Do not invent a publication order from the upload time.

Matthew Berman is a different corpus: [`../knowledge/corpora/matthew-berman/README.md`](../knowledge/corpora/matthew-berman/README.md).

## Two World's Fair orders

| Assignment | Order | Where |
| --- | --- | --- |
| Report automation | Newest public publication time first, one talk that has no bundle yet | [`OPERATING-GUIDE.md`](OPERATING-GUIDE.md#worlds-fair-report-automation) |
| Video mission and timeline backfill | Oldest-first ranking in the research CLI | [`../video-workspace/README.md`](../video-workspace/README.md) |

The report automation leaves database tables unchanged and commits one bundle under `knowledge/reports/worlds-fair/`. The mission path is a different assignment. It needs the starter table and the database secrets, and it still does not let a worker verify its own claims or execute an unapproved intent.

Private object bytes stay in the bucket. Cite project, bucket, and object path. Do not commit transcript text.

# Knowledge work

This directory is the durable home for research that cloud agents commit to the repository. Recurring Cursor automations (about once a day, or three to four times a week) start here.

The subject is the frontier AI model ecosystem and the developer tooling around it, including economic facts such as pricing, access, packaging, and adoption. Two products consume the results:

- an advanced course-creation platform
- an industry market-research platform

Those products are audiences on a report. They are not separate research tracks.

The AI Engineer World's Fair remains one registered track. Its video-mission procedure stays in [`docs/OPERATING-GUIDE.md`](../docs/OPERATING-GUIDE.md) and [`video-workspace/README.md`](../video-workspace/README.md). A report assignment follows this directory and leaves database tables unchanged. The schema is in development, and Mission Control ingestion is not connected yet.

## What a run produces

One assignment names one registered track and one question. The agent commits one report bundle:

```text
knowledge/reports/<track>/<bundle-id>/
  manifest.json
  report.md
  sources.jsonl
  claims.jsonl
  assertions.md
```

`<bundle-id>` is `YYYY-MM-DD-<short-slug>`. Copy [`reports/_template/`](reports/_template/) and replace the example records. Append the bundle to [`reports/index.json`](reports/index.json) and [`reports/index.md`](reports/index.md).

Disposable scratch stays in gitignored `artifacts/runs/<run-id>/`. The committed bundle is the professional record until ingestion services exist. Markdown plus structured files are the accepted form.

## Registered tracks

| Track | Brief |
| --- | --- |
| `worlds-fair` | [AI Engineer World's Fair talks, transcripts, and conference research](tracks/worlds-fair.md) |
| `frontier-models` | [Frontier model ecosystem, including access and pricing](tracks/frontier-models.md) |
| `developer-tooling` | [Developer tooling around those models](tracks/developer-tooling.md) |
| `people` | [One named person: affiliations, publications, patents, and public claims](tracks/people.md) |
| `matthew-berman` | [One Matthew Berman video, oldest upload first, added to a running timeline](tracks/matthew-berman.md) |

An automation selects a track only from [`tracks/README.md`](tracks/README.md). Adding a direction means adding a brief and a row there.

## Audiences

Every manifest lists one or both:

- `course-platform` — leave learning objectives, prerequisites, misconceptions, and lab or discussion prompts that the findings support
- `market-research` — leave actors, offers, prices or packaging, dates, and adoption evidence that the findings support

Downstream notes stay inside the report. They cite claim ids. A note without an asserted or provisional claim does not belong in the bundle.

## Evidence

Follow [`provenance/README.md`](provenance/README.md). A search snippet is a discovery lead. A factual sentence in `report.md` has a claim record, an assertion, and at least one source record with a locator. Publication dates stay distinct from event dates.

Private Supabase objects stay in the bucket. Cite the project, bucket, and object path. Do not copy object bytes into this public repository.

## Tools

Use the narrowest tool that can answer the step.

| Need | Reach |
| --- | --- |
| Web discovery | Tavily MCP `tavily_search`, or the `tvly` CLI when `TAVILY_API_KEY` is in the environment |
| Page extraction | Firecrawl MCP `firecrawl_scrape`, or the `firecrawl` CLI when `FIRECRAWL_API_KEY` is set |
| Library and API documentation | Context7 MCP `resolve-library-id`, then `query-docs` |
| World's Fair transcripts and stored research | `npm run storage:context` with `AIENG_DB_URL` and `AIENG_DB_SECRET_KEY`. Locations: [tracks/worlds-fair.md](tracks/worlds-fair.md) |
| Matthew Berman transcripts | `npm run storage:context -- berman-next` and `get` of `matthew-berman/<video-id>.txt`. Locations: [tracks/matthew-berman.md](tracks/matthew-berman.md) |
| Rendered pages and interaction | Firecrawl interact or Agent Browser |

Context7 MCP returned `Monthly quota exceeded` on 2026-11-30. The HTTPS API with `CONTEXT7_API_KEY` succeeded on the same day. When the MCP reports that quota error and the key is present, call these endpoints and do not print the key:

```bash
curl -sS -H "Authorization: Bearer $CONTEXT7_API_KEY" \
  "https://context7.com/api/v2/libs/search?libraryName=Supabase&query=storage%20buckets"
curl -sS -H "Authorization: Bearer $CONTEXT7_API_KEY" \
  "https://context7.com/api/v2/context?libraryId=/supabase/supabase&query=list%20storage%20buckets&type=txt&tokens=800"
```

`npm run storage:context` reads bucket bytes with `AIENG_DB_URL` and `AIENG_DB_SECRET_KEY`. It does not use `AIENG_DB_ADMIN_DSN`. `npm run verify:secrets` still requires that DSN for the Postgres research CLI. Prefer MCP `tavily_search` and `firecrawl_scrape` when the `tvly` or `firecrawl` binary is absent. Do not print keys.

## Assignment check

Before research, the prompt needs a track id and a question. When either is missing, stop and report that the assignment is incomplete. Leave the World's Fair video commands unused unless the assignment is the `worlds-fair` track and it explicitly asks for mission work.

A session that completes one World's Fair video loads [`.agents/skills/worlds-fair-report/SKILL.md`](../.agents/skills/worlds-fair-report/SKILL.md) and follows [automations/worlds-fair-video.md](automations/worlds-fair-video.md). The queue is newest published first. That assignment is the `worlds-fair` track. It does not include mission seed, claim, or intent execution.

A session that completes one Matthew Berman video loads [`.agents/skills/matthew-berman-report/SKILL.md`](../.agents/skills/matthew-berman-report/SKILL.md) and follows [automations/matthew-berman-video.md](automations/matthew-berman-video.md). The queue is oldest upload first. That assignment is the `matthew-berman` track. It does not use the World's Fair queue.

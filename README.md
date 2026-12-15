# AI Engineer cloud agent knowledge repository

Cloud agents open this repository to research the frontier AI model ecosystem and the developer tooling around it, including published prices, access, packaging, and adoption. The work seeds two products still being built:

- an advanced course-creation and education platform
- an industry market-research platform

The AI Engineer World's Fair remains one research path. It is no longer the only one.

## Direction

**2026-12-15.** This repository will be the GitHub repository that coding cloud agents (Codex, Claude Code and
Cursor) use for knowledge work **for missions, for Knowledge Services**. Mission Control assigns the mission, and the
knowledge the agent produces is for Knowledge Services. Neither connection is built yet. Until it is, agents run
from recurring automations and commit report bundles, as described below.

GitHub: [`jbell-rusty-vantage/ai-engineer-cloud-agent-knowledge-repo`](https://github.com/jbell-rusty-vantage/ai-engineer-cloud-agent-knowledge-repo) (public). Durable mission orchestration belongs to Mission Control, which is not connected yet. The schema authority remains [`ai-engineer-db-contract`](https://github.com/jbell-rusty-vantage/agent-engineer-db-contract). While that schema is in development, agents leave database tables unchanged and commit markdown reports plus structured files.

- [Knowledge work](knowledge/README.md): tracks, report bundles, attribution, and tool reach. This is the default for a recurring automation.
- [Operating guide](docs/OPERATING-GUIDE.md): World's Fair video-mission procedure, used when an assignment explicitly includes that mission work.
- [Environment](docs/ENVIRONMENT.md): variable names, which script reads them, and how to set them.
- [Entity taxonomy](ENTITY_TAXONOMY.md): entity divisions to preserve inside reports. Table writes wait for ingestion.
- [Video selection](video-workspace/README.md): World's Fair ranking modes and the pre-mission query playbook.

## Research tracks

| Track | Use |
| --- | --- |
| [`worlds-fair`](knowledge/tracks/worlds-fair.md) | World's Fair talks, transcripts, and conference research |
| [`frontier-models`](knowledge/tracks/frontier-models.md) | Frontier models, labs, releases, access, and published prices |
| [`developer-tooling`](knowledge/tracks/developer-tooling.md) | SDKs, frameworks, evals, gateways, editors, and protocols |
| [`people`](knowledge/tracks/people.md) | One named person: affiliations, publications, patents, and public claims |
| [`matthew-berman`](knowledge/tracks/matthew-berman.md) | One Matthew Berman video, oldest upload first, on a running timeline |

An automation names one track and one question, then commits one bundle under `knowledge/reports/<track>/<YYYY-MM-DD-slug>/`. The bundle contract, template, and empty catalog are in [`knowledge/reports/`](knowledge/reports/README.md). Expected cadence is once a day, or three to four times a week. Each run uses its own bundle id.

Course-platform and market-research are audiences on the manifest. A report leaves learning notes, market notes, or both, and every note cites a claim.

## Filesystem

| Path | Role |
| --- | --- |
| `knowledge/` | Tracks, provenance rules, and committed report bundles |
| `knowledge/reports/_template/` | Copy source for a new bundle |
| `video-workspace/` | World's Fair video-selection policy |
| `artifacts/runs/<run-id>/` | Gitignored scratch for a single attempt |
| `docs/` | Operating procedure and environment variables |
| `schema-workspace/` | Read-only projection of the database contract |
| `contracts/` | Ingestion-intent shape for later, when execution is authorized |
| `scripts/` | Research CLI, environment checks, schema projection |
| `.agents/skills/` | Pinned Tavily, Firecrawl, browser, and World's Fair research skills |
| `.cursor/agents/` | Role briefs for the World's Fair research DAG and the Matthew Berman video roles |

Private bucket bytes stay in Supabase. Scratch that an agent may delete stays under `artifacts/`. The report bundle is the file that remains in git.

## World's Fair storage

Project **supabase-blue-ocean** (`wkythqbofmckbuoothhn`) holds the private World's Fair material. Located 2026-11-30 by a read-only storage query; details and the rest of the bucket list are in [`knowledge/tracks/worlds-fair.md`](knowledge/tracks/worlds-fair.md).

| Bucket | What is there |
| --- | --- |
| `ai-engineer-transcripts` | 1,125 private transcripts at `ai-dot-engineer/<video-id>.txt` (about 20 MB) |
| `research-reports` | 5 small private research objects (4,767 bytes) under one tenant prefix, created 2026-09-13 |
| `ai-engineer-cloud-bucket` | Private mission scratch and intents, including `missions/ai-engineer-video-u3nofyystay/` |

No object bytes were copied into this repository.

## Included tooling

- Node.js 24
- Tavily CLI 0.1.6 and the official Tavily skill suite
- Firecrawl CLI 1.23.3 and the official Firecrawl CLI skill suite
- Context7 for current library documentation (MCP, or the HTTPS API when the MCP quota is exhausted and `CONTEXT7_API_KEY` is set)
- Vercel Labs Agent Browser 0.35.1 and its project skill
- `jq`, `ripgrep`, Git, curl, Python 3, `ffmpeg`, `poppler-utils`, `postgresql-client` (`psql`), and `unzip`

Skill sources are copied into `.agents/skills` and pinned by `skills-lock.json`. Cursor's cloud environment is defined in `.cursor/environment.json` and `.cursor/Dockerfile`. Codex cloud and Claude Code on the web use the setup script in [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md#setup-script-for-codex-cloud-and-claude-code-on-the-web).

World's Fair report sessions load `.agents/skills/worlds-fair-report/SKILL.md` and read transcripts with `npm run storage:context` (`AIENG_DB_URL` and `AIENG_DB_SECRET_KEY`). `npm run verify:secrets` still requires `AIENG_DB_ADMIN_DSN` for the Postgres research CLI. Use MCP `tavily_search` and `firecrawl_scrape` when those CLIs are not on PATH. Context7 fallback commands are in [knowledge/README.md](knowledge/README.md#tools).

## Cloud agent setup

1. Install the provider's GitHub app for this repository.
2. Create an environment for it. Cursor uses `.cursor/environment.json`. Codex cloud and Claude Code on the web use the setup script in `docs/ENVIRONMENT.md`.
3. Set `TAVILY_API_KEY`, `FIRECRAWL_API_KEY`, `AIENG_DB_ADMIN_DSN`, `AIENG_DB_URL`, and `AIENG_DB_SECRET_KEY` in the provider's environment settings when the research CLI or the CLIs need them. See [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md).
4. Configure Supabase, Tavily, Firecrawl, Context7, and GitHub MCP servers in the provider when those are the access path.
5. Start an agent and ask it to run `npm run verify:environment`. Run `npm run verify:secrets` when the CLI needs authenticated access.

## Report assignment

Default recurring run:

1. Read [knowledge/README.md](knowledge/README.md), the named track brief, and [knowledge/provenance/README.md](knowledge/provenance/README.md).
2. Retrieve sources with Tavily, Firecrawl, and Context7 as that page describes.
3. Copy `knowledge/reports/_template/` to `knowledge/reports/<track>/<bundle-id>/`.
4. Write the report, sources, claims, and assertions. Remove example JSONL rows.
5. Append the bundle to `knowledge/reports/index.md` and `knowledge/reports/index.json`.
6. Leave database tables unchanged. Leave private object bytes in the bucket.

When the prompt omits the track or the question, stop and report the missing piece.

## World's Fair video missions

The project skill `.agents/skills/ai-engineer-cloud-research` is this path. Use it when the assignment is a World's Fair video mission. Its CLI provides schema snapshots, video loading, private transcript retrieval, mission-scoped leases, source capture, attempt archival, intent validation, and approved execution.

```bash
npm run verify:research
npm run research:cloud -- videos list --order=asc --limit=20 --eligible --pre-research-complete --without-mission
npm run research:cloud -- videos prioritize --strategy=balanced --limit=20
npm run research:cloud -- videos prioritize --strategy=popular-media --limit=20 --output=artifacts/runs/<run-id>/inputs/video-candidates.json
npm run research:cloud -- video get --video-id=<youtube-id>
npm run research:cloud -- mission preflight --video-id=<youtube-id> --output=artifacts/runs/<run-id>/inputs/pre-mission-context.json
npm run research:cloud -- progress seed --video-id=<youtube-id>
```

Review a seed, then repeat it with `--apply` only when the assignment authorizes mission creation. Mutating commands require `--apply`. Intent execution also requires database approval state `approved` or `budgeted`. Those writes stay off while the schema is in development unless a prompt explicitly authorizes them.

Claim work loads `.agents/skills/claim-evidence-workflow/SKILL.md` and uses `.cursor/agents/claim-evidence-specialist.md`. Extraction and verification of the same claim require different agent deployments. Report bundles use the same attribution standard in file form; see [knowledge/provenance/README.md](knowledge/provenance/README.md).

## Database contract and schema workspace

`npm ci` installs a vendored, pinned snapshot of `@aiengineer/database-contract` (`vendor/aiengineer-database-contract-<version>.tgz`). That package owns migrations and Supabase-generated types. `database.types.ts` is a synchronized copy for tools that expect the filename at the repository root. `schema-workspace/` is a projection agents read. It is not a write target.

```bash
npm run db:types
npm run db:types:check
npm run schema:workspace
```

When the canonical DB contract changes, rebuild the cloud package and projections from a local checkout:

```bash
npm run db:contract:vendor
npm run schema:refresh
```

The vendor command defaults to the sibling `ai-engineer-db-contract` checkout. Use `AI_ENGINEER_DB_CONTRACT_PATH` or `--source=/absolute/path` when it lives elsewhere.

`npm run verify:environment` checks binaries and skill files and does not require API keys. `npm run verify:secrets` checks runtime secret names and does not print values.

## First authenticated CLI proof

After `TAVILY_API_KEY` and `FIRECRAWL_API_KEY` are available to the process, run:

```bash
npm run test:smoke
```

This performs one small Tavily search, one small Firecrawl search, and one headless browser navigation. Outputs stay in gitignored directories.

## Local skill maintenance

```bash
npx skills find "research tool"
npx skills check
```

Review skill changes before committing them. Skills execute with the agent's permissions.

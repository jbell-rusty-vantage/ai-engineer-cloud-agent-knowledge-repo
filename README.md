# AI Engineer cloud agent knowledge repository

The repository a cloud agent opens to do AI Engineer knowledge work: current research on AI organizations, engineers, technologies, developer tools, repositories, libraries, and papers, with source provenance and staged ingestion into the AI Engineer database. It supports Cursor Cloud Agents, Codex cloud, and Claude Code on the web; each provider reaches the repository through its own GitHub app installation.

GitHub: [`jbell-rusty-vantage/ai-engineer-cloud-agent-knowledge-repo`](https://github.com/jbell-rusty-vantage/ai-engineer-cloud-agent-knowledge-repo) (public). The schema authority is [`ai-engineer-db-contract`](https://github.com/jbell-rusty-vantage/agent-engineer-db-contract); durable mission orchestration belongs to Mission Control, not this repository.

- [Operating guide](docs/OPERATING-GUIDE.md): what a session does, mission procedures, supervised run prompts, invariants.
- [Environment](docs/ENVIRONMENT.md): every variable, which script reads it, and how to set it in each provider.
- [Entity taxonomy](ENTITY_TAXONOMY.md): primary/secondary entity divisions and organization-product ingestion rules.
- [Video selection](video-workspace/README.md): ranking modes and the pre-mission query playbook.

## Included tooling

- Node.js 24
- Tavily CLI 0.1.6 and the complete official Tavily skill suite
- Firecrawl CLI 1.23.3 and the complete official Firecrawl CLI skill suite
- Vercel Labs Agent Browser 0.35.1 and its project skill
- `jq`, `ripgrep`, Git, curl, Python 3, `ffmpeg`, `poppler-utils`, `postgresql-client` (`psql`), and `unzip`

All skill sources are copied into `.agents/skills` and pinned by `skills-lock.json`. Cursor's cloud environment is defined in `.cursor/environment.json` and `.cursor/Dockerfile`; Codex cloud and Claude Code on the web use the equivalent setup script in [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md#setup-script-for-codex-cloud-and-claude-code-on-the-web).

`install` runs `npm ci` from the committed lockfile, then verifies binaries and skill files. `start` creates the gitignored `artifacts/` and `.firecrawl/` directories. Port `4848` is reserved for the Agent Browser dashboard.

## Cloud agent setup

1. Install the provider's GitHub app for this repository.
2. Create an environment for it: Cursor uses the committed `.cursor/environment.json`; Codex cloud and Claude Code on the web use the setup script in `docs/ENVIRONMENT.md`.
3. Set `TAVILY_API_KEY`, `FIRECRAWL_API_KEY`, `AIENG_DB_ADMIN_DSN`, `AIENG_DB_URL`, and `AIENG_DB_SECRET_KEY` in the provider's environment settings (see [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md) for the per-provider rules and network allowlists).
4. Configure GitHub and Context7 MCP servers in the provider if wanted; add the variables their definitions reference. A Google Drive MCP is **not** the catalog surface; query the AI Engineer database instead.
5. Start an agent and ask it to run `npm run verify:environment` and `npm run verify:secrets`.

## One-video research automation

The project skill `.agents/skills/ai-engineer-cloud-research` routes the workflow. Its CLI provides live schema snapshots, eligible video loading, authenticated private transcript retrieval, mission-scoped parallel leases, operational source intelligence, attempt-workspace archival/cleanup, private-bucket intent storage, validation, and approved deterministic execution.

```bash
npm run verify:research
npm run research:cloud -- videos list --order=asc --limit=20 --eligible --pre-research-complete --without-mission
npm run research:cloud -- videos prioritize --strategy=balanced --limit=20
npm run research:cloud -- videos prioritize --strategy=popular-media --limit=20 --output=artifacts/runs/<run-id>/inputs/video-candidates.json
npm run research:cloud -- video get --video-id=<youtube-id>
npm run research:cloud -- mission preflight --video-id=<youtube-id> --output=artifacts/runs/<run-id>/inputs/pre-mission-context.json
npm run research:cloud -- progress seed --video-id=<youtube-id>
# Review, then repeat the seed command with --apply.
```

When no video is assigned, use `balanced` for general research or `popular-media` when audience reach should be a stronger starter-packet signal. Both hard-gate transcript and pre-research readiness, and neither treats popularity as identity proof or evidence. Every `progress seed` performs and returns a fresh pre-mission entity query before any mutation, so cross-video candidates, canonical matches, and prior mission state ground the run. Mutating commands require `--apply`; intent execution also requires database approval state `approved` or `budgeted`.

Claim work loads `.agents/skills/claim-evidence-workflow/SKILL.md` and uses `.cursor/agents/claim-evidence-specialist.md`; extraction and verification of the same claim require different agent deployments.

## Database contract and schema workspace

`npm ci` installs a vendored, pinned snapshot of `@aiengineer/database-contract` (`vendor/aiengineer-database-contract-<version>.tgz`). The package remains the canonical owner of migrations and Supabase-generated types; `database.types.ts` is an exact synchronized copy for tools that expect the conventional filename at the application root.

```bash
npm run db:types
npm run db:types:check
npm run schema:workspace
```

`schema:workspace` introspects live Postgres and creates a search-first hierarchy under `schema-workspace/schemas/<schema>/`. Each table or view has its own Markdown file with columns, constraints, relationships, indexes, and RLS policies. Each schema also has a structured `schema.json`, function and enum inventories, while `schema-workspace/search-index.json` provides a compact global lookup index.

When the canonical DB contract changes, rebuild the cloud package and projections from a local checkout:

```bash
npm run db:contract:vendor
npm run schema:refresh
```

The vendor command defaults to the sibling `ai-engineer-db-contract` checkout. Use `AI_ENGINEER_DB_CONTRACT_PATH` or `--source=/absolute/path` when it lives elsewhere. It writes `vendor/aiengineer-database-contract-<version>.tgz`, pins it exactly, removes the previously vendored tarballs, and refreshes the lockfile/install. Cloud agents never need the sibling checkout.

The build verification intentionally checks binaries and skill files without requiring API keys. Runtime API access is checked separately with `npm run verify:secrets`.

## First authenticated proof

After the two API keys are available to the cloud agent, run:

```bash
npm run test:smoke
```

This performs one small Tavily search, one small Firecrawl search, and one headless browser navigation/screenshot. Outputs are written only to gitignored directories.

## Local skill maintenance

Discover or update project skills with the Skills CLI:

```bash
npx skills find "research tool"
npx skills check
```

Review skill changes before committing them because skills execute with the agent's permissions.

# Environment

Names only; never commit or print values. `.env.example` lists the same names. The owner holds the values in `BellLabs/.secrets/` (`aieng-db.env` for `AIENG_DB_*`, `tools.env` for the research tool keys). There are no fallback or alias names: the older `POSTGRES_URL*`, `SUPABASE_*` and Neo4j Aura variables are not read, and the AI Engineer Aura graph is retired.

## Variables

| Name | Required | Read by | Value from |
| --- | --- | --- | --- |
| `TAVILY_API_KEY` | yes (research) | `tvly` CLI; `scripts/verify-environment.mjs --require-secrets`; `scripts/cloud-smoke-test.sh` | Tavily account; `.secrets/tools.env` |
| `FIRECRAWL_API_KEY` | yes (research) | `firecrawl` CLI; `scripts/verify-environment.mjs --require-secrets`; `scripts/cloud-smoke-test.sh` | Firecrawl account; `.secrets/tools.env` |
| `AIENG_DB_ADMIN_DSN` | yes (database) | `scripts/research-cloud.mjs` (Postgres pool), `scripts/build-schema-workspace.mjs`, `scripts/verify-parallel-claim.mjs`, `scripts/verify-environment.mjs --require-secrets` | AI Engineer Supabase project, session pooler DSN; `.secrets/aieng-db.env` |
| `AIENG_DB_URL` | yes (storage) | `scripts/research-cloud.mjs` (Storage client: transcripts, run archives, intents); `scripts/verify-environment.mjs --require-secrets` | `https://<project-ref>.supabase.co`; `.secrets/aieng-db.env` |
| `AIENG_DB_SECRET_KEY` | yes (storage) | `scripts/research-cloud.mjs` (Storage client); `scripts/verify-environment.mjs --require-secrets` | Supabase server-only secret key; `.secrets/aieng-db.env` |
| `CONTEXT7_API_KEY` | optional | `scripts/verify-environment.mjs` (reported only); Context7 MCP definitions configured in the provider | Context7 account; `.secrets/tools.env` |
| `GH_TOKEN` | optional | `gh`, and git over HTTPS, in a cloud agent | Current fine-grained personal access token for `jbell-rusty-vantage` |
| `GITHUB_PERSONAL_ACCESS_TOKEN` | optional | GitHub MCP definitions configured in the provider, when they reference it | The same current token as `GH_TOKEN` |
| `AIENG_DB_SSL_ROOT_CERT` | recommended | Postgres pool in `research-cloud.mjs`, `build-schema-workspace.mjs`, `verify-parallel-claim.mjs` | Provider CA certificate; newlines encoded as `\n` |
| `AIENG_DB_SSL_MODE` | optional | same Postgres pool | `disable` for a local Supabase stack only; `no-verify` only for a known self-signed development endpoint, never in a cloud agent |
| `FIRECRAWL_NO_ENDPOINT_FEEDBACK`, `FIRECRAWL_NO_SEARCH_FEEDBACK` | recommended (`1`) | `firecrawl` CLI | constant `1` |
| `AI_ENGINEER_ENV_FILE` | optional, local | every script's `.env` loader (defaults to `./.env`) | absolute path to a local env file |
| `AI_ENGINEER_DB_CONTRACT_PATH` | optional, local | `scripts/vendor-database-contract.mjs`, `scripts/sync-database-types.mjs` | path to a local `ai-engineer-db-contract` checkout |

`npm run verify:environment` needs no secrets; `npm run verify:secrets` fails when any required name is missing and reports present names without values. The DSN is the schema-owner credential; least-privilege researcher/verifier/executor credentials are an open item (see [OPERATING-GUIDE.md](OPERATING-GUIDE.md#what-is-not-yet-ready-for-unattended-automation)).

The World's Fair report session does not need `AIENG_DB_ADMIN_DSN`. `npm run storage:context` reads private buckets with `AIENG_DB_URL` and `AIENG_DB_SECRET_KEY` only. There is no `RUNTIME_DSN` name. Mission commands still require `AIENG_DB_ADMIN_DSN`, the session-pooler URI.

Save those values as Runtime Secrets under My Secrets, applied to this repository. Personal secrets are injected for every environment of the repo. A secret saved on a different environment is not injected. The committed `.cursor/environment.json` install does not read secrets. Point an environment at that file only when the secrets already live as personal secrets for this repo; an environment that tracks the file may not show its own Secrets section.

`GH_TOKEN` and `GITHUB_PERSONAL_ACCESS_TOKEN` are one fine-grained personal access token, saved under both names. `gh` reads `GH_TOKEN`. Regenerating the token revokes the previous value immediately, so write the new value into both names before the next session. A session keeps the values it started with. `gh api user` must return `jbell-rusty-vantage`. A `401` means a name still holds the revoked token. The token needs Contents and Pull requests access to this repository. The World's Fair merge steps are in [`.agents/skills/worlds-fair-report/references/merge.md`](../.agents/skills/worlds-fair-report/references/merge.md).

Report runs can reach Tavily, Firecrawl, Context7, and Supabase through the provider's MCP servers when those servers are connected. The research CLI still reads the `AIENG_DB_*` names above, and the `tvly` / `firecrawl` binaries still read their API keys. On 2026-11-30 a Cursor cloud agent had `CONTEXT7_API_KEY` in the shell and reached Tavily and Firecrawl only through MCP. Context7 MCP reported a monthly quota error; the HTTPS API documented in [../knowledge/README.md](../knowledge/README.md) succeeded with the key. Do not print any of these values.

Local runs: copy `.env.example` to the git-ignored `.env`. Scripts load it with `process.loadEnvFile`; values already in the process environment win.

## Setting the variables in a cloud agent

Each provider reaches the repository through its own GitHub app installation. Set the names above in the provider's environment settings, never in a prompt or committed file.

### Cursor Cloud Agents

1. Create (or update) a Cloud Agent environment for this repository. Cursor builds `.cursor/Dockerfile` and runs the `.cursor/environment.json` install hook (`npm ci && npm run verify:environment`).
2. Add the variables under the environment's **Secrets**. They are injected into the agent's process environment.
3. Start an agent and run `npm run verify:secrets`.

### Codex cloud

1. Create an environment for this repository with a Node 24 image and the setup script below.
2. Codex removes **secrets** before the agent phase starts; they are visible only to the setup script. Variables the research CLI needs at run time (the required rows above) must therefore be **environment variables**, or the setup script must write them into the git-ignored `.env`. Prefer environment variables and treat them as visible to the agent.
3. Agent-phase internet access is off by default. Allow at least the Tavily, Firecrawl and Supabase API hosts and the Supabase pooler host, plus the npm/PyPI registries used by setup.

### Claude Code on the web

1. Create a cloud environment for this repository and add the variables in its **environment variables** field (`.env` format).
2. Use the setup script below.
3. The default **Trusted** network level allows package registries only. Choose **Custom** and allow the Tavily, Firecrawl and Supabase API hosts and the Supabase pooler host. Direct Postgres connections (`AIENG_DB_ADMIN_DSN`) are not HTTP; confirm the environment's egress permits them before relying on the CLI's database commands.

### Setup script for Codex cloud and Claude Code on the web

These providers do not read `.cursor/`. The script mirrors `.cursor/Dockerfile` (keep the pins identical when either changes):

```bash
sudo apt-get update && sudo apt-get install -y --no-install-recommends \
  ffmpeg jq pipx poppler-utils postgresql-client ripgrep unzip
npm install --global agent-browser@0.35.1 firecrawl-cli@1.23.3
pipx install tavily-cli==0.1.6
agent-browser install --with-deps
npm ci
npm run verify:environment
```

Neither provider's setup was exercised from this repository yet; `verify:environment` is the check that the tools are present.

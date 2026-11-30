The research CLI reads `AIENG_DB_*` and `public.research_starter_videos`. This Cursor environment has neither. World's Fair report runs use the Supabase connector and `docs/SUBAGENT-CONTRACT.md` instead of these commands.

<!-- BEGIN GENERATED: semantic-map -->
## Code navigation: scripts

Research CLI, environment checks, and schema projections.

Full interfaces, dependencies, tests, and architecture: [semantic map](../docs/agents/CODE-MAP.md). Paths in the rows below are repository-relative.

| Module | Responsibility | Enter |
|---|---|---|
| [research-cli](../docs/agents/CODE-MAP.md#research-cli) | Mission-scoped research, claim/status, intent, and artifact lifecycle command implementation. | scripts/research-cloud.mjs |
| [schema-projection](../docs/agents/CODE-MAP.md#schema-projection) | Builds search-first schema snapshots and synchronizes a pinned database contract. | scripts/build-schema-workspace.mjs |
| [environment](../docs/agents/CODE-MAP.md#environment) | Checks pinned environment tooling and optional secret presence. | scripts/verify-environment.mjs |

Descriptions are maintained in `.agent-docs/modules.json` at the repository root. Do not edit this generated block.
<!-- END GENERATED: semantic-map -->

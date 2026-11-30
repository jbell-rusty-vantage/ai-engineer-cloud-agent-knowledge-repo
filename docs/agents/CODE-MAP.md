<!-- BEGIN GENERATED: semantic-map -->
# Semantic code map

Generated from reviewed module descriptions and current selected source files. Package dependencies/exports/script names are extracted from manifests; relationships and ownership are authored. This is not a complete import graph or proof that a designed capability is implemented.

Paths below are repository-relative. Use the task routes, then search the module heading. Follow accepted architecture docs for decisions; proposed/reference/deprecated documents retain those labels.

## Task routes

- Change research commands or intents: [research-cli](#research-cli) → [intent-contract](#intent-contract)
- Refresh a schema projection: [schema-projection](#schema-projection)
- Choose a research video: [video-selection](#video-selection)
- Write a research report bundle: [knowledge-reports](#knowledge-reports)
- Complete one World's Fair video report: [knowledge-reports](#knowledge-reports) → [environment](#environment)

## Modules

| Module | Source | Responsibility | State |
|---|---|---|---|
| [research-cli](#research-cli) | scripts | Mission-scoped research, claim/status, intent, and artifact lifecycle command implementation. | implemented |
| [schema-projection](#schema-projection) | scripts | Builds search-first schema snapshots and synchronizes a pinned database contract. | implemented |
| [environment](#environment) | scripts | Checks pinned environment tooling and optional secret presence. | implemented |
| [intent-contract](#intent-contract) | contracts | JSON schema for research ingestion intents. | implemented |
| [video-selection](#video-selection) | video-workspace | Video qualification and prioritization operating guide. | implemented |
| [knowledge-reports](#knowledge-reports) | knowledge | File-based research tracks and source-attributed report bundles until ingestion is connected. | implemented |

## research-cli

**scripts** · module · implemented

Mission-scoped research, claim/status, intent, and artifact lifecycle command implementation.

**Enter:** [`scripts/research-cloud.mjs`](../../scripts/research-cloud.mjs)
**Interface:** research:cloud command tree.
**Package:** not a standalone package
**Export subpaths:** none declared. Declared metadata; build outputs are not read.
**Declared internal package dependencies:** none declared
**Other runtime dependencies:** none declared
**Reviewed runtime/data relationships:** [intent-contract](#intent-contract)
**Checks:** No specific test anchor registered.
- Mutations require explicit apply/admission state; inspect command semantics before execution.

**Architecture and detailed docs:**

- [reference] [`README.md`](../../README.md) — Purpose, tracks, tooling, and report bundles
- [reference] [`docs/OPERATING-GUIDE.md`](../../docs/OPERATING-GUIDE.md) — Operating guide: procedures, supervised run prompts, invariants

## schema-projection

**scripts** · module · implemented

Builds search-first schema snapshots and synchronizes a pinned database contract.

**Enter:** [`scripts/build-schema-workspace.mjs`](../../scripts/build-schema-workspace.mjs), [`scripts/sync-database-types.mjs`](../../scripts/sync-database-types.mjs), [`scripts/vendor-database-contract.mjs`](../../scripts/vendor-database-contract.mjs)
**Interface:** Schema projection/type sync commands.
**Package:** not a standalone package
**Export subpaths:** none declared. Declared metadata; build outputs are not read.
**Declared internal package dependencies:** none declared
**Other runtime dependencies:** none declared
**Reviewed runtime/data relationships:** none declared
**Checks:** No specific test anchor registered.
- schema-workspace contains projections; ai-engineer-db-contract owns the canonical schema.

**Architecture and detailed docs:**

No module-specific architecture document registered. Do not infer a design decision from the folder name.

## environment

**scripts** · module · implemented

Checks pinned environment tooling and optional secret presence.

**Enter:** [`scripts/verify-environment.mjs`](../../scripts/verify-environment.mjs), [`scripts/storage-context.mjs`](../../scripts/storage-context.mjs), [`.cursor/environment.json`](../../.cursor/environment.json)
**Interface:** verify:environment, secret checks, and storage:context read-only bucket access.
**Package:** not a standalone package
**Export subpaths:** none declared. Declared metadata; build outputs are not read.
**Declared internal package dependencies:** none declared
**Other runtime dependencies:** none declared
**Reviewed runtime/data relationships:** none declared
**Checks:** No specific test anchor registered.

**Architecture and detailed docs:**

- [reference] [`README.md`](../../README.md) — Purpose, tracks, tooling, and report bundles
- [reference] [`docs/OPERATING-GUIDE.md`](../../docs/OPERATING-GUIDE.md) — Operating guide: procedures, supervised run prompts, invariants
- [reference] [`docs/ENVIRONMENT.md`](../../docs/ENVIRONMENT.md) — Variables, readers and cloud-provider secret setup

## intent-contract

**contracts** · module · implemented

JSON schema for research ingestion intents.

**Enter:** [`contracts/ingestion-intent.schema.json`](../../contracts/ingestion-intent.schema.json)
**Interface:** Validated intent payload shape.
**Package:** not a standalone package
**Export subpaths:** none declared. Declared metadata; build outputs are not read.
**Declared internal package dependencies:** none declared
**Other runtime dependencies:** none declared
**Reviewed runtime/data relationships:** none declared
**Checks:** No specific test anchor registered.

**Architecture and detailed docs:**

- [reference] [`ENTITY_TAXONOMY.md`](../../ENTITY_TAXONOMY.md) — Entity identity and ingestion rules

## video-selection

**video-workspace** · procedure · implemented

Video qualification and prioritization operating guide.

**Enter:** [`video-workspace/README.md`](../../video-workspace/README.md)
**Interface:** Research CLI selection modes and preflight procedure.
**Package:** not a standalone package
**Export subpaths:** none declared. Declared metadata; build outputs are not read.
**Declared internal package dependencies:** none declared
**Other runtime dependencies:** none declared
**Reviewed runtime/data relationships:** [research-cli](#research-cli)
**Checks:** No specific test anchor registered.

**Architecture and detailed docs:**

- [reference] [`docs/OPERATING-GUIDE.md`](../../docs/OPERATING-GUIDE.md) — Operating guide: procedures, supervised run prompts, invariants

## knowledge-reports

**knowledge** · procedure · implemented

File-based research tracks and source-attributed report bundles until ingestion is connected.

**Enter:** [`knowledge/README.md`](../../knowledge/README.md), [`.agents/skills/worlds-fair-report/SKILL.md`](../../.agents/skills/worlds-fair-report/SKILL.md)
**Interface:** Track briefs, report bundles, and one World's Fair video report session, newest published first.
**Package:** not a standalone package
**Export subpaths:** none declared. Declared metadata; build outputs are not read.
**Declared internal package dependencies:** none declared
**Other runtime dependencies:** none declared
**Reviewed runtime/data relationships:** none declared
**Checks:** No specific test anchor registered.
- Leave database tables unchanged while the schema is in development. Do not commit private bucket bytes.

**Architecture and detailed docs:**

- [reference] [`README.md`](../../README.md) — Purpose, tracks, tooling, and report bundles
- [accepted] [`knowledge/README.md`](../../knowledge/README.md) — Research tracks, report bundles, and attribution rules
<!-- END GENERATED: semantic-map -->

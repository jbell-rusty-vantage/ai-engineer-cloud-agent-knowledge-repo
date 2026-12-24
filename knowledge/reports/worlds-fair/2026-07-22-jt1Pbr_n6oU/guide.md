# Guide — jt1Pbr_n6oU

Status is draft. Heard strings stay beside printed strings.

## Prerequisites

- Catalog date 2026-07-22 is not storage `created_at` 2026-08-23 (`c6`).
- The unnamed speaker stays beside printed Mike Phipps (`c1`, `c3`, `c4`).
- Heard tacet knowledge stays beside printed tacit knowledge (`c9`, `c10`).
- Heard Neo4j stays beside heard Neoforj and printed Neo4j (`c13`).
- Heard chat GPT stays beside printed ChatGPT (`c23`, `c24`).
- Heard pass at one stays beside printed pass@1 (`c30`, `c31`).

## Directions

1. `ai_platforms_developer_tooling` — SIP rollout and printed speaker identity (`c11`, `c12`, `c32`–`c34`).
2. `retrieval_search_knowledge` — graph hierarchies, documents, and full-text indexes (`c13`, `c18`–`c22`).
3. `ai_data_engineering` — lakehouse, curation, and data-owner knowledge (`c9`, `c10`, `c14`–`c17`).
4. `tools_protocols_integrations` — MCP serving, fork claim, and Neo4j MCP setup (`c23`–`c29`, `c39`, `c40`).
5. `evaluation_testing_benchmarking` — retrieval evals and talk-page pass@1 figures (`c30`, `c31`).

Application domain facets: `search_and_knowledge`, `data_and_analytics`.

## Entity layer

The recording never names the speaker (`c1`). Printed pages name Mike Phipps of the Gates Foundation (`c2`, `c4`). Continuity match_count is 0 (`c7`). The organization page prints the Gates Foundation name change in 2025 (`c34`).

## Industry layer

SIP is presented as an internal platform rolled out across the foundation (`c11`, `c12`). The chat UI is described as not defensible; MCP is the serving path (`c23`, `c24`). The 2023 annual report prints $7.75B total charitable support (`c32`). About-page 2025 facts are later (`c33`). No public SIP customer deployment was found (`c41`).

## Technical research layer

The talk's method is a curated lakehouse feeding a knowledge graph built for agents (`c14`, `c15`). Hierarchies differ: funding is additive, management needs derived rollup edges, and people records stitch siloed systems (`c18`, `c19`). Documents are chunked and connected to structured entities (`c20`, `c21`). Neo4j full-text index docs describe content matching; they do not describe the foundation's index (`c22`).

The recording names no paper and no SIP repository (`c35`). `neo4j/mcp` is a public MCP server (`c26`, `c36`). Talk-day README env names differ from the later README (`c26`). Current install docs print `uvx neo4j-mcp-server` (`c27`).

## Setup

Talk-day README: `pip install neo4j-mcp-server` (`c26`). See `sn1`.

Current installation docs: `uvx neo4j-mcp-server` (`c27`). See `sn2`.

Talk-day README configuration uses `NEO4J_URI` and `NEO4J_READ_ONLY` (`c26`). See `sn3`.

These snippets do not show that the Gates Foundation installed Neo4j MCP.

## Configuration

Neo4j MCP introduction docs require a running Neo4j instance and the APOC plugin (`c28`). MCP introduction docs define the protocol (`c29`).

## Code

Talk-day README tools include `get-schema` and `read-cypher` (`c26`). The talk page says Claude checks the SIP schema and runs a Cypher query (`c40`).

## Failure modes

- Equating the unnamed speaker to printed Mike Phipps (`c3`).
- Equating heard Neoforj to printed Neo4j (`c13`).
- Treating current `uvx` install docs as the talk-day README (`c27`).
- Treating talk-page pass@1 figures as independently measured (`c31`).
- Treating 2025 About-page employee counts as the spoken 4,000-person rollout (`c11`, `c33`).

## Course-platform notes

- Learning objective: explain why a data model and reporting conventions can outlast a chat UI (`c9`, `c23`).
- Learning objective: separate three hierarchy types in one graph (`c18`, `c19`).
- Misconception: a public Neo4j MCP server is the SIP repository (`c36`).
- Discussion prompt: when should a live graph query, rather than a stored answer, be the eval reference (`c30`, `c31`)?

## Market-research notes

- Actor: printed Mike Phipps, Gates Foundation (`c2`, `c4`).
- Offer: internal SIP graph served through MCP (`c11`, `c24`).
- Packaging: public Neo4j MCP install lines exist; SIP itself was not found as a public product (`c26`, `c36`).
- Dates: catalog and YouTube 2026-07-22; annual report page published 2024-08-26; AI principles article 2023-05-21 (`c5`, `c32`, `c38`).

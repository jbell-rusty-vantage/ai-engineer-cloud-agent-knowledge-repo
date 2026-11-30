# Team

The parent leads one video. Cursor subagent types match the file names in `.cursor/agents/`. On a provider that does not load those types, read the file as the role brief and do the role in a separate step. Pass the video id, the run directory, and the direction when the role is a direction team.

Do not delegate to `research-coordinator`, `entity-selector`, `source-intelligence`, `claim-evidence-specialist`, `evidence-verifier`, `metric-prober`, `intent-builder`, or `timeline-synthesizer`.

## Order

1. Parent: merge earlier report branches, then ledger, catalog, `storage:context queue`, transcript download.
2. `intake-analyst`. Stop the directions until `intake/continuity.json` exists.
3. Parent: `directions.json`, one to five category codes, using Drive `taxonomy.json` version 1.0.0.
4. For each direction, in order: `source-scout`, `source-extractor`, `docs-specialist`. Independent directions run together.
5. Parent: `report.md`, `guide.md`, and the bundle files in `knowledge/automations/worlds-fair-video.md`.
6. `bundle-verifier`. This deployment did not write the guide. The parent applies its rejections.
7. Parent: confirm `gh api user` is `jbell-rusty-vantage`, then commit, open a pull request, and merge by pushing to `main` when the diff stays on the allowed paths. Use [merge](merge.md). A 401 or a 403 from GitHub means the branch has not landed.
8. `drive-transmitter` only after that merge.
9. Parent: append the `transmitted` ledger line and merge that receipt.

## What each role returns

| Role | File | Must return | Must not |
| --- | --- | --- | --- |
| `intake-analyst` | `.cursor/agents/intake-analyst.md` | `intake/summary.md`, `intake/entities.json`, `intake/continuity.json` | Choose directions, write the guide, or treat the August packet as evidence |
| `source-scout` | `.cursor/agents/source-scout.md` | Exact Tavily queries and a URL shortlist for one direction | Firecrawl a page or add a URL outside the question |
| `source-extractor` | `.cursor/agents/source-extractor.md` | Captures, locators, repo commit or tag, arXiv id when the scout named one | Search for new URLs or commit a PDF |
| `docs-specialist` | `.cursor/agents/docs-specialist.md` | Library id, version, and the doc section for setup or configuration | Establish a paper, a case study, or revenue |
| `bundle-verifier` | `.cursor/agents/bundle-verifier.md` | Accepted and rejected claim ids with reasons | Widen the question or rewrite the guide |
| `drive-transmitter` | `.cursor/agents/drive-transmitter.md` | Drive folder id, folder URL, and `transmission.json` file ids | Upload the transcript, the run directory, or secrets |

## Checks the parent keeps

- Continuity matches a person on name plus organization. A shared surname is not a match. AWS is not Amazon. DeepMind is not Google. Azure is not Microsoft.
- Every direction looks for a repository, a paper, a case study, and a demonstration. An `insufficient` claim records that the search happened.
- Agent orchestration needs the strategy, the framework, and the tools, with the division named, when the direction is `agent_architecture_harnesses` or `orchestration_durable_execution`.
- A snippet with `runnable` true was copied from the cited file or doc. The verifier drops a snippet it cannot find there.
- The guide cites claim ids. Course-platform and market-research notes cite claim ids.

Tavily is discovery. Firecrawl is the capture of a URL already chosen. Context7 is documentation for a package already named.

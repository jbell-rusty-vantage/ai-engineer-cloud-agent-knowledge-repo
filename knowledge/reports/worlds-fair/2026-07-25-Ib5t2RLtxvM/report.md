# From Agent Traces to Agent Simulations — Ib5t2RLtxvM

## Question

What do the storage transcript, the YouTube page, the talk page, Harbor, and Terminal-Bench establish about Ib5t2RLtxvM, keeping spoken names separate from printed names?

## Scope and method

Track `worlds-fair`. Catalog `published_on` is 2026-07-25. Storage `created_at` is 2026-08-22T20:33:08.737Z and is not a publication date (`c6`). The Snorkel World's Fair page dates the session July 1, 2026 (`c7`).

Tavily MCP and HTTPS returned HTTP 432. Direction scouts returned empty shortlists (`c31`). The parent pass opened the YouTube page, the talk page, the speaker page, Snorkel pages, Harbor docs and READMEs, Terminal-Bench pages, the arXiv abstract, Arize, and SWE-bench with Firecrawl and GitHub reads. The August packet was a lead, not evidence. Transcript text is not copied.

Continuity found five company matches and no person match (`c32`). Earlier Snorkel talks have no committed bundle. `iqloyWCGYQQ` names Snorkel AI as a collaborator and Parth Asawa as speaker. This guide names those talks and does not retell them.

## Findings

- The recording says Rustam, leading the AI platform team at Snorkel, and later Snorkel AI. It does not say a surname (`c1`). YouTube, the talk page, and the speaker page print Rustem Feyzkhanov (`c2`, `c3`, `c4`). Those strings were not equated (`c5`).
- The recording argues for a private benchmark built from production traces and run as offline simulation, scored on success, cost, latency, and retries (`c8`, `c37`).
- Heard public-benchmark names are SweepBench, TerminalBench or Terminal Bench, and Co- Bench (`c9`). The talk page prints SWE-bench and Terminal-Bench and does not print Co-Bench (`c10`). The YouTube description prints WebArena (`c11`). Those strings stay separate (`c12`).
- The recording names Harbor format, instruction.md, Dockerfile or Docker Compose, Oracle, verifiers, and metadata (`c13`). Current Harbor docs also name task.toml, solve.sh, and test.sh (`c15`, `c16`).
- Talk-day Harbor README install lines are `uv tool install harbor` and `pip install harbor`, and the example model is `anthropic/claude-opus-4-1` (`c18`). The current README example uses `anthropic/claude-opus-5-5` (`c19`).
- arXiv 2601.11868, submitted 2026-01-17, describes Terminal-Bench 2.0 as 89 tasks and less than 65 percent for frontier models and agents (`c21`). The current tbench.ai heading is TERMINAL-BENCH 4.1 (`c22`).
- The recording says Arize in the experiment sentence and a rise in a later observability sentence. The talk-page essay prints Arize (`c24`).
- Split, training, and harness wording disagree between the recording and the talk-page essay (`c26`, `c27`, `c28`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1` | asserted | `s1` |
| `c2` | asserted | `s3` |
| `c3` | asserted | `s4` |
| `c5` | asserted | `s1`, `s3`, `s4`, `s5` |
| `c9` | asserted | `s1` |
| `c10` | asserted | `s4` |
| `c11` | asserted | `s3` |
| `c15` | asserted | `s8` |
| `c18` | asserted | `s11` |
| `c21` | asserted | `s14` |
| `c26` | contested | `s1`, `s4` |
| `c27` | contested | `s1`, `s4` |
| `c28` | contested | `s1`, `s4` |
| `c33` | insufficient | `s1`, `s4`, `s6`, `s7` |
| `c38` | insufficient | `s10`, `s12` |

## Open questions

- Which printed computer-use benchmark, if any, the heard name Co- Bench denotes. No captured page prints Co-Bench (`c9`, `c10`, `c30`).
- Whether a public Snorkel repository implements this private-benchmark harness (`c38`).
- Whether a named customer deployment exists beyond Snorkel's own simulation-scale claim (`c33`).

## Downstream notes

### Course platform

- Keep spoken and printed names separate before teaching the Harbor file layout (`c5`, `c13`, `c15`).
- Install Harbor from the cited docs and talk-day README (`c17`, `c18`).
- Treat public-benchmark names as source-specific strings (`c9`, `c10`, `c11`).

### Market research

- Actors are the heard AI platform team at Snorkel, the printed Snorkel AI speaker, Harbor Framework, Terminal-Bench hosted by Harbor and Laude Institute, and Arize (`c3`, `c20`, `c23`, `c25`).
- The operating claim is millions of agent simulations per month, with no named external customer (`c8`, `c33`).
- Dates to keep apart: session 2026-07-01, catalog and YouTube 2026-07-25, paper 2026-01-17, storage 2026-08-22 (`c6`, `c7`, `c21`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Storage transcript | `ai-engineer-transcripts/ai-dot-engineer/Ib5t2RLtxvM.txt` |
| `s3` | YouTube watch page | https://www.youtube.com/watch?v=Ib5t2RLtxvM |
| `s4` | Talk page | https://ai.engineer/talks/Ib5t2RLtxvM-from-agent-traces-agent-simulations |
| `s8` | Harbor task overview | https://docs.harborframework.com/tasks/overview |
| `s11` | Harbor README at talk-day commit | `ff69e554fac1c751aa608e03de027db9043a2eac` |
| `s14` | Terminal-Bench arXiv abstract | https://arxiv.org/abs/2601.11868 |

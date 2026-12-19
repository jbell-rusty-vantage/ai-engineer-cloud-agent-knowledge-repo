# Building Closed-Loop Evals for a Multimodal Agent at Scale — 31GUkCBD-Uc

## Question

What do the storage transcript, the YouTube page, the talk page, speaker pages, Arize docs, and Uber's Q1 2026 results establish about 31GUkCBD-Uc, keeping spoken names separate from printed names?

## Scope and method

Track `worlds-fair`. Catalog `published_on` is 2026-07-24. Storage `created_at` is 2026-08-22T20:33:35.505Z and is not a publication date (`c6`).

Tavily MCP and HTTPS returned HTTP 432. Direction scouts returned no Tavily URL. The parent pass opened the YouTube page, the talk page, speaker pages, Arize docs, Uber Q1 2026 results, a 2022 Uber Eats image-storage post, a ZenML secondary page, two GitHub profiles, OpenTelemetry docs, and OpenInference docs. The August packet was a lead, not evidence. Transcript text is not copied.

Continuity found no earlier Uber talk and no person match (`c36`).

## Findings

- The recording says Jay, Sonya, and later Somya. It does not say the surnames (`c1`). YouTube, the talk page, and the speaker pages print Soumya Gupta and Jai Chopra (`c2`, `c3`, `c4`). Those strings were not equated (`c4`).
- The recording says computer vision team at Aruba, then later Uber and Uber Eats. Heard Aruba and Rue Ba were not equated to Uber (`c5`). The catalog cell prints Uber Technologies, Inc. (`c6`).
- YouTube prints Applied AI team. The Jai Chopra speaker page prints computer-vision team (`c7`).
- The recording's marketplace figures are about 90 billion run rate, millions of items monthly, 20 percent growth, and 10,000 cities (`c8`). Uber's 6 May 2026 release prints Delivery Gross Bookings 25,992 under a table header that says In millions, except percentages (`c9`). Those figures were kept separate.
- The pipeline is route, edit in a QA loop, then publish (`c11`, `c12`). Router eval uses a confusion matrix and recall (`c13`, `c14`). Enhancement uses pass at K and pairwise comparison (`c16`, `c17`, `c18`, `c19`).
- Failure modes include added shrimp, sushi source or sauce, a ceramic bowl, and an unsure wonton count (`c20`, `c21`). Publish-ready QA is a Swiss cheese second gate (`c22`).
- The recording says logging at Uber uses our eyes and does not say Arize (`c23`). The talk page names Arize (`c24`). Arize docs name OpenTelemetry and OpenInference (`c25`).
- Drift sampling, a diagnoser, reflect and synthesize, an agent store, and rollback are in the recording (`c26`) and on the talk page (`c27`). Dog-fooding and sliced conversion are further loops (`c28`, `c29`).
- No model vendor is named (`c30`). No public enhancement-agent repository or paper was found (`c31`, `c32`).
- The 2022 Uber Eats post is image deduplication, not this agent (`c33`). ZenML is a secondary writeup (`c34`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1` | asserted | `s1` |
| `c2` | asserted | `s3` |
| `c3` | contested | `s3`, `s4` |
| `c4` | asserted | `s1`, `s3`, `s4`, `s5`, `s6` |
| `c5` | asserted | `s1` |
| `c6` | asserted | `s2` |
| `c7` | asserted | `s1`, `s3`, `s5`, `s6` |
| `c8` | asserted | `s1` |
| `c9` | asserted | `s10` |
| `c10` | asserted | `s1` |
| `c11` | asserted | `s1` |
| `c12` | asserted | `s4` |
| `c13` | asserted | `s1` |
| `c14` | asserted | `s4` |
| `c15` | asserted | `s1`, `s4` |
| `c16` | asserted | `s1` |
| `c17` | contested | `s1`, `s4` |
| `c18` | asserted | `s1` |
| `c19` | asserted | `s4` |
| `c20` | asserted | `s1` |
| `c21` | asserted | `s4` |
| `c22` | asserted | `s1`, `s4` |
| `c23` | asserted | `s1` |
| `c24` | asserted | `s4` |
| `c25` | asserted | `s8` |
| `c26` | asserted | `s1` |
| `c27` | asserted | `s4` |
| `c28` | asserted | `s1` |
| `c29` | asserted | `s4` |
| `c30` | asserted | `s1`, `s4` |
| `c31` | insufficient | `s13`, `s14`, `s6` |
| `c32` | insufficient | `s3`, `s4` |
| `c33` | asserted | `s12` |
| `c34` | provisional | `s11` |
| `c35` | asserted | `s16`, `s17` |
| `c36` | asserted | `s2` |
| `c37` | asserted | `s6`, `s3`, `s1` |
| `c38` | asserted | `s1`, `s4` |

## Open questions

- No public repository for the enhancement agent (`c31`).
- No paper (`c32`).
- Whether pass at K is cumulative or measured only at iteration K is unspecified on the talk page (`c17`).
- Heard our eyes is not settled as Arize by the recording (`c23`, `c24`).

## Downstream notes

### Course platform

- Teach the split between router recall and enhancement pairwise comparison (`c13`, `c18`).
- Keep heard names off printed speaker names (`c4`).
- Ask why a six-wing photo can be a recall miss (`c38`).

### Market research

- Actors are the heard speakers, the printed Soumya Gupta and Jai Chopra names, and Uber Eats (`c1`, `c2`, `c5`).
- The opened pages describe an internal production agent. They print no price (`c12`, `c31`).
- Q1 2026 Delivery Gross Bookings print 25,992 under a millions header. That filing figure is not the talk's 90 billion run-rate sentence (`c8`, `c9`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Storage transcript 31GUkCBD-Uc | `ai-engineer-transcripts/ai-dot-engineer/31GUkCBD-Uc.txt` |
| `s2` | Drive catalog.md | line 848 |
| `s3` | YouTube watch page | https://www.youtube.com/watch?v=31GUkCBD-Uc |
| `s4` | Talk page | https://ai.engineer/talks/31GUkCBD-Uc-building-closed-loop-evals-multimodal-agent |
| `s5` | Speaker page Soumya Gupta | https://ai.engineer/speakers/soumya-gupta |
| `s6` | Speaker page Jai Chopra | https://ai.engineer/speakers/jai-chopra |
| `s7` | Organization page Uber | https://ai.engineer/orgs/uber |
| `s8` | Arize AX Tracing Concepts | https://arize.com/docs/ax/instrument/what-are-traces |
| `s9` | Arize Evaluating Agents | https://arize.com/docs/ax/concepts/evaluators/evaluating-agents |
| `s10` | Uber Q1 2026 results | investor.uber.com release dated 2026-05-06 |
| `s11` | ZenML case study | secondary |
| `s12` | Uber Eats image dedupe post | 2022-09-08 |
| `s13` | GitHub guptasoumya | profile |
| `s14` | GitHub jaichopra | profile |
| `s15` | Arize-ai/openinference | commit 7711f0b9 |
| `s16` | OpenTelemetry Python getting started | pip install line |
| `s17` | openinference-instrumentation README | pip install line |

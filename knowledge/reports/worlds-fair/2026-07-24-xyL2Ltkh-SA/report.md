# How Evals and Prompts Shape Agent Behavior — Preetika Bhateja & Daniel Bump, YouTube Ads

Status is draft. Transcript text is not copied.

## Question

What do the storage transcript, the YouTube page, the talk page, speaker pages, the Day 3 schedule, and sessions.json establish about xyL2Ltkh-SA, keeping spoken names separate from printed names?

## Scope and method

Track `worlds-fair`. One video, catalog `published_on` 2026-07-24, `date_basis` `catalog_published` (`c6`). Tavily MCP and HTTPS returned HTTP 432. Direction scouts returned no Tavily URL. The parent pass opened the YouTube page, the talk page, speaker pages, the schedule, sessions.json, the Google org page, ZenML, the Google Cloud eval article, arXiv 2307.13702, and the printed X and LinkedIn URLs (`c28`). The August packet was a lead, not evidence. The storage transcript is `ai-engineer-transcripts/ai-dot-engineer/xyL2Ltkh-SA.txt`.

## Findings

- The recording does not name the speakers in the opening. Later it says Daniel. The close says Daniel and Pratika (`c1`). YouTube, the talk page, and the speaker pages print Preetika Bhateja and Daniel Bump (`c2`, `c3`, `c4`). Those strings were not equated (`c4`).
- The YouTube description, the schedule, and sessions.json also print Chris Souza (`c2`, `c7`). The recording does not (`c1`). The speaker URL `chris-souza` returned HTTP 404 (`c4`).
- The recording says the YouTube ads team and image and video models for YouTube ads. It does not say Google (`c5`). The catalog cell prints Google (`c5`). YouTube Ads is the division. DeepMind is not Google.
- The schedule title prints Model Whisperers (`c7`). The YouTube title does not (`c2`). The schedule event day is Wed 7/1 (`c7`). Catalog publication is 2026-07-24 (`c6`).
- Printed seed-asset language is on YouTube and sessions.json (`c8`). The recording does not say seed-asset (`c8`).
- Foundation order in the recording: LLM friendly tools, critique agent with a remediation loop, then evals (`c9`). The talk page restates that order (`c10`).
- Early vibing, scaled raiders, golden sets, negative tests, rubrics, explanations, and multi-output ads ratings are in the recording (`c11`, `c12`). The talk page prints raters and a three-dimension table (`c13`).
- Heard LLM raiders, auto raiders, and LMS judges stay separate from printed LLM-as-judge (`c14`).
- The disclaimer example is in the recording: detected, then removed, missed by a categorical pass rate (`c15`). Talk-page and ZenML disclaimer strings were kept separate where they differ (`c16`).
- Test-set refresh, precision and recall, pattern coverage, online evals, and launch gates are in the recording (`c17`) and on the talk page (`c18`).
- No public repository (`c21`). No talk paper (`c22`). No package (`c25`). No model id (`c31`). Strategy is in the recording; framework and tools have no public source (`c26`).
- Continuity found no earlier YouTube Ads talk (`c29`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1` | asserted | `s1` |
| `c2` | asserted | `s3` |
| `c4` | asserted | `s1`, `s3`, `s4`, `s5`, `s6`, `s7` |
| `c5` | asserted | `s1`, `s2` |
| `c7` | contested | `s3`, `s8`, `s9` |
| `c8` | asserted | `s1`, `s3`, `s8` |
| `c15` | asserted | `s1` |
| `c16` | contested | `s1`, `s4`, `s11` |
| `c21` | insufficient | `s1`, `s16` |
| `c22` | insufficient | `s1`, `s4`, `s12`, `s13` |
| `c26` | insufficient | `s1`, `s4`, `s16` |

## Open questions

- Whether Chris Souza spoke is unsettled by the storage transcript (`c1`, `c7`).
- No public harness, paper, or model id (`c21`, `c22`, `c31`).
- Talk-page further reading is not a method source for this talk (`c22`, `c23`, `c24`).

## Downstream notes

### Course platform

- Keep heard Daniel and Pratika separate from printed Preetika Bhateja and Daniel Bump (`c4`).
- Teach the foundation order before scaled evals (`c9`).
- Use the disclaimer trace as the failure that a pass rate missed (`c15`).

### Market research

- Actors: heard YouTube ads team; printed Google; printed YouTube Ads (`c5`).
- Offer: internal eval practice for image and video ads agents. No public repository (`c21`).
- Dates: event 2026-07-01 on the schedule; YouTube and catalog 2026-07-24 (`c6`, `c7`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Storage transcript xyL2Ltkh-SA | `ai-engineer-transcripts/ai-dot-engineer/xyL2Ltkh-SA.txt` |
| `s3` | YouTube watch page | https://www.youtube.com/watch?v=xyL2Ltkh-SA |
| `s4` | Talk page | https://ai.engineer/talks/xyL2Ltkh-SA-evals-prompts-shape-agent-behavior |
| `s5` | Speaker page Preetika Bhateja | https://ai.engineer/speakers/preetika-bhateja |
| `s6` | Speaker page Daniel Bump | https://ai.engineer/speakers/daniel-bump |
| `s8` | sessions.json | https://ai.engineer/worldsfair/2026/sessions.json |
| `s9` | Schedule Day 3 | https://www.ai.engineer/worldsfair/schedule?day=3&session=363 |

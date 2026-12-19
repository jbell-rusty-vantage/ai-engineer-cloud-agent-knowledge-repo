# The Future of Evals: From LLM as a Judge to Agent as a Judge — q2JrUKBMf0w

Status is draft. Spoken strings and printed strings stay separate.

## Question

What do the storage transcript, the YouTube page, the talk page, speaker and organization pages, Arize posts and docs, and the Phoenix repository establish about q2JrUKBMf0w, keeping heard Aparna, Arize, and Alex separate from printed Aparna Dhinakaran, Arize AI, and Alyx?

## Scope and method

Track `worlds-fair`. Queue `date_basis` is `catalog_published`. Catalog `published_on` is 2026-07-24. Storage `created_at` is 2026-08-22T20:34:13.217Z and is not a publication date (`c6`). The storage transcript was read from bucket `ai-engineer-transcripts`, object `ai-dot-engineer/q2JrUKBMf0w.txt` (`c1`). Tavily MCP and HTTPS returned HTTP 432, so direction scouts returned no URL (`c24`). Firecrawl captured the YouTube page named by the video id and the talk page named in the YouTube description. The parent pass then opened talk-page resource URLs, the Phoenix README, and Context7 HTTPS after the MCP quota error (`c27`). Transcript text is not copied.

Continuity found earlier Arize AI catalog rows, including transmitted talk 9HbzAWnKbo4, and no person match (`c23`, `c34`). The guide names that earlier Signal talk instead of repeating it.

## Findings

- The recording says the speaker's name is Aparna, one of the founders of Arize (`c1`). YouTube, the talk page, and later pages print Aparna Dhinakaran (`c3`, `c5`, `c17`). Those strings were not equated (`c4`).
- Catalog title and cell print Arize AI (`c2`). Heard Arize was not rewritten as Arize AI (`c4`). Speaker-page affiliation prints Arize (`c17`). Organization-page heading prints Arize (`c18`). Homepage title prints Arize AI (`c22`).
- The recording says the in-product agent is Alex (`c7`, `c12`). The talk page and AX docs print Alyx (`c7`). Those strings were not equated.
- The recording gives eval-volume figures (`c8`). The talk-page slide chapter and essay print different nearby figures (`c9`).
- The talk's arc is first-gen evals for answering a prompt, then tool calls and reasoning, then long-horizon loops (`c11`). Classical LLM as a judge evals missed Alex trajectory failures (`c12`). The proposed future is deterministic evals, LLM as a judge, and agent as a judge together (`c13`).
- Signal reads traces sent in, finds a loop, calling the same tool for a repeatedly long time, and an inefficient trajectory, and can put up a PR and a fix (`c14`, `c15`). Later Signal docs limit repo-backed fix PRs to Enterprise (`c19`).
- The speaker page links Arize-ai/phoenix. Talk-day README prints local serve commands (`c21`).
- The recording names no paper (`c25`). The Alyx 2.0 resource URL returned 404 (`c26`). No public customer case study was found (`c31`).
- Dynatrace appears on the organization page dated after the talk. The recording does not say Dynatrace (`c18`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1` | asserted | `s1` |
| `c2` | asserted | `s2` |
| `c3` | asserted | `s3` |
| `c4` | asserted | `s1`, `s2`, `s3`, `s4` |
| `c7` | asserted | `s1`, `s4`, `s11`, `s13` |
| `c9` | contested | `s1`, `s4` |
| `c13` | asserted | `s1` |
| `c14` | asserted | `s1` |
| `c19` | asserted | `s11` |
| `c21` | asserted | `s5`, `s9`, `s10` |
| `c24` | insufficient | `s1`, `s4` |
| `c25` | insufficient | `s1`, `s13`, `s15` |
| `c26` | insufficient | `s4`, `s14` |
| `c31` | insufficient | `s1`, `s4`, `s7` |

## Open questions

- Tavily returned no discovery URL (`c24`).
- The talk named no paper (`c25`).
- The Alyx 2.0 resource URL was missing (`c26`).
- No public customer case study was found (`c31`).
- The Signal product overview did not print a calendar date (`c30`).

## Downstream notes

### Course platform

- Keep deterministic checks, LLM as a judge, and agent as a judge as separate layers (`c13`).
- Keep heard Alex separate from printed Alyx (`c7`).
- Use talk-day Phoenix serve commands only as a local observability setup, not as a spoken demo (`c21`).

### Market research

- Printed offers on later pages are Arize AX, Phoenix, and Signal (`c19`, `c21`, `c22`).
- Signal docs last modified 2026-11-12 limit fix PRs to Enterprise (`c19`).
- Dynatrace appears on the organization page after the talk date (`c18`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Storage transcript | `ai-engineer-transcripts/ai-dot-engineer/q2JrUKBMf0w.txt` |
| `s2` | Drive catalog.md | catalog line 845 |
| `s3` | YouTube watch page | https://www.youtube.com/watch?v=q2JrUKBMf0w |
| `s4` | Talk page | talk-page speaker line and Resources |
| `s5` | Speaker page | affiliation and biography |
| `s6` | Organization page | heading Arize; Dynatrace paragraph |
| `s10` | Phoenix talk-day README | Run Locally |
| `s11` | Signal docs | Availability; terminal commands |
| `s12` | Agent-as-a-judge docs | Claude Code harness sentence |

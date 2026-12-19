# Guide — q2JrUKBMf0w

Status is draft. Spoken strings and printed strings stay separate. The recording says Aparna, one of the founders of Arize, and Alex (`c1`, `c7`). YouTube, the talk page, and the speaker page print Aparna Dhinakaran (`c3`, `c5`, `c17`). Those strings were not equated (`c4`, `c7`). Continuity found earlier Arize AI catalog rows, including transmitted Signal talk 9HbzAWnKbo4, and no person match (`c23`, `c34`). Dynatrace is not Arize (`c18`).

## evaluation_testing_benchmarking

### Prerequisites

The catalog date is 2026-07-24. Storage `created_at` is 2026-08-22T20:34:13.217Z and is not a publication date (`c6`). A reader needs the split between a final-answer rubric and a trajectory (`c11`, `c13`).

### Setup

Talk-day Phoenix README at e93efb99 prints `pip install arize-phoenix` and `phoenix serve` (`c21`, `sn1`). The recording does not name Phoenix.

### Configuration

AX evaluator docs last modified 2026-12-16 describe an evaluator as a label, score, and explanation (`s13`). Those docs are after the talk.

### Code

Phoenix serve lines were copied from the talk-day README (`sn1`, `sn2`, `sn3`). No demo-app repository was found (`c31`).

### Failure modes

The recording says classical LLM as a judge evals did not catch Alex forgetting context, missing completion, and looping (`c12`).

### Entity

Heard Aparna is not printed Aparna Dhinakaran (`c4`). Heard Arize is not printed Arize AI (`c4`).

### Industry

The recording cites unnamed CPOs of Anthropic and OpenAI, GDB, and Garry Tan (`c28`). The talk-page essay prints Greg Brockman and Gary Tan (`c28`). Those strings were not equated.

### Technical research

The recording says LLM as a judge uses a fixed rubric and fixed scores, and agent as a judge is adaptive dynamic analysis (`c13`). The talk named no paper (`c25`). AX docs later name arXiv 2306.05685; the abstract supports existence only (`c25`).

### Course-platform notes

Keep the three eval layers separate (`c13`). Claim ids: `c6`, `c11`, `c12`, `c13`.

### Market-research notes

Eval-volume figures are contested across the recording and the talk page (`c8`, `c9`). Claim ids: `c8`, `c9`.

## observability_reliability_llmops

### Prerequisites

The recording says this talk is about evals on traces (`c10`). Earlier transmitted talk 9HbzAWnKbo4 already covered a Signal-to-PR loop from a different speaker (`c34`).

### Setup

Signal docs last modified 2026-11-12 say Signal needs a tracing project with traces (`c19`). Terminal commands were copied from that page (`sn4`, `c33`).

### Configuration

Signal docs say Free includes 10 issues per month, Pro includes 25, and Enterprise includes repo-backed fix PRs (`c19`). The recording says Signal can put up a PR and a fix (`c14`). Those statements were not collapsed.

### Code

`ag signal` lines were copied from Signal docs (`sn4`). The recording does not name that CLI (`c33`).

### Failure modes

The recording says Signal looks for a loop, calling the same tool for a repeatedly long time, and an inefficient trajectory (`c14`).

### Entity

Heard Alex is not printed Alyx (`c7`). Signal docs link Alyx as a follow-up agent (`c7`).

### Industry

The homepage names Signal as find and fix recurring agent failures (`c22`). The Signal product overview says Observe 2026 launched Signal; the captured page did not print a calendar date (`c30`).

### Technical research

The recording says Signal reads traces and can put up a PR (`c14`). Later docs describe investigation headings and plan limits (`c19`).

### Course-platform notes

Read traces as the unit Signal inspects (`c10`, `c14`). Claim ids: `c10`, `c14`, `c19`.

### Market-research notes

Printed plan limits are on docs dated after the talk (`c19`). Claim ids: `c19`, `c22`.

## agent_architecture_harnesses

### Prerequisites

Agent as a judge is an agent evaluating another agent (`c13`). The employer division in the recording is Arize (`c1`). Printed pages also say Arize AI (`c5`).

### Setup

No spoken harness install was found. Later Agent-as-a-judge docs say Claude Code is supported today (`c20`, `c32`).

### Configuration

Those docs say Agent-as-a-Judge uses a harness rather than a single LLM API call (`c20`). The recording does not name Claude Code (`c32`).

### Code

No spoken repository for the judge harness was found (`c24`, `c31`).

### Failure modes

Alex trajectory failures are the spoken case that motivated agent judging (`c12`).

### Entity

Heard Alex is not printed Alyx (`c7`). The Alyx 2.0 URL returned 404 (`c26`).

### Industry

The talk page prints Co-founder and Chief Product Officer, Arize AI (`c5`). The recording says one of the founders of Arize (`c1`).

### Technical research

Strategy: evaluate an agent with an agent, then let Signal read traces and propose a fix (`c13`, `c14`). Framework: not spoken; later docs name Claude Code (`c32`). Tools: spoken Signal and Alex; later docs name `ag` and Alyx (`c7`, `c33`). Division remains Arize in the recording and Arize AI on printed pages (`c4`).

### Course-platform notes

Do not fill the missing spoken framework from later docs (`c32`). Claim ids: `c13`, `c14`, `c32`.

### Market-research notes

Printed product packaging for Signal and AX is on pages dated after the talk (`c19`, `c30`). Claim ids: `c5`, `c19`, `c22`.

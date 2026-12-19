# Guide — 9HbzAWnKbo4

Status is draft. Spoken strings and printed strings stay separate. The recording says founder of Arise and Alex (`c1`, `c7`). YouTube, the talk page, and the speaker page print Jason Lopatecki, Arize, and Alyx (`c3`, `c5`, `c7`). Those strings were not equated (`c4`, `c7`). Continuity found earlier Arize AI catalog rows with different speakers and no person match (`c25`). The talk is about the heard Arise platform. Dynatrace is not Arize (`c23`).

## observability_reliability_llmops

### Prerequisites

The catalog date is 2026-07-24. Storage `created_at` is 2026-08-22T20:34:01.090Z and is not a publication date (`c6`). A reader needs the split between human dashboards and traces as agent evidence (`c10`).

### Setup

Talk-day Phoenix README at e93efb99 prints `pip install arize-phoenix` and `phoenix serve` (`c17`, `sn1`). Current Phoenix README still prints those commands (`c32`). The talk page links that repository (`c16`).

### Configuration

The recording says Signal can be deployed VPC and names Uber to bookings (`c8`, `c9`). The homepage says there is an option to run everything inside your own cloud (`c22`). Online evals on traces are documented on a page last modified 2026-12-16 (`c20`).

### Code

Phoenix serve lines were copied from the talk-day README (`sn1`, `sn2`). No demo-app repository was found (`c29`).

### Failure modes

Without traces, the recording says the agent is guessing among many code paths (`c11`). A one-or-two-line fix is the easy case (`c12`).

### Entity

Heard Arise is not printed Arize or Arize AI (`c4`). The organization page heading is Arize (`c23`).

### Industry

The July 29 Signal post says Signal ships on AX Free and Pro, and full managed agents are Enterprise beta (`c15`). That post is after catalog publication.

### Technical research

The recording says telemetry shows the path the software took (`c11`). The homepage names OpenInference; the recording does not (`c14`, `c22`).

### Course-platform notes

Keep dashboard observability separate from agent-consumed traces (`c10`, `c11`). Claim ids: `c6`, `c10`, `c11`, `c17`.

### Market-research notes

Phoenix is the printed open-source offer (`c8`, `c16`). AX is the printed managed platform (`c15`, `c22`). Claim ids: `c8`, `c15`, `c22`.

## agent_architecture_harnesses

### Prerequisites

The recording describes an open architecture: pick harness, sandbox, and skills (`c13`, `c30`).

### Setup

Talk-day arize-skills README at 32685de1 prints `npx skills add Arize-ai/arize-skills --skill "*" --yes` and `uv tool install arize-ax-cli` (`c18`, `sn3`, `sn4`). Daytona docs describe sandboxes (`c21`).

### Configuration

The recording names Daytona, cloud managed agents, and Arise sandbox (`c13`). Heard Arise sandbox was not rewritten as Arize sandbox.

### Code

Skills install lines were copied from the talk-day README (`sn3`, `sn4`, `sn5`). Context7 HTTPS also printed `uv tool install arize-ax-cli` (`c27`).

### Failure modes

The recording says pointing cloud code at data is not enough without skills (`c11`).

### Entity

Heard Alex is not printed Alyx (`c7`). AX docs last modified 2026-12-07 print Alyx (`c19`).

### Industry

The Signal post names Managed Agents and Agent Studio (`c15`). The recording says the system is open box (`c13`).

### Technical research

Strategy is the inverted loop. Framework is harness plus sandbox plus skills. Tools include traces, GitHub issues, and sandboxes (`c30`).

### Course-platform notes

Name strategy, framework, and tools separately (`c30`). Claim ids: `c7`, `c13`, `c18`, `c30`.

### Market-research notes

Managed-agent packaging differs between the July 29 post and the later tutorial (`c15`, `c28`). Claim ids: `c15`, `c28`.

## coding_agents_software_engineering

### Prerequisites

The YouTube description says traces on a filesystem, and that harnesses like Claude Code work with files (`c3`). The recording says cloud code (`c13`). Those strings were not equated.

### Setup

The talk page Further reading section links Arize Skills for traces, datasets, and experiments through the ax CLI (`c16`).

### Configuration

Signal can hook to a GitHub repo and create an issue (`c12`, `c14`). The July 29 post says a connected repository can lead to a pull request (`c15`).

### Code

No repository for the stream-canceled fix was found (`c29`). Phoenix is a talk-page Resources repository. arize-skills is a Further reading repository (`c16`).

### Failure modes

Bigger fixes still need a human to drive them (`c10`, `c12`). The tutorial says managed agents do not deploy directly to production (`c28`).

### Entity

YouTube prints Claude Code (`c3`). The recording says cloud code and Claude (`c13`).

### Industry

The YouTube description says the pull request waits for review (`c3`). The recording says humans move from responder to reviewer (`c10`).

### Technical research

The talk-page slide chapter titles a cancelled stream and a pull request that adds a guard (`c16`). Those captions are talk-page strings, not storage-transcript quotations.

### Course-platform notes

Separate the spoken one-or-two-line fix from a missing public demo repository (`c12`, `c29`). Claim ids: `c12`, `c13`, `c16`, `c29`.

### Market-research notes

GitHub issue creation is spoken. Pull-request creation is printed on the July 29 post and the later tutorial (`c12`, `c15`, `c28`). Claim ids: `c12`, `c15`, `c28`.

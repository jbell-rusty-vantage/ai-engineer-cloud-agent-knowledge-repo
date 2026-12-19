# Guide — 31GUkCBD-Uc

Status is draft. Spoken strings and printed strings stay separate. The recording says Jay, Sonya, and later Somya (`c1`). YouTube, the talk page, and the speaker pages print Soumya Gupta and Jai Chopra (`c2`, `c4`). Those strings were not equated (`c4`). Continuity found no earlier Uber talk (`c36`). The talk is about Uber Eats. Uber is a mega-company. The parent name is not a substitute for that delivery marketplace (`c5`, `c6`). AWS is not Amazon.

## evaluation_testing_benchmarking

### Prerequisites

The catalog date is 2026-07-24. Storage `created_at` is 2026-08-22T20:33:35.505Z and is not a publication date (`c6`). A reader needs the split between router classification and enhancement comparison (`c13`, `c18`).

### Setup

No public evaluation harness for this agent was found (`c31`). The talk-page Resources section points at Arize evaluating-agents docs (`c24`). Those docs are not a copy of Uber's rubric.

### Configuration

Human labels are the recording's golden source of truth (`c15`). Routing's guardrail is recall (`c13`). Enhancement uses pass at K (`c16`). The talk page says it does not specify whether that aggregate is cumulative (`c17`).

### Code

No repository snippet for the Uber agent was copied (`c31`).

### Failure modes

A high-quality cheeseburger sent to enhancement is a precision miss. A six-wing photo whose dish name says eight pieces is a recall miss (`c38`). Added shrimp fails faithfulness. The recording's sushi example says source; the talk page says sauce (`c20`, `c21`).

### Entity

Heard Jay is not printed Jai Chopra. Heard Sonya and Somya are not printed Soumya Gupta (`c4`).

### Industry

The YouTube description says the agent edits food photography for smaller independent Uber Eats merchants (`c2`). The recording's 90 billion run-rate sentence is the speaker's claim (`c8`). The Q1 2026 filing prints Delivery Gross Bookings 25,992 under a table header that says In millions, except percentages (`c9`).

### Technical research

Pairwise comparison returns yes, no, or unsure (`c18`, `c19`). Publish-ready QA is a Swiss cheese second gate (`c22`).

### Course-platform notes

Keep router recall distinct from enhancement pass at K (`c13`, `c16`). Ask why an unsure wonton count is rejected (`c20`).

### Market-research notes

Actors are the heard speakers and the printed Uber names (`c1`, `c2`). No price is on the opened pages.

## agent_architecture_harnesses

### Prerequisites

The recording describes a multi-agent pipeline, not a named public framework (`c11`, `c27`).

### Setup

No public orchestration repository was found (`c31`).

### Strategy, framework, and tools

Strategy: improve merchant photos without changing the dish, the brand, or marketplace diversity (`c10`). Framework: the talk's own routing, editing, QA, diagnoser, Reflect or reflect, Synthesize or up synthesize, and agent store. The talk page prints no public framework name (`c27`). Tools: an unnamed LLM, a possible lower-latency smaller model, and unnamed frontier image-editing models (`c30`). Division: the recording says computer vision team; YouTube prints Applied AI team; the Jai Chopra speaker page prints computer-vision team (`c7`).

### Failure modes

Repeated QA failure does not publish the edit (`c11`). After K iterations the system takes a coverage hit (`c12`).

### Technical research

The diagnoser writes config and triggers auto-tuning (`c26`, `c27`).

## multimodal_realtime_systems

### Prerequisites

The system describes a photo, routes enhance or skip, and edits the image (`c11`, `c12`).

### Technical research

No model vendor is named (`c30`). Faithfulness, merchant brand, and marketplace diversity are the constraints (`c10`). The 2022 Uber Eats post is image storage, not this editor (`c33`).

### Course-platform notes

Ask what a router should do when the dish name and the visible count disagree (`c38`).

## observability_reliability_llmops

### Prerequisites

Logging comes first in the recording (`c23`).

### Setup

OpenTelemetry Python getting-started docs print (`c35`, `sn1`):

```text
pip install opentelemetry-distro
```

The openinference-instrumentation README prints (`c35`, `sn2`):

```text
pip install openinference-instrumentation
```

Those docs do not show that Uber installed either package (`c35`). Heard our eyes was not equated to Arize (`c23`). The talk page names Arize (`c24`).

### Configuration

Arize tracing docs say span kind is `openinference.span.kind` in ALL CAPS (`c25`).

### Failure modes

The recording says the loop has observability on guardrails and quick rollback (`c26`).

### Technical research

Production samples return to human labelers. Mismatches go to a diagnoser. Dog-fooding and sliced conversion are further loops (`c26`, `c28`, `c29`).

### Market-research notes

The talk page names Arize as Uber's observability platform (`c24`). The recording does not (`c23`). ZenML says an internal observability platform and does not name Arize on the opened page (`c34`).

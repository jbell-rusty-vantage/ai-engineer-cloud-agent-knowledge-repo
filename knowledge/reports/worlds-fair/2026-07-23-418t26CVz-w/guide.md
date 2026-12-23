# Guide — 418t26CVz-w

Status is draft. Spoken strings and printed strings stay separate. The recording never says Quoraishee or Song. The second speaker says Shafiq. The first speaker says Joanne (`c1`). Catalog, YouTube, talk page, and speaker pages print Shafik Quoraishee and Joanne Song (`c2`, `c4`, `c5`, `c20`, `c21`). Those strings were not equated by the transcript (`c3`).

Directions are `ai_platforms_developer_tooling`, `agent_architecture_harnesses`, `inference_model_systems`, `multimodal_realtime_systems`, and `ai_product_ux_human_factors`. Application-domain facets are `media_creative` and `general_purpose`.

Continuity intake recorded match_count 0 before pages were opened (`c7`). The later speaker page lists earlier talk `P_uhFGH4J9Y` for printed Shafik Quoraishee (`c20`). Name that talk. Do not retell it here. NYT Games is not automatically The New York Times parent. AWS is not Amazon. DeepMind is not Google.

## ai_platforms_developer_tooling

### Prerequisites

The catalog date is 2026-07-23. Storage time is not a publication date (`c6`). A reader needs heard Shafiq and Joanne kept beside printed Shafik Quoraishee and Joanne Song (`c3`).

### Setup

The speakers say they work at The New York Times and that the work is experimental (`c9`). The personal site prints Staff Games Engineer and says the author works on The New York Times Crosswords, Connections, Strands and Wordle (`c22`). No official demo repository for the Space Invaders or crossword agents was found (`c36`).

### Configuration

The YouTube description names Space Invaders and the New York Times mini crossword (`c16`). Heard Wordle Bot and heard mini crosswords stay beside printed Wordle and Mini Crossword unless a captured page is used only as a printed source.

### Code

No talk demo repository was available to copy (`c36`). EfficientZero code is a further-reading repository named by the talk page, not the demo (`c25`, `c26`).

### Failure modes

Treating printed NYT Games as a heard division would collapse the recording's employer string (`c9`, `c38`).

### Entity

Printed speakers are Shafik Quoraishee and Joanne Song at The New York Times (`c5`, `c20`, `c21`). Heard speakers are Shafiq and Joanne at The New York Times (`c1`, `c9`).

### Industry

The organization page lists this one talk and names Games in the portfolio (`c38`). Speaker pages say the prototypes were not deployed Times game features (`c20`, `c21`).

### Technical research

The catalog places the talk in AI Platforms & Developer Tooling. The recording never says that category name. The public developer surfaces found in this pass are the talk page resources, not a Times SDK (`c19`, `c36`).

## agent_architecture_harnesses

### Prerequisites

Separate reinforcement learning that changes weights from an agent loop that reasons over game state (`c15`).

### Setup

EfficientZero README at retrieval commit `468bb0309f6d5a632a53da9c7d329f88fc9ebf8e` prints (`c26`, `sn1`):

```bash
python main.py --env BreakoutNoFrameskip-v4 --case atari --opr train --amp_type torch_amp --num_gpus 1 --num_cpus 10 --cpu_actor 1 --gpu_actor 1 --force
```

That commit is dated 2022-08-04, earlier than the talk (`c25`).

### Configuration

arXiv 2111.00210 names EfficientZero and the GitHub repository (`c23`). arXiv 2403.00564 names EfficientZero V2 and names no code repository on the abstract page (`c24`).

### Code

The Space Invaders loop is a conference demonstration, not a copied repository snippet (`c10`, `c17`).

### Failure modes

Using the EfficientZero trainer as if it were the talk's on-device agent would collapse two different systems (`c15`, `c23`).

### Entity

Heard Google Seema stays separate from talk-page SIMA (`c18`). DeepMind is not Google as a speaker employer. The DeepMind article introduces SIMA (`c27`).

### Industry

SIMA is a DeepMind research agent for 3D virtual environments, published 2024-03-13 (`c27`). It is a named landscape example, not a Times product.

### Technical research

The transcript contrasts AlphaGo, AlphaZero, EfficientZero, and EfficientZero V2 with an agentic loop that uses language models, in-context learning, and local tool calls (`c15`). The crossword demo uses a satisfaction graph and backtracking (`c11`).

### Agent orchestration at scale

Strategy: experimental on-device puzzle agents, not a company-wide agent platform (`c9`). Framework: the recording says a local agentic framework they worked on and names no public package (`c36`). Tools: local tool calls and device functions are spoken; no tool protocol is named. Division: printed affiliation is The New York Times; the recording never says NYT Games (`c9`, `c38`).

## inference_model_systems

### Prerequisites

Keep cloud round trips separate from local computation (`c12`).

### Setup

Android Slow rendering says frames must render in under 16 ms to achieve 60 fps (`c32`).

### Configuration

The talk page RAM budget reserves 42 percent for model weights and 14 percent for rendering (`c17`).

### Code

No on-device inference snippet from a Times repository was found (`c36`).

### Failure modes

Missing the 16 ms window is described as jank on the Android page and as missed planning on the talk page (`c12`, `c32`).

### Entity

Heard Arc AGI score stays separate from talk-page ARC-AGI-1 and ARC-AGI-3 (`c39`). The ARC-AGI repository is a named resource, not a Times system (`c31`).

### Industry

On-device inference is argued for latency, privacy, offline use, and personalization (`c9`, `c12`).

### Technical research

Three axes are space, time, and energy (`c12`). NPUs are named as arriving hardware. LiteRT appears on the talk-page slide description, not in the intake transcript summary (`c33`). LiteRT docs print an Android Gradle line for `com.google.ai.edge.litert:litert:2.5.0` (`c34`, `sn2`). Context7 HTTPS repeats LiteRT Gradle artifacts (`c35`).

## multimodal_realtime_systems

### Prerequisites

Gaze, taps, and handwriting are sensing inputs, not a shipped accessibility product (`c14`).

### Setup

The talk page slide description says those signals feed an on-device LiteRT model (`c33`). LiteRT getting-started docs are the setup source for that runtime (`c34`).

### Configuration

A convolutional net is spoken as a gaze estimator (`c14`).

### Code

LiteRT Android setup from the official overview (`c34`, `sn2`):

```kotlin
implementation("com.google.ai.edge.litert:litert:2.5.0")
```

### Failure modes

Richer sensing does not by itself keep the game inside the frame budget (`c12`, `c14`).

### Entity

The sensing stack is described on the talk page and in the transcript (`c14`, `c33`).

### Industry

On-device sensing is argued as a way to keep interaction signals local (`c12`, `c21`).

### Technical research

The transcript records gaze estimation, shaky taps, and handwriting (`c14`). Planning must still finish inside the 16 ms frame (`c12`).

## ai_product_ux_human_factors

### Prerequisites

WCAG 2.2 is a W3C Recommendation dated 12 December 2024 (`c28`).

### Setup

The four principles are perceivable, operable, understandable, and robust (`c28`).

### Configuration

Joanne Song's speaker page describes input tolerance, task granularity, keyboard-focus trap detection, and dynamic touch-target resizing (`c21`).

### Code

No accessibility agent repository was found (`c36`).

### Failure modes

An easy-mode toggle can leave tiny cells, weak highlights, forced logins, and unforgiving timers in place (`c13`, `c21`).

### Entity

Heard Joanne stays beside printed Joanne Song (`c3`). The speaker page is a printed source (`c21`).

### Industry

The work is experimental adaptive game accessibility for New York Times games research, not a shipped feature (`c9`, `c21`).

### Technical research

The transcript says WCAG 3.0 is still in draft and is moving toward bronze, silver, and gold (`c13`). The WCAG 3.0 page retrieved on 2026-12-23 is a Working Draft dated 2026-09-10, after the talk, and includes a Bronze row (`c29`). The explainer of the same date describes Bronze, Silver, and Gold reporting tiers with TBD counts (`c30`).

## Course-platform notes

- Keep heard and printed names separate (`c3`).
- Contrast RL weight updates with the agent loop (`c15`).
- Use WCAG 2.2 principles as the accessibility prerequisite (`c28`).
- Name earlier talk `P_uhFGH4J9Y` and do not retell it (`c20`).

## Market-research notes

- Printed actors are Shafik Quoraishee and Joanne Song at The New York Times (`c4`, `c5`).
- The offer is experimental on-device agents, not a shipped Games AI feature (`c9`, `c21`).
- Catalog publication date is 2026-07-23 (`c2`). The personal talks archive July 2nd sentence is a contested event date (`c37`).

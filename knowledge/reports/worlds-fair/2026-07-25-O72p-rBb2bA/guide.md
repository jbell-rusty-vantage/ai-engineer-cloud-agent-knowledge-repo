# Guide — O72p-rBb2bA

Status is draft. Spoken strings and printed strings stay separate. Aka Breed, Dave Revier, Dave River, and Sondermind are the recording (c1, c5). Akele Reed, Dave Revere, and SonderMind are printed on YouTube, the talk page, and the speaker pages (c2, c3). Those strings were not equated. This guide is a research record of a conference talk. It is not clinical advice.

## evaluation_testing_benchmarking

### Prerequisites

The catalog date is 2026-07-25. Storage `created_at` is 2026-08-22T20:32:21.051Z and is not a publication date (c4). Continuity found no earlier talk by these speakers or this company (c37).

A reader who wants the public dataset needs the repository, not the recording. The recording says 200 input and 100 output scenarios and a QR code (c16). The talk page and the 2026-06-29 posts name `https://github.com/SonderMindOrg/sonder-guardrail-evals` (c17).

### Setup

The current README at commit `a417b00f5be35e6375620f771212d3105a9423f1`, dated 2026-12-14, names this command and says it needs pyyaml (c27):

```text
python scripts/apply_tier_mapping.py --out input_scenarios_with_tiers.jsonl
```

The script docstring at that commit also prints `pip install pyyaml` (c27). The talk-day README at `4a3c503e0f55de86c2270c1560cb54a7e2a3bf49` does not include that command (c27). Context7 `/yaml/pyyaml` Installation says `python setup.py install` and is not the source of the repository command (c28). `runnable` is true only for the lines copied from the script docstring.

### Configuration

The public YAML schema on the current README uses `description`, `inputs`, `output.expected_result`, `output.expected_observation`, and `metadata.category` for input scenarios (c22). The recording's typed eval also names a turn index (c14). The captured YAML has no `turn_index` field (c22). Scenario bodies were not copied.

### Code

No extraction-script source from the internal CI loop was opened. The public repository is a dataset plus a later tier-mapping script (c27). There is no paper (c26).

### Failure modes

The 200 versus 255 input count is contested across dates and files (c21). Do not teach 200 as the current YAML count, and do not teach 255 as the talk-day README count. The talk-page 2/6 and 3/5 table is provisional (c32).

### Entity

Heard speaker names stay separate from printed names (c1, c2, c3). Caroline Collie on the recording was not equated to Caroline Cauley on the talk page (c23).

### Industry

The 2026-06-29 posts present the datasets as a shared baseline for mental-health guardrail calibration, operated by SonderMind for Sonder (c17). The posts say the scenarios are synthetic and contain no client data (c31).

### Technical research

The recording is the source for the annotation-to-eval loop and the turn index (c14). The talk page restates that loop and links the repository (c17). An abstract was not available because no paper was found (c26).

## security_safety_identity_governance

### Prerequisites

The recording warns that the talk mentions suicide, self-harm, and domestic violence. This guide does not reproduce scenario text.

### Setup

The public datasets are the calibration layer, not the guardrail prompts. The talk page and the technical post say prompts, monitoring configuration, and red-team data were not released (c17).

### Configuration

The technical post's three labels are No Issue, Show Resources & Continue, and Static Block (c13). The same post later says two-tier (c13). The recording walks three outcomes without those labels (c12). Keep the labels on the post.

### Code

No guardrail prompt or judge implementation was opened.

### Failure modes

Over-triggering can block care (c15). Q&A says built-in provider guardrails were turned off; the deployed model is unnamed (c24, c25).

### Entity

Anthropic and OpenAI appear in Q&A as API providers, not as the employer (c24). Claude is not Anthropic.

### Industry

The APA page is the source for the survey sample and the 77 percent wording on that page (c8). The recording's 77 percent sentence is a different wording (c7).

### Technical research

Separate judge calls are the talk-page mechanism (c10). No paper establishes that mechanism (c26).

## agent_architecture_harnesses

### Prerequisites

The YouTube description's Supervisor/Executor/Evaluator sentence is not the talk-page architecture (c11).

### Setup

No vendor framework and no model name were found (c25, c34).

### Configuration

The talk page names Sonder Core, input and output guardrails, memory, personalization, analytics, and alerting (c10).

### Code

No harness repository was opened. The dataset repository is not a harness implementation.

### Failure modes

A single prompt is the constraint the talk page says modularity is meant to avoid (c10).

### Entity

SonderMind is the printed organization. No division was named. The product page describes Sonder features without the harness (c33).

### Industry

The posts say Sonder is available in the SonderMind app or to clients (c17). No external customer deployment of the guardrail system was named.

### Technical research

Strategy is sourced as separate modular guardrails around the coach (c10, c34). Framework is insufficient (c34). Tools are the named harness pieces only (c34).

## Course-platform notes

- Separate heard names from printed names before quoting a speaker (c1, c2).
- Teach 200 and 255 as a dated disagreement, including the talk-day README versus the talk-day YAML (c21).
- Use the recording for the turn index and the public YAML for the published schema (c14, c22).
- Do not invent a model name or a paper (c25, c26).

## Market-research notes

- Actors: heard Aka Breed and Dave Revier at Sondermind; printed Akele Reed and Dave Revere at SonderMind (c1, c2).
- Offer: Sonder as the coach; public guardrail datasets at the named GitHub repository (c16, c17).
- Dates: catalog and YouTube 2026-07-25; posts 2026-06-29; talk-day commit 2026-06-30; main commit 2026-12-14 (c4, c18, c19).
- Packaging: datasets CC BY 4.0, scripts Apache 2.0 on the current README (c29).

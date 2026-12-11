# Guide: long-horizon environments and the benchmarks this talk names

Catalog published 2026-08-01. Video `2aS7aKoXn64`. Status stays draft. Audiences: course-platform and market-research.

Continuity: no earlier World's Fair bundle matches Rayan Garg, Gurvir Singh, or Theta Software. DeepSilicon is a prior employer on the Y Combinator page, not an earlier talk (`c3`).

## Prerequisites

- Keep catalog published 2026-08-01 distinct from storage `created_at` 2026-08-15 (`c1`).
- A 50 percent time horizon is a fitted human-task length, not a promise that a model finishes a 16-hour job (`c6`, `c7`).
- Pass@1 on the APEX README means one run passes every criterion. It is not the recording's "57 percent of tasks are fully solved" (`c9`, `c13`).
- The recording's founding-engineer title and the Y Combinator Head of Product title are different (`c2`, `c3`).

## Evaluation, testing, and benchmarking

### What the talk is measuring

The recording treats long horizon as a scalar. It gives METR's 50 percent threshold a 16-hour human example, and it also counts tokens, steps, and tool calls (`c5`). Codex is described as more token-efficient than cloud models. The recording does not say Claude (`c5`). The same task is not the same token budget. A large Excel formatting job can be long for a person and short for a model that writes a script (`c5`).

### What METR publishes

Read the 19 March 2025 post before quoting a doubling time (`c6`). The chart caption says measurements above 16 hours are unreliable on that suite. The abstract's Claude 3.7 Sonnet figure is about 50 minutes; the post's figure caption says about one hour (`c6`, `c7`). The post says those static figures can be out of date. Analysis code is `METR/eval-analysis-public`. Infrastructure is `METR/vivaria` (`c6`). The abstract page itself does not name a repository (`c7`).

### GDPval

The 25 September 2025 announcement is 1,320 tasks and 220 gold tasks, 44 occupations, nine industries (`c10`). Finance and insurance on that page is five occupations, not an Excel-only set. Deliverables include spreadsheets and other files. The eval is one-shot, which is the limitation the announcement states (`c10`). The paper is arXiv:2510.04374, submitted 5 October 2025 (`c11`). The recording's "narrow Excel set" is the speaker's characterization and is not the sentence on the announcement (`c9`, `c10`).

### APEX-Agents

The paper is arXiv:2601.14242. The abstract's best Pass@1 among eight agents is 24.0 percent for Gemini 3 Flash, Thinking=High (`c12`). The dataset README at commit `602aae289ba9f4b74c27635e6f3a1738b000e5be` is the table to quote: 160 investment-banking tasks, 1.36 average estimated hours, mean 4.06 criteria, and a Pass@1 definition (`c13`). Do not replace that table with the recording's 57 percent (`c9`).

The third name in the recording, toolbench, is unidentified (`c14`). Do not attach BankerToolBench's hours or rubric size to this talk.

### Setup

The runnable load is the README block, not a Theta installer (`c13`, `c17`). Hugging Face Datasets documents `load_dataset` with a Hub repository id. Context7 id `/huggingface/datasets` describes that call on the main-branch docs. It does not state APEX scores.

```python
from datasets import load_dataset

ds = load_dataset("mercor/apex-agents")  # replace if your org/name differs
print(ds)
print(ds["train"][0].keys())
```

The pinned README describes the set as an evaluation benchmark under CC-BY 4.0. It does not contain a training ban (`c13`).

## Agent architecture and harnesses

### What the recording specifies

Sequential work is the hard case: a bad early log query cascades (`c8`). The example tools are Grafana, GitHub CI/CD, AWS CloudWatch, and a database. The judge looks at final state and the trajectory, stays read-only so it cannot redeploy, and needs the trajectory broken into phases or stored where a sub-agent can query it (`c8`). A single reference trajectory is treated as too tight for ambiguous tasks (`c8`).

### What is not specified

Theta's homepage describes Specify, Build, and Deploy, and it does not name a framework, a package, or a customer (`c4`, `c18`). No Theta repository turned up in GitHub search (`c15`). There is no paper for the spoken 15-hour, 50-task finance sample (`c16`). Large-company orchestration is not in the talk: strategy, framework, and tools for a named division are insufficient (`c18`).

The Y Combinator launch's 43 percent Operator gain and 7x fewer steps belong to the memory-layer post (`c3`). The recording does not mention Operator (`c16`).

Rubric QA in the recording is gold, no-op, variance, coverage, and expert agreement (`c9`). The spoken Theta rubric shape is 20 subcriteria and 10 subcriteria per criterion (`c9`). APEX's published mean is about 4 criteria, range 1 to 10 (`c13`). Those are different rubrics.

## Failure modes

- Quoting the recording's 57 percent as the APEX paper's Pass@1 (`c9`, `c12`, `c13`).
- Quoting the abstract's 50 minutes and the blog caption's one hour as the same printed number (`c6`, `c7`).
- Treating human hours above 16 as a reliable METR point on the chart that says they are not (`c6`).
- Calling GDPval Excel-only because the recording does (`c9`, `c10`).
- Filling toolbench with BankerToolBench (`c14`).
- Using the Y Combinator Head of Product line as if the recording said it (`c2`, `c3`).

## Course-platform notes

Learning objectives use `c5`, `c6`, `c10`, `c13`, and `c8`. A discussion prompt is why Pass@1 on the README cannot be read as "57 percent of tasks are fully solved." Another is why a read-only judge still needs the environment. Prerequisites are the date split in `c1` and the title split in `c2` and `c3`.

## Market-research notes

Actors are Theta Software, Rayan Garg, Gurvir Singh, METR, OpenAI, and Mercor (`c3`, `c6`, `c10`, `c12`). Theta's offer on the homepage is bespoke long-horizon environments for labs and enterprises, without a price (`c4`). The Y Combinator page is a Spring 2025 company, team size 7 (`c3`). The public benchmarks a buyer can inspect are GDPval's 220-task gold set and APEX-Agents' 480 tasks (`c10`, `c13`). Theta's 15-hour sample is a spoken figure without a public dataset (`c9`, `c16`).

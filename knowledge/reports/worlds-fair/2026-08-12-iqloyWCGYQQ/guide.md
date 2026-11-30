# Guide: Beyond Static Intelligence: Evaluating Continual Learning

Video `iqloyWCGYQQ`. Catalog published 2026-08-12 (`c2`). Storage `created_at` 2026-08-14T02:59:38.020Z is not that date (`c3`). Parth Asawa's speaker page calls him a computer science PhD researcher at UC Berkeley and the project lead for Continual Learning Bench (`c4`). The recording says PhD student and renders the name as Partasawa (`c1`).

The catalog row after this one, same published date, is Ronak Malde of Trajectory (`zL1kLftVTlo`), already transmitted. That talk is a different speaker and a different organization. This guide does not repeat its distillation method. Other catalog matches are organization matches only: Frank Coyle at UC Berkeley (`Sir59K8ZDPU`, `Z-c11pV_uvU`), several Snorkel talks, and the Laude Institute Terminal-Bench talk `jRCpXUjz4CI`. None of those speakers is Parth Asawa.

## Prerequisites

- The three admission criteria in section 3.1: headroom, shared latent structure, and a learning mechanism (`c7`).
- The distinction between reward, gain, and cost (`c8`).
- Python 3.13 or later, uv, and Docker for the repository quickstart (`c20`).

## Entity

The recording identifies a UC Berkeley PhD student and thanks Berkeley, Snorkel, a spoken "Udub," and Madison, plus a Snorkel open-benchmarks grant and an institute rendered as LOD slingshots (`c1`). The speaker page is the page that names Parth Asawa, the advisors Matei Zaharia and Joey Gonzalez, and earlier employers Rox, Databricks, Robust Intelligence, and Amazon (`c4`, `c5`). The recording does not say those names.

Sky Computing Lab is the division on the project page that hosts Continual Learning Bench 1.0 (`c24`). The recording says "my group" and does not say Sky. Snorkel AI is a collaborator on the contributor list, not the speaker's organization (`c24`). University of Wisconsin–Madison is the campus the intake settled for the spoken Madison line. The recording does not spell the university.

## Industry

Continual Learning Bench is a benchmark, not a priced product. The paper and the site do not name a customer deployment (`c11`). The offer an engineer can run is the Apache-2.0 repository and the public leaderboard (`c20`, `c26`). The speaker page describes stateful-versus-stateless gain as the way the project separates learning from starting strength (`c4`).

The task suite is the packaged evaluation: Database Exploration (40), Codebase Adaptation (19), Sales Prediction (12), Cohort Studies (20), Blind Spectrum Monitoring (90), and Exploitable Poker (120) (`c22`). Those titles line up with the abstract's six domains and with the recording's six spoken domains (`c6`).

## Technical research

### Evaluation, testing, and benchmarking

Section 3.1 says a continual-learning task needs headroom below the achievable maximum, a shared latent structure that is not handed to the system, and feedback that earlier instances make useful (`c7`). Chaining ordinary benchmarks fails that test because those items are built to be independent.

Gain on the metrics page is `reward_stateful_t − reward_stateless_t` (`c8`). Normalized gain divides the aggregated gap by `r_max − r_stateless`, so a strong stateless baseline does not shrink the score by accident. Normalized reward uses a fixed external baseline, GPT-5.4 in-context learning, so a new submission can be scored without waiting for the rest of the cohort.

Table 1 is the published result. Full-context ICL with Claude Sonnet 4.6 is rank 1: 22.3% ± 4.1 normalized reward, 25.4% ± 3.6 normalized gain, $30.4 mean cost (`c9`). ICL with GPT-5.4 is second on reward. Claude Code with Sonnet 4.6 is third on reward and second on gain at 23.9%. ACE with GPT-5.4 is the expensive end at $62.8. Section 7 says naive ICL still beats dedicated memory architectures on most tasks, and that 25.4% is the best normalized gain in the table. The leaderboard page shows the three Pareto controls and the system names. The captured leaderboard text does not reprint the Table 1 intervals (`c26`).

The systems in that table are full-context ICL, ICL Notepad, Mem0 with k set to 10, ACE, and headless Claude Code and Codex (`c16`). The recording says vanilla in-context learning and more expensive context-management systems. It does not name these products or these model versions.

### Post-training and continual learning

Section 6 limits the initial evaluation to context memory and says parametric methods such as test-time training were not run (`c10`). The bibliography cites two papers from the introduction. arXiv 2601.19897, revised 7 Aug 2026, is Self-Distillation Fine-Tuning: the abstract says a demonstration-conditioned copy of the model is its own teacher (`c12`). arXiv 2512.23675, revised 31 Dec 2025, is end-to-end test-time training, and the abstract's Comments line names `test-time-training/e2e` (`c14`). Neither HTML was on the shortlist, so this guide does not describe those losses (`c13`, `c15`).

The recording's own stack sketch is separate. It says pre-training, supervised fine-tuning, and a step rendered as RHF, then mid-training, RL for teacher models, and a step rendered as multi-teer on-policy distillation, and it calls post-hoc continual learning on a frozen checkpoint a sunk cost (`c23`). That paragraph names no paper. It is not a claim that the benchmark implements Self-Distillation Fine-Tuning. Ronak Malde's transmitted talk is the neighbor that discusses on-policy self-distillation. This talk does not.

### Context engineering and memory

Full-context ICL keeps the conversation unless the window is exceeded (`c16`). The Notepad README, at commit `a7ddacbfa0b3bac821e7988d927e13e1e6d7c258`, says a turn may replace the notepad completely, the notepad stays in context, and history is wiped between instances (`c19`).

Appendix D is the failure catalog. In Sales Prediction the agent sees composite score 0.945, decides it overpredicted New York, flattens the king-bed-frame series, and the next score is 0.936 (`c18`). In Cohort Studies Study 15 the agent says the missing cohorts look like definitions from a different schema, while the page says the notepad already holds the earlier variables (`c17`). Section 5 defines stability as gain on the first instance of a new variant and plasticity as gain inside a variant (`c25`). The recording uses the same two words more loosely: retaining information, and learning from new information.

## Setup and configuration

Context7 has no `clbench` library. The setup below is copied from the repository README at commit `5f8c50eb1e84b2eda2ef4faff757dfc812a0ea26`, not from Context7 (`c20`).

```shell
git clone https://github.com/pgasawa/continual-learning-bench && cd continual-learning-bench
uv sync --all-extras && source .venv/bin/activate
pre-commit install
clbench setup --all
```

```shell
clbench list
clbench run exploitable_poker --schedule quick_test --system icl
```

The pinned quick-test file at that commit is `configs/exploitable_poker/exploitable_poker_icl.json` (`c21`). It sets `model` to `gpt-5-mini`, `max_tokens` to 32768, and `reserve_tokens` to 500. Table 1's frontier models are a different configuration. Do not treat this file as the leaderboard run.

## Failure modes

- A higher cumulative reward can be a stronger base model. Gain is the control (`c8`).
- Notepad text that is present and unused is the Study 15 plasticity failure (`c17`, `c19`).
- Immediate feedback that erases the previous correction is the Sales Prediction stability failure (`c18`).
- Parametric continual learning is a stated gap, not a result (`c10`).

## Course-platform notes

Learning objectives, each tied to a claim: state the three admission criteria (`c7`); compute gain from a paired stateless run (`c8`); read Table 1 without importing model names the recording never says (`c9`, `c16`); keep the quick-test `gpt-5-mini` config distinct from Table 1 (`c21`). A discussion prompt: which sentence in `c25` is the paper's definition, and which sentence is the recording's gloss?

## Market-research notes

Actors are UC Berkeley Sky Computing Lab, Snorkel AI as a named collaborator, and the University of Wisconsin–Madison on the contributor list the Sky page prints (`c24`). The artifact is the benchmark and the Apache-2.0 repository (`c20`). There is no captured price and no captured customer deployment (`c11`). Dates to keep apart: catalog publication 2026-08-12 (`c2`), storage `created_at` 2026-08-14 (`c3`), paper submission 2026-06-04 (`c6`).

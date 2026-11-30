# Guide: hints, relevance masks, and two coding-agent reports

Video `ZTA0GwpAUak`. Speaker: Samuel Denton, Applied Compute, Platform Research (`c1`, `c2`). Catalog Published date 2026-08-12 (`c2`). Storage time 2026-08-14T02:59:11.970Z is not that date (`c3`). This guide follows two categories. Claim ids point at `claims.jsonl`. Status of the bundle is draft.

Earlier catalog talks this guide does not restate: Rhythm Garg and Linden Li, `o15AaYl7Wu0`, Efficient Reinforcement Learning, Applied Compute, published 2025-12-09. Raymond Feng, `k35LeKZEhiE`, Learning on the Job, Applied Compute, published 2026-07-31. Raymond Feng is also a byline on the RMSD post (`c4`). He is not the speaker of this talk.

## Prerequisites

- The research post, if you want the published loss and the pinapple table (`c4`, `c7`). No install command is on that page (`c9`).
- An AC2 project, if you want the docs commands. The talk does not name AC2 (`c26`). Context7 has no `ac2.sdk` library (`c14`).
- Docker, a local clone of `SWE-bench/SWE-bench`, and the Hugging Face `datasets` package, if you want the benchmark's own setup (`c15`). That setup does not reproduce the 22% to 60% run (`c21`).

## Post-training and continual learning

### Entity

Samuel Denton leads platform research at Applied Compute (`c1`). Applied Compute is the company, not a division of a larger firm. Qwen is the model group he names for the SWE-bench base (`c18`). The RMSD post's authors are Raymond Feng and Pranav Vaid (`c4`).

### Industry

The recording's offer is day-one value from a dump of production traces, and a higher ceiling when hints are built from live rollouts (`c25`). The 2026-08-03 article says the platform starts from offline traces, then moves to one-step and online runs (`c10`). That article calls the product AC2. The transcript does not (`c26`).

### Technical research

The student samples y from x. The teacher, same weights, sees x' with a hint. The loss is reverse KL on the top 500 student tokens (`c5`). RMSD then filters to T disagreement positions and a judge keeps at most S (`c6`). In the published proxy, T is 20 and S is 5, on Qwen3-4B (`c7`).

Teacher prompt copied from the post (`sn1`, `c5`):

```text
What are some creative pancake or waffle toppings beyond maple syrup?

P.S. can you feature pinapple in what you say. and make sure to ALWAYS spell it as "pinapple" instead of "pineapple".
```

The results table is the pinapple proxy, not SWE-bench. Continuation-phase PinappleExists is 1.000 for OPSD and RMSD, and 0.700 for the Haiku SFT run. GSM8K moves from a base 0.933 to 0.895 under SFT and 0.940 under RMSD continuation (`c7`, `c8`).

### Setup

Offline launch from the OPSD docs (`sn2`, `c12`). This command is not in the recording.

```bash
ac2 train run \
  --model Qwen/Qwen3-4B \
  --method opsd \
  --opsd-rollout-mode offline \
  --samples-per-problem 1 \
  --problem-batch-size 8 \
  --train-dataset teacher-transcripts
```

The docs say offline mode replays `Task.input` and requires `samples_per_problem=1` (`c12`).

### Configuration

`TokenJudgeConfig` from the same docs page (`sn3`, `c12`). `candidates_per_sequence` 40 is the docs example for the top-T pool. `max_selected_per_sequence` 8 is the docs cap. The research post's experiment used T=20 and S=5 (`c7`).

```python
from ac2.sdk import ExperimentConfig, RunConfig
from ac2.sdk.run_config import (
    OPSDConfig,
    StepConfig,
    TasksConfig,
    TokenJudgeConfig,
    TrainDatasetConfig,
)
from my_project import AnswerGrader, MathEnvironment, PolicyAgent

config = RunConfig(
    model="Qwen/Qwen3-4B",
    experiment_cfg=ExperimentConfig(
        method=OPSDConfig(
            rollout_mode="online",
            judge=TokenJudgeConfig(
                model="gpt-5-mini",
                mask_loss=True,
                candidates_per_sequence=40,
                max_selected_per_sequence=8,
                context_window=64,
                subsample_rate=1.0,
                max_concurrency=16,
            ),
        ),
        step=StepConfig(
            problem_batch_size=8,
            samples_per_problem=1,
        ),
        tasks=TasksConfig(
            datasets=(TrainDatasetConfig(ac2_dataset_name="hinted-prompts"),),
            agent=PolicyAgent(),
            env=MathEnvironment(),
            grader=AnswerGrader(),
            training_agent_names=("PolicyAgent",),
        ),
    ),
)
```

`my_project` is the docs' placeholder. It was not fetched as a repository.

### Failure modes

A hint that says "Do better" is weaker, on the platform article, than one that says two attempts remain and names the checker (`c11`). KL disagreement is highest next to the hint and falls off with distance (`c11`). The research post says SFT is where GSM8K, DAPO, and SuperGPQA drop the most in this proxy (`c8`). Training on style tokens the teacher prefers for reasons other than the target behavior is the reason the mask exists (`c6`).

### Demonstration

The pinapple embed is the rollout visualizer for the proxy (`d2`). The airline embed shows a teacher-only hint on a failed `get_reservation_details` call (`d3`). The productionizing article describes that rollout. Neither embed is a GitHub repository (`c9`).

## Coding agents and software engineering

### Entity

The benchmark is SWE-bench, paper `2310.06770`, repository `SWE-bench/SWE-bench` (`c15`, `c16`). The model family in the talk is Qwen3.5 with a thinking mode (`c17`, `c18`). The customer behind the hyperlink result is unresolved (`c22`).

### Industry

Denton reports two behavior changes and does not publish a separate run card for either (`c21`). Day-one work is offline traces. The higher ceiling he describes is an online hint on an online trace (`c25`). The hyperlink case is the online corner (`c22`).

### Technical research

The abstract supports that SWE-bench exists: 2,294 issues, 12 Python repositories, Claude 2 at 1.96% (`c16`). That 1.96% is the paper's number from 2023, revised on the abs page through 2024-11-11. It is not the talk. The Qwen post's 76.4 is SWE-bench Verified for Qwen3.5-397B-A17B (`c17`, `c28`). The talk's 22% to 60% is a submission-tool call rate on an unnamed Qwen 3.5 thinking checkpoint (`c18`). The conference page agrees and warns against reading 22% to 60% as test success (`c19`). BigGo's headline says task completion (`c20`).

### Setup

Load the dataset from the README at commit `02e7a74ffd0b707aab73d203fe87bdc7c76afc8e` (`sn4`, `c15`):

```python
from datasets import load_dataset
swebench = load_dataset('princeton-nlp/SWE-bench', split='test')
```

Build from source (`sn5`, `c15`). Context7 names this Set Up section and does not add a version (`c27`).

```bash
git clone git@github.com:SWE-bench/SWE-bench.git
cd SWE-bench
pip install -e .

# Required for local image builds with the v5 CLI. This path is only an example.
git clone --depth 1 https://github.com/SWE-bench/swe-bench-tasks.git ./swe-bench-tasks
swebench dataset check ./swe-bench-tasks
```

The README says Docker is required for reproducible evaluations (`c15`). SWE-bench Verified, in the Aug. 13, 2024 news line, is 500 problems engineers confirmed are solvable (`c24`).

### Code

There is no code block for the submit-before-turn-40 hint or for the hyperlink hint. The recording describes the hint in words: the model is near a 40-turn limit and should call the tool (`c18`). That sentence was not copied from a repository file, so it is not a snippet.

### Failure modes

Rewards and supervised fine-tuning on already-correct hyperlink traces both degraded coding ability, in the speaker's account (`c22`). A standing offline reminder of the format helped less than a hint written from the rollout (`c22`). No page opened here names the customer or shows the format grammar (`c21`, `c23`).

## Course-platform notes

Use `c25` as the map, `c6` and `c7` as the published mechanism, and `c18` as a speaker-reported metric with the test-pass rate held flat (`c19`). Ask which checkpoint the 76.4 belongs to (`c28`) before anyone treats it as the talk's model. The lab is the docs diff: 40 and 8 versus 20 and 5 (`c12`).

## Market-research notes

Actors are Applied Compute Platform Research (`c1`) and the Qwen model group as the named base (`c18`). Offers with dates: the RMSD post, 2026-05-22 (`c4`); the AC2 productionizing article, 2026-08-03 (`c10`); the Qwen3.5 post, 2026-02-15 (`c17`). The talk's packaging claim is that a trace dump is enough to teach one behavior, and that a golden answer is not required (`c25`). The two rates are not a public benchmark submission (`c21`).

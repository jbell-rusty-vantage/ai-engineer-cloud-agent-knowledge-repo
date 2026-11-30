# Guide: Scaling up Continual Learning

Video `zL1kLftVTlo`. Catalog published 2026-08-12 (`c2`). Storage `created_at` 2026-08-14T02:59:34.483Z is not that date (`c3`). Ronak Malde is co-founder and chief executive on the speaker page (`c4`). The recording's company is Trajectory (`c1`, `c28`). DeepMind is a prior affiliation he names, not the operator of this loop.

Same-day neighbors, already transmitted, are Samuel Denton's enterprise continual-learning talk (`ZTA0GwpAUak`), Sara Hooker's gradient-free continual-learning talk (`XEd_SRVHBgU`), and Yu Su's expertise talk (`I6aiEf3aEFQ`). This guide does not repeat those methods. Jack Morris's Engram talk (`WiqDvX6isc4`) names Trajectory and is a different speaker. Parth Asawa's measurement talk is the catalog row he points at (`iqloyWCGYQQ`).

## Prerequisites

- The four properties the recording scores: an online task distribution, on-policy sampling, a single rollout, and a per-token reward (`c6`).
- The distinction between OPSD (arXiv 2601.18734) and SDPO (arXiv 2601.20802) (`c8`, `c10`).
- Python 3.11 or later for the Trajectory quickstart (`c24`).

## Entity

Ronak Malde starts Trajectory in the recording after what he calls a two billion acquisition at DeepMind, from a company he calls WinSurf and a model he calls sui 1 (`c1`). The speaker page says Codeium, Windsurf, SWE-1, and a later job at Google DeepMind (`c5`). Those two accounts are not the same sentence. Google DeepMind stays the division the biography names. The talk itself is about Trajectory.

The team line is DeepMind, Meta Super Intelligence, and OpenAI (`c28`). Early-access names in the recording are Harvey, Dakagon, and Rogo, with no metric (`c26`).

## Industry

Trajectory's manifesto plans production signal, then a control surface, then products that keep improving because they are used, and it says the model, the harness, and the prompts should move together (`c23`). The recording says control plane (`c23`). The concepts page says the customer's harness runs the agent loop and the tools (`c24`). Production trace collection is marked private beta (`c29`).

The captured customer number is on Trajectory's page, not on Harvey's: post-trained NVIDIA Nemotron 3 Ultra, 5.8% all-pass on held-out Harvey LAB tasks, up from 0%, between Sonnet 4.6 at 4.2% and Opus 4.6 at 6.6% (`c25`). Decagon and Rogo do not have a captured deployment result (`c26`). The speaker calls the current practice pseudo-continual learning because the update is still a batch and a re-upload (`c27`).

## Technical research

### Post-training and continual learning

The recording's algorithm is a privileged hint in one copy of the model and a token-level match to the copy that never saw the hint (`c7`). He uses both the name self-distillation policy optimization and the name OPSD.

OPSD, arXiv 2601.18734, submitted 26 Jan 2026, is the paper whose abstract matches the privileged-trace account and whose code link is `siyan-zhao/OPSD` (`c8`). Section 3.2 of the v1 HTML says the shared parameters see the reference solution only on the teacher and the student samples the rollout. Generalized Jensen-Shannon is written there with a free weight. The implementation-details paragraph sets that weight to 0.5 and fixes the teacher to the initial policy (`c9`). The README at commit `ae7d2519e94920c4eb6206c0c26de46d9c50abae` repeats that split and names `scripts/run_opsd.sh` without linking it, so that launch script was not copied (`c17`).

SDPO, arXiv 2601.20802, submitted 28 Jan 2026, is the paper whose name matches "self-distillation policy optimization." Section 2 writes a per-token KL from the student to a stop-gradient teacher that also sees feedback. The HTML author block, not that section, names `lasgroup/SDPO` (`c10`). That repository at commit `7c457fc1b1f636ae794eb0362ba37d4743b06fbc` turns the block on with `actor.policy_loss.loss_mode = "sdpo"` (`c18`). Trajectory's field note, May 2026, uses the same shape and says the practical estimator scores a token sampled from the student with the teacher log-probability (`c12`).

The recording's step-level divergence weights, a multiplier on each step from the student-teacher KL, were not found under a heading on these pages (`c21`). arXiv 2606.10385 describes anchored residual guidance and does not name Trajectory or a repository (`c20`). An abstract can support that the paper exists. It cannot support that this talk implements that paper.

### Evaluation

Section 4 of the SDPO HTML restricts LiveCodeBench v6 to 131 questions from February to May 2025, uses Qwen3-8B, averages four rollouts, and reports SDPO 48.8% versus GRPO 41.2%, with SDPO reaching GRPO's final accuracy in four times fewer generations (`c11`). The same paragraph lists Claude Sonnet 4 at 40.5% and Claude Opus 4 at 39.7% on that slice. The public leaderboard page that was opened does not show an SDPO or GRPO row (`c16`). The repository README says release_v6 is 1055 problems through April 2025, which is a different count from the 131-question slice.

APEX-Agents, arXiv 2601.14242, is Mercor's benchmark (`c15`). The v1 HTML caps a task at 250 steps. The dataset card lists 480 tasks. The opened leaderboard lists 31 worlds and 240 tasks. Archipelago's example defaults `max_steps` to 100 at commit `888cfeef61d2b2244e9db2abd33d4241aa155c85`. None of those sentences is the recording's "12B" and "100 tool calls."

Trajectory's field note uses GPT-OSS-120B on APEX-Agents and reports SDPO++ at 25% pass rate against a 5% zero-shot baseline, plus a Tau-Retail run on Qwen-3-4B (`c13`). Keep 120B distinct from the spoken 12B result, which was not found (`c14`).

### Agent harness

Strategy, on Trajectory's pages: production traces in, a self-serve optimization step, a deploy, and a control surface rather than a named control plane (`c23`, `c29`). Framework: the customer's harness runs the loop (`c24`). OpenClaw and Gen-Verse/OpenClaw-RL at commit `f48ac358adf9873b5cb2210f1cb234a52ed8a8a3` are the projects the recording's "open claw" and "open claw rl" match, and they are not Trajectory (`c22`). Tools: the package `trajectory-sdk`, `Client`, and the trajectory logging calls (`c24`, `c29`). No public platform source repository was found; the cookbook at commit `86647b9024609f52a479f84adfba7501d3753166` is the public demonstration repo (`c30`).

## Setup and configuration

TRL documents SDPO at docs version v1.19.0. Context7's indexed versions did not include v1.19.0, so the version is the captured docs page, not a Context7 pin. `distillation_weight` defaults to 1.0, and `sampled_token` is a token-level reverse KL that requires `distillation_alpha` 1.0 (`c19`).

```python
training_args = SDPOConfig(
    output_dir="sdpo-model",
    use_vllm=True,
    vllm_mode="server",
    teacher_model_kind="live",
    use_teacher_server=True,
    distillation_weight=1.0,
    distillation_mode="sampled_token",
)
```

That block is the vLLM-server example on the same page (`sn1`). The page says this server path requires `teacher_model_kind="live"` and `distillation_weight` 1.0.

Trajectory's quickstart (`sn2`, `sn3`):

```shell
pip install --upgrade trajectory-sdk
```

```python
from trajectory import Client

client = Client()
print(client.organizations.retrieve_current())
```

The install section does not state a package version (`c24`).

## Failure modes

- Hedging on long tool-calling traces is the recording's but-wait problem. A public page for the step-level weight was not captured (`c21`).
- Hint leakage is the recording's analogue of reward hacking. The residual-guidance abstract is a candidate paper, not a Trajectory citation (`c20`).
- Off-policy collapse is what Trajectory's field note says naive importance sampling does to SDPO. That note is the company's extension, not the Hübotter abstract (`c12`, `c13`).
- Treating OpenClaw-RL as Trajectory's framework mixes two operators (`c22`).
- Reading GPT-OSS-120B as the spoken 12B result (`c14`).

## Course-platform notes

Objectives cite `c8`, `c10`, `c11`, `c14`, and `c23`. A discussion can ask which sentence in `c14` is the recording and which sentence is the field note's 120B model. Another can ask why `c22` keeps OpenClaw-RL off Trajectory's framework. Prerequisites are the SDPO HTML sections, the TRL config, and the quickstart install line.

## Market-research notes

Actors are Trajectory, Ronak Malde, Harvey, Decagon, Rogo, and Mercor (`c4`, `c25`, `c26`, `c15`). The packaged offer with a copied install line is `trajectory-sdk`, with production traces in private beta (`c24`, `c29`). The published training result Trajectory states for APEX-Agents is the 120B SDPO++ figure (`c13`). The published Harvey figure Trajectory states is the 5.8% all-pass rate (`c25`). The recording's early-access list is not a metric (`c26`).

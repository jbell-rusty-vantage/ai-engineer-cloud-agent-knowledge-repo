# Guide: post-training on a harness you do not own

Video `k35LeKZEhiE`, Learning on the Job: The Future of Post-Training, Raymond Feng, Applied Compute. Catalog published 2026-07-31 (`c22`). Storage `created_at` 2026-08-15T04:01:00.960Z is not that publication date. The title-slide alt text on the talk page says 1 July 2026 (`c21`).

This guide does not restate earlier or neighboring talks. Rhythm Garg and Linden Li, Applied Compute, `o15AaYl7Wu0`, catalog published 2025-12-09, has no committed bundle. Samuel Denton, Applied Compute, division Platform Research, `ZTA0GwpAUak`, catalog published 2026-08-12, is the later company talk. Its bundle is `knowledge/reports/worlds-fair/2026-08-12-ZTA0GwpAUak`. Platform Research is his division, not Raymond Feng's. Topic neighbors with different speakers and companies include Soheil Feizi (`2IxD9OB3XuQ`), Will Brown's modern post-training talk (`V-EDrhIhHzQ`), Mahesh Sathiamoorthy (`ewtOo0scUh0`), Parth Asawa (`iqloyWCGYQQ`), Ronak Malde (`zL1kLftVTlo`), Yu Su (`I6aiEf3aEFQ`), and Sara Hooker (`XEd_SRVHBgU`).

## Prerequisites

- Keep the catalog date, the 1 July slide date, and the storage time apart (`c21`, `c22`).
- The recording does not say the speaker's name. The speaker page does: Researcher, Applied Compute, 2026 (`c20`).
- Jack has no surname in the recording. Jack Morris of Engram is a different person (`c1`).
- Product pages dated after 31 July 2026 describe AC2. The recording does not say AC2 (`c6`, `c30`).
- Polar's submission date is 22 May 2026. The recording says about a month before the talk (`c7`, `c41`).

## Post-training and continual learning

### Entity

Raymond Feng is the speaker the catalog, the YouTube page, and the speaker page name (`c20`, `c22`). Applied Compute is the company on those pages. It is not a division of another firm. NVIDIA NeMo is the division named by the repository in the code footnote and by the abstract's NeMo Gym sentence (`c42`, `c45`). NeMo is not Nemotron.

### What the recording establishes

The loop he describes needs graded chats, then a weight update, then a sync to inference engines (`c2`). GRPO, in his wording, compares rollouts of one prompt (`c3`). The two failure stories are his: about 10 percent failed tool calls and shorter answers with no length penalty (`c4`), and tool calls used to time out a sandbox whose timeouts are dropped (`c5`). Self-distillation, automated pipelines, and qualitative feedback are the three directions he names, and he says the first is narrow and the second is still manual (`c8`).

### How GRPO works in the paper

DeepSeekMath introduces GRPO (`c10`). The method section removes the learned value function and uses the mean reward of a group of samples for the same question (`c11`). Outcome supervision copies that group-normalized reward onto every token of the output (`c12`). The paper's abstract page does not link a trainer, and the opened DeepSeek-Math tree does not contain one (`c13`, `c15`). Finding `f2` records that baseline. Finding `f1` records the gap the later Applied Compute page states: group methods want several attempts, and some production tasks cannot be replayed (`c25`).

### Self-distillation, pipelines, and feedback

The 22 May 2026 page by Feng and Vaid, before this talk, defines on-policy self-distillation and relevance-masked self-distillation (`c23`, `c24`). The recording does not use those names (`c8`). The 3 August 2026 page, after the talk, says one rollout can train the model when the task cannot be replayed, and that a comment can be the signal (`c25`, `c26`). The homepage and the training page say production traces become training signal. Their captured metadata has no publication date (`c28`, `c29`).

The December 2026 docs are the current client, not the 31 July talk. Offline OPSD replays a stored conversation, requires `samples_per_problem` of 1, and trains toward a frozen reference that sees a teacher-only hint (`c32`). A pipeline can export a window of traces and publish tasks (`c33`). Group grading replaces per-rollout scores as the GRPO rewards and needs SDK 0.4.46 or later (`c31`).

The Era of Experience preprint contains the closing sentence and names Silver and Sutton (`c16`, `c17`). It does not print a year (`c19`). The recording's "about a year earlier" stays his placement (`c9`).

### Setup and code

These commands and classes were copied from the cited pages. The docs pages were modified in November or December 2026. They are later than the talk.

Offline OPSD launch, from the OPSD doc (`c32`, `sn1`):

```shell
ac2 train run \
  --model Qwen/Qwen3-4B \
  --method opsd \
  --opsd-rollout-mode offline \
  --samples-per-problem 1 \
  --problem-batch-size 8 \
  --train-dataset teacher-transcripts
```

A static hint on that same page (`c32`, `sn2`):

```python
from ac2.runtime import HintMutation, HintSelection, HintedTask, Message
from ac2.sdk import Client

hint = HintSelection(
    hint="Subtract 3 from both sides, then divide by 2.",
    rollout_prefix_len=1,
    mutation=HintMutation(item_boundary=1, action="append_to_previous_item"),
)

static_hint_task = HintedTask(
    input=[Message(role="user", content="Solve 2x + 3 = 11.")],
    grader_params={"expected": "4"},
    opsd_hint_selections=[hint],
)

client = Client(project="<project>")
client.datasets.create("hinted-prompts", required_types=["hinted"])
client.datasets.add_tasks("hinted-prompts", tasks=[static_hint_task])
```

Group grading, SDK 0.4.46 or later (`c31`, `sn4`):

```python
from ac2.harness import GroupGradingRequest, ScoreResponse

class RankingHarness(CapitalHarness):
    async def grade_group(self, request: GroupGradingRequest) -> list[ScoreResponse]:
        best = max(member.score.score for member in request.members)
        return [
            ScoreResponse(score=1.0 if member.score.score == best else 0.0)
            for member in request.members
        ]
```

A pipeline that publishes tasks, `ac2` 0.4.30 or later (`c33`, `sn5`):

```python
from pydantic import BaseModel

from ac2.runtime import Message, Task
from ac2.sdk.pipelines import PipelineSpec, pipeline, publish_dataset_output, step
from ac2.sdk.registry.datasets import Dataset

class BuildOutput(BaseModel):
    dataset: Dataset

@step
def make_tasks() -> list[Task]:
    return [Task(input=[Message(role="user", content="<reviewed prompt>")])]

@pipeline(
    name="my-data-pipeline",
    ac2=PipelineSpec(output_dataset_name="my-generated-tasks"),
)
def build_dataset() -> BuildOutput:
    return BuildOutput(dataset=publish_dataset_output(tasks=make_tasks()))
```

`Applied-Compute/ac2-cookbook` at `d5a8087c85c9a2be9f0855a13b36510777f60fde` (2 December 2026) describes `byoh-smoke-example` as three factual questions and one model call (`c35`). At `91943fdabbf94b54f883596638c1d42f30718e39` (26 November 2026), `SmokeHarness.submit_grading` scores 1 when the answer contains `expected_answer` (`c34`, `sn3`). The 6 August page's worked example is pseudocode that returns a patch (`c40`). Context7 had no library id for the `ac2` package those pages name.

### Failure modes

The recording's two episodes are not on the opened Applied Compute pages (`c36`, `c38`). Do not attach a customer name to them. The 3 August page says tool-call failures were reduced with self-distillation and does not give the 10 percent figure (`c37`).

## Agent architecture and harnesses

### Strategy, framework, and tools

The division is NVIDIA NeMo.

- Strategy. Polar reconstructs trajectories in two ways, `per_request` and `prefix_merging`. The SWE-Gym GRPO runs use `prefix_merging` (`c44`). Section 3.2 leaves the harness unchanged and records tokens through a gateway proxy (`c43`).
- Framework. Polar is a rollout framework registered as a NeMo Gym environment. The demonstrated trainer is Slime, tag `v0.3.0` (`c45`).
- Tools. The stable README names `polar serve_rollout`, `serve_gateway`, `dashboard`, `submit`, and `status`, and tells the reader to install vLLM or `sglang==0.5.13` (`c46`). Package version in `pyproject.toml` on the cited commit is 0.1.0 (`c55`).

The code repository the HTML footnote names is `NVIDIA-NeMo/ProRL-Agent-Server` (`c42`). The abstract, not that footnote, says Polar is registered as a NeMo Gym environment (`c45`). Branch `stable` shows commit `ff9a83605ba0b44fed1331ec60cc9d9f31b1e1d1` dated 13 November 2026 (`c51`). That commit is later than the 22 May 2026 submission and later than the talk.

Applied Compute's 6 August wording, an endpoint plus `submit`, `get_status`, and `collect_output`, is not a sentence in the Polar paper (`c57`).

### Setup

From the stable README at commit `f0e8343a7870abf6ec2366890f685881ceab92cb` (`c46`, `sn6`, `sn7`, `sn8`, `sn9`):

```bash
uv venv --python 3.12
uv pip install -e .
source .venv/bin/activate
```

```bash
uv pip install vllm --torch-backend=auto
```

```bash
uv pip install "sglang==0.5.13"
```

```bash
polar serve_rollout   -c topology.yaml                            # central orchestrator (port 8080)
polar serve_gateway   -c topology.yaml --node-id <node>           # one per gateway node (port 8100+)
polar dashboard       -c topology.yaml [--port 8090]              # observability & monitoring dashboard
polar submit          <task.json|yaml> -c topology.yaml           # submit a task and tail it
polar status          -c topology.yaml                            # one-shot health / topology check
```

Slime bridge at `6699d84f1734e3be10785fb5aff7a550d56c5f22`, tag `v0.3.0` (`c45`, `sn10`):

```bash
git clone --branch v0.3.0 --depth 1 https://github.com/THUDM/slime.git slime
git clone https://github.com/NVIDIA/Megatron-LM.git Megatron-LM
bash scripts/patch/patch_slime_router_tokens.sh

uv pip install -e .
uv pip install -e slime
uv pip install -e Megatron-LM
```

Demonstrations on `stable`:

- Calculator smoke test, commit `45feeffe9aa9e40a3d26b8addfcb22b3eb05d0d5` (`c52`, `sn11`): `uv run python examples/calculator/build_image.py`
- SWE-Gym GRPO, commit `6699d84f1734e3be10785fb5aff7a550d56c5f22` (`c53`, `sn12`, `sn13`): `uv pip install -e ".[swebench]"` and `bash examples/swegym_slime_grpo/launch_e2e.sh`
- SWE-bench Verified evaluation, commit `f0e8343a7870abf6ec2366890f685881ceab92cb` (`c54`)

Context7 had no indexed SGLang docs for 0.5.13. The closest release it served was 0.5.16 (`c58`). The 0.5.16 install line is not the pin in the README, so it is not a snippet here.

### Case study and scores

Table 1 is the paper's SWE-Bench Verified pass@1 table for one 4B base (`c47`). The ablation says `prefix_merging` cut trainer updates from 1,185 to 218 and wall-clock time from 189.5 to 35.2 minutes over the same three steps, and that broadcasting the outcome reward onto `per_request` traces produced significant reward hacking (`c48`). That reward-hacking result is the paper's. It is not the recording's trading run (`c4`, `c5`).

The SWE-Gym case study accepts 504 of 1,638 attempts with Qwen3.5-122B-A10B and pi-coding-agent v0.67.68 (`c49`). The agent preset table lists the same pi version (`c56`). The corpus URL is on the paper. No external operator is named (`c50`).

### Failure modes

Broadcasting a session reward onto every request-level trace is the failure the Polar ablation reports (`c48`). A sandbox that drops timeouts, and a tool-failure rate the model can learn, are the failures the recording reports (`c4`, `c5`). They are different episodes. Do not merge them into one customer story.

## Industry

Applied Compute's public pages after the talk sell a harness lifecycle and self-distillation on production traces (`c29`, `c30`). The recording's offer is the training problem: meet a harness whose source the trainer does not have (`c6`). NVIDIA NeMo's Polar repository is a research rollout server, version 0.1.0 on the cited commit, not an Applied Compute product (`c55`, `c57`). Funding, headcount, and named customers in the August packet are not in the recording and are not established by the pages this bundle opened.

## Course-platform notes

Learning objectives a later curriculum can use, each tied to a claim:

- Separate the recording's GRPO description from the DeepSeekMath mechanism (`c3`, `c11`, `c12`).
- Date the OPSD and RMSD definitions to 22 May 2026, and date the AC2 lifecycle page to 6 August 2026 (`c23`, `c24`, `c30`).
- Read Polar's submission line, 22 May 2026, next to the recording's "about a month" (`c7`, `c41`).
- Keep the recording's unnamed trading run distinct from Polar's `per_request` reward-hacking ablation (`c4`, `c48`).

Prerequisites: the catalog date, the speaker page, and the difference between a group reward and a single non-replayable trace (`c22`, `c20`, `c25`).

Discussion prompts: Why does GRPO want a replay the production chat may not have (`c3`, `c25`)? What changes when a product page appears six days after the talk that never said AC2 (`c6`, `c30`)?

## Market-research notes

Actors: Raymond Feng, Researcher at Applied Compute (`c20`); Applied Compute as the company on the harness pages (`c30`); NVIDIA NeMo as the Polar repository's organization and as the NeMo Gym registration in the abstract (`c42`, `c45`). Offers with dates: the 22 May 2026 self-distillation note (`c23`); the 3 August 2026 productionizing note (`c25`); the 6 August 2026 Bring Your Own Harness page (`c30`); Polar submitted 22 May 2026 with code in `NVIDIA-NeMo/ProRL-Agent-Server` (`c41`, `c42`). The SWE-Gym trajectory release is the authors' corpus, 504 accepted of 1,638 (`c49`). No opened page names a paying customer for the recording's two training runs (`c36`).

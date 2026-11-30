# Guide: trace mining, harnesses, and LangSmith Engine

Video `CvRngaQZQ3Y`. Speaker: Vivek Trivedy, applied research at LangChain (`c3`). Catalog Published date 2026-08-12 (`c2`). This guide follows five categories. Claim ids point at `claims.jsonl`. Status of the bundle is draft.

Earlier catalog talks from the same company are Harrison Chase's `cwjs1WAG9CM` and `kTnfJszFxCg`. This guide does not restate them. Chase is a coauthor of the June 2026 LAB verifier post (`c34`), not the speaker here. Harvey's earlier catalog title is Calvin Qi's `W1MiZChnkfA`.

## Prerequisites

- A LangSmith tracing project. Each agent environment has its own backing project (`c49`).
- For Engine on self-hosted LangSmith, the Helm chart must enable Engine before the UI steps (`c14`).
- For the harness quickstart, the `deepagents` package (`c20`). The docs page does not pin a release in the copied quickstart.
- For Terminal-Bench, Harbor. The paper's dataset ref is `terminal-bench@2.0` (`c28`). The repository README's quickstart uses `terminal-bench/terminal-bench@latest` at release v4.1.0 (`c30`). Those refs are not interchangeable without checking the dataset.
- For LAB, the `lab-core` wheel pinned at v1.4.0 in `harveyai/harvey-labs` (`c33`). Context7 did not resolve `lab-core`. The wheel URL is the README's.

## AI platforms and developer tooling

LangSmith Engine is the product the July post points at for reading traces (`c9`, `c10`). It is a Deep Agents system in a sandbox: files, traces, code, and a checked-out repository (`c11`). A Haiku screener covers groups of about 20 traces (`c12`). Engine can propose code changes for Deep Agents, LangChain, and LangGraph agents (`c13`).

### Setup

On self-hosted LangSmith, enable Engine in the Helm chart first (`c14`). This guide does not copy a chart version. The captured setup page requires the flag and does not, in the sentence we cite, name the chart release.

Set `revision_id` on traces so a suggestion maps to the producing commit. After Start Analyzing, allow up to 20 minutes (`c15`).

### Configuration

List open high-priority issues (`c16`):

```bash
langsmith project issues list --project <project-name> --status open --priority high
```

### Repositories

`langchain-samples/gtm-agent-engine-workshop` at `9f86435819657b4809b29bc05e6970292b3671ee` is the ADLC workshop (`c18`). `langchain-ai/lca-engine` at `b5f666e0dd9ac78d2c881ddeb00fa32ca53c0d1e` is a recruiting assistant plus a LangSmith eval workflow on a labeled pull request (`c19`).

The 13 May 2026 announcement names Cogent, Harmonic, and Campfire (`c17`). Treat that as LangChain's claim until a customer page is read. There is no Engine paper (`c48`).

## Agent architecture and harnesses

Division: Applied Research at LangChain (`c3`).

Strategy. The conference page's recipe is run, collect, curate, then experiment on prompts, tools, orchestration, or loops (`c5`). The speaker's 7 July 2026 post puts harness engineering before fine-tuning and then returns to the harness (`c6`). Feedback for a harness edit is about two minutes (`c7`). Model-harness-task fit means the model and the harness are chosen together for the data (`c8`).

Framework. Deep Agents is the harness for multi-step work (`c20`). At commit `431fec9fbd09195fb9259ac9a1e8ef1a848b8fcb` the README says it is an opinionated layer on `create_agent`, and that LangGraph is the graph runtime (`c21`). Claude Code uses "agentic harness" for its own tool-and-context layer (`c22`). Do not treat that sentence as a description of Deep Agents.

Tools. The February experiment stored every agent action in LangSmith (`c23`). Engine proposes code changes against Deep Agents, LangChain, and LangGraph (`c13`).

No Applied Research paper was captured for this strategy (`c47`).

### Setup

The overview quickstart below is the first Python sample on the Deep Agents docs page. The same page also shows other model strings. The snippet does not say which model the talk used (`c20`).

```python
from deepagents import create_deep_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)
```

### Failure modes

A harness-only gain can stall. The post's remedy is the sandwich: leave the harness, fine-tune, then return (`c6`). The 52.8 to 66.5 Terminal Bench movement is one vendor measurement at a fixed `gpt-5.2-codex` (`c24`), not a general ceiling.

## Evaluation, testing, and benchmarking

Terminal-Bench grades the container, so a task is pass or fail (`c26`). That is why a single benchmark number is a thin signal next to a trace. The paper's 89-task set and the under-65-percent abstract summary are `c25`. Section 4's leading average is Codex CLI with GPT-5.2 at 63 percent (`c27`).

Run the paper's dataset with:

```bash
harbor run -d terminal-bench@2.0
```

That command is the paper's (`c28`). The repository README, at v4.1.0, installs a Modal extra and runs `@latest` (`c30`):

```bash
uv tool install 'harbor[modal]'
uv run harbor run -d terminal-bench/terminal-bench@latest \
   -k 5  \
   --agent oracle \
   --n-concurrent 500 \
   --env modal
```

The live tbench.ai board on the retrieval day showed a different leader, 71.2 percent, and did not call that row Terminal-Bench 2.0 (`c29`). Do not mix it with `c27`.

Harvey LAB is rubric all-pass, not container pass/fail (`c31`, `c32`). Opus 4.7 leads Harvey's 26 May hold-out at 7.1 percent. That result is Harvey's, not LangChain's (`c32`). The joint study uses Opus 4.7 per-criterion labels as the reference on 40 public tasks and reports 95.7 percent agreement between GPT-5.5 and Opus (`c34`, `c35`).

### Failure modes

Do not quote one cost ratio. The talk page and the June post disagree on the wording and on the $0.09 figure (`c36`). BigLaw Bench is the earlier short-horizon benchmark Harvey's LAB post distinguishes (`c31`). It is not the name of this talk's legal example unless a page says so. The captured pages name LAB.

## Post-training and continual learning

The talk page's distillation example is provisional: curate good GLM-5.2 traces and fine-tune a 9B or 13B model (`c37`). The public trainer LangChain documents is `smithtune`, SFT on LangSmith trajectories, and that post does not name GLM-5.2 (`c44`).

```bash
uv tool install --python 3.12 smithtune
```

The README at `96ed4411534772ac6a62b3f8986b612580be99be` lists Qwen3.5 9B and GLM-5.3 Flash (`c45`). Context7 has no `smithtune` library. The install line is from the repository, not from Context7.

OPD, OPSD, and SFT appear on the talk page as names of fit functions. The papers those acronyms match were not linked from a LangChain page (`c46`):

- OPSD, arXiv:2601.18734, one model as teacher and student, dense token-level feedback in section 3.2, code `siyan-zhao/OPSD` (`c38`, `c39`, `c40`).
- The 2023 title "On-Policy Distillation" names GKD and does not spell OPD (`c41`).
- arXiv:2604.13016 does spell OPD and uses reverse KL on student trajectories, code `thunlp/OPD` (`c42`).
- Thinking Machines describes on-policy token grading and cites the 2023 paper without spelling OPD (`c43`).

trySFT did not resolve (`c46`). Do not replace it with a better-known synonym.

## Observability, reliability, and LLMOps

Turn tracing on with the environment block in the `langsmith-python` README at commit `5a2b55c7d9ad87d25e1810671b4c6ba934907182` (`c50`). The placeholder is not a key. The same README also shows `export LANGSMITH_API_KEY=ls_...` as a redacted example. Do not treat that ellipsis as a credential.

```python
import os

os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_ENDPOINT"] = "https://api.smith.langchain.com"
# os.environ["LANGSMITH_ENDPOINT"] = "https://eu.api.smith.langchain.com" # If signed up in the EU region
os.environ["LANGSMITH_API_KEY"] = "<YOUR-LANGSMITH-API-KEY>"
# os.environ["LANGSMITH_PROJECT"] = "My Project Name" # Optional: "default" is used if not set
# os.environ["LANGSMITH_WORKSPACE_ID"] = "<YOUR-WORKSPACE-ID>" # Required for org-scoped API keys
```

Context7's indexed tags for `/langchain-ai/langsmith-sdk` were v0.6.9 and v0.14.9. The GitHub page showed tag v0.16.3 at commit `5a2b55c7d9ad87d25e1810671b4c6ba934907182` (`c50`). Those versions are not the same label.

Query spans with `runs.query` or `POST /api/v2/runs/query`. The default lookback is one day unless `min_start_time` is set (`c51`). Export for a coding agent (`c53`):

```bash
langsmith trace export ./traces --project "<environment-tracer-session-name>" --limit 20 --full
```

Sessions from Claude Code, Codex, Cursor, GitHub Copilot Chat, Pi, OpenCode, and DeepAgents Code can land in that project (`c54`). The product name on the page is DeepAgents Code, not the Deep Agents harness overview.

### Failure modes

SmithDB compaction is segment compaction inside the trace store (`c52`). The talk's question about quality after the first or second compaction is about the agent's context, not about SmithDB. Using one word for both will point a reader at the wrong system (`c56`).

The LATAM 15 percent overhead is one vendor figure (`c55`).

## Entity layer

Vivek Trivedy leads applied research at LangChain, on the talk page (`c3`). Canonical page from intake: `https://ai.engineer/speakers/vivek-trivedy`. LangChain's site is `https://www.langchain.com/`. Harvey's site is `https://www.harvey.ai/`. LangSmith Engine is a product (`c9`). Deep Agents is the harness (`c20`). Opus on the talk page was left unresolved as a version. GPT-5.5 and GLM-5.2 are named by the talk page (`c37`) and, for GPT-5.5, by the verifier post (`c35`). The model cards were not the evidence for how the talk used them.

## Industry layer

Engine is sold as the agent that reads production traces and proposes fixes (`c9`, `c10`). The customer names Cogent, Harmonic, and Campfire are provisional (`c17`). The workshop and the recruiting demo are the public repositories (`c18`, `c19`). `smithtune` is the fine-tuning offer on LangSmith trajectories (`c44`). Harvey publishes LAB and the hold-out scores (`c31`, `c32`). LangChain's joint post is the verifier study, including an order-of-magnitude cost claim that does not match the talk page's figures (`c35`, `c36`). Terminal-Bench is an external benchmark LangChain used for a harness-only writeup (`c24`, `c25`).

## Technical research layer

The behavior in the talk is trace mining plus a harness-then-fine-tune sandwich (`c5`, `c6`, `c8`). Engine implements the mining side as a Deep Agents screener over groups of traces (`c11`, `c12`). Terminal-Bench explains why a pass/fail number is coarse: tests see the container, not the commands (`c26`). LAB is the other grading scheme, all-pass on rubric criteria (`c31`). OPSD's dense token-level objective is a paper definition (`c39`). It is the right definition for the acronym OPSD. It is not evidence that the talk used that paper. SmithDB is the storage system behind large traces (`c52`), and it does not explain context compaction.

## Course-platform notes

Objectives a lesson can support, each tied to a claim: state the run-collect-experiment loop (`c5`); put harness edits before fine-tuning and say what the two-minute claim is (`c6`, `c7`); enable Engine and list issues (`c14`, `c16`); contrast container pass/fail with LAB all-pass (`c26`, `c31`); refuse to treat SmithDB compaction as context compaction (`c52`).

A discussion prompt: which sentence in `c36` comes from the talk page, which from the June post, and which number is in only one of them.

Do not assign the GLM-5.2 9B distillation as a lab until a training config exists (`c37`, `c46`).

## Market-research notes

Actors are LangChain Applied Research, the LangSmith Engine product, Harvey as the LAB publisher and as the partner on the verifier post, and Terminal-Bench as the external coding benchmark (`c3`, `c9`, `c31`, `c34`, `c25`).

Packaging: Engine on LangSmith, including a self-hosted Helm gate (`c14`); `smithtune` for SFT (`c44`); `harvey-labs` plus `lab-core` v1.4.0 (`c33`).

Dates to keep apart: catalog Published 2026-08-12 (`c2`); storage created_at 2026-08-14 (`c2b`); speaker post 2026-07-07 (`c4`); Engine introduction 2026-05-13 (`c17`); LAB introduction 2026-05-06 (`c31`); verifier post 2026-06-02 (`c34`); Terminal-Bench submission 2026-01-17 (`c25`).

Adoption evidence that is only a vendor sentence stays provisional: Cogent, Harmonic, and Campfire (`c17`), the 52.8 to 66.5 harness result (`c24`), and LATAM's 15 percent (`c55`). Harvey's 7.1 percent is Harvey's published hold-out (`c32`).

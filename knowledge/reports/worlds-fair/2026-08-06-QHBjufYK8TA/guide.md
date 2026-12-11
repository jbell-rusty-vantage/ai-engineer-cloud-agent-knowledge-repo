# Guide: model routing across Devin Fusion, OpenRouter, and NVIDIA

Video `QHBjufYK8TA`. Catalog Published date 2026-08-06 (`c2`). Storage time is not that date (`c3`). Status of the bundle is draft.

Speakers, from the AI Engineer talk page, matched to what the recording actually says (`c4`): Nader Khalil, NVIDIA Developer Technology, moderates and does not say his name. Walden Yan, Cognition, says he is Walden, co-founder, and that they build Devin. Carter Abdallah, NVIDIA Developer Technology, says he is Carter, a developer technology engineer. Tanay Varshney, NVIDIA NeMo, is the seat the recording renders as Donne and later Tuhin. Alex Atallah, OpenRouter, says he is Alex from OpenRouter. Developer Technology is not NeMo. NeMo is not Nemotron. Nemotron is the open model family the moderator describes (`c5`). Chris Alexiuk's later Nemotron panel is `J4_jCrTxMkk`. Carter's next-day local-models panel is `FWMJQDH3iK0`. This guide does not restate those talks. Earlier Cognition talks are Scott Wu's `T7NWjoD_OuY` and `MI83buT_23o`, and Jia Wu's `RVxym6mmIns`. Alex's earlier OpenRouter talk is `84Vtz2IL1Ug`. Nader's earlier local panel is `KB41dTlX1Uc`.

## Prerequisites

- A way to call two model endpoints, because both Fusion products assume more than one model (`c8`, `c10`).
- For Cognition's harness, the Devin CLI. The captured README documents `/fusion` and does not pin a release (`c9`).
- For OpenRouter, an API key and one of `openrouter/auto`, `openrouter/pareto-code`, or `openrouter/fusion` (`c23`, `c24`, `c10`).
- For prefix-cache routing on a self-hosted cluster, NVIDIA Dynamo. The captured router README uses `python -m dynamo.frontend --router-mode kv` (`c14`). This is not a DGX Spark recipe. The moderator pointed at Dynamo for datacenter prefix cache and set DGX Spark aside (`c14`).
- For recoverable compression, `headroom-ai` and the RTK CLI. They are different tools (`c16`, `c18`).

## Agent architecture and harnesses

Division for the Cognition seat: Cognition, the company that builds Devin. Not NeoCognition.

Strategy. Keep a frontier model on planning and hard decisions, and delegate implementation to a cheaper model, so a session that moves from explanation to implementation to debugging is not stranded on the first model (`c6`). Walden says on the recording that this cuts the cost of Fable-level intelligence by 40 percent, and that this is not a capability gap above Fable of the kind Fable has over other models (`c6`). The Cognition post retrieved for this bundle, dated 2026-06-29, says the original publication reported 35 percent, that Fusion with Fable 5 is 41 percent cheaper than a pure Fable 5 harness, and that the headline of up to 60 percent cheaper is the FrontierCode chart update dated 2026-08-07, the day after this catalog date (`c7`). Use the figure that matches the comparison and the date. Do not collapse 40, 41, 35, and 60 into one number.

Framework. On the recording the framework is a sidekick: one helper with a continuous context, not a fresh sub-agent for every handoff, so the helper's cache stays warm (`c6`). The 2026-09-11 Desktop and CLI post, after this talk, says the frontier lead owns the plan, ambiguity, and review, and the sidekick explores, implements, tests, and reports back (`c8`). That post is later documentation of the same product, not a sentence from the recording.

Tools. In the Devin CLI the command is `/fusion`, which the README says pairs a frontier lead with a cheaper sidekick (`c9`). OpenRouter Fusion is a different tool: the slug `openrouter/fusion` attaches a deliberation tool, a panel answers, and the outer model writes the final answer. The docs say it is designed for deep research (`c10`). Alex says the published deep-research result worked best with the smart model outside, and that Fusion was not yet well optimized for coding (`c10`). No Cognition or OpenRouter paper specifies this control plane. CoworkerBench, arXiv:2611.36650, does not mention Fusion (`c30`).

### Setup

```text
/fusion
```

That line is the Fusion section of `CognitionAI/devin-cli` at `eb11ea01cfa276b37cf1ffb00cca7dd097fdb5f9` (`c9`).

OpenRouter's minimal Fusion request (`c10`):

```json
{
  "model": "openrouter/fusion",
  "input": "What are the strongest arguments for and against carbon taxes?"
}
```

### Failure modes

Naive task-type routing fails when the session changes shape (`c6`). A small model outside its training distribution can thrash on tools and cost more than a frontier model (`c11`). Alex's Terminal-Bench illustration, about three times better at a tenth of the cost, is his account and does not name versions. The Terminal-Bench 4.1 table captured here does not show that ratio (`c28`). A cache miss on a model switch can erase the savings from the cheaper model (`c12`, `c13`).

## Inference and model systems

Division: NVIDIA Developer Technology for Nader Khalil and Carter Abdallah. NVIDIA NeMo for Tanay Varshney. Dynamo is the inference framework the moderator names. It is not the Nemotron model family.

Strategy. Self-hosting changes cache lifetime, because a provider's five-minute window is an operational choice driven by GPU memory, not a physical law (`c12`). Carter's local-versus-cloud point is a different lever: sensitive prompts stay on device, and idle DGX Spark capacity can take background work. That is Developer Technology's framing, not a Dynamo config (`c5`).

Framework. Dynamo's KV-aware router scores prefix overlap with prefill and decode load. A worker with no matching prefix must compute the whole prompt (`c14`). The SGLang abstract names RadixAttention for KV-cache reuse and points at `sgl-project/sglang`. It does not explain the method, and its throughput sentence is not a Dynamo measurement (`c15`).

Tools. Claude prompt caching, the price table the recording's "about ten times cheaper" lines up with for ordinary models: a cache hit is 0.1 times base input on most models, a 5-minute cache write is 1.25 times, and the default lifetime is 5 minutes (`c12`). Claude Fable 5.1 and Claude Fable 5.2 are listed at 0.025 times, so the spoken ten-times figure matches the standard 0.1 times multiplier and not those version exceptions (`c12`). `model_changed` means the cache is per model, including when a router picks a different model (`c13`).

The recording says Flex Run for distilling a main model into smaller footprints and switching the decoder. No official Flex Run page was found (`c31`). The AI Engineer essay maps that description to Flextron, arXiv:2406.10260. The abstract states that a nested elastic structure routes tokens through sub-networks and names no code repository. That is the paper's summary, not a method walk-through, and it is not a sentence from the recording (`c32`).

### Configuration

KV-aware frontend, from the Dynamo router README at `27a82d63d0e7aa31042d6ef6b9c191fbc4797aeb` (`c14`):

```bash
python -m dynamo.frontend \
    --router-mode kv \
    --http-port 8000 \
    --router-kv-overlap-score-credit 0  # Pure load balancing for decode
```

One-hour cache marker, from the Claude prompt-caching page (`c12`):

```json
{ "cache_control": { "type": "ephemeral", "ttl": "1h" } }
```

The same page's default is five minutes when `ttl` is omitted (`c12`).

### Failure modes

The README's "2x faster time to first token" line is a Baseten result for Qwen3-Coder 480B, cited by the Dynamo README. It is not a measurement from this panel (`c35`). Switching models invalidates the previous model's cache (`c13`).

## Context engineering and memory

Compaction on this panel is an intelligence limit first. Walden says quality falls off well before advertised million-token windows, that he would stay under about 200 thousand tokens and under 100 thousand when possible, and that compaction forces a cache miss (`c21`). Anthropic's context-engineering note, published 2025-09-29, calls the same degradation context rot and describes a gradient, not a hard cliff (`c22`). The current context-window page lists a 1 million token window for the models on that list and a 200 thousand token window for other Claude models (`c19`). The 200 thousand token figure on that page is a window size, not Walden's quality ceiling. Server-side compaction with `compact_20260112` starts at 150,000 input tokens by default (`c20`).

Headroom keeps the original. CCR caches it locally and injects `headroom_retrieve` (`c16`). The code compressor uses tree-sitter and keeps imports, signatures, types, and decorators while compressing bodies (`c17`). RTK stores full command output as a lossless gzip blob and prints an `rtk recall` hash (`c18`).

### Setup

```bash
pip install headroom-ai
```

```bash
rtk config recall sqlite    # hash-addressed sqlite store (default)
```

Those lines are the Headroom README at `b3efcc954d55287763bdae3a826624ae883e7d95` and the RTK configuration page (`c16`, `c18`). RTK's captured commit on `develop` is `771733e79b5c1b654554a9344cabd14c75f32db1`.

### Failure modes

Compaction that drops the cached prefix pays the cache-write price on the new prefix (`c12`, `c21`). A lossy summary with no retrieve path is the failure Headroom and RTK are built to avoid (`c16`, `c18`).

## AI platforms and developer tooling

OpenRouter is the gateway. It is not Cognition, and its Fusion router is not Devin Fusion (`c10`).

Auto Router's slug is `openrouter/auto` (`c23`). Alex says it sat almost unused for about two years until OpenClaw heartbeats, about every ten minutes, made one app need two intelligence levels (`c25`). The OpenClaw heartbeat doc on main says that once the Proactive check is enabled it runs every 30 minutes unless the provider sets another cadence (`c34`). The ten-minute interval is his account of that workload, not the documented default (`c34`). The OpenRouter cookbook sets `agents.defaults.model.primary` to `openrouter/openrouter/auto` and says that slug routes simple heartbeat processing to cheaper models. It does not document an interval (`c26`).

Pareto Code's slug is `openrouter/pareto-code`. `min_coding_score` picks a tier of the current shortlist: at least 0.66 is high, from 0.33 up to 0.66 is medium, and below 0.33 is low. Omitting it selects the high tier. The score is not an absolute coding-score cutoff (`c24`).

On classification spend, the 22 September 2026 OpenRouter post says Claude Opus 5 was the model users spent the most on for classification in the rankings Task spend section as of that date (`c27`). The rankings capture for this run ranks tasks by share of spend and does not itself name Opus as that leader (`c29`). The talk date is 2026-08-06, before that post.

### Configuration

```bash
openclaw automations list --all
openclaw automations enable <job-id>
```

Those commands are the Enable Proactive Check Job section of `docs/gateway/heartbeat.md` (`c34`).

Terminal-Bench's captured run guide (`c28`):

```bash
uv tool install 'harbor[modal]'
```

```bash
harbor run -d terminal-bench/terminal-bench@4.1.0 \
  -e modal \
  -a claude-code \
  -m anthropic/claude-sonnet-5 \
  -k 5
```

The 4.1 leaderboard in the same capture is not Alex's unnamed Terminal-Bench comparison (`c28`).

### Failure modes

Setting Opus as the default model for an always-on heartbeat spends frontier prices on a routine check (`c25`). A session that sticks to `openrouter/auto` can keep a cached provider across turns. The Auto Router page says a later request in the same session may reuse the model (`c23`). Alex says that model-switch experiment had not been exposed to customers at the time of the panel (`c11`).

## Course-platform notes

Learning objectives cite `c6`, `c7`, `c10`, `c12`, `c16`, and `c25`. The discussion prompt is why 40 percent, 41 percent, and 60 percent are not one Fusion result. A second prompt is why Developer Technology, NeMo, and Nemotron stay separate on an NVIDIA panel. Prerequisites are above. A lab can run the Dynamo frontend command against a local worker only where GPUs exist. The command is the documented shape, not a measured speedup (`c14`).

## Market-research notes

Actors are Cognition, OpenRouter, NVIDIA Developer Technology, and NVIDIA NeMo (`c4`). Offers are Devin Fusion, OpenRouter Auto Router, Pareto Code, and OpenRouter Fusion (`c8`, `c10`, `c23`, `c24`). The dated offers are the 2026-06-29 Fusion post, the 2026-08-07 chart update, the 2026-09-11 Desktop post, and the 2026-09-22 classification post (`c7`, `c8`, `c27`). Adoption evidence for the Auto Router is Alex's account plus the cookbook's heartbeat slug, not a usage chart (`c25`, `c26`). Flex Run has no product page (`c31`).

# Guide: scaling compute on a fixed context

Video `WiqDvX6isc4`. Speaker: Jack Morris, cofounder of Engram (`c1`). Catalog Published date 2026-08-12 (`c2`). Storage time 2026-08-14T02:59:26.916Z is not that date (`c3`). This guide follows three categories. Claim ids point at `claims.jsonl`. Status of the bundle is draft.

Earlier talks this guide does not restate: Ronak Malde, Trajectory, `zL1kLftVTlo`, Scaling up Continual Learning, the same catalog day, which is the Ronak the transcript points at for on-policy distillation. Yu Su, NeoCognition, `I6aiEf3aEFQ`, the next catalog row, whose committed bundle already names this talk as the preceding definition. Sara Hooker, Adaption Labs, `XEd_SRVHBgU`, and Samuel Denton, Applied Compute, `ZTA0GwpAUak`, are later same-day continual-learning talks with committed bundles. None of those speakers is Jack Morris, and none of those companies is Engram.

## Prerequisites

- The launch essay, if you want the product sentence and the partner list (`c4`). The transcript does not contain them (`c6`).
- The Cartridges README at commit `ef34ba97a06049c34820506e2c283746284ae5f0`, if you want the self-study quickstart (`c32`). Context7 has no library for that repository (`c33`).
- OpenCode's compaction settings, if you want a configuration block for conversation summarization (`c13`). That block is not KV-cache compaction (`c10`).

## AI platforms and developer tooling

### Entity

Jack Morris is cofounder of Engram and publishes as John X. Morris (`c1`). Engram is the company. It is not a division of Microsoft, Notion, or Harvey. Those names appear as partners on the launch essay (`c4`).

### Industry

The speaker page says Engram launched in June 2026 with $98 million and announced work with Microsoft, Notion, and Harvey (`c5`). The launch essay says the first product is an API for agents that learn on very large shared knowledge workspaces, names a Notion design partnership, Harvey models over a firm's matters, and a Microsoft 365 pilot, and states a $98M raise (`c4`). The transcript does not say any of that (`c6`). The careers page links seven Ashby openings. The Ashby wordmark links to `engram.ai` (`c7`). Searches did not open the spoken host `ngr.am.com` (`c36`).

### Technical research

`github.com/engram-lab` is the organization verified for `engram.com`, and the captured organization page has no public repositories (`c8`). Context7's Engram search resolved other projects and not this API (`c33`). The November 4, 2026 notes post is after the catalog date. It evaluates notes plus training on a synthetic Harvey workspace, a synthetic Hex workspace, and an October 2026 snapshot of Engram's own Notion (`c34`).

## Post-training and continual learning

### Entity

The method names he lists, sleep-time compute through amortized inference, are one early cluster in the talk, not seven papers. The essay ties specific public pages to three of the stops: METR's time-horizon study, Cartridges, and the Thinking Machines on-policy distillation post (`c26`, `c17`, `c20`).

### Industry

He says early Engram runs plateaued and that a rising curve is the target. The essay calls that figure a schematic, not a measured scaling result or a disclosed algorithm (`c30`). There is no named customer case study in the talk. The later notes post is company writing after the catalog date (`c34`).

### Technical research

Public scaling, as he frames it, leaves personal and company context out. The essay's slide lists Wikipedia, Reddit, GitHub, and Mercor beside compute, data, and model size (`c9`). The local transcript names Scale AI, Surge AI, and Mercor as post-training data a model could repeat to a user (`c35`). The METR abstract defines the 50% time horizon as the time humans typically take on tasks a model completes half the time. It reports about 50 minutes for Claude 3.7 Sonnet and a doubling about every seven months since 2019, and it attributes the increase to reliability, adapting to mistakes, reasoning, and tool use (`c26`, `c28`). The essay says he attributes the trend to scaling, and that the trend alone does not establish that cause (`c27`).

The financial-report illustration reaches a loss around 0.0001 and then generation collapses. The essay says this is not a benchmark with a model, a loss definition, or a protocol (`c29`). Cartridges states that next-token training of a cartridge is not competitive with in-context learning, and that self-study generates synthetic conversations and trains with context distillation (`c17`). The essay adds that the trained object is a compact KV cache, not necessarily the base weights (`c18`). The Hazy Research post, dated 2025-06-08, says next-token training hit close to zero loss on a 128k-token financial document and memorized it, while diverse queries stayed weak until self-study (`c19`). The talk's own sketch is the separate 10k-report illustration in `c29`.

The Thinking Machines post of October 27, 2025 chooses per-token reverse KL between the student and a teacher on trajectories the student sampled (`c20`). The essay says he connects the talk's "as if the text were in context" step to on-policy distillation and to updating during training, and it separates on-policy sampling from context conditioning (`c21`). He names Ronak. That is Ronak Malde of Trajectory, a different speaker and company. This guide does not restate `zL1kLftVTlo`.

DeepSeekMath section 4.1.1 defines GRPO as dropping the value model and using the average reward of a group of outputs for the same question (`c23`). The essay says he offers GRPO as an example RL loss and does not specify an environment, a reward, or a result (`c22`). The paper is the definition. It is not a citation spoken in the talk.

AlphaGo's accessible abstract says the networks are trained by supervised learning on human games and by reinforcement learning from self-play (`c24`). The essay uses that self-play loop as the analogy for training questions that get harder, and it says the analogy does not establish indefinite improvement on private documents (`c25`). The full Nature article was not readable past the abstract.

EntiGraph, arXiv 2409.07431, is a public synthetic-continued-pretraining paper. Active Reading, arXiv 2508.09494, is another. The talk essay does not name either title (`c31`).

### Setup

Self-study quickstart from the Cartridges README at the captured commit (`sn1`, `c32`). `resource_config` and `client_config` are left as the README leaves them.

```python
from cartridges.synthesize import SynthesizeConfig
from cartridges.synthesizers.self_study import SelfStudySynthesizer

resource_config = ...  # see 'Step 1.1: Configure Resources'
client_config = ...  # see 'Step 1.2: Prepare an Inference Server'

config = SynthesizeConfig(
    synthesizer=SelfStudySynthesizer.Config(
        client=client_config,
        resources=[resource_config],
    ),
    num_samples=512,
    name="cartridges-tutorial",
)

if __name__ == "__main__":
    # library that allows us to override the Pydantic configs from the command line
    import pydrantic
    pydrantic.main([config])
```

## Context engineering and memory

### Entity

The coding-agent names in the talk are Claude Code, Codex, and OpenCode (`c10`). The KV paper is Fast KV Compaction via Attention Matching, arXiv 2602.16284 (`c14`).

### Industry

Those three products are examples in the talk. They are not Engram products.

### Technical research

The essay says the slide points to the Attention Matching paper, and that Morris mentions learned compression and a greedy approximation (`c16`). Section 3.3 selects compact keys with orthogonal matching pursuit, adding the key that most reduces the residual, and says this key selection avoids iterative gradient-based optimization (`c14`). The paper HTML names `https://github.com/adamzweiger/compaction`. The captured repository page shows main commit `2020f6d37940fe013e7e7f1ebf409e5d107c5670` (`c15`).

The same essay says the coding-agent comparison does not establish how those tools compact, because his proposal is a set of keys and values (`c10`). Claude Code's context-window page says compaction summarizes the conversation history (`c11`). OpenAI's compaction guide says the model produces the summary and the API can return an opaque encrypted compaction item (`c12`). OpenCode says compaction replaces older conversation with a summary (`c13`).

### Configuration

OpenCode settings copied from the compaction doc (`sn2`, `c13`). This turns automatic conversation compaction off, keeps about 24,000 recent tokens, and reserves a 20% buffer. The page's defaults are `auto: true`, `keep.tokens` 15000, and `buffer` `"15%"`.

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "compaction": {
    "auto": false,
    "keep": { "tokens": 24000 },
    "buffer": "20%",
  },
}
```

## Failure modes

- Fitting a finite corpus with next-token training can drive the loss down and still fail on questions that are not already written out with their answers (`c29`, `c17`).
- A KV compaction that only applies when the source fits in context does not give an indefinite compute axis, and the essay says it can miss what gradients buy (`c16`).
- Treating Claude Code, Codex, or OpenCode compaction as the Attention Matching algorithm conflates a summary, or an encrypted conversation checkpoint, with a KV cache (`c11`, `c12`, `c13`).
- Reading the schematic red curve as an Engram scaling result overstates a figure the essay calls a target (`c30`).

## Course-platform notes

Learning objectives cite `c10`, `c14`, `c17`, `c20`, `c26`, and `c29`. A discussion prompt: which sentence in `c20` is the Thinking Machines definition, and which sentence in `c21` is the essay's split between on-policy sampling and context conditioning? Prerequisites are the launch essay, the Cartridges README section Running Self-Study, and the OpenCode compaction Settings heading.

## Market-research notes

Actors are Engram, and the partners the launch essay names: Notion, Harvey, and Microsoft as a 365 pilot (`c4`, `c5`). The offer on that essay is an agent API, not a public GitHub repository (`c4`, `c8`). The $98M figure is the essay's and the speaker page's statement (`c4`, `c5`). The catalog date is 2026-08-12 (`c2`). The notes evaluation is dated November 4, 2026 (`c34`). No production customer metric is in the talk (`c6`, `c30`).

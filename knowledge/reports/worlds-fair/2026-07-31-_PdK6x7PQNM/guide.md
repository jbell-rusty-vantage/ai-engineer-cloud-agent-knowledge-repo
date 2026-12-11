# Guide: data quality as the compute multiplier

Talk `_PdK6x7PQNM`. Ari Morcos, DatologyAI. Catalog published 2026-07-31. Status stays draft.

An earlier Arcee talk on this ledger is Lucas Atkins in `FWMJQDH3iK0`. Varun Singh's catalog talk the same day is `xbPriQWXtWM`. Thomson Reuters Labs and Joel Hron's keynote are other catalog rows (`c21`, `c22`). This guide does not repeat those talks.

## Prerequisites

- Catalog published 2026-07-31 is the YouTube publication date. Storage `created_at` 2026-08-15 is not a publication date (`c1`).
- The recording says Ari Marcos and Datlogy. The site says Ari Morcos and DatologyAI (`c2`).
- A pruning metric is a ranking used to drop training examples. It is not a serving stack.
- Mid-training in the Thomson Reuters announcement is continued training on a domain mix before the post-training comparison. It is not a prompt template.

## AI data engineering

### Setup

There is no install command in the opened pages for a Datology SDK. The October 2026 loader notes found in search are after this talk and are not setup for this recording (`c20`).

### What the recording describes

The refinery takes existing tokens and runs clean, curate, create, and compose. The speaker says the mix is task-specific, that about half the team are researchers, and that sequencing across at least three phases is now ordinary (`c4`, `c5`). Market sentences about H100 prices, an eight-times token multiple, a Gemini cap, and token futures stay inside the recording (`c19`).

### Create: BeyondWeb

BeyondWeb, arXiv 2508.10975, last revised 19 August 2025, is the DatologyAI paper whose title matches the spoken "beyond web." The abstract introduces a synthetic pretraining framework. It does not, by itself, establish the recording's model-collapse argument or the instruction to rephrase only high-quality documents (`c9`, `c10`).

### VLM numbers

Use the abstract of arXiv 2605.11405 for the training-compute claim: plus 11.7 percentage points on 20 public benchmarks from the MAmmoTH-VL single-image subset, about 17 times less training compute than InternVL3.5-2B, and about 87 times less than Qwen3-VL-2B, at 2B, from pretraining alone (`c11`).

Use the 25 June 2026 post for the 14.2 percentage-point gain of the curated 4B model over its uncurated control, at 2.3 times fewer inference FLOPs, and for the inference costs against Qwen3.5-4B: 35 times Cost-of-Pass within about one percentage point, and 143 times fewer TFLOPs per correct answer for a curated 1B model (`c12`). Do not replace the 143 times inference line with the recording's 145 times training-compute claim.

### Multilingual mix

ÜberWeb's abstract is the page for the under-8-percent allocation, the 12-of-13 cross-lingual result, the 4-to-10-times FLOP statement, and the note that the 20-trillion-token public corpus was part of Trinity Large pretraining (`c13`). The recording's 6 billion token cap and its Qwen 3 sentence are not that abstract.

### Cleaning

The heard Gopher filter is not identified. arXiv 2112.11446's abstract describes the 280 billion parameter model and 152 tasks. It does not list heuristic document filters (`c14`).

### Arcee case

The 27 January 2026 post is the source for 400 billion parameters, 13 billion active, 17 trillion tokens in 10/4/3 trillion phases, over 8 trillion synthetic tokens, and 20 million dollars all-in (`c15`). The 10 April 2026 case study is the source for the Tau2, PinchBench, and AIME25 ranks, which trail Claude Opus 4.6, and for AFM-4.5B in July 2025 (`c16`). The recording's "less than 20 million" and "outperforms Claude" wording conflicts with those pages (`c17`).

## Model foundations

### The paper

Read arXiv 2206.14486 for the mechanism the abstract actually states. A metric ranks examples for discarding. With a strong metric, error can scale better than a power law and, in the theory, can become exponential. The empirical models are ResNets on CIFAR-10, SVHN, and ImageNet. A self-supervised metric is offered because supervised metrics needed labels and were expensive at ImageNet scale (`c6`). The recording's "change the exponent" and "best paper" are the speaker's wording. The awards post says outstanding paper (`c7`).

### Configuration

The score release is `rgeirhos/dataset-pruning-metrics` at commit `63b61b850de0b057e43270eb2a30d36f370402d1`. Copied from that README:

```text
While different scores have different ranges, they are all structured in a way such that high scores indicate keeping an example is beneficial (according to a certain metric).
```

Prototype scores were reversed from cosine similarity so that a high score means less redundancy. There is no training entrypoint in that file (`c8`). This is not runnable as a model-training script (`c20`).

## Post-training and continued pretraining

The 9 April 2026 announcement is the customer page for Thomson Reuters. After mid-training, legal evaluations were plus 5 percent and general-purpose evaluations were plus 2.5 percent. Post-training gains on private legal evaluations were more than 2.5 times the gain on the comparison model. The mid-training token budget was under 1 percent of pre-training tokens. Jonathan Schwarz is quoted as Head of AI Research at Thomson Reuters (`c18`).

The recording adds 100 billion tokens, the name legal bench, a near-tripling, and a replay mix that is mostly pre-training-like. Those details are not in the announcement section that was captured (`c18`). A September 2026 Datology page about a later legal model was not used. It is after this talk.

## Failure modes

- Treating the recording's 145 times training-compute line as the 143 times inference line, or as the 14.2 point gain versus the uncurated 4B control (`c12`).
- Treating "outperforms Claude" as the April case study. That page says the named scores trail Opus 4.6 (`c16`, `c17`).
- Equating the heard Gopher filter with the Gopher abstract (`c14`).
- Using the metric-score README as a training recipe (`c8`).

## Course-platform notes

- Separate publication date 2026-07-31 from storage time (`c1`).
- Have students read the pruning abstract's power-law-to-exponential sentence next to the recording's exponent sentence (`c6`, `c7`).
- Have students put the 35 times inference figure and the 17 times training-compute figure in different columns (`c11`, `c12`).
- Discussion: why can a post-training delta grow when the mid-train budget is under 1 percent of pre-training tokens, and which of the recording's extra figures are not on the announcement (`c18`)?

## Market-research notes

- Actors: Ari Morcos and DatologyAI (`c2`, `c3`); Arcee AI as the open-model customer (`c15`); Thomson Reuters as the legal mid-train customer (`c18`). Lucas Atkins's earlier ledger talk is a different Arcee session (`c21`).
- Offers stated on the opened pages: a curation platform described as a refinery (`c4`); a 17-trillion-token curated mix and a stated 20 million dollar all-in Arcee effort (`c15`); a mid-train under 1 percent of pre-training tokens (`c18`).
- Dates: NeurIPS outstanding-paper post 2022-11-21 (`c6`); BeyondWeb revision 2025-08-19 (`c9`); Trinity post 2026-01-27 (`c15`); Thomson Reuters announcement 2026-04-09 (`c18`); talk published 2026-07-31 (`c1`).

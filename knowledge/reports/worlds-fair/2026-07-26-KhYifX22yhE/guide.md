# Guide — KhYifX22yhE

Status is draft. Spoken strings and printed strings stay separate. Pulsar is the employer the recording names. poolside is the name on the YouTube title, the 2026-04-28 post, and arXiv 2605.27605. Those strings were not equated (c1, c2, c3).

## model_foundations_behavior

### Prerequisites

The catalog date is 2026-07-26. Storage `created_at` is 2026-08-21T03:01:05.865Z and is not a publication date. The YouTube page prints the same calendar day as the catalog (c3).

A reader who wants the parameter counts on the dotted names needs the abstract, not the recording. The recording's Laguna S sentence is 118 billion total, 8 billion active, 30 trillion tokens, and 4,000 GPUs, and it says the model is not public yet (c5). The abstract's counts are 225.8B/23.4B for M.1 and 33.4B/3B for XS.2, submitted 2026-05-26 (c11). The 2026-04-28 post uses 225B/23B and 6,144 Hopper GPUs for M.1, and 33B/3B on 30T tokens for XS.2 (c17).

### Setup

The post links `https://github.com/poolsideai/pool` as the agent harness used with the Laude Institute Harbor Framework, with a maximum of 500 steps (c18). The default branch tip read on 2026-12-18 is commit `fcabc59ff67810ecec5429ec9d45fa1dda6c1136`, committed 2026-08-18, after this catalog date (c19). No file at that commit was copied, so this guide has no install command.

The abstract points Laguna XS.2 weights at `https://huggingface.co/collections/poolside/laguna-xs2` and names no Git repository (c11, c12). That collection page was not opened.

### Configuration

The post's benchmark footnote uses one sampling setting for both models it charts (c18).

```text
temperature=0.7 and top_k=20
```

`runnable` is false. The two assignments are a footnote, not a file at a commit.

### Code

No training-code file was opened. The post names an internal codebase Titan and links `https://poolside.ai/blog/titan-the-model-factory-s-furnace` (c23). That page was not opened. The recording says a bad training code base fails the model and does not say Titan (c8).

### Failure modes

The recording's checks are a hash crash on replica mismatch, a broken GPU with no config change, a BF16 accumulation on the tensor-parallel unembedding that stopped Laguna M 1 around 50,000 steps until the accumulation moved to FP32, and a Deep Chem FP8 race that replaced about 0.5 percent of gradient values and that the hash check cannot see (c8). The recording says the FP8 incident is not about scale, and that the BF16 failure shows up at scale.

The 2026-04-28 post says periodic hash checks across DDP replicas assert identical weights and primarily catch silent data corruption from defective GPUs (c15). It does not state the BF16 fix, the 50,000-step figure, the 0.5 percent figure, or a Deep Chem pull request (c16). Do not teach those spoken numbers as post text.

### Entity

Mara Abden, Pulsar data team, and Robert, architecture and distributed training, are the recording (c1). Marah Abdin and Robert McHardy are printed on the YouTube title and on the arXiv author list (c3, c11). The post byline is Poolside team, and the body says about 60 people in Applied Research (c24). The recording does not say that headcount.

### Industry

The recording says they moved from enterprise-only releases toward everybody, put Laguna M and Laguna XS on Hugging Face, and will release Laguna S as open weights (c5, c10). The post says Laguna M.1 finished pre-training at the end of last year and that Laguna XS.2 weights are under Apache 2.0 (c27). The same post states the 225B/23B and 33B/3B counts (c17). The YouTube description's payoff line is a 118 billion parameter model against GLM 4.5 Air (c4). The recording's comparison list is longer and uses heard spellings that were not rewritten.

### Technical research

The abstract supports that a paper titled Laguna M.1/XS.2 Technical Report exists and states those activated-parameter counts (c11). An abstract does not establish the BF16 or FP8 mechanism. The recording is the source for those mechanisms, and no opened page confirms them (c8, c16). The post is the source for the hash-check wording and for the 6,144 GPU sentence (c15, c17).

XGen-2 in the recording is a 33 billion parameter open-weight model (c9). The post's 33B/3B sentence is about Laguna XS.2 (c17). Those names were not merged.

## ai_data_engineering

### Prerequisites

The recording's data section is Mara Abden's. The 13 percent figure she states is for access point two, pre-training only, beside a six trillion token corpus (c6). The post's 13 percent figure is for Laguna XS.2 throughout all pre-training stages, with about 4.4T or more synthetic tokens in the series (c13). Use the noun the sentence actually uses.

### Setup

No Hive repository, package, or configuration file was opened (c22). Do not invent a queue schema.

### Configuration

The post's automixer is a swarm of about 60 proxy models, with surrogate regressors from code, math, STEM, and common sense, regularized toward a baseline mix (c14). The recording says an auto mixer does a cheaper sweep before more expensive experiments and does not say 60.

### Code

BeyondWeb, arXiv 2508.10975, submitted 2025-08-14 and revised 2025-08-19, is a synthetic-data paper whose abstract discusses which data to rephrase (c20). The abstract page names no code repository and links `http://blog.datologyai.com/beyondweb` (c21). The recording says rephrasing may be familiar from something like Beyond Web and does not cite that paper (c25). The abstract does not say this talk ran BeyondWeb.

### Failure modes

The recording says a quality-over-quantity habit caused non-optimal repetition and early saturation, and that a task which is too hard for the generator loses correctness and diversity (c6, c7). The post says top-quality-only web data was biased toward STEM and reasoning, so mid- and lower-quality buckets stay for diversity (c26).

### Entity

Hive is a spoken product name for a queue of agents, orchestrators, and a supervisor (c7). It has no canonical URL (c22). BeyondWeb is a paper title on arXiv and a heard example in the recording (c20, c25). DatologyAI is the author group on the abstract. The recording does not say DatologyAI.

### Industry

The post frames synthetic data as a complement that fills dimensions organic web data does not control, at about 13 percent of the Laguna XS.2 mix (c13). The recording frames the same complement at Pulsar, for access point two, and adds a six trillion token corpus (c6). No price, license for a data product, or named customer is on the recording.

### Technical research

The six components in the recording are seeds, primary inputs, metadata, secondary inputs, a generator function, and supplementary filters and validators. The four shapes are rephrasing, multi-stage generation, cross-domain porting, and multi-turn roles (c7). The post describes a seed-heavy end that reshapes format and a pipeline-heavy end that extracts features and recomposes them (c13). It does not list those six slots or the name Hive (c22). Teach the six slots from the recording, and teach the 13 percent Laguna XS.2 sentence from the post.

## Course-platform notes

A lab can ask students to keep three 13 percent sentences apart: the recording's access point two mix (c6), the post's Laguna XS.2 mix (c13), and the absence of that figure from the arXiv abstract (c11). A second lab can ask which failure the post's hash paragraph supports (c15) and which spoken failures it does not (c16). Prerequisites are the catalog date versus storage time, and the refusal to merge Mara Abden with Marah Abdin (c1, c2, c3).

Discussion: what would a student still need before quoting 225.8B or 6,144 GPUs as something the recording said?

## Market-research notes

Actors on the recording are Mara Abden, Pulsar, and Robert (c1). Actors printed on the YouTube page and the paper are Marah Abdin, Robert McHardy, and poolside (c3, c11). The post adds an Applied Research group of about 60 people and the Poolside team byline (c24). Offers with a URL are the Hugging Face collection named on the abstract (c11), the pool repository the post links (c18), and the two papers (c11, c20). Laguna S, as the recording describes it, was not public at the time of the talk (c5). The pool commit read here is 2026-08-18 (c19). No customer and no Deep Chem pull-request URL were established (c16, c22).

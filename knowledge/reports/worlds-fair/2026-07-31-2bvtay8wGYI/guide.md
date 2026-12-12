# Guide: Scaling to Long Horizons

Video `2bvtay8wGYI`. Catalog published 2026-07-31. Transcript storage `created_at` 2026-08-16T22:57:29.139Z is not a publication date. Status of this bundle stays `draft`. Audiences are course-platform and market-research.

Directions, in taxonomy 1.0.0 order of use: `model_foundations_behavior`, `post_training_continual_learning`, `context_engineering_memory`, `evaluation_testing_benchmarking`, `ai_platforms_developer_tooling`. Agent-loop design was not given a team. Finance is a domain on KellyBench, not a team.

## Entity

The recording says the first speaker is Ross, CEO of GR, a London reinforcement-learning company, and that Chengxi is co-founder and president of GR (c1, c2). Chengxi's own introduction uses Chengxi Taylor and General Intelligence Inc (c3). The KellyBench HTML prints Affiliation: General Reasoning, Inc. under Thomas Grady and prints Affiliation: Correspondence to hello@gr.inc after Ross Taylor. Chengxi Taylor has no affiliation line of her own (c4). General Intelligence Inc stays unresolved. Meta AI is the prior division in the recording. It is not Meta Platforms the parent, not FAIR, and not Meta Superintelligence Labs. There is no earlier transmitted bundle for this person at this company (c27). The given-name Ross in `ewtOo0scUh0` is not this speaker.

## Model foundations

Galactica, arXiv:2211.09085, was submitted on 16 November 2022. Ross Taylor is the first author on the abstract page (c5). The abstract's scientific comparisons are 68.2% versus 49.0% against GPT-3 on LaTeX equations, 41.3% versus 35.7% against Chinchilla on mathematical MMLU, and 20.4% versus 8.8% against PaLM 540B on MATH (c6). The recording's "about 68% versus 49%" is attached to GPT-3.5, and its chain-of-thought comparison is about 36% versus 19% against a 540B model. Those are not the abstract's sentences (c6).

Table 1 states a total dataset size of 106 billion tokens. The recording says 105 billion. The table is the figure this guide uses (c7). The results section says validation loss continues to fall with four epochs of training, that the models are trained for 450 billion tokens or about 4.25 epochs, and that the 120B model first shows overfitting at the beginning of the fifth epoch (c8). The tokeniser section wraps step-by-step reasoning in the working-memory token `<work>`. The recording's "thinking tags" are not given that spelling on the page (c9).

### Setup

The repository `paperswithcode/galai` shows latest commit `3a724f562af1a0c8ff97a096c5fbebe579e2160f` on the captured repo page. The README Install section is `pip install galai`. The model table is mini 125M, base 1.3B, standard 6.7B, large 30B, and huge 120B. The capabilities section says GALACTICA is not instruction tuned (c10).

## Post-training

The recording describes an unpublished recipe it calls RSP: continued pre-training of Llama 2 on mathematics and science, then PPO with verifiable rewards and a value model initialised from an outcome reward model. No opened page is titled RSP (c23). The recording says that setup is not GRPO and is more complicated than GRPO. The DeepSeekMath abstract, https://arxiv.org/abs/2402.03300, says Group Relative Policy Optimization is a variant of PPO that improves mathematical reasoning while optimising PPO's memory use (c22). That abstract sentence does not state the recording's complexity comparison, and it does not document RSP.

Pipeline RL, an off-policy allowance of about eight steps, and value-model bootstrapping before the episode ends are in the recording. No opened page states those limits (c24).

## Context

KellyBench says episodes take 500–1000 tool calls and about 100K–1.7M unique tokens, and that agents need to be effective at compaction and context management (c13, c14). The same paper does not name a filesystem scratchpad, a self-search tool over the previous trajectory, or an archive tool (c25). Those three names stay insufficient.

## Evaluation

KellyBench, arXiv:2604.27865v1, is dated 30 April 2026 (c16). The abstract says every evaluated frontier model loses money on average across five seeds and that the best average return is -8% (c11). Section 4.1 states mean ROI from -89.6% (Kimi K2.5) to -7.9% (GPT-5.4). The figure caption and the results table normalise the initial bankroll to £100,000 for display (c12). The recording says 100K and does not say pounds. The -8% abstract sentence and the -7.9% table cell are both on the page. They are not the same rounding unless a reader chooses to treat them that way. This guide keeps both (c11, c12).

The environment is the 2023–24 Premier League. That season is the event window. It is not the paper date and not the catalog date (c11, c16). The Financial Times page's Open Graph title is "AI models lose their shirts on Premier League bets". Its published timestamp is 2026-04-10. A meta field's first words name a KellyBench report from General Reasoning and say models from Google, OpenAI, and Anthropic lost money. The article body was not readable without registration, and the captured page does not say front page (c17).

## Platform

OpenReward is the platform the opened General Reasoning pages name. The product page retrieved on 2026-12-12 says environments are simple API endpoints and displays 380+ environments (c18). The release page is labelled March 2026 and says the launch already featured 330+ environments (c19). The recording says Open Review, the host openreview.ai, and over 350 environments. None of the opened OpenReward pages use that host or that count (c26).

The docs page "What is OpenReward?" says the Open Reward Standard treats actions as tools and that tool results surface `reward` and `finished`. It says MCP does not specify reward, episode termination, tasks, or splits (c20). KellyBench says it is built with that standard, served on OpenReward at `https://openreward.ai/GeneralReasoning/KellyBench`, and run with the firehorse library at `https://github.com/GeneralReasoning/firehorse` (c15). The firehorse README was not opened.

### Setup and code

The quickstart's install line is `pip install openreward`. The following lines are copied from that page. The page does not pin a package version. Context7's library search returned no library named openreward, so the snippet's source is the quickstart, not Context7 (c21).

```python
from openai import OpenAI
from openreward import OpenReward
import json

or_client = OpenReward()
oai_client = OpenAI()
MODEL_NAME = "gpt-5.4"

environment = or_client.environments.get(name="GeneralReasoning/CTF")
tasks = environment.list_tasks(split="train")
tools = environment.list_tools(format="openai")
```

The galai install, copied from the README Install section, is `pip install galai`. The quickstart load on that page is `import galai as gal` and `model = gal.load_model("standard")` (c10).

## Failure modes

KellyBench's headline result is that every evaluated model loses money on average. The paper also says several seeds hit ruin, defined as losing the entire bankroll in any of the five seeds (c11, c12). Galactica's own results section says the 120B run is early-stopped when overfitting starts at the fifth epoch (c8). The product page's 380+ count is a later retrieval than the March 2026 post's 330+ count. Using one number for the July 2026 talk overstates what either page dates (c18, c19).

## Course-platform notes

Prerequisites: read an abstract's comparator before repeating a spoken percentage (c6), and keep a display-normalised bankroll distinct from a spoken 100K (c12).

Discussion: why the abstract's GPT-3 LaTeX line is not the recording's GPT-3.5 line (c6). Why `<work>` is the token the paper defines (c9). Why 330+, "over 350", and 380+ cannot be one environment count (c18, c19, c26).

## Market-research notes

The KellyBench HTML prints General Reasoning, Inc. on Thomas Grady's affiliation line and hello@gr.inc as the correspondence line after Ross Taylor. Chengxi's introduction says General Intelligence Inc. Those strings stay separate (c3, c4). OpenReward is the shipping platform, with a March 2026 launch post and a docs quickstart. The KellyBench endpoint is a named environment on that platform (c15, c19, c21). No opened page identifies a customer contract behind the "Used by" logos, so those logos are not a revenue claim (c18).

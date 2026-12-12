# Guide: base-model priors for reinforcement learning

Video `xbPriQWXtWM`. Catalog published 2026-07-31. Audiences: course-platform and market-research. Status stays `draft`.

Earlier Arcee material is the later panel `FWMJQDH3iK0` (Lucas Atkins, catalog published 2026-08-07) and the DatologyAI talk `_PdK6x7PQNM`, which lists Arcee AI and whose company the Trinity paper names as the synthetic-data generator (c12). This guide does not repeat those talks. Lucas Atkins wrote the Trinity blog and is not the speaker of this recording (c13).

## Prerequisites

Read Table 2.2 before repeating an 85 percent GPT-3 mix (c6, c7). Read Llama 3 section 3.1.2 for the 50/25/17/8 mix (c8). Keep catalog published 2026-07-31 separate from storage `created_at` 2026-08-16T22:57:53.831Z.

## Setup

The Llama 3 repository at `a0940f9cf7065d45bb6675660f80d305c041a754` installs itself with `pip install -e .` (c37, sn1). The same README downloads native weights with `huggingface-cli download` after `pip install huggingface-hub` (c37, sn2). Current Hub docs install `pip install huggingface_hub` and name the console script `hf`, and they do not contain that `huggingface-cli download` line (c38, sn3).

PRIME-RL/RL-Compositionality at `dd9cd6608fa7dd9bd7ad59b9c98f6b07e24cafbd` creates `virtualenv rl_comp`, activates it, then runs `pip install -e .` and `pip install flash-attn --no-build-isolation` (c35, sn5). The FlashAttention section Installation and features contains the same `pip install flash-attn --no-build-isolation` line and states no release version (c36, sn6).

## Configuration

The GLM-4.5 README at `170f20b2c10659008fdbc909d478bc2a75bc3627` serves `zai-org/GLM-4.7-FP8` with `--tool-call-parser glm47` and `--reasoning-parser glm45` (c39, sn4). That command is the README text. It is not a Context7 quote, and the model id in the command is GLM-4.7-FP8.

Nemotron `pretrain.md` at `a30073c171369e9bedcbf6ed0c0a549d4803d5e8` says the phase blends encode Figure 4 and does not restate the SFT-style percentages (c41). Use section 2.3.6 of the report for those shares (c19).

## Code

No capture contained a Trinity training script. The technical report names checkpoints at `https://huggingface.co/arcee-ai` and does not name a code release in the abstract (c10, c11). Kimi K2 section 2.2 does not name a checkpoint URL. The abstract of the same HTML names `https://huggingface.co/moonshotai/Kimi-K2-Instruct` and does not name `MoonshotAI/Kimi-K2` (c21). Swallow v1 names `rioyokotalab/swallow-code-math` at `3c675df555861264ca15c7ff48badc400d1dbfce` (c23).

## Failure modes

Do not quote 85 percent as Table 2.2 (c7). Do not quote MAI web text as 15 percent when Table 5 says 14.9 percent (c5, c17). Do not quote an SFT load-balancing coefficient; the captured MAI pages do not state one (c18). Do not merge the blog's 10/4/3 trillion phase sizes with the paper's 13/4/3 (c14). Do not treat Kimi rephrasing as corpus-wide (c21). Do not equate HumanEval+ +16.1 with +17.7; those are the current abstract and the v1 HTML (c23). Do not attribute Composer 2.5's compute split or the name Kosar to the Cursor page (c29, c34).

## Entity

Varun Singh is the speaker-page name and the pre-training lead at Arcee AI (c1). The recording says Varon and RCAI (c3). Trinity Large is the 400 billion model on the abstract and the speaker page (c2, c10). Lucas Atkins is the blog byline and the speaker on `FWMJQDH3iK0`, a later catalog date (c13). DatologyAI is the generator named in section 3.1, and the organization on `_PdK6x7PQNM` (c12). Zyphra is the ZAYA1 affiliation; the recording says Zephyr (c32, c33). 罗福莉 is the interviewee the Xiaoyuzhou page names; the page does not say Mimo Labs (c30, c31). Kosar and Cloud Code stay unresolved (c34).

## Industry

Arcee's Trinity pages describe the company's own pre-training run, not a named customer deployment (c12, c34). The synthetic tokens are attributed to DatologyAI (c12). OpenAI's September 2024 page is the o1 release note with AIME (c28). Cursor's May 2026 page is the Composer 2.5 product note (c29). The Xiaoyuzhou notes are a compute-allocation interview, with a 1:1 pre-training to post-training recommendation for top teams (c30).

## Technical research

Older mixes: GPT-3 Table 2.2 and Llama 3 section 3.1.2 (c6, c8). The two open recipes the talk contrasts are MAI-Thinking-1, which refuses language-model synthetic data, and Nemotron 3 Ultra, which inserts SFT-style categories during pre-training (c17, c19). Rephrasing at scale is Trinity section 3.1, Kimi section 2.2, and the Swallow rewrite paper (c12, c20, c22). GLM-5 is the page that names mid-training as its own stage after pre-training (c16). The skill-composition result is that reinforcement learning composes skills the base model already has, and 2512.01970 requires those skills to come from supervised fine-tuning first (c24, c26). Nesting depth is the controllable-difficulty paragraph in 2509.25123, not the section 4.3 sentence (c24). DeepSeek-R1-Zero is the page that removes that supervised preliminary step (c27). ZAYA1 puts reasoning data in pre-training and test-time-compute aggregation examples in supervised fine-tuning, then starts its reinforcement-learning cascade with a reasoning-warmup stage (c32).

## Course-platform notes

Use c6, c8, c17, and c19 as the worked comparison of four mixes. Ask which HumanEval+ number is the current Swallow abstract (c22, c23). Ask why the GLM-4.5 README's serve command names GLM-4.7-FP8 (c39). Prerequisites are the table-reading note above. A misconception to retire is that Table 2.2 says web text is 85 percent (c7).

## Market-research notes

Actors are Arcee AI, DatologyAI, Lucas Atkins, Varun Singh, Microsoft AI for MAI-Thinking-1, NVIDIA for Nemotron 3 Ultra, Moonshot for Kimi K2, Tokyo Tech's Swallow release, OpenAI, Cursor, Zyphra, and 罗福莉's Xiaomi large-model team (c1, c12, c13, c17, c19, c20, c28, c29, c30, c32). The offer on the Trinity pages is an open checkpoint family at `huggingface.co/arcee-ai`, 400 billion total and 13 billion active, pre-trained on 17 trillion tokens (c10, c12). No price is on the captured pages. The dates to keep separate are catalog published 2026-07-31, o1 2024-09-12, DeepSeek-R1 submitted 2025-01-22, Composer 2.5 2026-05-18, and ZAYA1 submitted 2026-05-06 (c27, c28, c29, c32).

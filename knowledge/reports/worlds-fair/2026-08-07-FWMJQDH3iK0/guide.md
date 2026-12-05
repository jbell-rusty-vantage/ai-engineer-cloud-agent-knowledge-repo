# Guide — FWMJQDH3iK0

Carter Abdallah moderates. Vincent Weisser speaks for Prime Intellect. Lucas Atkins speaks for Arcee AI. Chris Alexiuk speaks for NVIDIA Nemotron. Those are four affiliations (c4, c5, c6, c7, c8, c9). Prime Intellect is not NVIDIA. Arcee is not Prime Intellect. Nemotron is not all of NVIDIA.

Catalog publication is 2026-08-07 (c1). The fair page places the event at Moscone West from June 29 through July 2, 2026 (c3). Storage time 2026-08-15 is neither of those (c2).

Earlier talks stay named and unrepeated. Carter Abdallah is also on the model-routing panel QHBjufYK8TA. Chris Alexiuk moderates Compression at the Edge, J4_jCrTxMkk. Will Brown's Prime Intellect talks are PbHm2qKnu10, _IzZWeuTx7I, V-EDrhIhHzQ, and AQv3qRCG6Gw. Varun Singh's Arcee talk is xbPriQWXtWM. Ramp talks by Rahul Sengottuvelu and Leo Mehr are -rsTkYgnNzM and ITMXwI6QL6A. None of those speakers is this panel.

## Prerequisites

- Keep the catalog date, the event window, and storage `created_at` apart (c1, c2, c3).
- The recording says founder, CTO, and product research engineer. Speaker pages add co-founder, head of research, senior, Developer Technology, and Brev. Teach the page title as the page, and the recording as the recording (c4, c6, c7, c8, c9).
- The prime-rl README commit that was opened is dated December 2026. It is not a tree the July panel could have cited (c10).

## Post-training and continual learning

prime-rl's captured check for a full RL stack is `uv run rl @ dev/examples/reverse-text/rl.toml` (c10, sn5). The SFT check beside it is `uv run sft @ dev/setup/sft.toml`. The README does not describe Ramp.

Verifiers is the environment library. The README credits Will Brown as the original author. He is not on this panel (c11). Context7 has a library id for Verifiers and for NeMo RL. It has none for prime-rl or NeMo Gym (c46).

NeMo RL's README says that library trained NVIDIA-Nemotron-3-Nano-30B-A3B-FP8. The bare-metal Automodel line is `uv run python examples/run_grpo.py` (c12, sn6). NeMo Gym's README says NVIDIA evaluates Nemotron with NeMo Gym and generates the rollouts the family is trained on (c13).

The Nemotron 3 Nano abstract says post-training was supervised fine-tuning plus large-scale RL, and it does not name those two libraries (c14). Section 3.2.4 of the PDF does: NeMo RL is the training-loop controller, and rollouts go through NeMo Gym and vLLM (c15). An abstract is not that section.

Ramp's captured page is the finance case. FastAsk started from Qwen3.5-35B-A3B, reached 66.25% exact-match accuracy against 61.88% for Claude Opus 4.6, and the page says the gain came within hours (c16). The page also says Haiku-level speeds at even lower costs and times the runs against Haiku 4.5 (c17). It does not say a week or two, and it does not name Trinity or Nemotron. The recording still says Ramp or Saber, a week or two, better than Opus, at a fraction of Haiku's cost (c18). Saber is unresolved (c19).

A later Arcee post, July 30, 2026, is a different case: Trinity-Mini, prime-rl, GRPO, and LoRA (c20). It is after the fair and before the catalog date. The recording does not name it.

## Inference and model systems

The stable vLLM quickstart is the install to teach (c21, sn1, sn2):

```bash
uv venv --python 3.12 --seed
source .venv/bin/activate
uv pip install vllm --torch-backend=auto
vllm download-kernels
```

```bash
vllm serve Qwen/Qwen2.5-1.5B-Instruct
```

The vLLM README also shows `uv pip install vllm` without `--torch-backend=auto`, and it cites the PagedAttention paper (c22, c23). Teach the quickstart line when the lesson is the current stable doc, and the README line when the lesson is that repository.

SGLang's captured quickstart (c24, sn3, sn4):

```bash
uv venv --python 3.12 --managed-python
source .venv/bin/activate
uv pip install --prerelease=allow sglang
```

```bash
sglang serve MODEL_PATH --host 0.0.0.0 --port 30000
```

The SGLang abstract names RadixAttention and the same repository (c25). The abstract is the existence claim. It is not a walkthrough of the cache.

The Nemotron developer topic page names vLLM, SGLang, Ollama, and llama.cpp and does not give a serve command (c26). The Nano BF16 card does (c33, sn7). That command is for `nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16`, with the reasoning-parser plugin named on the card.

The Spark cookbook that was opened serves Nemotron 3 Super, not Nano, at file commit d55fc217e4cd35e7d9ff6d0e7d40817468760e95 dated April 10, 2026, which is before the catalog date. The recording does not name that file (c27). The recording's 4-billion-parameter phone model is unnamed (c28).

## Model foundations

Trinity Large's abstract: sparse mixture-of-experts, 400B total, 13B active, Nano 6B/1B, Mini 26B/3B, 17 trillion tokens for Large, checkpoints on Hugging Face, no code repository named (c29). The Base card says about 398B and about 13B, the description says 399B, the checkpoint is before instruction tuning or RL, and the license line is OpenMDW-1.1 (c30). The collection labels Base and TrueBase 399B and does not name a license (c31). Those three figures stay contested (c32). The recording says a 400-billion-parameter pretrain in six months and does not say mixture-of-experts or an active count.

Nemotron 3 Nano's BF16 card, December 15, 2025, says 3.5B active and 30B total in prose, lists 30B in the parameter field, and uses the NVIDIA Nemotron Open Model License (c33). The recipe README says 31.6B total and 3.6B active, 25 trillion tokens, up to 1M context, and that open recipes use only the open data subset while the tech-report benchmarks used more proprietary data (c34). The counts are contested (c35). Nemotron-CC-v2.1 is a 2.5-trillion-token slice, not that training mix (c36). Neither abstract names a customer deployment (c37).

## Security, safety, identity, and governance

OpenMDW-1.1 says it does not impose restrictions or obligations on any use, modification, or sharing of outputs (c38). The paragraph does not say train. The recording says the license exists so outputs may train a model (c43). Teach the paragraph, then the paraphrase.

The Linux Foundation post of July 2, 2025 is version 1.0 (c39). It is not 1.1.

Trinity's May 29, 2026 post says the family, including Nano, Mini, Large, Large-Thinking, and quantized variants, now uses OpenMDW-1.1, and that NVIDIA has announced plans to adopt it for future Nemotron releases (c42). Trinity-Large-Preview's own card also says OpenMDW-1.1 (c41). The Base card does too (c30).

Nemotron 3 Ultra's card, June 4, 2026, says this model is under OpenMDW-1.1 (c40). The Nano BF16 card does not (c33, c44). Do not teach one Nemotron license.

No paper was cited by the license text or the 2025 announcement that were opened (c45).

## Failure modes

- Filing the moderator, Prime Intellect, Arcee, and Nemotron as one company (c4, c5).
- Teaching Ramp as a week-long Trinity or Nemotron run. The page is hours, Qwen3.5-35B-A3B, 66.25% versus 61.88% (c16, c17, c18).
- Treating Saber as Ramp (c19).
- Quoting 400B, 398B, and 399B as one Trinity size, or 3.5B/30B and 3.6B/31.6B as one Nano size (c32, c35).
- Saying the Nano card is OpenMDW because Ultra is, or because the recording said Nemotron (c33, c40, c43, c44).
- Using the OpenMDW paragraph as a sentence that contains the word train (c38).
- Serving Nemotron 3 Super's Spark guide as the phone model in the recording (c27, c28).

## Entity

Carter Abdallah, NVIDIA Developer Technology, moderates (c4, c6). Vincent Weisser, Prime Intellect (c5, c7). Lucas Atkins, Arcee AI (c5, c8). Chris Alexiuk, NVIDIA Nemotron (c5, c9). Johannes Hagemann and Will Brown are on pages and not on this stage (c7, c11).

## Industry

The captured offers are prime-rl and verifiers, NeMo RL and NeMo Gym, Trinity and Nemotron checkpoints, and OpenMDW-1.1 where a named artifact says so (c10, c12, c13, c30, c40, c42). Ramp's captured offer is FastAsk on spreadsheet retrieval, with the table in c16. Dollar prices are not on that page.

## Technical research

The method the PDF states is NeMo RL as the loop controller and NeMo Gym plus vLLM for rollouts (c15). prime-rl's captured path is the reverse-text config command, not that paper (c10). vLLM's captured server is the Qwen quickstart; the Nano card adds the parser flags (c21, c33).

## Course-platform notes

Use c10, c12, c15, c16, c21, c24, c32, c38, and c44. Have students run one quick start, then correct the recording's Ramp sentence and the recording's license sentence against the pages. Will Brown's post-training talks and Varun Singh's base-model talk are the earlier sessions. Point to them.

## Market-research notes

Actors are the four speakers, NVIDIA Nemotron, Prime Intellect, Arcee AI, and Ramp (c5, c16). Dates that are safe to publish are the catalog date, the event window, the Nano card day, the Ultra card day, the Trinity report day, and the May 29 license post (c1, c3, c29, c33, c40, c42). Do not publish Saber, a single Nemotron license, or one Trinity parameter count (c19, c32, c44).

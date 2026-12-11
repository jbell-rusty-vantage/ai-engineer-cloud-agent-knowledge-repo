# Data quality as a compute multiplier

World's Fair talk `_PdK6x7PQNM`, catalog published 2026-07-31. The YouTube upload date is the same day and the length is 19:05. Storage `created_at` for the transcript is 2026-08-15 and is not a publication date (`c1`).

## Who is speaking

The recording says Ari Marcos, CEO and co-founder of a company heard as Datlogy. The catalog, the YouTube title, and his site say Ari Morcos, co-founder and CEO of DatologyAI. The site places his previous role at Meta AI Research (FAIR Team) and, before that, at DeepMind. The recording says the scaling paper was written at Meta and does not say FAIR or DeepMind (`c2`). The about page also lists Bogdan Gaza and Matthew Leavitt as co-founders. The recording does not (`c3`).

Arcee AI already appears on the ledger with Lucas Atkins in `FWMJQDH3iK0`. This recording points at a different Arcee speaker, heard as verun, whose catalog talk the same day is Varun Singh, `xbPriQWXtWM` (`c21`). Thomson Reuters appears in earlier catalog rows for Joel Hron and for Thomson Reuters Labs. Those are not this mid-train (`c22`).

## The refinery

The recording and the YouTube description name four stages: clean, curate, create, and compose. The speaker says the company does not source new tokens. It takes public, proprietary, and licensed tokens and tries to raise signal per token. He says no dataset is optimal for every task, that about half the team are researchers, and that large models use at least three data phases (`c4`, `c5`). The scarcity figures in the opening, including H100 prices and a Gemini cap, were not on any page opened for this bundle (`c19`).

## Scaling paper

arXiv 2206.14486, submitted 29 June 2022 and revised 21 April 2023, lists Ari S. Morcos among the authors. The abstract says a pruning metric that ranks which examples to discard can break power-law scaling and potentially reduce it to exponential scaling, with ResNet results on CIFAR-10, SVHN, and ImageNet, plus a self-supervised metric. The NeurIPS blog of 21 November 2022 lists the paper as an outstanding paper (`c6`). The recording says this changes the exponent and that it was a best paper. The abstract does not use "change the exponent," and the awards post says outstanding paper (`c7`).

The repository named for the metric scores is `rgeirhos/dataset-pruning-metrics` at `63b61b850de0b057e43270eb2a30d36f370402d1`. High scores mean the example is worth keeping. Prototype scores were reversed from raw cosine similarity. The README is not a training command (`c8`). No opened repository implements the four-stage refinery (`c20`).

## Synthetic data, VLMs, and multilingual mix

BeyondWeb, arXiv 2508.10975, last revised 19 August 2025, is a DatologyAI synthetic-data paper. The recording's name "beyond web" and its rephrasing story sit next to that title. The abstract does not state the recording's model-collapse sentence or the claim that only high-quality seeds should be rephrased (`c9`, `c10`).

The VLM abstract, arXiv 2605.11405, last revised 13 May 2026, reports plus 11.7 percentage points on 20 public benchmarks from curating the MAmmoTH-VL single-image subset, and training-compute gaps of about 17 times versus InternVL3.5-2B and about 87 times versus Qwen3-VL-2B at the 2B scale (`c11`). The 25 June 2026 concision post says the curated 4B model is 14.2 percentage points more accurate than its uncurated control, at 2.3 times fewer inference FLOPs per correct answer. It also reports a 35 times inference Cost-of-Pass gap versus Qwen3.5-4B within about one percentage point, and a 143 times inference gap for a curated 1B model versus Qwen3.5-4B. The recording's 145 times training-compute claim is not on that post (`c12`).

ÜberWeb, arXiv 2602.15210, says English curation helped 12 of 13 languages, that multilingual tokens stayed under 8 percent, and that 3B and 8B models on a 1-trillion-token subset used 4 to 10 times fewer training FLOPs than strong public baselines. It also says the 20-trillion-token public corpus was part of Trinity Large pretraining. The recording's 6 billion token cap, named Qwen 3 comparison, and similarity correlation are not in that abstract (`c13`).

The heard "gopher" filter was checked against arXiv 2112.11446. The abstract describes the Gopher model. It does not describe heuristic document filters (`c14`).

## Customers

Arcee's 27 January 2026 post says Trinity Large is a 400 billion parameter sparse model with 13 billion active parameters, trained on 17 trillion DatologyAI tokens in phases of 10, 4, and 3 trillion, with over 8 trillion synthetic tokens, for 20 million dollars all-in across four models in six months (`c15`). The 10 April 2026 case study ranks Trinity Large Thinking behind Claude Opus 4.6 on Tau2-Airline, PinchBench, and AIME25, in a set that also includes GLM-5 and Kimi-K2.5, and it dates AFM-4.5B to July 2025 (`c16`). The recording says less than 20 million dollars, no Claude in the data pipeline, and that the model outperforms Claude on a couple of tasks. Those sentences are not what the two pages state (`c17`).

The 9 April 2026 Thomson Reuters announcement says mid-training produced plus 5 percent on legal evaluations, plus 2.5 percent on general evaluations, and more than 2.5 times the post-training gain, at under 1 percent of the pre-training token budget. Jonathan Schwarz is quoted as Head of AI Research. The recording's 100 billion tokens, LegalBench name, near-tripling, and replay mix are not on that page (`c18`).

## Open questions

The H100, token-multiple, and API-rationing sentences have no second source here (`c19`). The four-stage system has no public training repository in the pages that were opened (`c20`). The Gopher filter recipe and the BeyondWeb seed-quality experiment were not in the abstracts (`c14`, `c10`).

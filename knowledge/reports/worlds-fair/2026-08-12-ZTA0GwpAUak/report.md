# Bringing continual learning into enterprises

Video `ZTA0GwpAUak`. Catalog title: Bringing Continual Learning into Enterprises — Samuel Denton, Applied Compute. Catalog Published date 2026-08-12 (`c2`). Storage `created_at` 2026-08-14T02:59:11.970Z is not that date (`c3`). The queue selected this video with `date_basis` `catalog_published`. Status of this bundle is draft.

Samuel Denton says he leads platform research at Applied Compute (`c1`). The recording lays out a four-quadrant grid of traces and hints and reports two coding-agent behavior changes (`c18`, `c22`, `c25`). The published method write-up is a different experiment: a pinapple spelling proxy on Qwen3-4B (`c7`). Those two results stay separate below.

Earlier Applied Compute talks this report does not restate: Rhythm Garg and Linden Li, `o15AaYl7Wu0`, Efficient Reinforcement Learning, published 2025-12-09. Raymond Feng, `k35LeKZEhiE`, Learning on the Job: The Future of Post-Training, published 2026-07-31. Same company. Different speakers. No committed bundle for either.

The catalog's primary category was AI Platforms and Developer Tooling. Intake does not support that inclusion. The talk is not an SDK or gateway. Continual learning is the subject, with the coding-agent results as the second direction.

## What the recording says

Denton crosses two spectra. One is how online the traces are, from a one-time production dump to a loop that joins inference and training. The other is where the hint comes from, a static prior or a hint built from the rollout just produced. He says Applied Compute works all four combinations and spends most of its time on offline hints with offline traces, and on online hints with online traces (`c25`).

On SWE-bench he names a Qwen 3.5 thinking model, with no parameter count. He wanted it to call a submission tool before turn 40. He reports the tool-call rate moving from about 22% to 60% while the environment's test-pass rate stays level or rises a little (`c18`). For an unnamed customer's coding agent, a required hyperlink format was far out of distribution. He says rewards for that format, and supervised fine-tuning on traces that already had it, both hurt coding ability, while a hint written against each rollout moved correct formatting from about 15% to about 80% (`c22`).

The transcript does not contain the string AC2 (`c26`).

## What the company published about the method

Raymond Feng and Pranav Vaid, Applied Compute Research, May 2026, wrote "Bringing Capabilities in Distribution via Relevance-Masked Self-Distillation." The page time is 2026-05-22 (`c4`). The recording points at a company blog for relevance-mask self-distillation and does not name those authors.

On-policy self-distillation lets the student see prompt x and a same-weights teacher see a hinted prompt x'. The loss is reverse KL, approximated on the top 500 student tokens (`c5`). Relevance-masked self-distillation then keeps the T positions with the largest student/teacher log-probability gaps and asks an LLM judge to keep up to S of them (`c6`). The published proxy asks Qwen3-4B to write "pinapple" on tropical-food questions: 1,000 prompts, 8 hint phrasings, T=20, S=5. Continuation-phase PinappleExists is 1.000 for both OPSD and RMSD, against 0.700 for SFT on Haiku trajectories with the spelling swapped (`c7`). Base GSM8K is 0.933, SFT is 0.895, and RMSD continuation is 0.940. The analysis says SFT degrades GSM8K, DAPO, and SuperGPQA the most (`c8`).

That page is the paper-like primary. It has no arXiv id and no code repository (`c9`). The pinapple visualizer shows the student prompt, the teacher postscript, and a judge that selects up to 5 positions (`d2`, `c7`).

## What the platform pages add

A platform article dated 2026-08-03, nine days before the catalog date, says AC2 runs the same method three ways: replay a stored production transcript, re-sample one turn, or run online inside a replayable environment (`c10`). It also says student/teacher KL disagreement peaks immediately after the hint and decays with distance, and that "Do better" is a weaker hint than a sentence that says two attempts remain and the checker should be called (`c11`).

The OPSD docs, titled OPSD - AC2, show the offline command and a `TokenJudgeConfig` example. The example uses `candidates_per_sequence` 40 and `max_selected_per_sequence` 8. Those are not T=20 and S=5 from the research post (`c12`, `sn2`, `sn3`). Context7 has no Applied Compute or `ac2.sdk` library (`c14`). The run-config URL returned page not found (`c13`). The talk never says AC2, so these pages are the company's later product surface, not a transcript of the talk (`c26`).

## Coding agents, and what is not a second measurement

SWE-bench the benchmark is arXiv 2310.06770, submitted 2023-10-10 and revised 2024-11-11. The abstract says 2,294 GitHub issues across 12 Python repositories, and that Claude 2 solves 1.96% of them. Comments send data, code, and the leaderboard to swebench.com (`c16`). The repository `SWE-bench/SWE-bench` at commit `02e7a74ffd0b707aab73d203fe87bdc7c76afc8e` (2026-09-02, "Add some shorthands") shows how to load `princeton-nlp/SWE-bench` and how to `pip install -e .` (`c15`, `sn4`, `sn5`). The README's Aug. 13, 2024 news line describes SWE-bench Verified as 500 human-confirmed problems (`c24`). None of that is the 22% to 60% run.

The Qwen post of 2026-02-15 announces Qwen3.5, with Thinking as a mode next to Auto and Fast, and lists SWE-bench Verified 76.4 for Qwen3.5-397B-A17B (`c17`). That column is not Applied Compute's submission-tool rate, and the page does not report 22% to 60% (`c28`). The recording does not name 397B-A17B (`c18`).

The AI Engineer talk page restates the 22% to 60% call rate and the 15% to 80% hyperlink rate, and it says the first figure is not test success (`c19`, `c23`). That page is a write-up of this talk, not an independent log. BigGo's 2026-08-12 headline says task completion jumped from 22% to 60%, while a table on the same page calls the range the task-complete rate (`c20`). The recording's wording matches the table, not the headline (`c18`). No Applied Compute repository and neither the RMSD post nor the SWE-bench README reports either pair of figures (`c21`). The customer stays unnamed (`c22`).

## Open questions

- Which Qwen3.5 checkpoint the SWE-bench run used.
- The name of the hyperlink customer, and the exact format string. The recording's phrase for the constraint is not a resolved term.
- A repository or notebook for RMSD, for the submit-before-turn-40 run, or for the hyperlink run.
- Whether the single on-policy step Denton calls a cheat on the offline SWE-bench trace is the same entry point as the platform article's "one step" launch. He does not give the higher SWE-bench pass rate as a number.

## Course-platform notes

Teach the grid from `c25` before the pinapple table in `c7`. The discussion check is which number is the speaker's tool-call rate (`c18`) and which number is Claude 2 in the 2023 abstract (`c16`). The docs example in `c12` is a configuration exercise only after students can say the talk does not name AC2 (`c26`).

## Market-research notes

Applied Compute, Platform Research, is the actor (`c1`). The published offer next to this talk is the RMSD post (`c4`) and, on a page the talk does not name, AC2's three OPSD launch modes (`c10`, `c26`). Qwen is the model group the speaker names, not the company of the talk (`c17`, `c18`). The two behavior changes are speaker-reported, with no separate public run log (`c21`).

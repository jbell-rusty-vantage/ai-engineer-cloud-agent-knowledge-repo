# Verifiable environments for AI in biology

Talk `3ZMUiFaQ3qg`, catalog published 2026-07-31, is Kenny Workman's World's Fair talk. The speaker page prints CTO · LatchBio · 2026 and says he is a co-founder and chief technology officer (c1, c2). The recording's opening says one of the co-founders and CTO at Latch and does not say Kenny Workman (c3).

The question is what the SpatialBench paper, the later README, the Latch posts, and the agent docs establish about the benchmarks in that talk. The answer is a set of dated sizes, not one size.

The abstract of arXiv 2512.21907, submitted 26 December 2025 and revised 5 January 2026, says SpatialBench has 146 verifiable problems across five technologies and seven task categories, with base-model accuracy of 20 to 38 percent (c4, c5). It also says each problem is a data snapshot plus a deterministic grader, and that harness design has a large effect (c35). The comments line says NeurIPS 2024 format (c5). The captured abstract does not name a repository (c6). The recording's spatial bench, placed in the previous December, also has 146 problems (c7).

Later Latch pages use other counts. The 13 November 2025 post says 98 packs across 4 technologies and names a Bash-only SWE-bench harness (c11). The recording says SweetBench (c12). The 29 May 2026 post says 159 evals and a verified subset of 115 after two expert rounds, with scores up 11.6 percentage points (c13). The recording describes that review and does not give those figures (c14). README.md at `baa9841`, committed 2 November 2026, says 159 problems, names five platforms and seven categories, and lists gpt-5.5 with mini-swe-agent at 57.65 percent (c8, c9, c10).

The same split appears next to the talk. scBench's 9 February 2026 abstract says 394 problems and 29 to 53 percent accuracy (c17). The README at `106726f`, committed 16 November 2026, says 195 (c18). SpatialBench-Long, submitted 27 May 2026, says 24 evaluations and an 11.1 percent tie, 8 of 72 runs (c15). The recording's metastatic-niche line is that no model gets the example right, without those figures (c16). TxBench-PP, in the 17 June 2026 post, has 100 evaluations and a 59.3 percent top line for Claude Opus 4.8 with Pi (c19). The recording does not use that name or those scores (c20).

The product page and the talk also stay apart. Latch Agent, dateModified 20 May 2026, is Claude Opus on Latch Plots, with a demo at agent.bio (c21). The October 2025 post names Vizgen, 10X, AtlasXOmics, Takara, Anthropic, and CosMX runs above 1 TB (c22). The recording describes a chat, dashboards, external compute, and tools that can take days or weeks, and its volume line is about two to six terabytes, about seven terabytes, and a few hundred gigabytes (c23, c30).

The engineering object the specification defines is a JSON evaluation: `id`, `task`, `data_node`, `grader`, with a `latch://` path allowed and `eval_answer.json` as the answer file (c24, c25). The README installs with `pip install -e .` and validates a Xenium example (c26). It points at `latch-eval-tools`. The specification points at `eval-graders` (c27). `pip install mini-swe-agent` is on the mini-swe-agent quickstart at a 3 September 2026 commit, not on the SpatialBench README (c28).

The recording says routine tasks are used much more often than red-team tasks that look innocuous and hide a harmful structure (c29). This report does not add a procedure.

No earlier ledger video matches Kenny Workman or LatchBio. The speaker page's Berkeley sentence and the named co-founders are not in the recording (c31).

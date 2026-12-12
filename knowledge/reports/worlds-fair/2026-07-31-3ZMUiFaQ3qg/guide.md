# Verifiable environments for AI in biology

Catalog talk `3ZMUiFaQ3qg`, published 2026-07-31. The speaker page names Kenny Workman, CTO of LatchBio (c1, c2). The recording says a co-founder and CTO at Latch and does not say that name (c3). Storage `created_at` for the transcript is 2026-08-16T22:58:04.998Z. That is not the publication date.

This guide is a draft. Counts stay on the page that states them. The December 2025 abstract and the recording say 146 SpatialBench problems (c4, c7). The 29 May 2026 post and the 2 November 2026 README say 159 (c8, c13). Those are not one number.

## Prerequisites

- The catalog date, the abstract dates, the blog dates, and the README commit dates are different clocks. Do not treat a later README as what the July talk said.
- A deterministic grader can reject a valid analysis if the task leaves a choice open (c13, c14).
- The recording's red-team sentence is a usage comparison (c29). This guide does not add a procedure.

## Setup

Install the SpatialBench tree from the cited commit, then validate one published example (c26, sn1, sn2).

```bash
pip install -e .
spatialbench validate evals/xenium/xenium_kidney_spatial_cn7_composition_day14.json
```

The README also runs that file with minisweagent (c26, sn3). Installing mini-swe-agent itself is a different file. The quickstart on main at commit `04d809ce`, dated 2026-09-03, contains `pip install mini-swe-agent` (c28, sn5). That commit is after the talk.

## Configuration

Every evaluation in the specification is a JSON object with `id`, `task`, `data_node`, and `grader` (c24, sn4). `data_node` may be a `latch://` path, including an `.h5ad` file. Defaults are 1200 seconds overall, 600 seconds to download, and 1200 seconds for the agent. The agent writes `eval_answer.json` (c25).

The README sends readers to `latchbio/latch-eval-tools` for grader implementations. The specification sends them to `latchbio/eval-graders` (c27). Use the link on the file you are reading.

## Code

The runnable lines above are copied from the cited files at the cited commits. The README results table is not a command. Its first row lists gpt-5.5 with mini-swe-agent at 57.65 percent (c10). That table is on the 2 November 2026 commit, after the talk.

## Failure modes

- Treating 98, 146, 159, and 115 as the same SpatialBench size. The 13 November 2025 post says 98 packs across 4 technologies (c11). The abstract says 146 (c4). The May 2026 post says 159 evals and a verified subset of 115, with an average gain of 11.6 percentage points (c13). The recording states 146 and a verified subset, and it does not state 115, 159, or 11.6 (c7, c14).
- Treating the scBench abstract and the later README as the same size. The 9 February 2026 abstract says 394 problems and accuracy from 29 to 53 percent (c17). The 16 November 2026 README says 195 (c18).
- Reading the abstract comment "NeurIPS 2024 format" as an acceptance (c5).
- Reading the SpatialBench-Long 11.1 percent figure as the metastatic-niche result. The abstract says three model-harness pairs tie at 8 of 72 runs, 11.1 percent, across the 24-evaluation benchmark (c15). The recording says no model gets that example right and does not state 24 or 11.1 (c16).
- Equating the recording's SweetBench with a page the recording does not name. The 13 November 2025 post names a Bash-only SWE-bench harness and mini-swe-agent (c11). The recording says SweetBench (c12).
- Expanding the recording's red-team sentence into a procedure. The captured sentence is the usage comparison (c29).

## Entity

Kenny Workman is the catalog speaker. The opened speaker page gives the role co-founder and CTO of LatchBio (c1, c2). The recording says Latch (c3). The same page says he studied bioengineering and computer science at Berkeley and founded LatchBio with Alfredo Andere and Kyle Giffin (c31). The recording says five years before the talk, out of Berkeley, and that he started at 20, and it does not name those co-founders (c31). No earlier World's Fair ledger line matches this person or this company.

The abstract page lists authors Kenny Workman, Zhen Yang, Harihara Muralidharan, and Hannah Le (c32). The captured abstract does not name a code repository (c6). The repository `latchbio/spatialbench` is the README that was opened (c8).

## Industry

Latch's own posts describe a spatial-agent product aimed at kit and instrument vendors. The 28 October 2025 post names Vizgen, 10X, AtlasXOmics, and Takara, says the agents are powered by Anthropic, and says a CosMX run can exceed 1 TB (c22). The recording's volume line is different: about two to six terabytes for single-cell, about seven for spatial, and a few hundred gigabytes for proteomics (c30). The current Latch Agent overview, dateModified 20 May 2026, says the product is powered by Claude Opus, built on Latch Plots, and demoed at agent.bio (c21). The recording describes a chat, dashboards, and external compute, says the tools can take days or weeks, and does not use those product names (c23).

The 17 June 2026 post, before the talk, names TxBench-PP, 100 evaluations, and a strongest configuration of Claude Opus 4.8 with Pi at 59.3 percent (c19). The recording says a first small-molecule preclinical pharmacology benchmark and does not give that name or those figures (c20).

## Technical research

The SpatialBench abstract says each problem is a snapshot of data immediately before an analysis step plus a deterministic grader, and that harness design has a large effect on the score (c35). The same abstract states the 146-problem size and the 20 to 38 percent base-model range (c4). The specification makes that shape concrete: JSON, a `latch://` data node, a grader config, and `eval_answer.json` (c24, c25). The README's way to run one example is `spatialbench run` with `--agent minisweagent` (c26).

Human review is the durability check. The May 2026 post says SpatialBench has 159 evals and that SpatialBench Verified has 115 tasks after two rounds of independent expert attempts, with scores higher by 11.6 percentage points on average (c13). The recording says two rounds produced a published verified subset and does not give those figures (c14).

Long-horizon work is a separate paper. SpatialBench-Long, submitted 27 May 2026, has 24 evaluations, and three model-harness pairs tie at 8 of 72 runs (c15). The abstract says final answers are graded over controlled vocabularies, with rubrics at analysis choke points (c33). The recording says end rewards on long tasks are weakly informative and that rubrics are only loosely correlated, and it gives the metastatic-niche example as one that no model gets right (c16). Do not collapse those two sentences into one score.

scBench's abstract states 394 problems and a 29 to 53 percent accuracy range (c17). The same abstract says scBench complements SpatialBench (c34). Use the abstract's 394 when citing the paper and the README's 195 when citing that commit (c18).

Strategy, framework, and tools for the agent direction, kept separate: the recording calls the company a vertical AI lab for benchmark and agent engineering, and it says kit-manufacturer work informs the benchmarks (c37, c38). The framework on the opened product page is Latch Agent on Latch Plots (c21). The overview says technology-specific practices are delivered as skills and lists Visium, Xenium, Seeker, Trekker, DBiT-seq, and MERFISH (c36). The October 2025 post names the vendor set Vizgen, 10X, AtlasXOmics, and Takara (c22). The recording does not name that framework or those tools (c23). Where the talk does not support a piece, the piece stays on the page that does.

## Course-platform notes

Learners should be able to explain why 146, 159, 115, and 98 cannot be substituted for one another (c4, c8, c11, c13), and why the recording's verified subset does not state the May 2026 counts (c14). A lab can run sn1 and sn2 from the cited commit and then read sn4 against one example file in the repo (c24, c26). Discussion: which sentence in the November 2025 post is the written form of the recording's SweetBench (c11, c12)?

## Market-research notes

The actors the pages name are Kenny Workman and LatchBio, with Alfredo Andere and Kyle Giffin only on the speaker page (c1, c2, c31). The offers the pages name, with their own dates, are SpatialBench, SpatialBench Verified, scBench, SpatialBench-Long, TxBench-PP, and Latch Agent (c13, c15, c17, c19, c21). The November 2026 README leaderboard is a later scoreboard, not the talk (c10). Customer counts, funding, and headcount from the August packet are not in the recording and are not repeated here.

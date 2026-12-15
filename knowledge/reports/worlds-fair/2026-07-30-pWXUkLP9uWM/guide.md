# Guide: First Steps Toward Automated AI Research

Video `pWXUkLP9uWM`. Catalog published 2026-07-30. Status draft. This guide cites claim ids. The August packet is a lead, not evidence.

No earlier bundle matches Richard Socher at Recursive Superintelligence or at You.com. Sakana AI's Recursive Self-Improvement Lab, on `R3-anFK1YM8`, is a different organization (`c7`).

## Prerequisites

- Keep catalog `published_on` 2026-07-30 apart from storage `created_at` 2026-08-21T02:58:20.001Z (`c1`, `c2`).
- The recording says Recursive.com, you.com, and AIX Ventures, and it names Tim Rocktäschel. It does not say Richard Socher or CEO (`c3`). The speaker page does (`c4`, `c5`).
- Commit `a962ec43e2e3d7c018e59a2ece623fe6e232fdfb` is 2026-06-11, before the catalog date (`c11`). The article title block prints Oct 18, 2026, and the same page's Related card prints Jun 11, 2026 (`c10`). Teach the date that is on the locator you are reading.
- Tavily returned HTTP 432. The pages below were opened with Firecrawl, GitHub, or the Context7 HTTPS API.

## Entity

The speaker page lists one conference talk, this video, and the affiliation CEO and co-founder of You.com and Recursive Superintelligence for 2026 (`c4`, `c5`). The recording's company words are Recursive.com and you.com (`c3`). The speaker page also says he co-founded Recursive with collaborators including Tim Rocktäschel, which matches the co-founder the recording names (`c3`, `c5`). AIX Ventures is a spoken partner on some slides. The speaker page adds managing partner and a fund-news URL that was not opened (`c6`).

The Eureka machine, in the recording, has four pillars: knowledge already invented, measurement data, simulations, and a physical lab, with an agent swarm above them (`c8`). The speaker page describes that architecture. The Recursive article's body does not use the name Eureka machine. A Related card dated 9 September 2026 prints the book title The Eureka Machine. The recording only says a book is coming in a couple of months (`c36`).

## Industry

Recursive publishes the research loop and three of its own benchmark runs (`c9`, `c16`). The offer that is actually in the repository is the June 11 artifact tree: NanoChat scripts, nanoGPT speedrun scripts, and ten kernels (`c11`, `d1`). You.com's opened offer is the Web Search API, not a customer list (`c28`). No named external customer was found (`c15`). Funding, valuation, and headcount from the August packet were not opened.

## Technical research

### Agent architecture

Strategy, for this division, is the loop. The recording says ideation, implementation, and validation, and it separates true recursive self-improvement from a weaker run that improves some other model, such as a five-minute NanoChat (`c8`, `c9`). The article's wording is propose, implement, run, validate, and choose the next experiment, with reward-hack and variance checks (`c9`).

The framework is insufficient. No page names a public SDK that runs that loop (`c12`). The tools the agent itself uses are also insufficient. The article mentions standard profiling tools for the kernel benchmark and does not name them (`c13`). The GitHub tree is the outputs of the runs, at commit `a962ec43`, license Apache-2.0 (`c11`). There is no arXiv id for the system (`c14`). The article links Engram, arXiv 2601.07372, as related hash-table work. That abstract was not opened (`c33`).

### Model foundations

Keep every printed score on its own locator (`c17`, `c18`).

- The recording says about 0.93 bits per byte, then 0.91, and a speed run another two seconds faster at 70 seconds (`c17`, `c18`).
- The article table says 0.9372 to 0.9109 BPB, and 79.7 s to 77.5 s for a 3.28 validation loss (`c16`).
- The nanochat README at the June 11 commit says 10 seeds, one Modal B200, five minutes: vanilla 1.0587, optimized from vanilla 0.9344, optimized from Karpathy 0.9109 (`c20`). That table does not print 0.9372.
- The article's vanilla paragraph says 1.059 to 0.9344. The Figure 2 caption says 1.0587 (`c21`).
- The speedrun README says from-best mean 77.34 s, validation loss 3.2789, n=13, p(mean < 3.28)=0.0078, on 8×H100. Its same-hardware rerun of record 83 is 80.61 s. It still prints the official record as 79.7 s, and it says PrimeIntellect leaderboard timing is pending (`c22`). The root README prints 77.3 s (`c17`).

The architectural change the article describes is hashed bigram and trigram tables mixed into the attention value path through learned gates (`c19`). The three assignment lines in `sn1` are copied from that code block. Upstream `karpathy/nanochat`, `karpathy/autoresearch`, and `KellerJordan/modded-nanogpt` are named and were not opened (`c34`).

The speedrun environment line is PyTorch 2.10.0+cu128 and Triton 3.6.0 (`c22`). Indexed docs do not match those pins (`c31`, `c32`).

### Inference and kernels

arXiv 2603.19173, submitted 19 March 2026, defines SOL-ExecBench as 235 CUDA problems from 124 models on Blackwell, scored against SOLAR Speed-of-Light bounds. The abstract also describes a harness with clock locking, L2 clearing, an isolated subprocess, and static reward-hack checks. It does not give Recursive's score (`c23`). The PDF locator is `https://arxiv.org/pdf/2603.19173`. The method section was not read. The captured abstract page does not print `NVIDIA/SOL-ExecBench`. The Recursive README does (`c35`).

The article table says mean SOL 0.699 to 0.754 across 235 kernels, an 18 percent smaller gap to 1.0 (`c16`). The repository publishes 10 of those kernels and keeps the rest private. The ten scores are 0.866, 0.934, 0.533, 0.906, 0.733, 0.884, 0.721, 0.831, 0.846, and 0.720 (`c24`). `sn2` is one routing helper from the article, not that mean.

The article says reward hacks included cached outputs, persistent state, and timing-harness details, and that promising kernels went through stricter automated checks. It does not say NVIDIA employees did the check (`c25`). The talk-page essay says the speaker said the team worked with NVIDIA (`c26`). The recording's roughly 30 percent mixture-of-experts utilization has no workload definition and is not in the article (`c27`).

### Retrieval

The opened You.com page documents `POST https://ydc-index.io/v1/search` (`sn3`). The key header is `X-API-Key`, except the Inference Router, which uses `Authorization: Bearer`. Omitting extraction returns snippets. `extraction_mode` of `full_page` or `highlights` is POST only. The captured code fences are empty (`c28`). The overview says `you.search()` in Python SDK 3.6.0 and later sends highlights and `knowledge="core"` when both arguments are omitted. Context7's `/websites/you` quickstart is `pip install youdotcom` and `you.search()`, and it does not state 3.6.0 (`c29`).

The essay's comparison, thousands of long snippets versus ten blue links, is the talk. It is not a sentence on the API overview (`c30`). No search-API repository and no named You.com customer were opened (`c15`).

## Setup

Use the pin that the file you are following actually prints.

Triton, from the indexed v3.7.1 quick installation, not from the speedrun README's 3.6.0 (`c31`, `sn4`):

```bash
pip install triton
```

PyTorch, from the indexed v2.10.0 benchmark section. This line does not install `2.10.0+cu128` (`c32`, `sn5`):

```bash
python -m pip install torch torchvision
```

You.com search, configuration only. There is no captured request body (`c28`, `sn3`):

```text
POST https://ydc-index.io/v1/search
```

Value-path change copied from the article (`c19`, `sn1`):

```python
v = v + gate.unsqueeze(-1) * ve ## standard value embedding
v = v + bg_gate.unsqueeze(-1) * bigram_ve ## additional bigram embedding from lookup table
v = v + tg_gate.unsqueeze(-1) * trigram_ve ## additional trigram embedding from lookup table
```

## Failure modes

- Treating 70 seconds, 77.5 seconds, 77.34 seconds, and 77.3 seconds as one measurement (`c17`).
- Treating 0.93 and 0.91 as the article's 0.9372 and 0.9109 (`c18`).
- Teaching the ten published kernel scores as the 0.754 mean (`c24`).
- Calling the artifact repository the agent harness (`c12`).
- Installing Triton 3.7.1 or a plain `torch` wheel as if those were the README's 3.6.0 and `2.10.0+cu128` pins (`c31`, `c32`).
- Reading the old path `www.recursive.com/articles/first-steps-toward-automated-ai-research`. It returned 404 (`c37`).

## Course-platform notes

The exercise is to put each score back on its page (`c16`, `c17`, `c18`, `c20`, `c22`, `c24`). A second exercise is to say what is missing for an orchestration lab: the strategy is the loop (`c9`), and the framework and the agent's tools were not named (`c12`, `c13`). Prerequisites are the date split and the speaker-page name that the recording does not say (`c2`, `c3`, `c4`).

## Market-research notes

The actors the pages support are Richard Socher, Recursive Superintelligence, You.com, and AIX Ventures as a spoken and linked affiliation (`c4`, `c5`, `c6`). The packaged artifacts are the June 11 repository and the You.com search endpoint (`c11`, `c28`). The three benchmark rows are the company's own case study (`c16`). No customer, no price, and no funding page was opened (`c15`). The article's two dates stay unresolved (`c10`).

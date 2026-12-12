# Guide: Emulated data for autonomous software engineers

Video `zkX03APVj0M`. Catalog published 2026-07-31. Transcript storage `created_at` 2026-08-16T22:57:40.727Z is not a publication date. Status stays `draft`. Audiences are course-platform and market-research.

Directions from taxonomy 1.0.0: `ai_data_engineering`, `evaluation_testing_benchmarking`, `coding_agents_software_engineering`. Post-training was not a team. The recording says it will not go far into post-training pipelines. Application domains stay on the video. There is no earlier Emulated bundle to repeat (c33).

## Entity

The recording says Joseph and co-founder Sid, and it calls Emulated a data lab (c1, c9). https://ai.engineer/speakers/joseph-wang is titled for Joseph Wang. Its affiliation line is CEO · Emulated · 2026, and the body says co-founder and chief executive at the 2026 World's Fair (c8). https://ai.engineer/speakers/sid-patllollu is titled for Sid Patllollu. Its affiliation line is Emulated · 2026 and does not say CTO. The body says he co-founded Emulated with Joseph Wang (c10). The August packet's spelling Patlollu is not the speaker-page title.

The Sid page says etcd consensus-cluster environment. The recording says SCD (c11). This guide does not merge those strings. The recording says Superbase next to Modal. No title equated that word with Supabase (c31). AWS, Google Cloud, and Azure appear as the clouds the recording asks the audience to imagine. They are not Emulated.

## Data engineering

The homepage says Emulated builds post-training datasets and reinforcement-learning environments for software engineering, AI R&D, and science, with ready-to-use datasets across software engineering, machine learning engineering, autonomous research, and model post-training (c12). The environment examples on that page include a serverless runtime like AWS Lambda, LoRA adapters, and alignment and interpretability questions. The Benchmarks section names Autoresearch Bench, the Software Development Automation Benchmark, and GDPx as a materials science partner (c13).

The benchmark page prints April 2026 · Emulated, Inc. It introduces 80 tasks that grade the ability to deploy, debug, migrate, and maintain production systems, says tasks run up to 12 hours, and weights feature correctness 60 percent, operational correctness 30 percent, and engineering correctness 10 percent (c14). Pass@1 Composite on that page is Claude Opus 4.6 at 13.9 percent, GPT-5.4 at 7.5 percent, Gemini 3.1 Pro at 7.5 percent, and Grok 4.20 Beta at 4.0 percent, the share of tasks with a perfect score on the first attempt (c15). The recording does not state those scores or the 80-task count.

### Cloudboxes

The page says cloudboxes are sandboxed clouds that reproduce production infrastructure on AWS, Azure, and GCP, and that a cloudbox task runs against real cloud APIs rather than mocked ones (c16). The recording says cloud box as another name for a multi-node sandbox with real cloud resources (c5). The strings differ. Samples are available upon request. That sentence does not name a runnable public demo (c17).

No public Emulated repository or arXiv paper was on the shortlist or on the two pages (c17, c32).

## Coding agents

The recording's comparison set is SweBench Pro, Terminal Bench, Frontier Code, and Deep Sweep: codebase tasks, 50 to 100 turns, a couple-thousand-line pull request, and not the rest of a software engineer's job (c2, c3).

SWE-Bench Pro, arXiv:2509.16941, was submitted on 21 September 2025. The abs page's v2 revision line is 14 November 2025. The abstract says 1,865 problems from 41 repositories, a public set from 11, a held-out set of 12, and a commercial set of 18, and it says the tasks may require hours to days (c18). The abs page does not name a repository. The v2 HTML section 3.3 says a total of 1865 problems, with 731 public, 276 commercial, and 858 held-out. That HTML names `scaleapi/SWE-bench_Pro-os` and its abstract says below 45% (Pass@1). The captured abs page does not have the 45% sentence, and the HTML does not mention 642 (c19).

The README at commit `66f92766bba642462d4bbe5479e83f91f9211862` says the public V2 split is 642 tasks across 11 repositories in `v2/tasks`, and that v1 is the original 731. The oracle comment says the reference patch resolves 642 of 642 (c20). The Hugging Face card repeats 642, with go 256, python 237, js 145, and ts 4, a hard set of 51, and v1 of 731, and it says 89 of 731 were dropped. Its Number of rows label is 1,424, which is not the 642 and not the 1,865 (c21).

The Scale Labs page is dated 19 September 2025 and says below 25 percent Pass@1, with GPT-5 at 23.3 percent (c22). The leaderboard Dataset Summary keeps 1,865, 731, and 858, and it calls 276 a Private Set from 18 proprietary codebases rather than the HTML's commercial set (c23). Use the page that states the number. Do not average them.

## Evaluation

Frontier Code in the recording matches the title Introducing FrontierCode. The byline prints 2026.06.08. Diamond is the 50 hardest tasks, Main the 100 hardest including Diamond, and Extended the full 150. Claude Opus 4.8 is 13.4% on Diamond, and 34.3% and 51.8% on Main and Extended. The post says an 81% lower false positive rate compared to SWE-Bench Pro (c29). Those figures are not in the recording. FrontierSWE was not given this title.

Deep Sweep stays unresolved. No title equated it with DeepSWE (c30).

The Terminal-Bench home captured on 2026-12-12 shows rank 1 as Copilot Fusion (max), GitHub Copilot, 71.2 percent ± 2.9 percent, dated 17 November 2026 (c24). That row is later than the talk.

## Setup

Two Harbor homes appear. The SWE-bench Pro README links `https://github.com/laude-institute/harbor` (c20). The install lines below were copied from `harbor-framework/harbor` at `4969b4058c2219e4cd497b468520abf828cfaffc`. Context7 library `/harbor-framework/harbor` version v0.28.0 returns the same two Installation lines. `/goharbor/harbor` is the container registry and was not used (c26, c27).

```bash
uv tool install harbor
```

```bash
pip install harbor
```

The same README says Harbor is the official harness for Terminal-Bench-2.0 and links `laude-institute/terminal-bench-2`. Its example dataset id is `terminal-bench@2.0` (c26).

The terminal-bench repository at `71b2c051655e09abb8e88058b4bc05d0431b89ae` uses a different install and a different dataset id (c25):

```bash
uv tool install 'harbor[modal]'
```

The cookbook page dated 27 March 2026 shows this run line after the two install commands (c28):

```bash
harbor run -p harbor_cookbook/recipes/simple-task -a "<agent>" -m "<model>"
```

The SWE-bench Pro README's oracle line at the V2 commit is (c20):

```bash
harbor run -p v2/tasks -e modal -n 50 -a oracle        # reference patch resolves 642/642
```

## Failure modes

The recording's hours-long AWS Lambda stack and the remaining sim-to-real gap are the speakers' constraints (c6). The benchmark page's 12-hour task limit is that page's sentence, not a restatement of the Lambda line (c14). A single sandbox that simulates flapping nodes is, in the recording, still not the multi-node case (c4, c5).

Unresolved after search: an Emulated repository, an Emulated paper, a named sandbox customer, Deep Sweep, SCD as a public system name, and Superbase as a company (c11, c17, c30, c31, c32).

## Course-platform notes

Teach the three SWE-Bench Pro counts as different sentences (c18, c19, c20). Teach cloud box and cloudboxes as different strings until a page equates them (c5, c16). The install snippets are the captured README lines, not a reconstruction (c25, c26, c28).

## Market-research notes

Emulated, Inc. is the name on the April 2026 benchmark dateline (c14). The homepage offer is datasets and reinforcement-learning environments, not a published code repository (c12, c17). Joseph Wang's speaker page says chief executive. Sid Patllollu's affiliation line does not say CTO (c8, c10). FrontierCode is Cognition's post. It is not an Emulated product (c29).

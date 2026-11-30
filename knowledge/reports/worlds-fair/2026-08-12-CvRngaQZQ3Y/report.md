# Improving Agents is a Data Mining Problem

Video `CvRngaQZQ3Y`. Catalog title: Improving Agents is a Data Mining Problem — Vivek Trivedy, LangChain. Catalog Published date: 2026-08-12 (`c2`). The transcript object was stored at 2026-08-14T02:58:46.922Z (`c2b`). That storage time is not the publication date. The private transcript is `ai-engineer-transcripts/ai-dot-engineer/CvRngaQZQ3Y.txt` on project supabase-blue-ocean (`c1`). This bundle does not copy the transcript.

Status is draft. Audiences are the course platform and market research.

## What the talk is for

The AI Engineer talk page identifies Vivek Trivedy as the person who leads applied research at LangChain (`c3`). His 7 July 2026 LangChain post says he gave this talk at that year's AI Engineer World's Fair (`c4`). The video's catalog date, 12 August 2026, is later than that post. The post date and the catalog date stay separate.

Earlier LangChain talks in the Drive catalog are Harrison Chase, not this speaker: `cwjs1WAG9CM` (1 November 2023, LangChain and LangSmith) and `kTnfJszFxCg` (23 July 2025, LangChain/LangGraph). Harvey appears in the catalog title of `W1MiZChnkfA` (Calvin Qi, 29 July 2025); the organization column on that row is Lancedb. None of those videos has a committed bundle. Harrison Chase is a coauthor, with Vivek Trivedy, of the 2 June 2026 verifier post (`c34`). He is not the speaker of this video.

The division in this report is Applied Research at LangChain, which is the role the talk page states (`c3`). LangSmith is the product. It is not a second company.

## The loop

The talk page states the recipe as running an agent, collecting and curating traces, then testing a new prompt, tool, orchestration, or loop against those traces (`c5`). The 7 July post describes the standing order as a sandwich: harness engineering, then fine-tuning, then harness engineering (`c6`). The talk page says a harness experiment can return feedback in about two minutes, and that the sequence starts with the harness (`c7`). It names model-harness-task fit: the model and the harness have to work on the target data together (`c8`).

No paper was found that this Applied Research account depends on (`c47`). The three orchestration pieces are still sourced. The strategy is the sandwich and the two-minute loop (`c6`, `c7`). The framework is Deep Agents, an opinionated harness on `create_agent`, with LangGraph as the graph runtime (`c20`, `c21`). Claude Code's own docs use "agentic harness" for the layer around the model (`c22`); that is Anthropic's definition, kept separate from Deep Agents. The tools are LangSmith tracing, which stored every action in the February harness experiment (`c23`), and LangSmith Engine, which can propose code changes for Deep Agents, LangChain, and LangGraph agents (`c13`).

## LangSmith Engine

The docs call Engine the LangSmith agent for agent engineering (`c9`). The July post says it uses specialized agents to read traces and find issues (`c10`). The 19 May 2026 architecture post says Engine is built on Deep Agents and a sandbox that can write files, inspect traces, execute code, and use a checked-out repository (`c11`). A Haiku-based screener is dispatched across groups of about 20 traces (`c12`).

Self-hosted LangSmith has to enable Engine in the Helm chart before the other setup steps (`c14`). Traces should carry `revision_id` so a suggestion can be tied to the commit that produced the run, and the first suggestions can take up to 20 minutes (`c15`). Open high-priority issues are listed with `langsmith project issues list` (`c16`).

Two public repositories show the loop in a project: `langchain-samples/gtm-agent-engine-workshop` at `9f86435819657b4809b29bc05e6970292b3671ee` (`c18`) and `langchain-ai/lca-engine` at `b5f666e0dd9ac78d2c881ddeb00fa32ca53c0d1e` (`c19`). The 13 May 2026 announcement names Cogent, Harmonic, and Campfire as teams that used Engine on thousands of traces (`c17`). That is the vendor's customer sentence, so it stays provisional. No arXiv paper was found for Engine (`c48`).

## Benchmarks and the Harvey comparison

Terminal-Bench 2.0 is arXiv:2601.11868, submitted 17 January 2026: 89 terminal tasks, frontier systems under 65 percent on the abstract's summary, data at tbench.ai (`c25`). A task is an instruction, a Docker image, tests, an example solution, and a time limit. The tests grade the final container, not the command transcript (`c26`). Section 4's highest average on that set is Codex CLI with GPT-5.2 at 63 percent (`c27`). The paper's run command is `harbor run -d terminal-bench@2.0`, with configs in `laude-institute/terminal-bench-experiments` under `configs/tb2` (`c28`). The current repository `harbor-framework/terminal-bench` is at commit `5411da4d8aed9e522b8ebdf440bfcb1ca5b25072`, release v4.1.0, and its README runs `terminal-bench/terminal-bench@latest` (`c30`). A live homepage row of 71.2 percent on the retrieval day is not that paper result (`c29`).

LangChain's 17 February 2026 post reports a harness-only move from 52.8 to 66.5 on Terminal Bench 2.0 with `gpt-5.2-codex` held fixed, and says every action was stored in LangSmith (`c23`, `c24`). The score is provisional because it is the vendor's measurement and the trace-analyzer skill was not in a repository the search returned.

Harvey's Legal Agent Benchmark, introduced 6 May 2026, is a separate instrument: more than 1,200 tasks, 24 practice areas, more than 75,000 rubric criteria, released through `harveyai/harvey-labs` (`c31`, `c33`). Harvey's 26 May results put frontier models under 10 percent all-pass, with Claude Opus 4.7 at 7.1 percent and about $50.90 and 22 minutes per task (`c32`). That page does not name LangChain.

The 2 June 2026 post is the LangChain–Harvey document. Vivek Trivedy (LangChain) is an author. The study used Opus 4.7 per-criterion labels as the reference and a Kimi K2.6 agent on 40 public LAB tasks (`c34`). GPT-5.5 and Opus matched on 95.7 percent of labels. The post says batching verifiers and using open models can cut verifier cost by an order of magnitude, and it names DeepSeek v4 Flash among the models compared (`c35`).

The cost wording does not agree across pages (`c36`). The talk page says one or two orders of magnitude and a DeepSeek-batch figure of 6.2 percent label drift at $0.09 per 1,000 criteria, and it also says the talk does not specify the model pair or the pricing basis. The June post says an order of magnitude and does not publish $0.09 or 6.2 percent. This bundle does not collapse those into one figure.

## Fine-tuning names

The talk page says a GPT-5.5 run can motivate a GLM-5.2 counterfactual, and that one output of trace mining is supervised fine-tuning from good GLM-5.2 traces onto a 9B or 13B model (`c37`). That is the conference page's account. It is not a captured training run.

The acronyms on that page were searched. arXiv:2601.18734 defines On-Policy Self-Distillation (OPSD): one model is teacher and student, and section 3.2 calls the full-vocabulary form dense token-level feedback (`c38`, `c39`). Its code is `siyan-zhao/OPSD` at `ae7d2519e94920c4eb6206c0c26de46d9c50abae` (`c40`). arXiv:2306.13649 is titled On-Policy Distillation and names Generalized Knowledge Distillation (GKD); the abstract does not spell OPD (`c41`). arXiv:2604.13016 does spell OPD and defines reverse KL on student trajectories, with code at `thunlp/OPD` (`c42`). Thinking Machines describes the same family without spelling OPD and cites the 2023 paper (`c43`). None of these papers is cited by a captured LangChain page as the talk's reference.

LangChain's own fine-tuning path is `smithtune`, supervised fine-tuning on LangSmith trajectories (`c44`). The README at `96ed4411534772ac6a62b3f8986b612580be99be` lists Qwen3.5 9B and GLM-5.3 Flash, not a GLM-5.2 student (`c45`). trySFT did not resolve to a paper, and the 9B/13B GLM-5.2 path has no public training page (`c46`).

## Tracing, and two meanings of compaction

Each agent environment has a backing tracing project (`c49`). The Python SDK README at the commit shown for tag v0.16.3 says projects are groups of traces (`c50`). Span data is read with `runs.query` or `POST /api/v2/runs/query`, and the query looks back one day unless `min_start_time` is set (`c51`). The CLI can export traces for a coding agent (`c53`). A 14 July 2026 post says sessions from Claude Code, Codex, Cursor, GitHub Copilot Chat, Pi, OpenCode, and DeepAgents Code land in LangSmith as traces (`c54`).

SmithDB, announced 13 May 2026, compacts write-optimized segments into query-optimized segments on a time-tiered LSM (`c52`). That is storage layout. It is not the context-window compaction the talk asks about when it looks at quality after a compaction. No paper was found that this storage design depends on (`c56`).

A LangChain customer-experience piece dated 4 August 2026 says LATAM measured about 15 percent overhead in latency and tokens (`c55`). That figure stays provisional.

## Open questions

- Which open model, agreement metric, and price the talk used for the trace-judging cost claim (`c36`).
- Whether the 9B or 13B distillation from GLM-5.2 traces was run, and on which trainer (`c37`, `c46`).
- A paper, if any, for model-harness-task fit as LangChain uses the phrase (`c47`).
- The trace-analyzer skill from the February Terminal-Bench writeup, which the post said would be published later (`c24`).

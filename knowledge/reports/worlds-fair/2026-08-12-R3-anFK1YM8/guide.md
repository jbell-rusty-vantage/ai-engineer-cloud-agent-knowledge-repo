# Guide: memory harnesses for long-running research agents

Video `R3-anFK1YM8`. Speaker: Stefania Druga, who says she is a research scientist at Sakana AI in Tokyo (`c1`). Catalog Published date and the YouTube Published field are both 2026-08-12 (`c2`). Storage time 2026-08-14T02:59:30.756Z is not that date (`c3`). This guide follows four categories. Claim ids point at `claims.jsonl`. Status of the bundle is draft.

Earlier talks this guide does not restate: the same speaker's Cognimates talk `qpmZID27t98` (2024-10-24) and her former-DeepMind co-scientist talk `wNH3q9pqn0U` (2025-07-28). DeepMind is not Sakana AI. Shlok Khemani's committed bundle `5ZGyKWjQDr0` is consumer and coding-agent memory and already names this video as a different system. Jack Morris, Engram, `WiqDvX6isc4`, is the next catalog row, on scaling compute on context. Richmond Alake (`W2HVdB4Jbjs`), Daniel Chalef (`T5IMo5ntyhA`), and Lance Martin (`9QebvrrY3KY`) are earlier catalog titles on memory or long-horizon work. None of those speakers is Stefania Druga at Sakana AI.

## Prerequisites

- The talk essay, if you want the recall table, the slide captions, and the resource links (`c7`, `c8`, `c18`).
- The local transcript, if you need the spoken wording. It says research scientist, small agents, Meter, and her Mac (`c1`, `c6`, `c10`, `c26`, `c35`).
- smolagents' current install line, if you want the library the essay names (`c42`). That docs index date is 2026-10-02, after the catalog day.
- METR's time-horizon definition, if you want the measure she is pointing at (`c34`). It is not a count of model releases.

## Context engineering and memory

### Entity

Stefania Druga is the speaker. Sakana AI is the company. The transcript does not name a division (`c1`, `c6`). The speaker page and her portfolio add staff research scientist and the Recursive Self-Improvement Lab, and the portfolio dates the talk July 2026 (`c4`, `c5`). Those titles stay on those pages.

### Industry

The practical boundary in the essay is cost. When the literature-review papers already fit in context, memory did not change performance and added cost (`c11`). She retells a Coinbase post as a local-model saving. The captured post, dated 2026-06-27, says spend was cut nearly in half while token use grew, by defaults, routing, and caching, and it names GLM 5.2 and Kimi 2.7. It does not say local (`c31`, `c32`).

### Technical research

Memory, on the essay, is a write-manage-read loop: a core of traces always shown, a recall block under test, and an archive across sessions (`c7`). The ladder is no recall, vector RAG, a decisions ledger, and an oracle, with the model fixed (`c8`). Rank-only recall is what the essay says won on 68 XBench questions, ahead of a gate that only decided whether to use memory (`c14`). The oracle supplies the right memory and still does not force the model to use it (`c15`).

Slide captions on the same page add 5/5 seeds, about 2× and 3× tokens, 120 of 240 cells, oracle counts of 165 and 160, and 9,713 versus 12,709 mean tokens. The prose of the cost section says the long-horizon runs reduced token use without giving numerical savings (`c16`). Use the prose and the captions as two layers of the same page, not as one number.

The essay says the agents were built with smolagents (`c9`). The transcript says small agents (`c10`). The Python block on the essay is an illustration of recall versus answer, not her repository (`c43`, `sn2`). Current smolagents docs show `pip install smolagents` (`c42`, `sn1`). No captured repository is the harness itself (`c41`).

The cookbook she calls Diamond is the collection the essay links: Nir Diamant's repository, whose README says 30 runnable Jupyter notebooks. The visible commit is 2026-10-31, after the catalog date (`c18`, `c33`).

She points at longer task horizons. The essay names METR and says fewer releases are her reading, not METR's chart (`c35`). METR's page defines the time horizon as human-expert duration at a stated success probability and does not state fewer releases (`c34`). The transcript says Meter (`c35`).

The literature-review example, as the essay tells it, is a Nature claim of 742,000 promising materials that was later retracted, and a slide caption names GNoME (`c12`). No captured page is that article (`c13`).

## Agent architecture and harnesses

### Entity

The harness in the talk is the three-block design above. It is not Sakana Fugu, not the Conductor, and not the Darwin Gödel Machine.

### Industry

Sakana's site, read separately from this talk, describes how the company builds other agent systems. The captured company pages do not put the Recursive Self-Improvement Lab on those systems (`c46`). The lab name is on the speaker page and the portfolio (`c4`, `c5`).

### Technical research

Strategy, framework, and tools for this talk's own harness are the write-manage-read loop, the recall ladder, and the local models. A repository and a paper for that harness were not captured (`c41`).

Sakana's other pages, kept distinct:

- Conductor is a 7B model trained with reinforcement learning to write which agent to call, what subtask to give it, and what prior context it can see (`c36`).
- The Darwin Gödel Machine is a self-improving coding agent. The page links arXiv 2505.22954 (`c37`).
- The Agentic Scientist coordinates parallel coding agents through a shared memory layer (`c38`).
- Fugu is a multi-agent system delivered as one model through the Sakana API. Tag `user-demo-v1` is 2026-06-26. The latest commit on the captured page is 2026-11-24 (`c39`).
- ALE-Agent's page says it won AtCoder Heuristic Contest 058 against 804 participants (`c40`).

The talk does not describe those five systems. They are not a substitute for the missing harness repository.

## Evaluation, testing, and benchmarking

### Entity

XBench, in the essay, is the long-horizon set with the answer at step 124 and the question at step 500 (`c14`). Spider is the second name, and the page does not settle one variant in the prose (`c17`).

### Industry

There is no named customer deployment of the harness. The Coinbase post is an adoption anecdote about spend, not a memory-harness case study (`c31`).

### Technical research

Profession-aligned xbench (arXiv 2506.13651) and AMA-Bench (arXiv 2602.22769) do not describe the step-124 setup (`c21`, `c22`). No captured page publishes her XBench as a downloadable benchmark (`c24`).

Spider 2.0's abstract says 632 real-world text-to-SQL workflow problems from enterprise-level database use cases (`c19`). The README at commit `cafb867313aab4e674652054198f383cf4018943` lists Spider 2.0-DBT as 68 code-agent examples. That 68 is not the 68 XBench questions (`c20`). Spider2-V's abstract says 494 multimodal tasks (`c23`). The essay's further reading links the Spider 2.0 repository, and the prose says she did not specify the variant (`c17`, `c18`).

## Inference and model systems

### Entity

The transcript names Qwen 27B quantized at 4-bit and DeepSeek V4 Flash on an M3 Ultra with 96 GB and 28 CPU cores (`c26`). A slide caption names Qwen3.6-27b and DS4-flash (`c17`). The essay's resource list links the preview card `deepseek-ai/DeepSeek-V4-Flash` (`c18`).

### Industry

Apple's Mac Studio (2025) page lists that 28-core and 96GB M3 Ultra configuration (`c25`). The transcript says her Mac and does not say Mac Studio (`c26`).

### Technical research

The preview card lists DeepSeek-V4-Flash at 284B parameters, 13B activated, a 1M context, and FP4 + FP8 mixed precision (`c27`). The 0731 card says it is the official release and supersedes the preview, and its model-size line says 304B (`c28`). Neither card bans batch querying. The essay treats serial runs as a limit of the reported setup (`c29`).

No official Qwen 4-bit card was captured. The Unsloth Qwen3.6-27B GGUF card is a third-party packaging of that name (`c30`). vLLM v0.32.0 docs say chunked prefill is on by default whenever possible in V1, and that prefills are scheduled from the `max_num_batched_tokens` budget (`c44`). transformers documents `--continuous-batching` on `transformers serve` (`c45`, `sn3`). Neither command is in the talk.

## Course-platform notes

A discussion can ask students to separate whether to recall from which memory to rank (`c14`), and to explain why an oracle can still miss (`c15`). The contested slide numbers in `c16` are the exercise: read the caption and the prose as different sentences. Prerequisites are the recall table, the smolagents install line with its later docs date, and the METR definition (`c8`, `c34`, `c42`). Do not assign the illustration in `sn2` as her implementation (`c43`).

## Market-research notes

Sakana AI is the company on the talk. The lab title is on the speaker page and the portfolio, not in the transcript (`c4`, `c6`). Offers that are actually on Sakana's pages are Fugu's API, Conductor, the Darwin Gödel Machine, the Agentic Scientist, and ALE-Agent's contest result (`c36`, `c37`, `c38`, `c39`, `c40`). The memory harness is not one of those offers until a repository or paper appears (`c41`). Coinbase's captured claim is a spend cut with open-weight defaults, not a local-model deployment (`c31`, `c32`). Nir Diamant's 30 notebooks are a public cookbook, committed after the catalog date (`c33`).

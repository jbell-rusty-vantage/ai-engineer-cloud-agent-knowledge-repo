# Intake summary — Ib5t2RLtxvM

Source for what the recording says: private transcript, storage project `supabase-blue-ocean`, bucket `ai-engineer-transcripts`, object `ai-dot-engineer/Ib5t2RLtxvM.txt`. Transcript bytes 18068, sha256 `f7421f6915cc6a5e517ce4492e6630a4b2a59edef978001ba7c24410cdba8e33`. The catalog printed title, organization cell, category, and `published_on` are printed strings. The August packet is a lead. No page was opened. Tavily MCP `tavily_search` returned HTTP 432 on `Rustem Feyzkhanov Snorkel AI`, on `Snorkel AI official site snorkel.ai`, and on `Harbor agent benchmark format Terminal-Bench official`. `tvly` was not on PATH. The Tavily HTTPS API returned HTTP 432 on the first query. Packet URLs were not opened. No separate description file was in this run. The YouTube watch page was not opened, so no YouTube description was attached. Catalog `published_on` is `2026-07-25`. Storage `created_at` `2026-08-22T20:33:08.737Z` is not a publication date. `date_basis` is `catalog_published`.

The recording says the speaker's name is Rustam and that he is leading the AI platform team at Snorkel. Later he asks why Snorkel AI is giving the talk. He does not say a surname. The catalog title prints Rustem Feyzkhanov, Snorkel AI. The catalog organization cell prints Snorkel AI. Those printed strings were not equated to the heard strings. Heard Rustam was not equated to printed Rustem. The packet title Senior Engineering Manager of AI Platform was not heard.

## Why it matters

The recording argues that every company shipping agents needs a private benchmark built from its own production traces, close to real tools, APIs, policies, and workflows, and kept as a living dataset rather than a static scoreboard. Public benchmarks are treated as orientation. A private simulation is treated as the way to compare cost, latency, retries, and the full agent stack apples to apples. The catalog names Rustem Feyzkhanov and Snorkel AI. Those printed strings were not equated to the heard names.

## Contextualized summary

The catalog title prints `From Agent Traces to Agent Simulations — Rustem Feyzkhanov, Snorkel AI`. The catalog organization cell prints `Snorkel AI`. The catalog category prints `Evaluation, Testing & Benchmarking`. The catalog `published_on` value is `2026-07-25`. Those are printed strings. The recording says the speaker is Rustam, leading the AI platform team at Snorkel, and later says Snorkel AI. It does not say Feyzkhanov or Senior Engineering Manager. Heard Rustam was not equated to printed Rustem Feyzkhanov. Heard Snorkel and heard Snorkel AI are both in the recording. The August packet prints the catalog spellings, the Senior Engineering Manager title, Laude Institute, Stanford, Harbor file names the recording does not use, and homepage URLs. The packet URLs were not opened.

The speaker thanks the audience for staying for the last session before lunch, thanks the introducer, and states three takeaways: every company needs a benchmark; the benchmark has to be as close to production as possible; and it has to sit inside the agentic lifecycle as a dataset populated from production traces.

He says Snorkel AI is giving the talk because they are a data as a service company that sells benchmarks and produces them at scale. Benchmark construction is an engineering discipline. They run millions of agent simulations per month and build environments with agents and subject matter experts for production-like domain work.

Traces, as shown on a slide, hold the input prompt, the actions, and the output. They help find production failures. They are hard to reuse for variant tests because database state and tool versions change, so A/B tests still fail to compare apples to apples. Offline simulation turns traces into tasks that can be rerun with different agent configurations, in parallel, on success rate plus cost, latency, and retries.

Public benchmarks, he says, sit on narrow domains. Heard SweepBench is focused on fixing GitHub issues. Heard TerminalBench focuses on an agent running in a terminal. Heard Co- Bench focuses on a computer use agent. Those hearings were not equated to printed SWE-bench, Terminal-Bench, or a packet computer-use name. A public benchmark orients and builds a prior. A private benchmark is what a company uses to ship. Public boards emphasize pass rate on a new model. Production also cares about cost, latency, retries, thinking level, prompt, hardness, skills, and tools. Heard hardness was not equated to harness. The environment and evaluators stay the same between runs so the full system can be compared.

A benchmark, in this framing, first makes the agent work: edge cases, model choice, and trace debugging. Next it is a release gate so a stack change does not suddenly regress, and the team iterates on hardness. Finally it optimizes cost or latency, and traces can be used for what the recording calls error training. Heard error training was not equated to fine-tuning. He says he will later share a website link with an example of using simulation environments to fine-tune a small plan model to match a large plan model on a specific task. No URL is spoken. Heard plan model was not equated to a printed planning-model name. The three uses are evaluation, integration test for release, and training set.

Task anatomy: the agent gets a prompt, acts on APIs, MCP tools, a database, and files, then leaves an output, a trace, a final environment state, and artifacts. Verifiers score that run. An Oracle solution is authored so the task is known to be solvable. The popular format he names is Harbor format, done by the same team who maintains Terminal Bench. Heard Terminal Bench was not equated to printed Terminal-Bench. The files the agent sees are instruction.md and an environment that can be a Dockerfile or Docker Compose. Hidden from the agent are the Oracle solution and the verifiers. Metadata sits with the task. The recording does not say solve.sh, test.sh, or task.toml.

The environment has to be mini production without running full production. Database, API service, tools, and files should match production so the agent does not know it is in simulation. A real user cannot sit in the task, so a simulated user is an LLM with its own prompt and extra context. The setup is compared to integration tests: a database snapshot, sidecar containers for APIs, databases, and MCP tools, mocked APIs, and simulated users. Long-horizon tasks that span hours get intermediate steps, each with a separate prompt and verifiers, and the simulation can stop early on failure.

Verifiers look at more than the final output. They read final environment state, database state, API responses, user replies, the trace, and artifacts. Deterministic checks fit final output and tool calls. LLM as a judge, harness as a judge, or agent as a judge can score trace quality and planning. Subject matter experts review some traces, not all, especially where agent behavior and verifiers disagree.

Benchmark tasks can fail in several ways: reward hacking, tasks that are too simple, verifiers that are too broad or incorrect, and unstable success rates. Hundreds of benchmarks have appeared. The recording says the card culture and engineering discipline still have to be built. Heard card culture was not equated to a printed quality-culture phrase. A benchmark is software, so it needs its own CI pipeline: pinned dependencies, a correct base image, no missing fixtures, Oracle pass, verifier fail when Oracle is not run, several agent runs to show the task is solvable and hard, a simple, medium, or hard tag from success counts, then approval into the benchmark.

The improvement loop is baseline, find failures, change one thing, rerun, and record experiments with something like Arize, then release. Simulation lets the fix live in the right layer. The anti-pattern is stuffing the prompt with never-do and only-do rules. Context overload is fixed in hardness. A missing procedure goes into a skill. A required output schema goes into structured output. Heard hardness was again not equated to harness.

In production there are two loops. Benchmark expansion takes observability traces, using something heard as a rise, records failures, and extends the benchmark. Heard a rise was not equated to Arize by a page opened here; the earlier experiment sentence does say Arize. A simulation runner reruns the extended benchmark on a new agent config, records the experiments, and acts as a release gate. Observability and experimentation have to stay connected.

He closes that every company needs a benchmark, traces find production edge cases, simulation tests what would happen, and the benchmark belongs in the agent ops loop. He offers one question in the room, more questions outside, and the booth.

In questions, he restates a train-validation split like traditional machine learning and says the classic approach is 80/20%, depending on the use case, with a standout dataset the agent did not see. Heard standout was not equated to holdout. Coverage needs bread-and-butter happy paths and edge cases such as tool failure or database trouble. Handcrafting is changing because people use agents to write code; the important piece is building the environment once and the production-like context. Subject matter experts review disagreement cases between the agent and the verifiers, and can tune the agent that does the review.

## Transcript-only summary

The speaker says his name is Rustam and that he is leading the AI platform team at Snorkel. He later says Snorkel AI. He does not say a surname. The talk is how to turn agent traces into agent simulations as the next stage of agent evaluation.

Three takeaways: every company needs a benchmark; it must mimic real tools, API services, policies, and workflows; and it must be a living dataset from production traces.

Snorkel AI is described as a data as a service company that sells benchmarks, runs millions of agent simulations per month, and builds environments with agents and subject matter experts.

Traces show prompt, actions, and output and help find production failures. They are hard to reuse because state and tool versions change. Offline simulation rebuilds tasks so configurations can be compared on success rate, cost, latency, and retries, in parallel.

Public benchmarks named SweepBench, TerminalBench, and Co- Bench sit on GitHub-issue fixing, terminal agents, and computer-use agents. They orient. A private benchmark ships. Production cares about cost, latency, retries, thinking level, prompt, hardness, skills, and tools, not only model pass rate.

The benchmark is used to make the agent work, to gate release, and to optimize or train. He mentions error training and a later website example of fine-tuning a small plan model to match a large plan model. No URL is spoken.

A run produces output, trace, final state, and artifacts. An Oracle solution checks solvability. Harbor format, from the same team who maintains Terminal Bench, uses instruction.md, Dockerfile or Docker Compose, a hidden Oracle solution and verifiers, and metadata.

The environment is mini production: snapshot data, sidecars, mocked APIs, a simulated-user LLM, and multi-step long-horizon tasks with early stop. Verifiers read state, trace, and artifacts, using deterministic checks, LLM or harness or agent as judge, and selective expert review.

Failure modes include reward hacking, weak or wrong verifiers, and unstable success. Benchmarks are software and need CI, Oracle checks, agent trials, difficulty tags, and approval. The improvement loop changes one thing and can record experiments in Arize. Fixes belong in hardness, skills, or structured output rather than only in the prompt.

Production runs a benchmark-expansion loop from observability traces, heard once as a rise, and a release-gate experimentation loop. Questions cover an 80/20% split, happy-path and edge-case coverage, agent-assisted construction, and expert review of verifier disagreements.

The recording does not name a paper, an arXiv id, a GitHub owner, Laude Institute, Stanford, NVIDIA, Terminal-Bench 3.0, ICLR, solve.sh, test.sh, task.toml, Senior Engineering Manager, or Rustem Feyzkhanov. It does not speak a public URL.

## Corrections against the August summary

The August packet is a lead. Where it prints a spelling, a title, a URL, or a figure the recording does not use, the strings stay separate. No page was opened. Tavily returned HTTP 432.

- The recording says Rustam and does not say a surname. The catalog title, the August summary, and the packet print Rustem Feyzkhanov. Those strings were not equated. The recording says he is leading the AI platform team at Snorkel. The packet prints Senior Engineering Manager of AI Platform at Snorkel AI. That title was not added to the transcript-only summary.
- The recording says Snorkel and later Snorkel AI. The catalog cell and the packet print Snorkel AI. Heard Snorkel was not rewritten as Snorkel AI except where the recording itself says Snorkel AI.
- The August summary prints SweepBench, TerminalBench, and Co-Bench. The recording says SweepBench, TerminalBench, Terminal Bench, and Co- Bench. Those hearings were not equated to SWE-bench, Terminal-Bench, or a packet computer-use benchmark name. Packet Terminal-Bench URLs were not opened.
- The August summary and technologies file treat Harbor as a Laude Institute harness and list instruction.md, Dockerfile, solve.sh, test.sh, and task.toml. The recording says Harbor format, instruction.md, Dockerfile or Docker Compose, Oracle solution, verifiers, and metadata. It does not say Laude Institute, solve.sh, test.sh, or task.toml. Packet repository URLs were not opened.
- The August organizations file names Laude Institute and Stanford. The recording names neither. Packet organization URLs were not opened.
- The August technologies file says Terminal-Bench 3.0 released July 23, 2026, ICLR 2026, 89 Docker tasks, NVIDIA NeMo Harbor runner docs, a 27-criteria rubric, and cheat trials. The recording does not state those versions, dates, counts, or NVIDIA docs. Those later status lines are not recording facts.
- The August summary says Arize. The recording says Arize in the experiment-recording sentence and a rise in the observability sentence. Those hearings were kept separate. Packet Arize status was not independently opened.
- The August summary says fine-tuning from simulation traces. The recording says error training, and separately says fine-tune a small plan model to match a large plan model. Those phrases were kept separate. The website link is promised and not spoken.
- The August summary says train-test split and 80/20. The recording says train validation split, 80/20%, and a standout dataset. Those phrases were kept separate.
- The August summary says harness. The recording says hardness in the full-stack and fix-placement sentences, and harness as a judge in the verifier sentence. Those hearings were kept separate.
- The August why-it-matters paragraph is truncated at "ever" and treats Harbor, Dockerized simulation, CI, and fine-tuning as settled packet names. The recording supports the private-benchmark argument, Harbor format, Docker or Docker Compose, CI, and the small-plan-model example, with heard names kept separate from packet printings.
- The August summary says millions of agent simulations per month. The recording supports that figure as Snorkel's own operating claim. No customer name is given.
- The recording says the card culture. That hearing was not equated to a printed culture phrase. The recording says Co- Bench with a space. That hearing was not equated to Co-Bench by a page opened here.

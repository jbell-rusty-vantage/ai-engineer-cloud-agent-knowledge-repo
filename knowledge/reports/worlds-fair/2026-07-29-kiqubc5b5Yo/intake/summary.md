# Intake — Morgan Stanley's ALPHALAB: Multi-Agent Research Across Optimization Domains

Video `kiqubc5b5Yo`. Catalog title: Morgan Stanley's ALPHALAB: Multi-Agent Research Across Optimization Domains — Brendan Rappazzo. Catalog organization: Morgan Stanley Machine Learning Research. Catalog category: Agent Architecture & Harnesses. Catalog `published_on` is 2026-07-29. Storage `created_at` is 2026-08-16T23:01:43.110Z. `date_basis` is `catalog_published`. Storage time is not a publication date. The local transcript object is bucket `ai-engineer-transcripts`, object `ai-dot-engineer/kiqubc5b5Yo.txt` (19085 bytes, sha256 `d6cbb999b3b30b1baa0243c1ebbfc8ef9faf08a23d6266f83ea7d172ca5e2201`). No separate description file was in the run directory. The title used here is the catalog title.

Tavily MCP `tavily_search` for "Brendan Rappazzo Morgan Stanley AlphaLab" returned HTTP 432 ("This request exceeds your plan's set usage limit."). That call was not retried. No page was opened. No canonical URL was settled. August packet URLs are leads this intake did not open.

Heard forms and printed forms stay separate. The recording uses Alpha Lab, Nvidia, NeMo Tron, and GRPL. The catalog prints ALPHALAB and Brendan Rappazzo. The August packet prints AlphaLab, Nemotron, GRPO, Brendan Rappazzo Hogan, and Morgan Stanley Machine Learning Research. Those spellings were not equated.

## Why it matters

The recording describes a custom agent harness, built for a group of about 30 PhD AI researchers at Morgan Stanley, that takes a dataset and a plain-language prediction goal and runs three phases: research context, an evaluation built by one agent and checked by two critics, and a strategist-plus-worker experiment board on a GPU cluster. The speaker's closing argument is that general auto-research is becoming a commodity, already visible in GLM 5.2, so the durable enterprise value sits in verifiable environments and qualitative rubrics, while the harness in the middle should be able to improve itself.

## Contextualized summary

The catalog title prints Brendan Rappazzo and ALPHALAB. The catalog organization cell prints Morgan Stanley Machine Learning Research. The recording does not say the speaker's name, Hogan, or the division name Machine Learning Research. It says the work is at Morgan Stanley, in a group of about 30 PhD AI researchers that is half academic and half applied. This intake did not open a page that equates the unnamed speaker with the catalog name, with the packet's Brendan Rappazzo Hogan, or with the eight-author list in the organizations file.

The August packet prints Prime Intellect as a later employer, arXiv 2604.08590, github.com/morganstanley/MSML, brendanhogan.github.io/alphalab-paper, Apache 2.0, a star count, ICLR, Nemotron, GRPO, GPT-5.2, and Claude Opus 4.6. None of those pages were opened. Tavily returned HTTP 432 and was not retried.

Continuity `match_count` is 0. No ledger speaker is this recording's speaker. No ledger organization is Morgan Stanley or Morgan Stanley Machine Learning Research. Catalog row `JIsgyk0Paic` is Will Brown, with Morgan Stanley only in the title and an em dash in the organization column. That is an organization-level catalog mention of the parent name only. It is a different person, and the parent is not the catalog division on this video. Prime Intellect rows are different people. The recording does not say Prime Intellect. Shared given name Brendan on other catalog rows is not this speaker. The recording does not say Brendan.

The recording and the packet agree on this skeleton, with spellings kept apart: a sell-side group, Kaggle-shaped time series with calibration, credit bonds and muni bonds, December 2025, Opus 4.5, Claude Code, Codex, an early-April release, a 40-page tech report, code on GitHub, a custom harness, functional tool calling, shell, web search, Slurm, 4 H100s, about 3 to 4 hours, two critic agents, a Jira or Kanban board, XGBoost and transformers, CUDA kernels, an academic traffic time series, Karpathy-style LM speed running, a single agent in a loop, Nvidia, NeMo Tron, top 12 percent, 10 iterations, a handful of internal models going through risk into production, 10 to 20 environments, meta harness optimization, GRPL, qualitative rubrics, and GLM 5.2.

## Transcript-only summary

The speaker thanks the room and says the talk is about an auto-research agent built at Morgan Stanley to automate quant research. The group is relatively small, about 30 PhD AI researchers. Half the work is academic: they are encouraged to publish papers, open-source code, and share research. Half is applied internal work. Some problems are well posed in a Kaggle-like shape: an input time series, a task of predicting future values, and a wish that the model be well calibrated. Being on the sell side means less adversarial selection, which the speaker says fits this framework. Production algorithms might still improve with more cycles of hyperparameter tuning or ensembling. Work built for credit bonds might transfer to muni bonds, and that translation looks automatable. New trading desks use little machine learning, so a reasonably trained model could matter. Interest in long-horizon agents goes back about a year and a half. The speaker says it first felt possible in December 2025, with Opus 4.5 and harnesses such as Claude Code and Codex. Starting this year they made a large effort to build the agent. The top-line goal is maximizing P&L and the number of new algorithms put in production.

Design constraints follow. The system should use existing data and the scaffolding already built for backtesting and evals. It should cover a spectrum: a new dataset plus a natural-language prediction goal, where the system researches, builds an eval, and experiments; or an existing data script, eval, and decent models, where it only runs more cycles. It should be model agnostic across frontier providers and open-source models. It should rise with better models rather than be made obsolete by them. It should encode Morgan Stanley enterprise knowledge and the human expertise of quant researchers.

The first released version is Alpha Lab 1.0, placed in early April. They put out a 40-page tech report and open-sourced the code on GitHub. The speaker treats that release as public and stays high level, then turns to results, failures, and Alpha Lab 2.0.

Alpha Lab is an agentic harness. A user can point at a file or an API, for example an exchange-rate series, and say in natural language what to predict, such as the rate one day out. The harness has three phases: research, building an evaluation or backtest, and mass experimentation. The output is a suite of trained models. The harness is their own code. They did not use an off-the-shelf agent framework. The speaker says Claude wrote it, and that owning the code makes it free to change. Tool calls use functional tool calling so the harness stays provider agnostic across OpenAI, Anthropic, or open-source providers. There are several tools. The three main ones are full shell access for writing and running code, web search for public technical sources, and Slurm so a model can request hardware, including 4 H100s and a CPU count, and submit a job without doing hardware orchestration itself.

The research phase is meant to build enough context to form and test hypotheses. A lightweight UI sits on a server-side run. The system is prompted to write a to-do list that, if completed, would be enough to start experimenting, and it can be re-prompted if it tries to exit early. List items include setting up a Python environment, loading data, and statistical testing. Each item is supposed to leave notes in a markdown file so later agents can query that context. Web search is used most here. The phase varies, and it takes roughly 3 to 4 hours.

The speaker says eval building is what changes most in 2.0, then describes the first implementation. A bad eval makes the rest fall apart. One agent writes the eval code. Two critic agents review it. One looks for conceptual errors and forward leakage of information. One writes unit tests and integration tests. Issues go back to the builder. The loop continues until all of them are satisfied.

Mass experimentation is described as the heart of the harness, in the code and in the UI, formulated as a Jira board or a Kanban board. A strategist reads the earlier context and keeps proposing experiments into a to-implement column. Worker agents take the cards, write the code, write the Slurm config, submit the job, wait, read training curves for underfit or overfit, read the eval, and write a postmortem that returns to the strategist. The speaker's example of that self-evolution is three transformer variants that did not work well, while XGBoost worked, so the strategist would explore more tree methods. Users can cancel cards, add cards, and chat with the strategist. An ever-growing leaderboard ranks models on the eval and on a held-out private validation set, and a user can open a model from the idea through the code. A later UI, called UI 2.0, is described as sped up and mostly there to look clear: experiments move through building, deploying, and analysis.

On academic sets in the paper, they looked at CUDA kernels, an academic traffic time series, and Karpathy-style language-model speed running. Benchmarking Alpha Lab is described as hard. Against a Karpathy-style single agent in a loop, it found a better training config for training an LLM. On a Kaggle competition hosted by Nvidia, to fine-tune NeMo Tron into a reasoning model, it reached the top 12 percent of submissions. It had about 10 iterations because they joined late. The speaker says Alpha Lab does better with more iterations and hopes more time would have helped. Internally, a handful of models that were already decent were handed to Alpha Lab to keep working. It found meaningful improvements that are going through risk and into production.

The speaker then names failures and three hard questions. Good results sit next to cases that really failed, so it is unclear how real the system is on the hardest problems. The research phase and the strategist-worker split may be arbitrary, and the speaker says an LLM should do that meta-optimization because the design loop itself is verifiable. In the 1.0 setup the model is given data and a goal and then goes, so Morgan Stanley's enterprise knowledge and quant expertise are missing from the picture. The answer offered for all three is their own evals and environments.

The 2.0 eval is opinionated and Kaggle-like. Data and a description go in. The harness only submits containerized models. The harness sees a public leaderboard score. The user sees a private leaderboard on held-out validation. Evals and environments are treated as the same thing, with training happening in environments. They have built on the order of 10 to 20 careful environments, and that set is a reinforcement-learning signal. The speaker describes using that measurement on Alpha Lab itself: a person can still hill-climb the harness, for example with two strategists who debate, and what they are doing now is meta harness optimization, where the model reads the trace and the results and improves the harness. A side axis collects good traces from open-source models, touches weights, and uses GRPL or other on-policy distillation methods. The best system might orchestrate open-source and close-source models, optimized together. Expertise is encoded by building environments. Proprietary data goes in. Verifiable metrics are called the easier part. Qualitative rubrics grade traces for what makes a good researcher and whether a rollout follows their research process, and those rubrics become a learning signal.

The 2.0 conclusion is a strict environment and eval setup. Whatever sits in the middle can start as Alpha Lab 1.0 and should be self-improving. General auto-research will become a commodity. The speaker says that is already visible with GLM 5.2. Enterprise and human value comes from building environments. They are still tuning manually against the environment, and in the limit auto-research can research itself. The speaker points at a personal site and the project page, says the 1.0 release is public, and says they plan to keep releasing because the environments hold the value. No URL is read out.

## Correction list against the August summary

The August packet is a lead. This intake did not open its URLs. Tavily returned HTTP 432, so none of those URLs became evidence. The summary file's why-it-matters paragraph ends mid-word at "requires s". That unfinished sentence is not a spoken claim.

### Names, spellings, and affiliations the summary states

- The summary's title and transcript-only section say Brendan Rappazzo presents the system. The contextualized section says Brendan Rappazzo Hogan. The why-it-matters section says Rappazzo's thesis. The recording does not say the speaker's name, Brendan, Rappazzo, or Hogan.
- The contextualized section says the group is Morgan Stanley's Machine Learning Research, a ~30-person PhD AI research group. The recording says about 30 PhD AI researchers at Morgan Stanley. It does not say Machine Learning Research.
- The contextualized section says the academic half publishes at ICML, NeurIPS, and similar venues. The recording says they are encouraged to publish papers, open-source code, and share research. It does not say ICML, NeurIPS, or ICLR.
- The summary prints AlphaLab throughout. The catalog title prints ALPHALAB. The heard form used for this intake is Alpha Lab. The transcript file also renders the name without a space in some later sentences. Those forms were not equated.
- The contextualized section says an NVIDIA-hosted competition fine-tuning Nemotron. The recording says a competition hosted by Nvidia to fine-tune NeMo Tron. Nvidia and NeMo Tron were not equated with NVIDIA and Nemotron.
- The why-it-matters section, the contextualized section, and the last key takeaway say GRPO or GRPO distillation. The recording says GRPL, or other on-policy distillation methods. GRPL and GRPO were not equated.

### Release, license, and method claims the recording does not say

- The contextualized section dates Alpha Lab 1.0 to early April 2026 and says the code is Apache 2.0. The recording says early April, a 40-page tech report, and code open-sourced on GitHub. It also says December of 2025 and "starting this year." It does not say 2026 next to April, Apache 2.0, a star count, a repository name, or an arXiv id.
- The why-it-matters section says adversarial eval construction. The recording describes a builder and two critics checking conceptual errors, forward leakage, and tests. It does not say adversarial.
- The summary describes the experiment board as Kanban. The recording says a Jira board or a Kanban board.
- The summary says three tools. The recording says several tools, of which three are the main ones: full shell, web search, and Slurm.
- The contextualized section says the system beat a single-agent loop on an LLM training-config benchmark. The recording says that, compared with a single agent in a loop, it found a better training config for training an LLM. It does not say the packet's CUDA 4.4x speedup or 22 percent lower loss. It does name CUDA kernels, an academic traffic time series, and Karpathy-style LM speed running as what the paper looked at. The summary does not record those three datasets.
- The summary says production-grade internal improvements. The recording says a handful of models found meaningful improvements that are working their way through risk into production.
- The why-it-matters section says the harness investment is necessary today and that durable value then shifts off the harness. The recording says they are still tuning the harness by hand against the environment, and that in the limit the middle should be a self-improving system while value sits in environments.

### Packet files beyond the summary prose

These appear in `03-organizations.json` or `04-technologies.json`. The recording does not say them.

- Prime Intellect as a later employer, an August 2026 move, a headcount, or a funding figure. The recording does not say Prime Intellect.
- arXiv 2604.08590, a 31 March 2026 preprint date, and the project page brendanhogan.github.io/alphalab-paper.
- github.com/morganstanley/MSML, Apache 2.0, and a star count above 176.
- ICLR 2026, and publication venues ICML, NeurIPS, UAI, and AISTATS.
- Author names Brendan R. Hogan, Xiwen Chen, James T. Wilson, Kashif Rasul, Adel Boyarsky, Thomas Kamei, Anderson Schneider, and Yuriy Nevmyvaka. The recording names no author.
- CUDA 4.4x and 22 percent lower loss.
- GPT-5.2 and Claude Opus 4.6.
- Offices in Montreal, New York, and London, and a scope list of Fixed Income, Investment Management, and Electronic Trading. The recording says desks, credit bonds, muni bonds, and trading desks.
- A ZenML page as support for the Kaggle result.

### Spoken material the August summary does not record

- Codex is paired with Claude Code. The summary names Claude Code and does not name Codex.
- OpenAI and Anthropic are named as providers the functional tool calling can target.
- The harness code is described as written by Claude.
- The cluster example is 4 H100s plus a CPU count.
- The transfer example is credit bonds to muni bonds.
- The top-line goal includes maximizing P&L.
- The self-evolution example is transformers that did poorly and XGBoost that did well, then more tree methods.
- A manual hill-climb example is two strategists who debate.
- The speaker says the project has had a lot of failures, not only the three design questions.
- A personal site and a project page are mentioned. No URL is spoken.

## Parent pass after intake

Tavily MCP and the Tavily HTTPS API both returned HTTP 432 before any direction team ran. Those calls were not retried. Direction scouts recorded unsent queries and empty URL lists. The parent then opened pages the talk's public release depends on.

Opened on 2026-12-15: the YouTube watch page; arXiv abstract 2604.08590; https://brendanhogan.github.io/alphalab-paper/; the MSML root README; `projects/alpha-lab/README.md`, `DETAILS.md`, `pyproject.toml`, `requirements.txt`, `run.py`, and `.env.example` at commit `1b349ffecec93ccc37f02dbe9813845189d0a981`; GitHub commit `17ad7d16d36358cabf90f8b39789dac8ab43ed6d`; https://www.bhogan.net; and the Morgan Stanley Machine Learning Research papers page. Those URLs are evidence in the bundle. They were not canonical URLs at intake time. Heard spellings and printed spellings stay separate.

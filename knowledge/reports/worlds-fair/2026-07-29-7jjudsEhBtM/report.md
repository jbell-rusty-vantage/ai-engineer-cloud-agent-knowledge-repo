# Skills are new features: Building Skill-Centric Harness

Video `7jjudsEhBtM`. Catalog title: Skills are new features: Building Skill-Centric Harness — Yogendra Miraje, FactSet. Catalog organization: FactSet. Catalog `published_on` is 2026-07-29. Storage `created_at` is 2026-08-16T23:01:31.032Z. `date_basis` is `catalog_published`. Storage time is not a publication date.

The question is what the recording, the conference pages, the Agent Skills documents, and the public repository that matches the three example skills establish about this talk. Status stays `draft`.

Tavily returned a plan-limit error, so the direction shortlists were empty. The parent pass then opened the YouTube page, the conference talk page, the speaker page, the Agent Skills specification, Anthropic's October 16, 2025 engineering article, and the GitHub objects cited below. The August Drive packet stayed a lead and was not used as evidence.

## Entity

The recording says the speaker is Yogi, a principal AI engineer at Faxet, a financial data and research company, and it includes a phrase heard as "exandle yogi not the bear" [c1] [c4]. The YouTube title and description print Yogendra Miraje and FactSet, with publication metadata 2026-07-29, and they list `https://x.com/YogiNotTheBear`, `https://www.linkedin.com/in/mirajey/`, and `https://yogimiraje.com` [c2]. Those three profile pages were not opened. The heard spelling and the printed full name stay separate forms [c4].

The conference speaker page prints Principal AI Engineer · FactSet · 2026 and lists this talk beside World's Fair 2025 video `sl3icG-IjHo` [c3]. That is the continuity match: the same printed name and FactSet, with no committed bundle for the 2025 video. The recording says last year's talk at this conference was about blueprints and does not give a title or a video id [c5]. The speaker page titles that 2025 video How to Build Planning Agents Without Losing Control and describes LLMCompiler and LangGraph. A slide caption on this talk's page says How to Build Agents without losing the Control. The recording does not say those title strings, LLMCompiler, or LangGraph [c6].

GitHub user `yogi-miraje` has display name Yogi, a null company field, and an empty blog [c15]. The account's public `skills-demo` repository matches the three example skills. The recording does not name that repository, and the talk-page resource list does not link it [c15].

## Industry

The recording says equity research and wealth management used to be buttons, dropdowns, and screens and are now skills [c24]. It names no customer, price, or revenue [c24]. The speaker page says he builds governable financial-research agents and also names no customer [c24]. Prompts define who the agent is, tools define what it connects to, and skills define how a task gets done; he says the engineer's job shifts from shipping features to shipping harnesses [c12]. He sets aside skills built only inside cloud code and codeex [c27].

No FactSet organization repository matched a search for `skill` or for a file named `SKILL.md` [c15]. The public demo is under the user `yogi-miraje`, not under `factset` [c13] [c15].

## Technical research

### Harness

A minimal harness, in the recording, is a registry of name, description, and path, a system prompt that holds that metadata and not the skill body, and a file-read tool, plus bash or a sandbox when scripts run [c12]. He calls the metadata-only prompt progressive disclosure [c12]. Descriptions are routing signals and should track the user request [c18]. He says to cut skills by user intent. The transcript's examples are an earning preparation skill rather than an estimate analysis skill, and a pre-market briefing skill rather than a news, analysis, or analyst-rating skill [c18].

At commit `cf6872798a113f2aa419362a2f44cc4633687a97` (2026-07-02, before the catalog date), `yogi-miraje/skills-demo` builds that registry from `skills/*/SKILL.md`, writes name, description, and path into the system prompt, and reads files with `file_read` [c13]. The tools are `web_search`, `bash`, and `file_read` [c13]. `call_model` passes every tool. The front-matter `tools` field is parsed and is not used to filter the list [c13]. The three directories are `company-research`, `report-html`, and `report-pdf` [c14]. The PDF description says to use that skill only when the user asks for a pdf report. The HTML description does not [c14].

The recording's example is a report of a name heard as NVDI, then company research, then a build-report step that produces HTML because the PDF skill waits for the word PDF [c17]. The talk-page essay prints NVIDIA and `build-report` [c17]. The demo README runs an Apple PDF prompt, and `agent.py` with no arguments asks for a Nike report [c16] [c17]. Those strings were not merged. The README's setup is `uv sync`, a copied `.env` with `OPENROUTER_API_KEY`, and the default model string `anthropic/claude-haiku-4.5` on OpenRouter [c16]. The recording does not say OpenRouter or Haiku [c16].

Past a few skills, he says the prompt list stops working. More than about ten skills is a point to shortlist with embeddings or a smaller model. Hundreds of skills need a hierarchy, metadata filters, and governance [c21]. The YouTube description says past ten skills and past a hundred [c21].

For a large company's agent operation, the recording states the strategy (skills hold the business logic; engineers ship the harness) and names the tools he considers minimal (file read, and bash or a sandbox) [c12] [c24]. It does not name a division inside Faxet. The speaker page's division line is the principal-engineer affiliation, not a lab name [c3]. The framework repository operated by FactSet was not found [c15]. The personal demo is a demonstration of the loop, not a FactSet organization repository [c13] [c15].

### Specification

The recording says Antropic shipped skills last October, open-sourced them, warned against building agents, and that his group then adopted that format instead of keeping blueprints [c7]. Anthropic's article Equipping agents for the real world with Agent Skills is dated October 16, 2025, and its authors are Barry Zhang, Keith Lazuka, and Mahesh Murag [c8]. A December 18, 2025 update on that page says Agent Skills were published as an open standard [c8]. The article title is not Don't Build Agents, Build Skills Instead [c8]. Catalog video `CEvIs9y1uog` remains a different talk. It was not equated with this sentence.

`agentskills/agentskills` was created December 16, 2025 [c9]. README.md at commit `83021e2` (November 4, 2026, after this talk) says Anthropic developed the format and released it as an open standard, and it describes discovery, activation, and execution [c9] [c28]. The specification page retrieved December 15, 2026 requires `name` and `description`, marks `allowed-tools` as an optional experimental field, and states the three loading levels [c10]. `anthropics/skills` was created September 22, 2025; the README at commit `c82f95bc` (December 4, 2026) points to agentskills.io for the standard [c11]. Those later commits are not evidence of the file text on the day of the talk.

### Evaluation

He says a new model, with no skill line changed, stopped obeying skills because it focused on the beginning while a critical instruction sat at the end [c19]. He names no model [c19]. He calls skills without evals wishful thinking and calls skills contracts versioned to a model [c19]. The demo tree has no eval file [c19]. The October 16 article says to start from evaluation and to watch `name` and `description` for triggering. It does not describe that end-of-file failure [c20]. No arXiv id appears in the recording or on the talk-page resource list [c25].

### Governance

The recording's five aspects are admission, ownership, boundaries, life cycle, and coherence [c22]. Admission asks whether a skill should exist or join an existing one. The transcript says they built an automated get for the registries, with a human in the loop, analogous to the PR review process. Ownership is application teams and named maintainers, compared with code owners. Life cycle is a semantic version, deprecation warnings, and change logs. Coherence is periodic audits and skill validation checks. Boundaries are an allow-list of tools, and he says tools are access control [c22].

No opened FactSet page states that policy [c23]. The current specification's `allowed-tools` field is experimental [c10] [c23]. The July 2 demo does not enforce the `tools` key in front matter [c13] [c23].

## Course-platform notes

A lab can follow [c13] and [c16]: install with `uv`, put only name, description, and path in the prompt, and read `SKILL.md` on demand. The discussion should keep the heard NVDI example, the essay's NVIDIA caption, and the README's Apple prompt apart [c17], and it should show that a `tools` key is not an allow-list until the loop filters on it [c13].

## Market-research notes

The offer described in the recording is a harness for financial-research workflows, not a priced product [c24]. The public code that matches the demo is a personal repository dated July 2, 2026, with no FactSet organization repository found by the searches above [c15] [c16]. Anthropic's dated article is October 16, 2025, with an open-standard update dated December 18, 2025 [c8].

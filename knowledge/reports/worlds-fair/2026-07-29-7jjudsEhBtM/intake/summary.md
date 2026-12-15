# Intake — Skills are new features: Building Skill-Centric Harness

Video `7jjudsEhBtM`. Catalog title: Skills are new features: Building Skill-Centric Harness — Yogendra Miraje, FactSet. Catalog organization: FactSet. Catalog category: Agent Architecture & Harnesses. Catalog `published_on` is 2026-07-29. Storage `created_at` is 2026-08-16T23:01:31.032Z. `date_basis` is `catalog_published`. Storage time is not a publication date. The local transcript object is bucket `ai-engineer-transcripts`, object `ai-dot-engineer/7jjudsEhBtM.txt` (11863 bytes, sha256 `589b5b2c5d0f9043568a981f9aefc7d214e2510fcdf3b5c40037d6e8c7af2471`).

The recording says he is Yogi, principal AI engineer at Faxet, a financial data and research company. The catalog prints Yogendra Miraje and FactSet. Those spellings stay separate forms. No page was opened.

Tavily CLI `tvly search` for `Yogendra Miraje FactSet` returned exit code 3 and a plan-limit error body. The CLI output has no HTTP status code. That call was not retried. The other five planned queries were not sent. No canonical URL was settled. August packet URLs below are leads this intake did not open.

## Why it matters

The recording argues that once an agent is the main interface, the feature moves out of screens and into a skill: prompts say who the agent is, tools say what it can connect to, and skills say how a task is done, which is where he puts business logic. The engineering job he describes is the harness that runs those skills. A small library can be listed in the system prompt by name, description, and path. He says that routing mechanism has to change as the library grows, and that a model upgrade can ignore a skill even when the skill text is unchanged, so a skill needs an eval tied to the model. At the large-library end he names five governance questions: admission, ownership, boundaries, life cycle, and coherence.

## Contextualized summary

The catalog title prints Yogendra Miraje and the organization cell prints FactSet. The recording says Yogi, principal AI engineer at Faxet. This intake did not open a page that joins those forms. The August packet prints FactSet, a GenAI team, FactSet Intelligence, Mercury, headcount and listing figures, a CEO change, and `https://www.factset.com/`. It also prints Anthropic, an Agent Skills specification, `https://agentskills.io/specification`, and `https://github.com/yogi-miraje/skills-demo`. None of those pages were opened.

Continuity `match_count` is 1. Catalog row `sl3icG-IjHo` (published_on 2025-07-23) prints the same catalog speaker name and the same catalog organization: title "How to Build Planning Agents without losing control - Yogendra Miraje, Factset", organization column FactSet. The recording says last year's talk at this conference was about blueprints, and the speaker he names is Yogi at Faxet. That catalog row is a catalog identity match. It is not a claim that the planning-agents title is the blueprints talk. No committed bundle exists for `sl3icG-IjHo`. Drive title search in `agent-research-bundles` returned no file for that id. Catalog row `CEvIs9y1uog` prints Barry Zhang and Mahesh Murag at Anthropic. FactSet is a different organization. That row is a non-match.

The recording and the packet agree on a heard skeleton: move off an earlier recipe he calls blueprints after a group he calls Antropic shipped skills last October, open-sourced them, and warned against building agents; treat skills as the features of an agent-facing product; demonstrate company research, report HTML, and report PDF; use descriptions as routing signals; cut skills by user intent; rerun evals when the model changes; shortlist above a small library; and govern a large library. The packet respells Yogi as Yogendra Miraje, Faxet as FactSet, and Antropic as Anthropic, and it supplies company, specification, and repository URLs. Those spellings and URLs stay unresolved.

## Transcript-only summary

He introduces himself as Yogi, principal AI engineer at Faxet, a financial data and research company. The subject is how to build skill-centric agentic products. He says he will post slides. He points people at a handle the transcript spells "exandle" and adds a joke the transcript spells "yogi not the bear". He does not speak a URL.

He says that in last year's talk at this same conference he talked about blueprints. A blueprint, in that account, was a simple set of steps or a recipe handed to an agent so the agent would not have to discover its path every time. Looking back, he calls that a skill in a naive form. He says a lot has changed. A group he calls Antropic shipped skills last October and warned people not to build agents. Because that group had already open-sourced the skills, he says there was no point maintaining their own standard. They moved away from blueprints and adopted skills. He says this talk inspired him to build a skill-centric agent, and the session is his learning from that work.

He asks who builds skills. He says almost all hands go up. He then asks people to lower their hands if they have built skills only in what he calls cloud code and codeex, and to raise a hand if they have built their own harness and added skills to it. He says he sees a few hands. He says most online discussion is about coding harnesses and how to write skills for coding agents. He says that work is needed, and that this session is about skills inside agentic products: how to add skill support to your own harness and how to scale that at enterprise scale.

He contrasts an older product surface of screens, buttons, forms, and dashboards with interfaces where the agent is in front. The user talks to the agent, or an agent behind the scenes is the main decision maker. If the agent is the main interface, he asks where features live. His framing is who, what, and how. Prompts define who the agent is. Tools define what it can connect to. Skills say how a task gets done, and he calls that the place for business logic that shapes behavior. His line is that skills are the new features. Equity research and wealth management are two important finance workflows. He says they used to be buttons, dropdowns, and screens, and that they are now skills.

He says a skill lets someone who understands the product ship what used to be a feature. The engineer's role, in his account, shifts from shipping features to shipping harnesses that are smooth vehicles for skills.

He gives a dictionary sense of skill as the ability to do something well: the model can proceed without the skill and does better with it. His definition of an agent skill is a standardized way to teach an agent how to do a specific task well. A simple skill can be markdown. A complex one can point at multiple files and executable scripts. He calls skill.md the heart of the skill. Name and description in the front matter are what discovery uses. Business logic and instructions go in the body, along with references to files and scripts.

For a bare-minimum harness he names three pieces: a skill registry, a system prompt, and a basic file-read tool. If scripts run, he says you also need bash or a code-running sandbox. A registry, in his account, is a collection of skills with name, description, and path. The three examples are a company research skill that does a basic web search for a company and produces markdown, a report HTML skill that turns that markdown into HTML, and a report PDF skill that turns the markdown into a PDF.

Discovery, as he describes it, concatenates name, description, and path into the system prompt and leaves the skill body out. He calls that progressive disclosure. The agent reads a skill only when it picks that skill and then follows the instructions. The loop he describes keeps a messages array, calls the model with the messages and the tools, appends tool calls, and stops when a turn has no tool call.

In the worked example, the request is to publish a report of a name the transcript spells NVDI. He says the agent uses the company research skill, does web searches, and then uses a skill he calls the build report skill to produce the report HTML. The shown output is HTML. He says the PDF skill did not fire because its description says to use it only when the user asks for a PDF report, and he treats the word PDF as the trigger. Descriptions, in this account, are routing signals. He wants them aligned to the user request, distinct from each other, and kept from going stale, because those are reasons a skill fails to trigger. For nontechnical users of an agentic product, he says most skills stay model-driven so people do not have to remember the skill list.

Another lesson is to cut skills by user intent rather than by the data model. He says he started with narrow skills, including estimation analysis and fundamentals. Real use cases did not follow the data model, so he refactored the library more than once. The replacements he names are an earning preparation skill instead of an estimate analysis skill, and a pre-market briefing skill instead of a news-and-analysis skill and an analyst rating skill.

He says they moved the stack to a new model and the agent started failing because it was not obeying the skills. No line in the skill had changed. Under the hood, the new model focused on the beginning of the skill, and a critical instruction sat at the end. He says to run evals, and that skills without evals are wishful thinking. He says skills are not documentation. They are contracts versioned to a model, so a model upgrade means rerunning the eval.

With a few skills, putting them in the system prompt works. He says that once there are more than about ten, it is time to shortlist what goes into the prompt, by embeddings and similarity search or by a smaller model. He says the real trouble starts at hundreds of skills. At that point he wants a hierarchy of skills, metadata filters, and governance so the library stays searchable and coherent.

He names five aspects of skill-library governance: admission, ownership, boundaries, life cycle, and coherence. He says governance does not have to be a bottleneck. It depends on how much automation is in place with a human in the loop. He says coding practices that have worked for a long time can be borrowed.

Admission, in his account, asks whether a skill should exist or should go into a skill that already exists. He says they built what the transcript calls an automated get for the registries, with a human in the loop, and he compares that to pull-request review. Ownership asks who maintains the skill. He wants application teams to maintain skills the way they maintain features, and named maintainers the way code has owners. Life cycle, as he describes what happens over time, uses a semantic version, deprecation warnings when a skill is removed, and changelogs. Coherence asks that a large library still make sense, through periodic audits and skill validation checks. Boundaries, as he states them, put an allow-list of tools on the skills, and he treats tools as access control.

His closing takeaways are that skills are the features in agentic products, that the role shifts from shipping features to shipping harnesses, that the routing mechanism is replaced as you scale rather than merely tuned, and that skill-library governance is non-negotiable at enterprise scale.

## Correction list against the August summary

The August packet is a lead. This intake did not open its URLs. Tavily returned a plan-limit error on the first query, so none of those URLs became evidence.

### Printed forms and titles

- The recording says Yogi, principal AI engineer at Faxet, a financial data and research company. The catalog title prints Yogendra Miraje, FactSet. The packet prints Yogendra Miraje, Principal AI Engineer, GenAI team, at FactSet, and a personal site `https://yogendramiraje.com/`. Those pages were not opened. The heard name and the printed name stay unresolved as the same person. The heard workplace and the printed company stay unresolved as the same legal entity.
- The recording says last year's talk at this conference was about blueprints, a recipe of steps handed to an agent. The packet says the team abandoned proprietary blueprints after Anthropic open-sourced an Agent Skills specification. The catalog row `sl3icG-IjHo` prints "How to Build Planning Agents without losing control - Yogendra Miraje, Factset". This intake records that row as a catalog identity match in `continuity.json`. It does not treat the planning-agents title as the wording of the blueprints talk.
- The recording says Antropic shipped skills last October, warned against building agents, and had already open-sourced the skills. The packet prints Anthropic, the Agent Skills specification, progressive disclosure as that specification's architecture, and `https://agentskills.io/specification`. The recording does not say "Agent Skills specification" or that URL. The catalog row `CEvIs9y1uog` prints "Don't Build Agents, Build Skills Instead – Barry Zhang & Mahesh Murag, Anthropic". The recording does not say those two names. FactSet is a different organization from Anthropic.
- The recording says cloud code and codeex as the coding-agent context he is setting aside. The packet summary does not use those heard names.
- The worked example uses a name the transcript spells NVDI. The packet taxonomy rationale prints NVDA. This intake does not treat those spellings as the same ticker.
- The activation passage says a build report skill produces the report HTML. The three registry examples he names are company research, report HTML, and report PDF. The packet treats report HTML as the skill that fires. This intake keeps "build report" as the heard activation name.

### Scale, governance, and the model incident

- The recording says more than about ten skills is a point to start shortlisting, and that hundreds of skills are where hierarchy, metadata filters, and governance are required. The packet says past ten skills, and past a hundred skills. This intake keeps the heard thresholds.
- The five names he lists are admission, ownership, boundaries, life cycle, and coherence. The packet spells the fourth pillar "lifecycle". The recording's boundary statement is an allow-list of tools used as access control. The packet adds that formulation and also a longer enterprise-architecture gloss.
- The transcript token for the admission control is "automated get", compared with pull-request review. The packet prints an automated git gate. This intake does not settle get, gate, or git.
- The recording says a new model focused on the beginning of the skill while a critical instruction sat at the end, with no skill line changed. The packet's why-it-matters text adds "skill drift" and behavior that is not fully deterministic. The recording does not use those phrases. It says skills are contracts versioned to a model, and that skills without evals are wishful thinking.
- The intent-cut examples in the recording are estimation analysis, fundamentals, estimate analysis, news and analysis, analyst rating, earning preparation, and pre-market briefing. The packet's contextualized summary names earnings preparation and estimate analysis and does not list the full heard set. The recording says "earning preparation", one word in the transcript.

### Packet material the recording does not say

- The organization file adds FactSet Intelligence, Mercury, AI for Banking, AI for Wealth, an MCP stack, NYSE and S&P 500 membership, a 1978 founding, headcount, office counts, a December 2021 index date, and a September 2025 CEO change. The recording does not say those products, figures, or names. Their URLs were not opened.
- The technologies file names `yogi-miraje/skills-demo`, three arXiv papers as confirmation of the specification, and FactSet production status for the harness. The recording names no repository, no paper, and no public demo URL.
- The packet's why-it-matters paragraph stops mid-word at "different from traditi". That cutoff is in the packet file. It is not a sentence from the recording.
- The packet dates its organization status to 2026-08-23. Catalog `published_on` 2026-07-29 is the catalog column. Storage `created_at` 2026-08-16T23:01:31.032Z is not a publication date.

### What the recording does say that the packet also sketches

- Skills as the features of an agent-facing product, with prompts, tools, and skills in the who / what / how split, and equity research and wealth management as workflows that moved from screens to skills.
- A minimal harness of registry, system prompt, and file read, with the skill body left out of the prompt, and descriptions used as the trigger for HTML versus PDF.
- A model change that broke skill obedience without a skill edit, and evals rerun on the upgrade.
- Shortlisting once the prompt list gets large, then hierarchy, metadata filters, and the five governance aspects at the hundreds scale, with human-in-the-loop automation compared to code review, code owners, versions, deprecation, changelogs, audits, and tool allow-lists.

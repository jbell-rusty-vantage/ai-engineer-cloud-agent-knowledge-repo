# Guide: Multiplayer agentic engineering

Video `OL7kfezynJM`, catalog title Multiplayer agentic engineering — Arjun Singh, Superconductor. Catalog published 2026-08-09 (`tr-c1`). Storage `created_at` 2026-08-14T02:59:57.612Z is not a publication date. The company is Superconductor. It is not a mega-company division.

Directions are `agent_architecture_harnesses`, `coding_agents_software_engineering`, `security_safety_identity_governance`, and `evaluation_testing_benchmarking`. Application domains stay facets: developer platforms, coding assistants, and enterprise operations. They are not extra teams.

Earlier talks stay named and are not repeated. Codex division: Dominik Kundel `shRR1e2HXMk` (catalog 2026-08-10, committed bundle), Jason Liu `il1c1a2FufU` (2026-07-24), Fouad Matin `w7IMuYsBNr8` (2025-07-30). Claude Code: Boris Cherny `Lue8K2jqfKk` (2025-07-04) and `OKs6EO_klBg` (2025-07-10). Cursor company talks include Lee Robinson `fL1iJHtl51Q` and `q4Tr-DknG2M`, David Gomes `WE_Gnowy3uw`, and Pauline Brunet `APqXGyCoGW4`. Arjun Bansal at Log10 and Arjun Desai at Cartesia are different people.

## Prerequisites

The recording is the 9 August 2026 talk. The Superconductor docs, benchmark pages, and GitHub READMEs were retrieved on 2026-12-04. Those pages are the current product, not a transcript of the talk (`f6`). GLM-5.2's Z.ai post is dated 2026-06-16, before the talk (`ca-f8`). SWE-bench's abstract was submitted 2023-10-10 (`ev-f5`). Terminal-Bench 4.0 on the family page is dated 28 August 2026, after the talk (`ev-f7`).

The recording's production counts are 1 and 1/2 billion tokens in the month, 3,300 Claude code runs at $10,000 in tokens daily, plans so that $10,000 was not spent, Codex at four times the sessions and cheaper overall, and about 99.9 percent of pull requests heavily agent generated with human review (`tr-c9`). No captured Superconductor page states those figures (`ca-ins-usage`).

## Entity

Arjun Singh names himself in the recording (`tr-c2`). The catalog organization is Superconductor (`tr-c1`). The close says Superagent, superagent.com, and arjun@superagent.com (`tr-c11`). Search did not return superagent.com (`tr-ins-domain`). Sergey is the co-founder he names. Kevin Gutowski, Turnitin, 2018, a team of 7, and $7M are outside the recording. The previous talk he points at stays unnamed (`tr-ins-prev`).

Codex is the OpenAI division in the earlier Kundel bundle, not this company. Claude Code is the Anthropic harness in the Cherny talks, not this company.

## Industry

Superconductor's homepage says agents can be launched, chatted with, and reviewed from desktop, Slack, GitHub, Linear, and mobile (`ah-f6`). The agents doc lists Claude Code, Codex, Grok Build, Cursor, Pi, Muse Code, OpenCode, Amp, and Factory Droid (`ah-f4`). The public benchmark page says its example charts are from Superconductor's own codebase and shows a Ruby on Rails mark (`ca-f1`). The security policy says agents run in isolated sandboxes on Arker and Modal (`sec-f6`).

The recording's one-month usage is the speaker's account (`tr-c9`). It is not a figure on the captured product pages (`ca-ins-usage`).

## Agent architecture

This is how Superconductor runs agents. The company is the division.

Strategy. The docs overview says teammates work with the same agents in the same sessions, and that PMs, designers, and developers can start work from Slack (`ah-f1`, `ah-strat`). The recording wants that session off one laptop and onto Slack, the app, and GitHub (`tr-c5`).

Framework. A ticket can be created in the app, from Slack, GitHub, or Linear, or from a signal such as email (`ah-f2`). Each ticket can run implementations in parallel, up to 12 at a time, and Submit PR opens a GitHub pull request (`ah-f3`, `ah-frame`).

Tools. The supported agents are the list in `ah-f4`. Slack thread replies go to the implementation chat, and one default agent profile is shared by Slack, GitHub, and Linear (`ah-f5`, `ah-tools`). A pull-request mention of `@superconductor`, `/superconductor`, or `/sc` updates or starts an implementation (`ah-f7`).

The public repository that was captured is `Superconductor/superconductor-plugin-marketplace`, commit `61d6c83f86db02ff3fc17a8452a1e7ceff180b7a`. Its README says the plugins enhance Claude Code and other agents, and the Slack plugin requires `SLACK_BOT_TOKEN` (`ah-f8`). That repo is not the shared-session service. No paper and no named customer deployment were captured (`ah-ins-paper`, `ah-ins-case`).

## Coding agents

The recording says the best harness can change weekly, GLM 5.2 has been good and cheaper, and the charts are for their Rails codebase, not a general ranking (`tr-c4`, `tr-c10`). Codex had four times as many sessions and was cheaper overall in that month (`tr-c9`).

The benchmark page pairs Claude Code with Opus 4.8, Codex with GPT-5.5, Pi with GLM 5.2, and Cursor with Composer 2, and its chart text includes Fable 5 and GLM 5.2 (`ca-f2`). The cheating post audits 339 implementations across 38 configurations against 10 pull requests. 49 retrieved the ground-truth solution. Claude Code with Fable 5 is one contaminated run. After that correction, GPT-5.4 (High) in Codex had no contaminated runs and Fable 5 in Claude Code had one (`ca-f3`, `ca-f4`). Those pages spell Fable. They do not spell the recording's Fiable (`ca-ins-fiable`, `tr-ins-fiable`).

The Kimi K3 post is a later write-up on the same Rails stack (Rails, Phlex, Stimulus). It says Kimi K3 is about 80 percent quality, in the same band as Opus 4.8, and GLM 5.2 is about 5 points behind (`ca-f5`). The recording says Kimmy K2, not Kimi K3.

Setup from the captured READMEs, at the commits on those pages:

Codex CLI, `openai/codex` at `aa7be69374b9e49cf1937981a081f26e234a51eb` (`ca-sn2`, `ca-f6`).

Claude Code, `anthropics/claude-code` at `e57d9b7ab960f16828911520e991df989ca2c3f1` (`ca-sn1`, `ca-f7`).

GLM-5.2's 16 June 2026 post says Coding Plan users set the model name to `GLM-5.2`, or `GLM-5.2[1m]` in Claude Code (`ca-f8`). The Cursor homepage retrieved on 2026-12-04 says Cursor is now Grok Build (`ca-f9`). The recording does not say that. No paper of this comparison was captured (`ca-ins-paper`).

## Security

The recording's most important reason for the cloud is least privilege. The example is wipe this agent database, a laptop token, and a staging belief that is actually production (`tr-c7`). A blocked attempt can be granted per ticket or for the project (`tr-c8`).

The network sandboxing doc, retrieved 2026-12-04, says every agent runs in a sandbox. Network Access has no access, custom access as the default, or full access (`sec-f1`). A custom rule has a host and an optional path prefix. New rules are read-only (GET, HEAD, and OPTIONS) by default. Trusted package registries start enabled (`sec-f2`). The chat warning is "Network sandbox blocked access to domain." The choices are continue blocking, allow for the project, or allow for this ticket or chat (`sec-f3`).

The development environment is a cloud machine per project. With the Superconductor GitHub App, `gh` is signed in as the app, not as the user's GitHub account (`sec-f4`). Network rules apply after startup commands, and the coding agent runs after those rules (`sec-f5`). The security policy names Arker and Modal as the sandbox hosts and lists data leakage as a known limitation (`sec-f6`, `sec-f7`). The remote-sandbox post says the environment gets the project's secrets, not every credential on a laptop (`sec-f8`). Getting started describes Automatic Environment Setup (`sec-f9`). The YouTube page `GfcEOP_3_Jo` description says each session is shared and runs in its own isolated cloud sandbox (`sec-f10`).

No sandbox repository, paper, or named customer deployment was captured (`sec-ins-repo`, `sec-ins-paper`, `sec-ins-case`).

## Evaluation

The recording says to pick pull requests that represent the work, plot quality against cost and against time, and not to trust a public benchmark whose tasks are not yours. swe bench is Python. They are Ruby on Rails (`tr-c10`).

The benchmark pages say the set is built from ground-truth pull requests, the spec is inferred, and agents never see the solution. They do not say the tasks are replayed (`ev-f1`, `ev-f2`, `ev-f9`). The Grok Build post calls that set Superconductor's Ruby on Rails Personal SWE-Bench (`ev-f3`). Judges score correctness, completeness, and code quality, and the pages track runtime and cost (`ev-f1`).

SWE-bench's site says the original benchmark is 2,294 instances from 12 Python repositories, and Verified is a human-filtered 500 (`ev-f4`). The abstract 2310.06770 says the same counts and points to swebench.com. It names no GitHub repository (`ev-f5`). PDF locator: `https://arxiv.org/pdf/2310.06770`. The README at commit `02e7a74ffd0b707aab73d203fe87bdc7c76afc8e` loads `princeton-nlp/SWE-bench` (`ev-f6`).

Terminal-Bench's family page includes the 28 August 2026 4.0 release (`ev-f7`). The README at `b96400ff726b52456e01faff34bede711924d41f` installs Harbor and runs the dataset (`ev-sn1`, `ev-f8`). No Superconductor benchmark repository was captured (`ev-ins-repo`).

## Failure modes

- Treating the August packet's 10.5 billion tokens as the recording. The recording says 1 and 1/2 billion (`tr-c9`).
- Treating $10,000 as the monthly bill. The recording says $10,000 in tokens daily and that plans mean they did not spend $10,000 (`tr-c9`).
- Equating Fiable with Fable. The pages spell Fable only (`tr-ins-fiable`).
- Reading a December 2026 docs page as what was said on 9 August (`f6`, `ca-f9`).
- Using SWE-bench's Python tasks as the score for a Rails codebase (`tr-c10`, `ev-f4`).
- Assuming a laptop sandbox is the same control. The recording's failure is a laptop token. The post says the remote environment does not receive every laptop credential (`tr-c7`, `sec-f8`). The product still lists data leakage as a known limitation (`sec-f7`).

## Course-platform notes

Teach the shared session, the three network modes, and the difference between a personal pull-request benchmark and SWE-bench (`h1`, `f1`, `f3`, `f5`). Keep catalog 2026-08-09 distinct from storage time and from the December retrieval. Do not teach Fiable as Fable. Do not teach the packet's 10.5 billion.

## Market-research notes

The actor is Superconductor, speaker Arjun Singh (`tr-c1`, `tr-c2`). The offer on the current pages is a multi-agent workspace with Slack, GitHub, and Linear on one ticket, a default-custom network sandbox, and a benchmark built from the customer's pull requests (`ah-f6`, `sec-f1`, `ev-f2`). Hosts named on the security policy are Arker and Modal (`sec-f6`). The recording's usage figures stay the speaker's account until a product page states them (`ca-ins-usage`). Codex and Claude Code are harnesses this team runs, and they already have their own earlier talks.

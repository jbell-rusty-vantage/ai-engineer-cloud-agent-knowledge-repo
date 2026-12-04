# Guide — Claude Certified Architect patterns in Z-c11pV_uvU

Frank Coyle's talk treats the Claude Certified Architect – Foundations exam as a field guide. Catalog published date 2026-08-08. Storage time 2026-08-14T03:00:22.147Z is not that date. He teaches at Berkeley. Anthropic publishes the exam. Applied AI, the division in `K0X9QDRkIdg`, is not this talk. His ontology talk `Sir59K8ZDPU` is the earlier Coyle session. Boris Cherny's Claude Code talks `Lue8K2jqfKk` and `OKs6EO_klBg` are the product history. This guide starts from the exam guide and the docs captured on 2026-12-04.

## Prerequisites

- The recording's vocabulary: stop reason, tool use, Claude markdown, batch, and compaction [c10] [c16] [c20] [c25].
- A distinction between what he says on stage and the July 2026 exam guide, especially fee and retake rules [c3] [c4].
- Python package `anthropic` for the Messages API loop, installed as the Academy lesson shows with `pip install anthropic python-dotenv`. Context7 indexed `/anthropics/anthropic-sdk-python` at `blob/main` and did not name a release tag [c12].
- Claude Code from the repository README, not from the deprecated npm line [c28].

## Setup

The README at `anthropics/claude-code` commit `9daa0338746179e23e82fb698b5a0518809759a7` says npm installation is deprecated. The macOS and Linux command it shows is the curl installer [c28]. Context7's `/websites/code_claude` page still shows `npm install -g @anthropic-ai/claude-code@latest`. That line is the path the README marks deprecated. Do not use it as the current install.

The Academy lesson constructs `anthropic.Anthropic()` after `load_dotenv(".env.local")` and expects `ANTHROPIC_API_KEY` [c12].

## Configuration

CLAUDE.md is not three fixed levels. The memory doc lists managed policy, user, project, and local files, loads ancestors at launch, and loads subdirectory files on demand [c17]. His three-level sentence is what the recording says [c16].

Non-interactive CI uses `-p` and a permission mode. `dontAsk` denies calls that would otherwise prompt [c18]. The best-practices script adds `--bare`, which skips hooks, skills, MCP servers, and CLAUDE.md, so a CI job that needs those files should not copy `--bare` unchanged [c19].

Message Batches charge 50 percent of standard prices. Plan for an upper window of 24 hours, not a minimum wait of 24 hours. Most batches, the doc says, finish in less than an hour [c21].

Compaction on the Messages API is an opt-in `compact_20260112` edit. The default trigger is 150,000 input tokens. The minimum is 50,000 [c23]. Claude Code idle compaction, in the settings reference, auto-compacts a 200K window before 200,000 tokens. Setting `CLAUDE_CODE_IDLE_COMPACT_MIN_TOKENS` to `150000` is the documented way to lower that threshold, and values under 100,000 are raised to 100,000 [c24].

## Code

The client tool loop is a `while` on `stop_reason`. Copy the Academy lesson's loop rather than a reconstructed one [c12]. Exit on anything other than `tool_use`. The lesson says a `max_tokens` stop must not be retried, because the messages array did not change [c11] [c12].

A subagent that should not see the parent conversation is the fresh subagent, which returns a summary. `context: fork` on a skill is that isolated start. A conversation fork that inherits the parent is the other operation. His slide says "context fork" for isolation. Match the behavior, not only the word [c22].

## Failure modes

- Treating the model's tool parameters as an executed side effect [c10] [c11].
- Ignoring `max_tokens` and looping the same request [c12].
- One agent loaded with every tool, or a critic that sees the reasoning it is supposed to judge [c10].
- Dumping a subtask's full log into the parent context [c22].
- Leaving interactive approvals on in CI [c18].
- Waiting a full day for a batch because the recording said "at least 24 hours" [c20] [c21].
- Compacting at 150,000 inside Claude Code and assuming that is the product default [c24] [c25].
- Quoting $99 or a six-month retake as the current written policy [c4].

## Entity

Frank Coyle is the speaker. The recording says he teaches at Berkeley and that the exam is Anthropic's [c1] [c2]. Intake attached https://www.ischool.berkeley.edu/people/frank-coyle as the faculty page. That page was not re-opened with Firecrawl in this bundle. Anthropic is the publisher of the exam, Claude Code, and the Messages API. The division is the Claude Certified Architect exam and Claude Code. Sister Corita Kent and Thomas Edison are quotations, not technical dependencies. Boris Cherny is cited for writing loops. Peter Steinberger is cited once for OpenClaw. Sam Bagwell is unresolved [c26].

## Industry

The offer is a proctored certification, CCAR-F, priced at $125 in the July 2026 guide, valid 12 months, delivered online or at a Pearson VUE center [c4] [c5]. The recording's $99 and six-month interval are the speaker's figures [c3]. The scenarios describe customer-support, research, developer-productivity, CI, and extraction work without naming the operator [c7] [c9]. CircleCI's Chunk is a named Agent SDK deployment, not an exam case study [c27]. Message Batches are the 50 percent price packaging for asynchronous Messages API work [c21].

## Technical research

Strategy, for Anthropic's certification division: the CCAR-F blueprint and the six scenarios [c6] [c7]. Framework: the Messages API stop-reason loop [c11] [c12]. The exam guide, not those two API pages, tells candidates to build the support, research, and developer-productivity scenarios with the Claude Agent SDK [c32]. Tools: client-executed tools plus the Claude Code CLI [c11] [c28]. MCP is named as a domain and is not taught here [c6] [c31]. The 1966 paper is identified on the ACM page. The three-control-structure statement used in the talk is the secondary Wikipedia account, not a passage read from the paper [c13] [c14] [c15]. Compaction's algorithm is not in a cited paper or in a file the official README names [c29] [c30].

## Course-platform notes

Objectives a later course can use, each tied to a claim: separate the speaker's fee from the guide's fee [c3] [c4]; implement the stop-reason loop and refuse to retry `max_tokens` [c11] [c12]; place CLAUDE.md with the documented scopes rather than a three-level slogan [c16] [c17]; choose `dontAsk` for CI and notice what `--bare` skips [c18] [c19]; set a compaction trigger and say which product the 150,000 figure belongs to [c23] [c24].

Discussion: why does the exam guide say the scenarios come from customer use cases and still name no company [c9]? Why is a conversation fork not the same as a fresh subagent [c22]?

## Market-research notes

Actors: Frank Coyle, UC Berkeley School of Information, Anthropic's certification program, CircleCI and Michael Webster [c2] [c27]. Offers: CCAR-F at $125 in the July 2026 guide, Claude Code, Message Batches at 50 percent of standard prices [c4] [c21] [c28]. Dates: catalog Published 2026-08-08, guide effective July 2026, paper published 1966-05-01, pages retrieved 2026-12-04 [c4] [c13]. Adoption evidence that is actually named is CircleCI's Chunk. The exam scenarios are not a named deployment [c9] [c27].

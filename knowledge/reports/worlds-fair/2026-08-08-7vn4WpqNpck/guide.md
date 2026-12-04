# Guide

Denys Linkov uses one production decision to test a timing question: refactor a legacy medical-claims pipeline now, or wait for coding agents to do it later. The catalog Published date is 2026-08-08. The fair page places the event in San Francisco, at Moscone West, from June 29 through July 2, 2026, and lists him as Head of ML at Wisedocs. It does not print this session's clock. Read [Dates](#dates) before treating a model-card release, a Temporal commit from October 2026, or a live METR chart as the slide he showed.

An earlier catalog talk by the same speaker is `SbUxRluVRwk`, Structuring a modern AI team, published 2025-07-24. The speaker page also lists `W4pnzOURwHQ`, which is not in the August 27, 2026 catalog. Neither has a committed bundle. This guide names them and does not restate those talks.

## Dates

The catalog Published column and the YouTube upload date are 2026-08-08 (`tr-c1`). The transcript object `ai-dot-engineer/7vn4WpqNpck.txt` was stored at 2026-08-15T03:58:17.562Z. That storage time is not a publication date. The World's Fair page says June 29 through July 2, 2026, in San Francisco, and its venue section is Moscone West (`tr-c2`). The speaker list on that page says Head of ML, Wisedocs. The recording does not say his name or a title.

The speaker page prints 18:08 beside this World's Fair 2026 title (`tr-c3`). The watch page length is 18:07 (`tr-c6`). That figure is a duration, not a clock. The fair page does not give this session a room or a start time (`tr-c2`).

arXiv `2503.14499` was submitted on 18 March 2025, and version 4 was revised on 10 July 2026 (`tr-c17`). METR's limitations note is dated 22 January 2026 (`tr-c19`). Time Horizon 1.1 is dated 29 January 2026 (`tr-c21`). The GPT-5.5 introducing post is dated 23 April 2026 (`tr-c13`). The Temporal example commit on the file pages is 22 October 2026 (`tr-c25`). HCAST's public repo was archived on 20 October 2026 (`tr-c22`). Pages in this bundle were retrieved on 2026-12-04. Those later pages are not the recording.

## Entity

The recording says WiseDocs. The catalog, the YouTube title, the homepage, and the speaker page say Wisedocs. That is the same company (`tr-c4`, `tr-c3`). Wisedocs is not a mega-company division. The talk is about this company's medical-claims pipeline, not about a parent.

The fair page lists Denys Linkov, Head of ML (`tr-c2`). The speaker-page biography says machine-learning leader and also mentions Voiceflow, the University of Toronto, and LinkedIn Learning (`tr-c3`). Those biography facts are not in the recording. A July 23, 2026 Instagram title, SVP of AI & Operations, is on a social post the intake search found and is not in the recording.

Anthropic, OpenAI, Google, Spotify, Stripe, METR, Temporal, Cursor, and Atlassian are cited systems. DeepMind is not this talk. The Codex division is not this talk. Two companies on the uptime slide stay unnamed (`tr-c8`).

## Coding agents and software engineering

### What the recording measures

The bounded task is Temporal activity and workflow code meant to replicate legacy behavior (`tr-c24`). O3, in the editor the transcript writes as Incursr, took three hours and made ten major mistakes. Sonnet 4.6 solved it with one additional iteration. Opus, named with Opus 4.8, basically one-shot it. He estimates the same task at about one-fifth of the time. Newer harnesses, in his account, add sub-agents, plan calls, shell commands, and verifications (`tr-c5`).

The YouTube description spells Cursor and says ten repositories, a fifth of the effort, and a GPT-5.5 extra high run of 10 minutes 22 seconds that wrote 2,000 lines of scaffolding (`tr-c6`). The recording says more than ten repositories at the start and "these 10 repositories" when he describes the move, and it says around one-fifth of the time. The AI Engineer talk page restates the same bounded-task table (`tr-c30`). That page is a writeup, not the recording.

The zero-shot line he reads says a Ray Serve deployment or bootstrap command had not been added (`tr-c26`).

### Model pages, kept distinct from the talk

The o3 docs list snapshot `o3-2025-04-16` and say o3 is deprecated and succeeded by GPT-5 (`tr-c11`). Claude's docs list `claude-sonnet-4-6`, released 17 February 2026, and `claude-opus-4-8`, released 28 May 2026, both Active (legacy), default effort high (`tr-c12`). Neither page states extra-high. OpenAI's GPT-5.5 post, dated 23 April 2026, says evals used reasoning effort `xhigh` and reports 82.7 percent on Terminal-Bench 2.0 (`tr-c13`). The page does not use the words "extra high." The spoken setting is not identified with `xhigh` by that page.

### Plan mode

Claude Code's permission-mode page says plan mode researches and proposes changes and does not edit source until the plan is approved (`tr-c14`, `sn1`). The page's v2.1.283 line is about auto mode, not about when plan mode shipped. The recording says plan mode was barely arriving in Cloud Code and did not exist in Cursor when the refactor started (`tr-c7`).

A live fetch of `https://cursor.com/docs/cli/using` on 2026-12-04 resolved to a Grok Build page, and `https://cursor.com/docs/agent/plan-mode` resolved to a Grok Agents Window page (`tr-c15`). Those pages do not document Cursor (`code-ins-cursor`). No Cursor snippet is copied.

### Case studies the speaker names, and the figures he does not

He cites Anthropic case studies from Spotify and Stripe and does not read their numbers (`tr-c8`). The Spotify page says a July 2025 Fleet Management integration, more than 650 merged pull requests a month, and up to 90 percent time savings on migrations (`tr-c9`). The Stripe page says 1,370 engineers, a 10,000-line Scala-to-Java migration in four days against an estimate of ten engineering weeks, and 5.5 nines (`tr-c10`). Those figures are the pages' figures.

### The monorepo, and what is not public

His verdict is that the refactor was worthwhile: pipeline time and cost came down, larger files were supported, multi-month features shipped in under a week, and almost every developer commits, including schema and API changes outside their own area (`tr-c7`). They got 15 of 17 requirements right. That 17 is the requirements check, not the 17 orchestrator criteria (`tr-c23`). Pull requests were human. Local skills also reviewed code.

No public Wisedocs monorepo and no paper of this refactor were found (`code-ins-repo`). The speaker page links `github.com/Wisedocs-AI/medical-long-context-reasoning`. That is a different benchmark. Its repository was not fetched.

## Evaluation, testing, and benchmarking

The recording's meter graph is usually shared at 50 percent. He wants 80 percent or higher, and he thinks 90 or 99 percent is the rate that matches handing an hour of work to an agent. He says the 50 percent graph claims human tasks of 18 hours or more. A separate curve he calls Metis' preview, from roughly a month before the talk, falls off at four hours and fails some tasks at 15 seconds and before 15 minutes (`tr-c16`). No captured page equates Metis with Claude Mythos Preview (`eval-ins-metis`).

The paper the METR chart cites is arXiv `2503.14499` (`tr-c17`, `d2`). The abstract defines the 50 percent time horizon, says Claude 3.7 Sonnet is around 50 minutes on that suite, and says the horizon doubled about every seven months since 2019. The abstract names no code repository. An abstract supports those sentences. It does not, in this bundle, support a method section that was not on the abstract. The recording does not state the 50-minute figure, the doubling time, the title, or the id.

The live time-horizons page defines 50 percent and 80 percent horizons and says a 99 percent horizon would need many more, very short tasks (`tr-c18`). The 22 January 2026 limitations note says a 50 percent horizon of X hours does not mean tasks under X hours can be delegated, and that 99 percent horizons cannot be fit on the current suite (`tr-c19`). Time Horizon 1.1, 29 January 2026, grew the suite from 170 to 228 tasks (`tr-c21`). The 19 March 2025 blog says the doubling-time sentence in that post is out of date and points analysis code at `METR/eval-analysis-public` (`tr-c28`). The README at commit `52d6b564d243aeb7531f1cbdc7c33a5a2cc98aaf` still states the seven-month doubling (`tr-c20`). `METR/hcast-public` was archived on 20 October 2026 (`tr-c22`). The live chart retrieved on 2026-12-04 is not identified with the slide.

## Orchestration and durable execution

Wisedocs is the company. There is no division to split from a parent.

### Strategy

About two months, five unnamed open-source projects, 17 criteria in a Confluence document, and proofs of concept from a team of three. The work started before deep research from Google and OpenAI. He thinks the same research could be about 90 percent faster now. That 90 percent is not a measured rerun (`tr-c23`). No public page names the five projects (`orch-ins-strategy`). The Confluence features page identifies the product and is not that document (`tr-c27`).

### Framework

He committed Temporal activities and workflow code as the benchmark task (`tr-c24`). The homepage describes workflows as durable and activities as functions that retry (`tr-c29`). The public quickstart at commit `a50895a218aef9a6018b835ce893dd9ea9def02f`, dated 22 October 2026 on the file pages, is `python-sandbox/activities.py` and `python-sandbox/workflows.py` (`tr-c25`, `sn2`, `sn3`). The activity is `greet`. The workflow class is `SayHelloWorkflow`, with a 10-second `schedule_to_close_timeout`. That is Temporal's example, not the Wisedocs refactor. Context7's indexed sample uses a different function name and a 5-second timeout. The runnable bodies are the file pages.

### Tools

The comparison tool he names is Confluence (`tr-c23`, `tr-c27`). The five orchestrator repositories are insufficient (`orch-ins-strategy`). Ray Serve is the gap in the zero-shot output. The docs index titled Ray 2.60.1 shows a Hello-world deployment (`tr-c26`, `sn4`). Wisedocs is not said to run that example. No Temporal page captured here names a paper.

## Setup

`sn1` is the plan-mode behavior on the Claude Code permission-mode page (`tr-c14`).

```text
Plan mode tells Claude to research and propose changes without making them. Claude reads files, runs shell commands to explore, and writes a plan, but does not edit your source.
```

## Configuration

The same page's v2.1.283 sentence makes auto mode the starting permission mode for interactive terminal and VS Code sessions. It is not a pin for plan mode (`tr-c14`). Model ids a caller would use on the dates of those docs are `claude-sonnet-4-6` and `claude-opus-4-8` (`tr-c12`). The o3 snapshot on its page is `o3-2025-04-16`, and the page says it is deprecated (`tr-c11`).

## Code

`sn2` and `sn3` are the bodies of the Temporal files at commit `a50895a218aef9a6018b835ce893dd9ea9def02f` (`tr-c25`). `sn4` is the Ray Serve quickstart under the Ray 2.60.1 title (`tr-c26`). None of the three is the private monorepo.

## Failure modes

A GPT-5.5 extra high run can report completion and still omit the models and the Ray Serve deployment (`tr-c6`, `tr-c26`). A long deep-research report can describe features the product does not have; he calls that AI psychosis (`tr-c23`). A 50 percent chance on an hour-long agent run can waste the hour (`tr-c16`). METR's own note says a 50 percent horizon is not a delegation guarantee (`tr-c19`). AI-written code can become the next legacy system if people do not understand it. Human review during this refactor was how a small team built that context (`tr-c7`).

## Course-platform notes

Keep three clocks apart: catalog Published 2026-08-08, storage `created_at` 2026-08-15, and the fair window June 29 through July 2, 2026 (`tr-c1`, `tr-c2`). Practice the difference between a sentence in the recording and a statistic on the Spotify or Stripe page (`tr-c8`, `tr-c9`, `tr-c10`). The Temporal quickstart is the framework's public shape. It is not evidence of what the monorepo contains (`tr-c25`, `code-ins-repo`).

## Market-research notes

The actor is Wisedocs, Head of ML on the fair page, and the offer in the talk is an internal monorepo of a medical-claims pipeline (`tr-c2`, `tr-c4`, `tr-c7`). Homepage funding, headcount, and HIPAA lines are not talk claims. Anthropic's published Spotify and Stripe stories are separate offers with their own dates (`tr-c9`, `tr-c10`). METR's published horizon is a 50 and 80 percent measurement, revised across a March 2025 paper, a January 2026 suite update, and a live page retrieved in December 2026 (`tr-c17`, `tr-c18`, `tr-c21`). No price for the Wisedocs pipeline is on the recording.

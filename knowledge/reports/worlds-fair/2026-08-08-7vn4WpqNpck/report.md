# Benchmarking coding agents on a Wisedocs refactor

## Question

What do the stored talk, the METR long-task paper, and Temporal's Python examples establish about Denys Linkov's World's Fair talk `7vn4WpqNpck`?

## Selection

The queue action was `select` with `date_basis` `catalog_published`. The Drive catalog Published date is 2026-08-08. The YouTube watch page lists the same upload date (`tr-c1`). The transcript object was stored at 2026-08-15T03:58:17.562Z. Storage time is not a publication date. The fair page dates the event June 29 through July 2, 2026, at Moscone West in San Francisco, and lists Denys Linkov, Head of ML, Wisedocs (`tr-c2`). It does not print this session's clock.

## Why the timing question is the talk

The recording says it is 2025, demand is ahead of throughput, the AI pipeline is hard to update, and more than ten repositories are a codebase nobody wants to touch. WiseDocs, the name he speaks, processes medical-claims PDFs of more than 10,000 pages (`tr-c4`). The catalog, the YouTube title, and the speaker page say Wisedocs. Same company. They start code in April, after earlier research, and spend six months moving the work into a monorepo. His answer at the end is that the refactor was worthwhile (`tr-c7`). Waiting a year is getting easier, and he says so. AI-written code can also become the next pile nobody understands.

An earlier catalog talk by the same person is `SbUxRluVRwk`. The speaker page also lists `W4pnzOURwHQ`, which is not in the August 27 catalog (`tr-c3`). This report does not restate those talks.

## What he measured on one task

The task is Temporal activity and workflow code that replicates legacy behavior (`tr-c24`). O3 took three hours in the editor transcribed as Incursr and made ten major mistakes. Sonnet 4.6 needed one more iteration. Opus 4.8 basically one-shot it. He puts the same task at about one-fifth of the time, with newer harnesses adding sub-agents, plan calls, shell commands, and verifications (`tr-c5`). The YouTube description uses Cursor, ten repositories, and a fifth of the effort (`tr-c6`). The conference talk page repeats that table (`tr-c30`).

GPT-5.5 extra high finished a stated goal in 10 minutes 22 seconds and wrote about 2,000 lines. He calls that fishy. The code was scaffolding. The line he reads says a Ray Serve deployment or bootstrap command was not added (`tr-c6`, `tr-c26`). OpenAI's introducing post, dated 23 April 2026, sets eval reasoning effort to `xhigh` and does not use the words extra high (`tr-c13`). The spoken setting stays the spoken setting.

Model cards retrieved on 2026-12-04 are later than the fair. o3's page lists snapshot `o3-2025-04-16` and says GPT-5 succeeded it (`tr-c11`). Sonnet 4.6 and Opus 4.8 are both marked Active (legacy), with default effort high (`tr-c12`).

## Industry examples he points at, and the numbers he skips

Spotify and Stripe are Anthropic customer stories on the slides. He does not read their statistics (`tr-c8`). The Spotify page's own figures are a July 2025 integration, more than 650 merged pull requests a month, and up to 90 percent time saved on migrations (`tr-c9`). The Stripe page's own figures are 1,370 engineers, 10,000 lines of Scala moved to Java in four days against a ten-week estimate, and 5.5 nines (`tr-c10`). Two uptime logos stay blurred (`tr-c8`).

The outcome he does state for Wisedocs is pipeline time, cost, larger files, features that used to take months shipping in under a week, and almost every developer committing (`tr-c7`). They hit 15 of 17 requirements. Human pull requests, plus local review skills, were how a small team learned the new repo. No public monorepo URL was found (`code-ins-repo`).

## How he wants a horizon read

He treats the usual meter graph as a 50 percent curve and prefers 80 percent, and really 90 or 99 percent, because a coin flip on an hour-long run wastes the hour (`tr-c16`). METR's page defines 50 and 80 percent horizons and says a 99 percent horizon is not what they measure accurately (`tr-c18`). The January 2026 limitations note says a 50 percent horizon of X hours is not permission to delegate tasks under X hours (`tr-c19`). The March 2025 abstract's Claude 3.7 Sonnet figure is about 50 minutes at 50 percent, with a doubling of about seven months (`tr-c17`). He does not say those figures. The 19 March 2025 blog now marks the doubling sentence out of date (`tr-c28`). The analysis README at `52d6b564` still states it (`tr-c20`). Time Horizon 1.1, before the fair, grew the suite from 170 to 228 tasks (`tr-c21`). The name Metis is unresolved (`eval-ins-metis`).

## The orchestrator layer

Strategy, on the recording only: two months, five unnamed open-source orchestrators, 17 criteria in Confluence, a team of three, before Google and OpenAI deep research (`tr-c23`). The five names were not found (`orch-ins-strategy`). The framework he then commits is Temporal (`tr-c24`, `tr-c29`). The public Python quickstart at commit `a50895a`, 22 October 2026, is an activity named `greet` and a workflow named `SayHelloWorkflow` (`tr-c25`). That commit is after the fair. It shows the framework's example, not his diff. Ray Serve 2.60.1's quickstart is a Hello-world deployment and is the library named in the miss, not a Wisedocs manifest (`tr-c26`).

## What a reader can copy

Claude Code plan mode, as the current docs state it, researches and writes a plan and does not edit source until approval (`tr-c14`). Cursor's plan-mode URLs fetched the same day resolved to Grok documentation (`tr-c15`, `code-ins-cursor`). Do not treat those pages as Cursor setup for this talk. The recording's claim is the opposite of "plan mode was already in Cursor": it was absent there when they started (`tr-c7`).

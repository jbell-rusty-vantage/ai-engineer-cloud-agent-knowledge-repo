# DeepSWE, as heard and as printed

Catalog published date 2026-07-26. Storage object `ai-dot-engineer/Yk87oUPVaxU.txt` was created 2026-08-21T03:00:39.088Z. The YouTube page says the upload date is 2026-07-26 (c14). Tavily returned HTTP 432, so the pages in this report were opened directly.

## Who is speaking

The storage transcript says the speaker's name is James, a founding engineer at Data Curve, filling in for Serena, and it gives neither surname (c1). The talk page prints James Shi and Datacurve, and it says he is a founding engineer there, presenting in place of Serena (c16). The YouTube title uses that printed form and lists two profile URLs that were not opened (c14). arXiv 2607.07946, submitted 8 July 2026, lists Wenqi Huang, Charley Lee, Leonard Tng, and Serena Ge. James is not an author (c29). The May 26 post uses the same four-name byline, including Serena Ge (c19). Serena in the recording and Serena Ge on the byline were not equated.

Continuity found no earlier ledger line for this speaker. `jWq-aZIU0kM` is Ali Khial at G2i and already covers the May 26 verifier chart against section 3.4. `maRzp4kImJ4` is Nan Jiang at Modal and cites a later Datacurve article by Arnav Shah. `3ZMUiFaQ3qg` uses mini-swe-agent on a different benchmark.

## What he says the benchmark is

He calls it Deep Suite: 113 original tasks, not scraped from closed pull requests, median one task per repository, nearly 100 repositories and later 91 repositories above 500 stars, in TypeScript, JavaScript, Python, Rust, and Go (c2, c10). He says SweetBench Pro takes thousands of tasks from 40 repositories, and that this benchmark replaced it in the Artificial Analysis coding agent index (c2). He says the authoring platform is called shipped (c2). That product page was not opened (c38).

The May 26 post and the abstract both state 113 tasks, 91 repositories, and five languages (c19, c29). The post adds the 500-star floor and the median of one task (c20). Its character counts are 4,614 and 2,158, and it says solutions require 5.5x more code and about 2x more output tokens (c19). He says over 4,500 characters, roughly half, five times the lines of code, seven files, and two times the output tokens (c9). Seven files and five times the lines of code are not on the opened pages (c36).

The Artificial Analysis methodology page dates the index change to version 1.1, June through July 2026: DeepSWE was added and SWE-Bench-Pro-Hard-AA was removed (c34). Version 2.0, October through November 2026, replaced DeepSWE v1.1 with FrontierCode v1.1. The current version 2.1 does not list DeepSWE (c34). His present tense matches the June–July row.

## Leaderboards

He says that on July 1, Fable 5 is on top and Gemini 3.1 Pro is tenth, and he does not say a pass rate (c3). A slide caption on the talk page says that board runs from 70% ±4 for Claude Fable 5 to 12% ±2 for Gemini 3.1 Pro (c17). On 2026-12-18 the homepage and the v1.1 URL both show a board "updated September 22, 2026" led by gpt-6-astra at 74% ±3% (c28, c30). The v1.1 URL also says 73 of Claude Fable 5's 2,260 trials did not complete (c28).

## How grading and the harness work

The May 26 post says verifiers check public APIs and observable outputs, not private helpers (c21). The abstract says an LLM judge disagrees with that verifier 1.4% of the time and with SWE-Bench Pro's tests 32.4% of the time (c29). He says false negatives and false positives fell, with human experts and an LLM judge, and he gives no percentage (c12).

He says they hold an agent-agnostic harness he calls mini suite agent fixed, and that they compared it with native harnesses (c11). The post names `mini-swe-agent`, one bash tool, one shared prompt, and a 10-task SWE-Bench Pro pilot against Claude Code, Codex CLI, and Gemini CLI (c22). `pip install mini-swe-agent` is on the quickstart at commit `50054d6f`, 2026-05-20 (c32). The README at `d7a1031e`, 2026-08-06, adds Pier, Harbor's separate verifier environment, and Modal (c31). Those names are not in the recording.

The June 14 post says v1.1 grades a committed patch in a fresh container, emits CTRF, and hides future commits (c27). He says the verifier runtime is separate, the test report is more standardized, and git refs other than the base commit are trimmed (c39). He does not say CTRF.

## Where the wordings split

Git-history rates: he says 25% and 18% of the time for Opus 4.6 and 4.7, from trials they ran and from examining SweetBench Pro, and he does not assign those percentages to SweetBench Pro alone (c4). The post and a slide caption scope 25% and 18% to passes, and the post also says more than 12% of reviewed rollouts (c18, c23). The two-out-of-three async drop is only in the recording (c5, c35). The YouTube description says stronger models tend not to verify their own work (c15). He says they tend to, unless a SweetBench Pro line tells them the tests are handled (c7, c8).

`https://deepsweet.datacurve.ai/` returned HTTP 522 on 2026-12-18 (c41). No customer is named on the opened pages (c37). The careers URL is both in the recording and on the May 26 post (c13, c26).

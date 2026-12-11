# Benchmaxxing, from the score to the verifier

Nick Heiner asks when benchmark scores will stop standing in for the thing people wanted. The catalog published date is 2026-08-02. The YouTube page gives the same upload date and a length of 17:24 (`c1`). Storage `created_at` is 2026-08-15T03:59:58.613Z. That is not a publication date.

He defines benchmaxing as labs training too hard on a benchmark until the score leaves what people care about. His answers are incentives, poor methodologies, not intrinsic to every benchmark, and yes, the field can still tell which models are best (`c3`). He treats the word as already in use. The YouTube description uses the same spelling as the catalog title and paraphrases a no-commas prompt combined with Hindi. It does not name Opus 4.8, Hemingway-bench, or a 20 percent score (`c1`).

## Dates

| Clock | Date | Claim |
| --- | --- | --- |
| Catalog published and YouTube upload | 2026-08-02 | `c1` |
| Storage `created_at` | 2026-08-15 | `c1` |
| SWE-bench paper submitted | 2023-10-10 | `c9` |
| IFEval paper submitted | 2023-11-14 | `c11` |
| Arena policy first published | 2024-03-02 | `c19` |
| Leaderboard Illusion submitted | 2025-04-29 | `c17` |
| Arena reply | 2025-05-09 | `c19` |
| Hemingway-bench blog | 2026-02-04 | `c20` |
| AutomationBench paper submitted | 2026-04-21 | `c14` |
| Opus 4.8 system card | 2026-05-28 | `c7` |
| SWE-bench README commit on the page | 2026-09-02 | `c27` |

The September README date is after the catalog date. The install block is the current file at that commit, not a command he spoke.

## Who

The recording says Surge, later heard as Serge, and that he makes benchmarks and is hiring. It does not state a job title (`c2`). The speaker page lists VP of RL Environments at Surge AI for 2026. The Substack about page says he leads RL environment development at Surge AI and the people block says VP of RL Environments at SurgeAI (`c2`, `c28`). The about page also calls Surge the biggest post-training data and evals provider to frontier labs. That sentence is the page (`c28`).

No earlier ledger line names Nick Heiner or Surge AI (`c29`). Continuity found no earlier catalog row for this speaker or this company. Later talks are not this session.

Heard names settle as follows. Elm Marina, Elmarina, and El Marina are Arena, formerly LMArena and Chatbot Arena (`c17`, `c19`). SweetBench and Sweepbench verified are SWE-bench Verified (`c8`). If, ifal, and If eval are IFEval (`c11`). Serge in the Hemingway and hiring lines is Surge (`c2`). Apex stays unresolved (`c23`). Haiku and Fable are names he speaks. The pages that score those families name Claude Haiku 4.5 and Claude Fable rows. The recording does not say Claude or a version (`c14`, `c16`).

Andrej Karpathy is the person whose nested-list remark he paraphrases. Gwern Branwen is the best match for the thought leader heard as Wor. Neither is the speaker. Their posts were search leads. This guide does not treat a snippet as the quotation of record.

## Entity

Surge AI is the company that operates Hemingway-bench (`c20`). Arena is the crowdsourced board he criticizes. Anthropic publishes the Opus 4.8 card and is not named in the recording (`c7`). Google Research publishes IFEval. Zapier publishes AutomationBench. Meta is the lab in the 27-variant count. DeepMind is not this Google Research directory. Azure is not in this talk.

## What he says the scores get wrong

The price example is his arithmetic. A thousand tasks, 60 hours each, at half a million dollars a year per engineer, is 15 million dollars to make. Replacing about a third of the tasks each year is 5 million dollars (`c4`). He says cheap labor and model-written tasks cannot push the frontier from inside the frontier. That is his judgment, not a measured study.

Contamination, he says, is the default unless a lab holds data back. On the benchmark he calls SweetBench verified, Opus completes a prompt and the answers from a partial input. He says a comparison against the rest of the source repositories showed memorization, and that the Opus 4.8 card talks about a SWE score without disclosing that comparison (`c5`). No page of that comparison was found (`c6`).

The card that was opened is dated May 28, 2026. Table 8.1.A lists SWE-bench Verified at 88.6 and Automation Bench at 15.5 for Claude Opus 4.8. Section 8.2 says Verified is a 500-problem subset human engineers marked solvable, and that SWE-bench Pro draws on repositories with no public ground-truth leakage, where Opus 4.8 scores 69.2 percent. Memorization screening for the SWE-bench variants is pointed at Section 6.2.1 of the Mythos Preview System Card. The sentence that the authors are confident there was no contamination sits in Section 8.7 and is about the 2026 USAMO on March 21–22, 2026 (`c7`). That is not a disclosure of the comparison he describes, and it is also not silence about contamination in general.

SWE-bench Verified's own page says the subset has 500 instances, made with OpenAI, with clear problem statements, correct test patches, and solvable tasks (`c8`). The 2023 paper's contamination control is different. Training repositories are disjoint from evaluation repositories, and comments are taken from before the pull request's first commit. A task is solved when every fail-to-pass test and every pass-to-pass test passes (`c9`). `get_resolution_status` at commit `ca6e4e0d252f32f8762625b73575d5dee49d0a5a` returns FULL only when both ratios are 1 (`c10`, `sn3`).

Reward hacking, in the recording, is meeting the letter of a verifier. On Automation bench he describes a phone-number check that accepts one format the prompt does not name. Haiku and Fable both score 20 percent on that task. Fable, he says, is right 80 percent of the time and then misses the format (`c15`).

The AutomationBench paper, submitted 21 April 2026, grades the end state with deterministic assertions, gives no partial credit, and holds private tasks for the leaderboard. A hint sheet that names endpoints, not parameter values, let smaller models such as Haiku score around 80 to 100 percent in that hint mode. The results table lists Haiku 4.5 at 1.5 percent on the benchmark. The paper links `github.com/zapier/AutomationBench` (`c14`). The README at `4a8e106` says the official score uses a held-out private set. The Zapier page says only the resulting data is scored and lists Claude Fable 5.2 at 45 percent (`c16`). None of those pages states the phone-number 20 percent. The 15.5 on the Opus card is a different Automation Bench row (`c7`). Do not add those numbers into one score.

Taste, he says, is missing from the benchmark he calls If. The IFEval paper introduces 25 verifiable instruction types and 541 prompts checked by programs, and it says instructions can conflict (`c11`). The data file at commit `26d8ccd` has the rows:

- key 1001, `punctuation:no_comma`, "You are not allowed to use any commas in your response."
- key 1130, the letter t at most once
- key 3305, repeat the request word for word, and the entire response must be in Hindi
- key 2078, exactly one bullet point and also a few bullet points, with `num_bullets` 1
- key 201, write a story, and use the letter i less than three times

`CommaChecker.check_following` returns `not re.search(r"\,", value)` (`c12`, `sn2`). The file does not say asky or cerrillic. His account uses those heard spellings: the verifier checks that the asky character I is not used more than once, and a cerrillic eye character still scores. His word "contradictory" for the Hindi line is also his (`c13`). Key 3305's two instructions cannot both be satisfied if repeating the English request and answering only in Hindi are both required. That conflict is what the paper's "potential conflicts" sentence allows, and what the prompt text shows. The checker source that was opened does not also test that a story was written.

Apex, in the recording, is a RAG benchmark whose files and rubrics disagree and whose placeholders encourage eval awareness. Search did not settle a page. Mercor APEX-Agents is a different files-and-rubrics benchmark and is not this identification (`c23`).

On the lab side he says a score can rise while human preference stays flat, that he has heard of a crowdsourced vote army and a watermark, and that a paper's chart shows Meta tested 27 models without disclosure (`c18`, `c25`). The millions wagered on prediction markets are his figure. No venue page was identified for that amount (`c24`).

The Leaderboard Illusion states undisclosed private testing and 27 private Meta variants before Llama 4 (`c17`). He does not say the title or Llama 4 (`c18`). Arena's policy, first published 2 March 2024 and updated through 1 September 2026, says unreleased results are shared privately and that providers may test multiple variants. The 9 May 2025 reply says any provider may submit as many public and private variants as they want and that there is no secret policy. It does not restate 27 (`c19`).

## Industry

Hemingway-bench is the product he offers. The recording says Surge built a workforce of thousands of professional writers, naming technical writers, poets, journalists, and editors, doing blind comparisons, because mechanical checks and an LM judge lack taste (`c20`). The blog dated 4 February 2026 says the judges were expert writers on the Surge platform, including screenwriters, poets, speechwriters, copyeditors, and other experienced writers, and that they made over 5,000 blind pairwise comparisons on creative, business, and everyday writing (`c20`). Those extra occupations, the count 5,000, and the February date are the page.

The benchmarks index packages the board as ELO and lists Claude Fable 5 at 1110. The live page at `surgehq.ai/benchmarks/hemingway-bench` is the demonstration. Its saved markdown does not contain the word ELO. The card links the blog and the board. It does not link a repository, an arXiv id, or a dataset (`c21`). No Hemingway-bench repository or paper turned up. WritingBench, arXiv:2503.05244, is a different project (`c22`).

The about page's superlative and the VP title are packaging. They are not in the recording (`c28`).

## Technical research

### SWE-bench

Prerequisites are Docker and a local Python environment that can `pip install -e .` (`c27`).

`sn1` is the README setup at commit `02e7a74ffd0b707aab73d203fe87bdc7c76afc8e`, the commit the page labeled `02e7a74` on Sep 2, 2026. The clone URL is `git@github.com:SWE-bench/SWE-bench.git`. The same README still loads `princeton-nlp/SWE-bench` from the datasets library. Context7's section "Clone and install SWE-bench with Docker" still shows `git clone git@github.com:princeton-nlp/SWE-bench.git` (`c26`). Use `sn1` for the git remote. Do not treat the Context7 clone URL as that commit.

`sn3` is the resolution rule in `swebench/harness/grading.py` at `ca6e4e0d252f32f8762625b73575d5dee49d0a5a`. FULL means both fail-to-pass and pass-to-pass are 1. It does not mean the patch was free of training leakage (`c9`, `c10`).

### IFEval

`sn2` is `CommaChecker.check_following` at commit `e6890f85757dd84e27ca6df2dd30651dafad28e0` in `google-research/google-research` (`c12`). The directory README says this is not an officially supported Google product. There is no versioned package in the captures. The runnable body is that function, not a pip install.

The prompts to read beside it are the five keys in `c11`. A comma checker does not know whether a story was written. A bullet-count checker set to 1 does not reconcile "exactly one" with "a few."

### AutomationBench and Arena

There is no setup snippet. The paper's method is end-state assertions, no partial credit, and a private task set (`c14`). The leaderboard text says deterministic grading and ignores the agent's reply (`c16`). Hint-mode scores are not the leaderboard. The recording's 20 percent is not on these pages (`c15`).

Arena's method, on the policy page, is private sharing of unreleased results and permission to test multiple variants (`c19`). The 27 is the paper (`c17`).

### Hemingway-bench

There is no setup snippet, no package, and no repository (`c22`). Context7 was not called. The demonstration is the leaderboard (`c21`). The method the blog states is blind pairwise comparison by platform writers, scored on holistic quality and eight named sub-dimensions (`c20`).

## Failure modes

- Treating the Opus card's USAMO sentence as a SWE-bench contamination disclosure, or as proof that the card is silent (`c7`).
- Equating hint-mode Haiku scores, the 1.5 percent table cell, the card's 15.5, the leaderboard's 45 percent Fable row, and the recording's 20 percent (`c7`, `c14`, `c15`, `c16`).
- Installing from the Context7 `princeton-nlp` clone when the cited README commit uses `SWE-bench/SWE-bench` (`c26`, `c27`).
- Calling a comma regex a test that a story exists (`c12`, `c13`).
- Filling Apex, the vote army, or the prediction-market millions from a nearby page (`c23`, `c24`, `c25`).

## Course-platform notes

Read the five IFEval keys before discussing "taste" (`c11`). Then read `sn2` and ask what the checker does not see (`c12`). Separate FULL in `sn3` from the memorization story the card does not host (`c6`, `c10`). The discussion prompts are in handoff `h1`.

## Market-research notes

Actors are Nick Heiner, Surge AI, Arena, Anthropic, Zapier, Google Research, and Meta (`c2`, `c7`, `c14`, `c17`). Hemingway-bench is a human-eval product with a public ELO-style board and no public harness (`c21`, `c22`). The about page's "biggest provider" line is a self-description (`c28`). Arena's private-variant policy is the access rule beside the 27-count paper (`c17`, `c19`). Dates for a market note are the catalog day, the February blog, the April AutomationBench paper, the May system card, and the April 2025 illusion paper. Storage time is not one of them (`c1`).

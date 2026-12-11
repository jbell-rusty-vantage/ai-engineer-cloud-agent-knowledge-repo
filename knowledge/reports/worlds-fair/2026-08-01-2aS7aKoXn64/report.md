# Rethinking Environments for Long-Horizon Work

Rayan Garg's World's Fair talk, catalog published 2026-08-01, is a measurement talk about agent tasks that run long enough to need a verifier (`c1`, `c5`). The YouTube page is 21:14. Storage time for the transcript is 2026-08-15 and is not the publication date (`c1`). No earlier bundle matches him, the CTO, or Theta Software.

## Who is speaking

The recording has two speakers. One says he is co-founder and CEO and that he was a founding engineer on ternary models. The other says only that they are co-founder and CTO (`c2`). The Y Combinator page lists Rayan Garg as Founder/CEO, Gurvir Singh as Founder/CTO, and Tanmay Sharma as Founder/CPO, Spring 2025, San Francisco, team size 7 (`c3`). The page's team blurb calls Rayan's DeepSilicon role Head of Product. The recording says founding engineer. Those titles are both on captured pages and they are not the same sentence. Tanmay Sharma is not in the recording. The homepage sells environments for long-horizon work and names no customer and no repository (`c4`, `c15`).

## What long horizon means on the METR pages

The recording uses a 50 percent success threshold and a 16-hour human example, and it also counts tokens, steps, and tool calls (`c5`). The METR post of 19 March 2025 defines that 50 percent horizon with a logistic fit, says measurements above 16 hours are unreliable on the current suite, and says the horizon doubled about every 7 months (`c6`). Its figure caption puts Claude 3.7 Sonnet at about one hour. The abstract of arXiv:2503.14499 says about 50 minutes for that model, on RE-Bench, HCAST, and 66 shorter tasks, and the same seven-month doubling (`c7`). The post says the static doubling-time text is out of date and points to Time Horizon 1.1 (`c6`). The abstract page does not link code. The post links `METR/eval-analysis-public` and `METR/vivaria` (`c6`).

## What the finance benchmarks publish

The recording says Theta's finance sample averages 15 human hours over 50 tasks, scored as mean five, and that GDPval, toolbench, and APEX agents are shorter, saturated, and narrow (`c9`). Those Theta counts are not on the homepage (`c4`, `c9`).

OpenAI's 25 September 2025 announcement sets GDPval at 1,320 tasks and a 220-task gold set, across 44 occupations (`c10`). The finance and insurance list is five occupations, and deliverables include spreadsheets among other file types. The page says the eval is one-shot. It does not say the finance slice is Excel-only. The abstract, submitted 5 October 2025, repeats the 220-task gold subset and the grader at evals.openai.com (`c11`).

APEX-Agents, arXiv:2601.14242, scores eight agents with Pass@1 and reports Gemini 3 Flash at 24.0 percent on n=480 (`c12`). The README at `602aae289ba9f4b74c27635e6f3a1738b000e5be` defines Pass@1 as one run passing every criterion, lists investment-banking average estimated hours at 1.36, mean criteria at about 4.06, and investment-banking Pass@1 at most 27.3 percent on that table (`c13`). It does not contain the recording's 57 percent. The spoken name toolbench stays unresolved (`c14`).

## The harness the talk describes

The recording's judge reads final state and the trajectory, stays read-only, and needs the trajectory to be queryable (`c8`). No Theta page names the framework or a large-company fleet (`c18`). The public harness in this bundle is Mercor's Archipelago, linked from the APEX README, plus the `datasets.load_dataset` example on that README (`c13`, `c17`).

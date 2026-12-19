# Intake summary — xyL2Ltkh-SA

Source for what the recording says: private transcript, storage project `supabase-blue-ocean`, bucket `ai-engineer-transcripts`, object `ai-dot-engineer/xyL2Ltkh-SA.txt`. Transcript bytes 18520, sha256 `ef3736cfac7ada6f2b3c88c1373011c05265e23cba43c24aab358d28ef01be8b`. The catalog printed title, organization cell, category, and `published_on` are printed strings. The August packet is a lead. The YouTube title and Description section were read from `captures/youtube.md`. The same file also contains a YouTube auto-caption Transcript section. That caption track is not the storage transcript and was not used as the recording. Speaker social URLs printed in the description were not opened. Packet URLs were not opened. Tavily MCP `tavily_search` returned HTTP 432 on the query `Preetika Bhateja Daniel Bump YouTube Ads AI Engineer World's Fair`. `tvly` was not on PATH. Catalog `published_on` is `2026-07-24`. YouTube `Uploaded at` is `2026-07-24`. Storage `created_at` `2026-08-22T20:33:47.438Z` is not a publication date. `date_basis` is `catalog_published`.

The recording does not say the speakers' names in the opening. One speaker later hands off with the heard name Daniel. The close says Daniel made a ground-truth point earlier. A moderator at the end says Daniel and Pratika. The catalog title prints Preetika Bhateja and Daniel Bump, YouTube Ads. The catalog organization cell prints Google. The YouTube title prints the same catalog names. The YouTube description prints Chris Souza — Google, Preetika Bhateja — Product Manager, Google/YouTube, and Daniel Bump — Engineer, Google. Those printed strings were not equated to the heard strings. Heard Pratika was not equated to printed Preetika Bhateja. Heard Daniel was not equated to printed Daniel Bump. The recording does not say Chris Souza. The recording says YouTube ads and the YouTube ads team. It does not say Google. Heard YouTube ads was not rewritten as the catalog cell Google.

## Why it matters

The recording is a production account of evals for YouTube ads work on image and video models. Building an agent is described as hard, and making it reliable in production is harder. Generative outputs are not deterministic, so one run can succeed and another can fail. The speakers treat evals as a way to define what good looks like, prove the value of a change, and run ablations. They also show that a categorical pass rate can miss a guardrail failure that the agent trace still records. The catalog names Preetika Bhateja, Daniel Bump, YouTube Ads, and Google. Those printed strings were not equated to the heard names.

## Contextualized summary

The catalog title prints `How Evals and Prompts Shape Agent Behavior — Preetika Bhateja & Daniel Bump, YouTube Ads`. The catalog organization cell prints `Google`. The catalog category prints `Evaluation, Testing & Benchmarking`. The catalog `published_on` value is `2026-07-24`. Those are printed strings. The YouTube title matches that catalog title. The YouTube description says getting an agent to behave is a loop of prompts, evals, iteration, and feedback. It says the Google team built a seed-asset agent that turns messy advertising creatives into clean, reusable assets for downstream generative AI tools. It prints Chris Souza as Google, working on that seed-asset agent and its evaluation workflow; Preetika Bhateja as Product Manager, Google/YouTube, working on ads, evaluations, agents, and LLM-as-judge systems; and Daniel Bump as Engineer, Google, focused on image and video generation and computer vision. The recording does not say those titles, seed-asset, Google, Google/YouTube, LLM-as-judge as a closed spelling, or the surnames Bhateja and Bump. The August packet prints the catalog spellings, Google, Google Ads, Asset Studio, Imagen 4, and homepage URLs. The packet URLs were not opened.

The opening says the talk is about eval, that they are in the eval track, and that they will cover what worked while building eval, especially for YouTube ads. They say they work on the YouTube ads team as part of the, and the sentence does not finish a parent name. They say they do image and video models for YouTube ads.

Building an agent is hard, laborious, and slow. Reliability in production is harder. Eval is described as a handy way to manage how the agent will react when launched to end users.

The first foundation step is a focused set of LLM friendly tools. Those tools should be optimized before larger agent evals. After the tools, an independent critique agent with a remediation loop can add self-correction where the base tool set has limits. After that base structure, an eval is a way to prove the value of changes and to run ablation experiments. Eval is called an essential tool for climbing the quality ladder, after a good foundation.

Reliability is a function of the capabilities of the agent, the guard rails, and the evals. Generative AI outputs are not exactly deterministic. For some use cases they need to measure at scale. Eval defines what good looks like. Evals that scale need to be strict and measurable.

Early on, vibing can be useful. Vibing here means doing things that are not scalable yet: an intuition-based look at capabilities and outputs. At that stage the issues are easier to see, iteration is faster, prompt tweaks can have large gains, and a radical architecture change is still possible. The eval is not yet hindering that work. Those learnings help later when building the more comprehensive EVO. A chart is described: jumping to scaled raiders too early can cause very big ups and downs while iterating and calibrating the eval during radical model change.

Start early and start small. A massive golden set is not required on day one. Start with a few core tasks, then add detail. Test the negatives: checking that the model did not do something bad is as important as checking that it did the task. Writing the evals can be a small point; humans arguing over the rubric is a large task.

After the core team, heard as PM and GX, more teams come in, with a bigger golden set. Then scale raiders and LLM raiders. Heard wipe code, then a correction: not wipe code, but why eval at the start.

Working with scale raiders: give a clear rubric with clear examples. Early edge cases bring questions back to the team, and the team itself can disagree on pass or fail. Human human agreement inside the team should be strong. Collect explanations from the raider, not only pass or fail, for single side evals and sideby-side eval. Their case was multi output: accuracy, brand safety, and whether the ads were what they expected. That is described as almost a multi-turn eval system. Mixed results across those dimensions make explanations useful, and that input can train the agent better.

For LLM raiders, auto raiders, and LMS judges: monitor disagreements, or in some teams agreements, with a sample pipeline comparing a human raider or expert to an LLM. Go beyond pass and fail by looking at agent traces. Spot-check the reasoning behind a final pass. Give a golden set that is expansive, covers a broad range of use cases, and has high human human agreement. The ground-truth point is attributed to Daniel.

A trace example: the agent was told, for legal reasons, that disclaimers can never be removed. Edge cases still removed a disclaimer after the agent detected it. A categorical pass rate did not surface that. The trace showed detection and then removal. The sample is a public parks ad. The recording names the ad line and a bottom-right disclaimer. Those heard strings stay as the recording's example, not as a packet rewrite.

Agents will not generalize well depending on training data. Keep a broader edge-case set. Keep a test set, use it sparingly, and refresh it with prod data. Then the handoff is Daniel.

Hill climbing after human eval: if the bar is not met, review the eval set, find precision and recall, iterate on the eval or the rating guide, or adjust the model, the agent, or its tooling. Once a good eval is defined, that loop supports quality hill climbing and ablations.

Launch readiness: understand regressions so acceptable trade-offs can be separated from critical failures. Focus on patterns rather than isolated runs. Hyperfixating on one failing example and changing the prompt from that run is a trap in a non-deterministic system. The golden set should have multiple examples of a pattern. Look at how often the pattern fails. Invest in online evals so the data matches the real world.

Recap: a good eval system is representative of what the product should be great at, and that differs between MVP and production rollout. Keep it evolving with online eval, test sets refreshed with production data, and sampling pipelines. Golden sets evolve with the use cases. Train scale raiders and cross-functional teams. Six months ago their teams were still figuring out how to do this. Raider templates and rubrics with examples reduce unknowns. Choose launch metrics early. Launch readiness includes iterations, an AB diff or ablation, and a look at where regression happens. Get clarity early on the gatekeeping rule and launch criteria: a precision recall number, or another metric if the work is a model eval.

An audience question asks whether all eval judgments are human or also LLM as a judge, and what the calibration process is. The answer is not all; it depends on the use case; they cannot go into benchmarking details; disagreement rates and sampling pipelines still hold. The moderator then says Daniel and Pratika.

The recording names no paper, no arXiv id, no GitHub owner, no named image or video model, no Asset Studio, no Imagen, no Google Ads, and no public URL.

## Transcript-only summary

The opening does not say the speakers' names. The talk is about eval, in the eval track, especially for YouTube ads. They work on the YouTube ads team and do image and video models for YouTube ads. The parent-name clause is unfinished.

Agent foundation comes first: LLM friendly tools, then an independent critique agent with a remediation loop, then evals for proving changes and running ablations. Reliability is capabilities, guard rails, and evals. Generative outputs are not deterministic. Eval defines what good looks like and needs to be strict and measurable.

Early vibing is an intuition-based, non-scalable look at outputs. Prompt tweaks and radical architecture changes are easier then. Jumping to scaled raiders too early can cause large ups and downs. Start small with core tasks and negative tests. Humans arguing over the rubric is the large task.

After a core team heard as PM and GX, more teams, a bigger golden set, scale raiders, and LLM raiders. Scale raiders need a clear rubric and examples. Human human agreement should be strong. Collect explanations. Their ads case was multi output, including accuracy and brand safety, almost a multi-turn eval.

LLM raiders, auto raiders, and LMS judges need disagreement or agreement monitoring against a human or expert, trace inspection beyond pass and fail, and spot checks of reasoning. The golden set should be expansive with high human human agreement. Daniel is named for that ground-truth point.

A public parks ad example shows a disclaimer removed after the agent detected it, despite a no-remove instruction. A categorical pass rate missed it. Agents may not generalize. Keep an edge-case set and a test set refreshed with prod data. Daniel is the handoff name.

Hill climbing uses human eval, precision and recall, eval or rating-guide changes, and model or tooling changes. Launch readiness needs regression understanding, pattern-level golden-set coverage, and online evals. Recap items are product-representative evals, evolving golden sets, raider training, templates, and an early gatekeeping rule. The audience asks about LLM as a judge. The close names Daniel and Pratika.

The recording does not say Preetika Bhateja, Daniel Bump, Chris Souza, Google, Google/YouTube, seed-asset, Asset Studio, Imagen 4, Google Ads, a paper, a repository, or a named image or video model.

## Corrections against the August summary

The August packet is a lead. Where it prints a spelling, a title, a URL, or a figure the recording does not use, the strings stay separate. No packet page was opened. Tavily returned HTTP 432.

- The recording does not say the speakers' names in the opening. It later says Daniel, and the close says Daniel and Pratika. The catalog title, the YouTube title, and the August summary print Preetika Bhateja and Daniel Bump. Those strings were not equated. Heard Pratika was not equated to printed Preetika. Heard Daniel was not equated to printed Daniel Bump.
- The YouTube description and the August packet print Chris Souza. The catalog title does not. The recording does not say Chris Souza. The packet treats three speakers as confirmed. The recording names two heard given names at the close.
- The recording says YouTube ads and the YouTube ads team. It does not say Google. The catalog organization cell prints Google. The YouTube description prints Google and Google/YouTube. The packet treats Google as the parent company. YouTube Ads is the division this talk is about. DeepMind is not Google. The parent name is not a substitute for YouTube Ads.
- The YouTube description and the August summary print seed-asset agent. The recording does not say seed-asset. It says image and video models for YouTube ads.
- The August organizations file prints Google Ads, Asset Studio, Imagen 4, gTech, Video Intelligence API, and ABCDs. The recording does not say those names. Packet URLs were not opened.
- The August summary writes scale raters, LLM-as-judge, and evals. The recording says scaled raiders, scale raiders, LLM raiders, auto raiders, LMS judges, EVO, and eval. The audience question says LLM as a judge. Those hearings were kept.
- The August summary writes a shorter disclaimer string. The recording's public-parks example has its own heard ad line and disclaimer. Those strings were not rewritten from the packet.
- The August technologies file names LLM-as-Judge, Critique Agent with Remediation Loop, Agent Trace Inspection, and Golden Set Construction as technology families, with Arize, LangChain, MLflow, and a GroundEval paper. The recording describes critique, traces, golden sets, and LLM raiders. It does not name those vendors or that paper. Packet URLs were not opened.
- The August packet says Product Manager at YouTube since Oct 2021 and Software Engineer in AI Video Gen since June 2021. The recording does not say those titles or dates. The YouTube description prints Product Manager, Google/YouTube and Engineer, Google.
- The August temporal note says the talk was presented on July 1, 2026, Day 3, and published July 24-25. Catalog `published_on` is `2026-07-24`. YouTube `Uploaded at` is `2026-07-24`. Storage `created_at` is not a publication date. The recording does not say July 1 or Day 3.
- The August summary's capabilities, guardrails, evals, vibing, golden set, precision and recall, hill climbing, online evals, and launch gatekeeping match topics the recording covers, with the heard spellings kept.
- The recording says PM and GX. The packet writes Product Manager and Engineer. Heard GX was not rewritten as engineer.
- The recording says wipe code, then corrects toward why eval. The packet does not keep that hearing.
- The recording names no model vendor. The packet's Imagen 4 claim was not used as a recording fact.

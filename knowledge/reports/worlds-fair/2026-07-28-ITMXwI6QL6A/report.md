# How Forward Deployed Engineering is done at Ramp

Catalog title: How Forward Deployed Engineering is done at Ramp — Leo Mehr. Video `ITMXwI6QL6A`. Catalog `published_on` is 2026-07-28. `date_basis` is `catalog_published`. Storage `created_at` is 2026-08-21T02:59:11.900Z and is not a publication date. Status stays `draft`.

The question is what the recording, the YouTube page, the talk page, Ramp's August 2025 forward-deployed post, and Notion's current agent pages establish about the agent pipeline in this talk. One direction was kept: `agent_architecture_harnesses`. Evaluation, product UX, tool protocols, context systems, and coding agents were dropped because the recording does not give them a separate system.

## Identity

The recording does not say the speaker's own name. He says he is a director of engineering at Ramp. Greg, a CSM, is a different person the recording does name (c1). The YouTube title prints Leo Mehr, with upload and publication dates 2026-07-28 and length 14:04, and the description links `leomehr.com` without linking an ai.engineer URL (c2). The talk page byline prints Leo Mehr and Ramp (c3). The speaker page prints Director of Engineering · Ramp · 2026 (c4). Those printed strings were not equated to the voice.

On 2026-12-18, `leomehr.com` says he is cofounder of Lumos and that he previously was a director of engineering at Ramp (c5). The speaker page adds an August 2026 return to Lumos Labs and a biography the recording does not say (c24). Those pages are later than the catalog date.

## What the group is for

The recording places FDE at Ramp inside the engineering organization. The goal is to help Ramp win upmarket by making the core product and the new agentic features work for the largest enterprise customers. He rejects the picture of the role as the last form of a technical go-to-market job, at least at Ramp (c6). The two principles are always be scoping, and scale with tokens (c10).

He says he joined two and a half years ago, when FDE was two engineers, and that his org today is about 30 engineers, followed by the heard span "across four deployed developer API and our new AI services um business" (c7). A slide caption says they now lead a 30-person organization spanning FDE, Dev API, and AI Services (c8). The essay joins the printed name to the director sentence and says the headcount was not an FDE-only team (c9). The August 5, 2025 Ramp post, byline Leo Mehr, says the team grew from 2 to 16 FDEs and that 7 of the 16 are previous founders (c18). Sixteen and about 30 stay on different dates.

## Scoping stories

The Friday-night SAP S/4HANA request is something he says happens somewhat regularly. Quota pressure is a pattern he says he has seen, not the only reading of that scene, and one question is whether the customer can call Ramp's API (c11). The YouTube description states the scene as a rep who needs an SAP S4 HANA integration to hit quota (c12). The mobile story is two engineers, both platforms, a couple of weeks, then an iOS-only mandate, with no customer name (c13).

## The intake agent

The working system in the recording is an internal Slack channel called FDE requests, opened as a Notion workflow. Greg, a CSM, is the example poster. A first Notion-agent version asked a couple of questions, and reply latency moved from hours or days to seconds. A later iteration has a little penguin and several rounds until it writes a spec. The 20 percent is his "I don't know" (c14). The essay names the screenshot the FDE Intake Agent and calls the 20 percent an informal estimate for that workflow (c15). The YouTube description names Notion as the surface, plus a harness, evals with rubrics and human feedback, and past requests and help articles. It does not name Slack, the penguin, or 20 percent (c16).

The middle of the pipeline is what he calls gnarly. Frontier models, he says, can one-shot medium-size features. Six to twelve months out, the work is the harness, evals, and context, and the role still owns taste and judgment. Without scoping, the factory is a token maxing slop cannon (c17). No rubric, harness repository, or paper was opened (c21).

## Pages that are not the intake agent

The August 2025 post is the earlier operating write-up. It includes always be scoping, Cursor, and Claude Code, and it does not describe this Notion intake agent (c18). The recording does not say Cursor or Claude Code. Notion's customer page says more than 300 Notion Agents and describes other agents, including a Slack-connected Product Q&A Oracle. That count is not FDE headcount and not this intake agent (c19). Notion's Custom Agents help, which the talk page lists under updates since the talk, is a later setup page: Business or Enterprise plan, the Agents sidebar, and an admin Slack connection before a Slack trigger (c20). `https://ramp.com/ai-solutions` was a 404. Context7 has no Notion Agents library id. `github.com/leomehr` has no FDE harness repository (c21).

ZenML restates the talk as Field Development Engineering, about 30 engineers, and about 20 percent, without the speaker's uncertainty (c22).

## Continuity

`match_count` is 1 and `person_match_count` is 0. The catalog's other Ramp row is `-rsTkYgnNzM`, Rahul Sengottuvelu, published 2025-03-19 (c23). That row has no bundle in this repository. Same-day forward-deployed talks at Factory, Varick Agents, and Cognition are different companies. See `intake/continuity.json`.

## Open

No public repository, paper, or eval rubric for the intake agent. Greg has no surname. The heard org span was not resolved into a chart. The printed name and the voice were not equated. The personal site's "previously" is a 2026-12-18 page, not the July 28 talk.

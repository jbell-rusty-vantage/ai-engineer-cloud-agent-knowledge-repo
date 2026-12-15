# Let's integrate AI Agents in Event-Sourced Systems

Video `o6U_2vd967Y`. Catalog `published_on` is 2026-07-30. The YouTube page uses the same date and titles the talk with Divakar Kumar and FlyersSoft (`c1`). The transcript object was stored on 2026-08-16 (`c2`). The recording does not say his name or the company (`c3`). The speaker page's affiliation line is Technical Architect · FlyersSoft · 2026 (`c12`).

## What the recording establishes

Tier one stays a rules engine plus a third-party ML score. Tier two is only the gray zone, the band those scores neither approve nor block (`c4`). That tier fans one event out to a risk analyzer and a behavior analyzer. Their tools read fraud history, device trust, business rules being moved into tools, and two unnamed behavior plugins (`c5`). A metric verdict produced false positives, so a third agent emits the decision as an event. No page gives a measured drop in those false positives (`c6`). Agent memory for this path is short-term and in memory, under a stated transaction SLA of 500 milliseconds (`c7`).

The store he names is Cosmos DB. Commands are appended as business facts, and a change feed he also calls CDC feeds timeline, customer, and fraud-indicator read models (`c8`). Transaction, account, device, and payment stay separate contexts. A saga-style orchestrator and an unnamed broker carry events, and a worker builds the semantic layer the tools read (`c9`). The synthetic demo does not finish the third-agent verdict. He ties the stall to a serverless-mode database (`c10`). The laptop decline of about $3,500 is his own purchase (`c23`).

## Where the public pages disagree

The YouTube description names a risk analyzer, a second verdict agent, and a third, and it calls the architecture runnable serverless (`c11`). The recording and the talk page name a behavior analyzer, and they limit serverless to the stalled demo (`c5`, `c10`). The talk page does not name Semantic Kernel, Durable Functions, or a fraud repository. Its TypeScript projection is teaching text (`c17`).

The GitHub header and the speaker page say FlyersSoft. The same profile's README still says he works at H&M (`c13`). The company homepage is a software shop with ISO 27001 and ECOVADIS badges, and it does not describe this fraud flow (`c14`).

## What is a different artifact

`Cloud-Jas/DurableMultiAgents` is a Contoso travel demo, commit `038349f97b20605286602119ebf8cdf93ee2901a` on 2025-03-26, using Durable Functions, Semantic Kernel, and `azd up` (`c16`). The speaker page does not list it (`c15`). It is not the fraud proof of concept (`c22`). DDD Europe's Antwerp session and Cosmos DB Conf video `2x4Gv4GX3Ao` are other appearances (`c18`, `c19`). Microsoft's change-feed page, updated 2026-05-18, states per-partition order, exactly-once feed items, and at-least-once processor delivery. The recording does not (`c20`). The linked event-sourcing sample is a shopping cart dated 2026-07-06 (`c21`).

No opened page names the fraud framework, the broker, the model, the plugins, or the ML vendor (`c22`). There is no earlier World's Fair bundle for this speaker.

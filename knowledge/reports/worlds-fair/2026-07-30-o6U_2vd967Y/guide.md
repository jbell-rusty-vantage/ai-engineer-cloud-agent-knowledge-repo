# Guide — Let's integrate AI Agents in Event-Sourced Systems

Video `o6U_2vd967Y`. Divakar Kumar is the name on the speaker page and the YouTube title (`c1`, `c12`). The recording does not say it (`c3`). Catalog publication 2026-07-30 is not storage time (`c2`). Application domain on the talk is payments fraud. That domain is not a separate research team. There is no earlier World's Fair bundle for this speaker or for FlyersSoft.

## Prerequisites

- Keep the recording, the YouTube description, and the talk-page essay apart (`c5`, `c11`, `c17`).
- The 2026 speaker page says Technical Architect at FlyersSoft. The GitHub README still says H&M (`c12`, `c13`).
- Cosmos DB is the store the recording names. Azure, Semantic Kernel, and Durable Functions are not in the recording (`c3`, `c8`).
- Change-feed order and delivery come from the product page, not from the talk (`c20`).

## Agent architecture and harnesses

### Entity

The conference affiliation is Technical Architect · FlyersSoft · 2026, with Microsoft MVP in AI and Microsoft Certified Trainer on the same page (`c12`). The homepage describes a software company and does not describe this fraud system (`c14`). The third-party model vendor, the broker, and the two behavior plugins have no names (`c22`).

### Industry

The offer in the recording is a second decision tier on a payments flow the team already runs (`c4`). No customer is named. The laptop story is his purchase (`c23`). The company page's ISO 27001 and ECOVADIS badges are not evidence about this flow (`c14`).

### Technical research

Strategy: tier one keeps rules and the ML score. Tier two takes only the gray zone (`c4`). The fan-out is a risk analyzer and a behavior analyzer (`c5`). The framework for that fraud path is unnamed (`c22`). The tools are methods over the projection: fraud history, device trust, migrated business rules, and two unnamed plugins (`c5`).

A metric verdict reproduced false positives, so a third agent writes the event. There is no measured rate (`c6`). Memory is short-term and in memory because he states a sub-500-millisecond transaction SLA. That line is a target (`c7`). A loop needs a cutoff. He does not give the cutoff's value (`c7`).

### Setup

There is no fraud repository to clone (`c22`). Do not install `Cloud-Jas/DurableMultiAgents` as this demo (`c16`).

### The public travel repository

The same GitHub author ships a Contoso travel app at commit `038349f97b20605286602119ebf8cdf93ee2901a` (2025-03-26). The README uses Azure Durable Functions and Semantic Kernel, lists fan-out/fan-in, and deploys with `azd up` (`c16`, `sn3`). The speaker page does not list that repo (`c15`). Context7's Azure Developer CLI id is `/azure/azure-dev` on `main`, with no released version in the search result. The fraud recording does not name `azd`.

### Failure modes

- Calling the YouTube description's "second verdict agent" the behavior analyzer (`c11`, `c5`).
- Treating "runnable serverless" in the description as the architecture, when the recording uses serverless for the database that stalls the demo (`c11`, `c10`).
- Reading the event store as the agent's long-term memory. He keeps agent memory short-term and in memory (`c7`, `c8`).
- Quoting the essay's TypeScript projection as his code (`c17`).

## Orchestration and durable execution

### Strategy

An orchestrator he compares to a saga sits on the path the business already had, and now also holds the agent tier (`c9`). The verdict returns as an event so payment and transaction can continue (`c6`, `c9`).

### Framework

The recording names Cosmos DB as the event store and a change feed, which he also calls CDC (`c8`). The message broker has no product name (`c9`, `c22`). Durable Functions are the travel repo's runtime, not a sentence in this recording (`c3`, `c16`).

### Tools and the projection

Transaction, account, device, and payment do not share internal models. A worker turns broker messages and change-feed updates into one semantic layer, also called a materialized view (`c9`). Read models he names are timelines, customer information, and a fraud-indicator view (`c8`). He also says a relational store can feed that layer (`c9`).

### Configuration from the product page

These sentences are on the change-feed article updated 2026-05-18. They are not in the recording (`c20`, `sn1`, `sn2`).

- Order follows modification time inside one partition key. There is no order guarantee across partition keys.
- Each change appears exactly once in the feed, and the client checkpoints. The change feed processor adds at-least-once delivery.

The shopping-cart sample dated 2026-07-06 is Microsoft's sample. It is not this fraud system (`c21`).

### The demo

The synthetic run shows events moving through the contexts and then slows on tier-one ML. The third-agent event is described and not shown (`c10`).

## Course-platform notes

Teach the tier split, the fan-out, and the difference between the event log and short-term agent memory (`c4`, `c7`, `c8`). Ask which sentence is the recording, which is the YouTube description, and which is the change-feed article (`c11`, `c20`). Do not assign the travel repo as the lab for the fraud talk (`c16`, `c22`).

## Market-research notes

The actors on the opened pages are Divakar Kumar and FlyersSoft, with the H&M README left in conflict (`c12`, `c13`). The offer is a described gray-zone tier, not a named product (`c4`, `c22`). Other public appearances are the DDD Europe abstract and Cosmos Conf video `2x4Gv4GX3Ao` (`c18`, `c19`). No price, headcount, or customer logo was opened for this system (`c14`, `c23`).

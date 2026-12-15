# Intake — Let's integrate AI Agents in Event-Sourced Systems

Video `o6U_2vd967Y`. Catalog title: Let's integrate AI Agents in Event-Sourced Systems — Divakar Kumar, FlyersSoft. Catalog organization: Flyers Soft Private Limited. Catalog category: Agent Architecture & Harnesses. Catalog `published_on` is 2026-07-30. Storage `created_at` is 2026-08-16T23:00:03.738Z. `date_basis` is `catalog_published`. The local transcript is `ai-engineer-transcripts/ai-dot-engineer/o6U_2vd967Y.txt` (19225 bytes, sha256 `b488993dbf564afc59aca187c874fec70f5432f7af9719b9cc3b2c7d8f7e1320`).

Tavily, `tvly`, and the HTTPS search API returned HTTP 432. No search URL was used as evidence. After that, Firecrawl and GitHub opened the speaker page, the talk page, the YouTube page, the GitHub profile, the company homepage, `Cloud-Jas/DurableMultiAgents`, the DDD Europe session, the Cosmos DB change-feed article, the shopping-cart sample, and the Cosmos DB Conf agenda.

## Why it matters

The recording treats agents as a second decision tier for real-time fraud, aimed at the band where a rules engine and a later ML score both refuse to commit. The event log, a change feed into read models, and a projection across bounded contexts are what that tier reads. A fan-out to two analyzers and a third verdict step is how a conclusion gets back onto a saga, inside a transaction budget he puts under 500 milliseconds. The on-stage synthetic proof of concept stalls before that verdict.

## Contextualized summary

The YouTube page and the speaker page name Divakar Kumar. The affiliation line is Technical Architect · FlyersSoft · 2026. The recording does not say the name or the company. The GitHub profile header says FlyersSoft. The profile README still says H&M. The homepage does not describe this fraud system.

The talk page agrees with the recording on the risk analyzer, the behavior analyzer, the third agent, Cosmos DB, the four contexts including payment, the sub-500-millisecond target, and the unfinished demo. The YouTube description names a different trio and calls the architecture runnable serverless. The talk page does not name Semantic Kernel or Durable Functions for this fraud system. `Cloud-Jas/DurableMultiAgents` is a Contoso travel demo by the same GitHub author, committed 2025-03-26, and it is not the on-stage proof of concept.

DDD Europe's Antwerp session and Cosmos DB Conf video `2x4Gv4GX3Ao` are other appearances. Continuity `match_count` is 0.

## Transcript-only summary

The speaker says this is the last day of the conference and frames the hour as adding agents to systems a business already paid for, including event-sourced and event-driven ones. The domain is real-time fraud detection.

He tells a personal story from about a month earlier: a laptop purchase of about $3,500 was declined twice, customer service called, and the representative could not say why. He calls that unexplained band a gray zone. A rules engine from about five years earlier became hard to keep current. An unnamed third party then trained a model that returned a risk score. Scores under a threshold were approved, scores over a threshold were blocked, and a remaining set stayed unresolved. Tier one keeps those systems. Tier two is the gray zone only.

Four bounded contexts do not share data directly: transaction, account, device, and payment. An orchestrator he compares to a saga now also contains the agent tier. A message broker is unnamed. Cosmos DB is the event store. Commands are appended. A change feed, which he also calls CDC, feeds read models for timelines, customer information, and fraud indicators. Other teams need not use event sourcing. A worker builds a semantic layer, also called a materialized view. He says a relational or a NoSQL store can feed it.

An agent is a language model, tools, and memory. The model may be small or open source. He names neither. Memory is short-term and in memory because the transaction SLA is under 500 milliseconds. A metric cutoff is required so the loop cannot run without a bound. He does not give the cutoff.

Tier two fans the event to a risk analyzer and a behavior analyzer. Risk tools cover fraud histories, device trust, and business rules being migrated. Behavior analysis uses two plugins. A metric verdict produced false positives, so a third agent emits an event to the broker. The saga continues into payment and back to transaction.

The synthetic proof of concept populates events and then slows. He says the database is in serverless mode. The third-agent decision does not finish on stage. He offers questions offline or on LinkedIn and does not give a profile URL. The recording does not say his name or a company name.

## Corrections against the August packet

The August packet is a lead.

### Packet claims the recording does not support

- The packet names Divakar Kumar and FlyersSoft inside the transcript summary. The recording does not.
- The packet gives him Technical Architect, Microsoft MVP, a founder, a CIN, and a Chennai headquarters. The recording says none of that. The speaker page does say Technical Architect, FlyersSoft, Microsoft MVP, and Microsoft Certified Trainer. The homepage that was opened does not show the CIN or the founder.
- The packet assigns the fraud implementation to Azure Durable Functions, Semantic Kernel, and `Cloud-Jas/DurableMultiAgents`. The recording and the talk page do not. The repository exists, and it is a Contoso travel demo.
- The packet says the same material was presented at DDD Europe 2026 and FABCON 2026. The DDD Europe page is a different session title and a different abstract. FABCON was not opened. Cosmos DB Conf 2026 lists a different YouTube id.
- The packet's "serverless" line is about the event store. In the recording, serverless is the database that stalls the demo.
- The packet says the proof of concept runs end to end. In the recording it does not finish.

### Packet claims a later page does support

- The speaker page and the YouTube title use Divakar Kumar and FlyersSoft.
- Cosmos DB is the event store in the recording, and the change-feed article is the product page the talk page links.
- The travel repository's README names Durable Functions, Semantic Kernel, fan-out/fan-in, and `azd up`, and its copyright line links Divakar Kumar. That is support for the repository, not for the fraud runtime.

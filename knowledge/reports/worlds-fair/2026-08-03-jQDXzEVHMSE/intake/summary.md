# Intake — Building Turbopuffer

Video `jQDXzEVHMSE`. Catalog published 2026-08-03. Storage `created_at` is 2026-08-15T03:59:22.293Z and is not a publication date. The YouTube page shows the same title, channel AI Engineer, and uploaded date 2026-08-03. Its published-at field was empty on the capture.

## Why it matters

Simon Eskildsen describes a search engine whose first version kept vectors in object-storage files and whose economics came from hardware napkin math, then names Cursor as the first customer. The current architecture page describes a later system: Rust query nodes, an NVMe cache, a write-ahead log, and a centroid index it calls SPFresh. Those two descriptions are not the same snapshot.

## Contextualized summary

Gergely Orosz interviews Simon Eskildsen, co-founder and CEO of turbopuffer. Simon traces self-taught programming into a Shopify job that started in 2013, while he was still in high school, and an exit in 2021. He describes the napkin-math table he kept on GitHub, a MySQL fsync question he chased with BPF traces, and three reasons he started the database: a bad experience with an unnamed search product at Shopify, that table of hardware numbers, and angel-engineering work at Readwise after ChatGPT, when small context windows forced a retrieval step that did not fit the company's infrastructure budget.

He says the 2023 prototype clustered vectors into files, kept a centroid file, searched by downloading the closest clusters, and put an nginx cache in front of S3 because he had not written his own cache. He says he shipped that on one server in October 2023, posted a price of one dollar per million vectors against a prior ballpark of about one hundred dollars, and that Cursor was the first customer. He says he and Justine cut that bill by 95 percent and had promised about four thousand dollars a month. The rest of the conversation is CPU scarcity, a Jensen Huang meeting, how he thought about a seven-hundred-thousand-dollar raise, and remote culture.

The company about page, the architecture page, the pricing page, and the SPFresh paper were opened after the recording. They describe the company and the index as documented on 2026-12-11. They are not a transcript of the talk.

## Transcript-only summary

The recording is a fireside interview. It covers Simon's path into Shopify, napkin math, the Readwise cost mismatch, a summer-2023 object-storage prototype, an October 2023 release, Cursor as the first customer, CPUs and machine types, and a short account of raising seven hundred thousand dollars. It does not name SPFresh, LIRE, BM25, a WAL, NVMe, or Toxiproxy. It does not state a current headcount, ARR, or an acquisition.

## Corrections against the August packet

The August `01-summary`, `03-organizations`, and `04-technologies` files are leads. They are not evidence.

- The recording does not say Toxiproxy. A phrase that sounds like a single box or "Tox" instance is the server the prototype ran on. Shopify/toxiproxy was not used.
- The recording does not say SPFresh. The architecture page does, and it links the SOSP '23 paper. That page is later documentation.
- The recording's price sentence is one dollar per million vectors at launch, and a guess of about one hundred dollars before that. The pricing page captured for this bundle bills logical bytes and plan minimums. It does not restate one dollar per million vectors.
- Headcount, a one-trillion-document figure, write and query rates, and investor names on the about page are that page's sentences. The recording does not say them, except the raise story and the name he pronounces as Locky.
- Cursor's later ownership is not in the recording and was not opened. The case study stops at what he says about the first customer.
- The YouTube page links a schedule slot whose id contains `2026_06_30`. That page was not opened. The catalog publication date stays 2026-08-03. No recording-day calendar date was established.

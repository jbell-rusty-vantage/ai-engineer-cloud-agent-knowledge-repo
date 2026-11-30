# Source attribution and evidence assertions

Every factual sentence in a report is backed by a claim record and a source record. The bundle is the research record while Mission Control ingestion is offline.

## Assertion values

| Assertion | Meaning |
| --- | --- |
| `asserted` | A captured primary source, or a documentation source for a docs claim, states the fact at a cited locator. |
| `provisional` | A source supports the statement and the support is incomplete: secondary coverage, a single vendor claim, a partial page, or a figure whose definition was not on the page. |
| `contested` | Cited sources disagree. The claim records each source id and the report states the disagreement. |
| `insufficient` | The question was investigated and the available sources do not support a finding. The statement stays in open questions. |

Search scores, snippets, and model memory do not raise an assertion. Context7 supports claims about documented library behavior. It does not, by itself, support a claim about a lab's revenue or a conference talk.

## Source record

Each line of `sources.jsonl` is one JSON object:

| Field | Required | Role |
| --- | --- | --- |
| `source_id` | yes | `s1`, `s2`, … stable inside the bundle |
| `title` | yes | Title of the page, paper, or object |
| `publisher` | yes | Lab, vendor, conference, or bucket owner |
| `url` | when public | Canonical URL |
| `storage` | when private | `{ "project", "bucket", "object" }` |
| `tier` | yes | `primary`, `secondary`, or `docs` |
| `publication_date` | when known | Date the source was published, `YYYY-MM-DD` |
| `event_date` | when distinct | Date the event happened, if the source reports a different one |
| `retrieved_at` | yes | ISO-8601 time the agent retrieved it |
| `tool` | yes | `tavily`, `firecrawl`, `context7`, `supabase-storage`, `github`, or `direct` |
| `locator` | yes | Heading, section, quote span, or object path a reviewer can re-open |
| `sha256` | when bytes were saved | Hash of the captured bytes. Omit when the bytes were not stored |

A private transcript uses `storage` and a locator. The transcript text stays in the bucket.

## Claim record

Each line of `claims.jsonl` is one JSON object:

| Field | Required | Role |
| --- | --- | --- |
| `claim_id` | yes | `c1`, `c2`, … |
| `statement` | yes | One factual sentence |
| `assertion` | yes | One of the four values above |
| `source_ids` | yes | Sources that were read for this claim |
| `locator` | yes | Where in those sources the support sits |
| `publication_date` | when known | Publication date of the supporting source |
| `event_date` | when distinct | Event date, kept separate from publication |
| `retrieved_at` | yes | Retrieval time for the supporting read |

`report.md` refers to claim ids in the findings. A finding without a claim id is not part of the delivered research.

## Dates

Keep four times distinct when they differ: event time, source publication time, observation time for a metric, and retrieval time. The manifest `retrieved_at` is the run time. It is not a publication date.

## Public repository

This repository is public. Bundles may contain URLs, locators, short quotations needed to anchor a claim, and private-object pointers. They omit credentials, raw transcripts, and full copies of private bucket objects.

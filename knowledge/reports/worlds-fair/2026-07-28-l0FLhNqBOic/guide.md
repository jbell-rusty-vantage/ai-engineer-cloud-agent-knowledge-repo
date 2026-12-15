# Guide: AI tools for Forward Deployed Engineering

Video `l0FLhNqBOic`. Catalog title: AI tools for Forward Deployed Engineering — Vasuman Moza, Varick Agents. Catalog published date 2026-07-28 (`c2`). Storage object `ai-engineer-transcripts/ai-dot-engineer/l0FLhNqBOic.txt` was created 2026-08-21T02:58:46.471Z. That time is not a publication date. Audiences are course-platform and market-research. Status stays `draft`.

Earlier World's Fair talk `wpOA-UXynoM` is Factory, a different company and a different speaker (`c28`). This guide does not repeat that bundle.

## Prerequisites

- Treat the private transcript as the recording. Treat the YouTube description, the talk-page essay, the speaker page, and the 2026-12-15 job posting as separate pages.
- Heard spellings stay heard. Printed spellings stay printed.
- There is no setup command for Varick OS. The SQL block below is the talk page's illustration (`c16`).

## Entity

The first speaker says his name is Varick and that he is the CEO of Varick Agents (`c1`). Later in the same recording the company is also said as Verkada, Verity, Verek, and Verica. JD addresses him as Voss and as Vass. The handback says Petey (`c8`).

The YouTube title and the Drive catalog print Vasuman Moza (`c2`). The speaker page prints Vasuman "Vas" Moza, Founder & CEO, Varick Agents, 2026 (`c3`). The X profile prints vas, @vasuman, CEO @varickagents, previously AI at Meta (`c4`). The LinkedIn URL in the YouTube description was opened and the capture names Fremont Debate Academy without the string Varick Agents, so that URL does not settle the heard name (`c5`). None of these pages is a basis for rewriting the recording's self-introduction.

The first speaker introduces JD Pruitt as head of engineering. JD does not say that name. JD says he leads the platform team (`c6`). The talk-page essay uses head of engineering JD and prints Vasuman Moza as the author (`c7`).

The organization page says the company was founded in 2025, is in San Francisco, and is led by Vas Moza (`c9`). The recording does not say those facts. The division this talk is about is the company the first speaker calls Varick Agents. JD's platform team is a team he names inside that company, not a parent-company division.

## Industry

The recording's commercial claim is that execution of end-to-end tasks is no longer the constraint, and that the remaining constraint is how far a team can go into one customer's operations without hiring in proportion (`c10`). He illustrates the exception path with Sarah in AP and Chris taking four days on a purchase order and an invoice. He does not name the company.

He says one quote from clients was five million dollars and five years to migrate to NetSuite, and that a pitch which requires leaving NetSuite will be refused. The talk page repeats NetSuite. The YouTube description uses the same amounts for a migration to SAP (`c11`). No opened page names that customer. The homepage's Halden Group panel is labeled illustrative sample data (`c27`).

He states 5 to 10 percent ROI for a narrow point solution and 25 percent, 50 percent, and 75 percent for department-wide work, with no definition and no customer (`c22`). He cites an MIT review for 95 percent of generative AI pilots failing to reach production, and a separate 87 percent statistic that he does not assign to that review. The first four pages of the July 2025 MIT NANDA report *The GenAI Divide: State of AI in Business 2025* say 95 percent of organizations are getting zero return, and that 5 percent of enterprise-grade custom or vendor-sold systems reached production. Those pages do not contain his pilot sentence or 87 percent (`c21`).

The 2026-12-15 Ashby posting describes production metrics, a team background, and systems including ServiceNow, Workday, and Oracle. Those sentences are the posting. They are not the recording (`c24`).

## Technical research

### Agent architecture and harnesses

Strategy, as the recording states it: embed people with one department, map the failure path, redesign the steps so some stay human, and refuse a migration off the system of record (`c10`).

Framework: an internal FD agent JD calls the Codex for their FDEs. Stage one is an engagement assistant over notes, documents, and slides, including whether two spellings are the same person. Stage two sits in the platform beside Claude or Codex and flags a missed edge case while the engineer builds the workflow. Stage three would take a client email, such as a change to where a QC report goes, and ship the workflow change without the FDE. He says that stage is still in development (`c12`). The YouTube description's autonomous sentence is the conflict (`c13`).

Tools: a dependency graph. JD says the booths were selling graph databases, that Postgres is enough, and that the choice does not matter (`c14`). The YouTube description narrows that to Postgres (`c15`). The talk page agrees the storage engine is secondary and then prints this SQL as a teaching illustration of "C waits until A and B have approved." The page says the table names are not Varick's schema (`c16`).

```sql
WITH dependencies(task, prerequisite) AS (
  VALUES ('C', 'A'), ('C', 'B')
), approvals(person, approved) AS (
  VALUES ('A', true), ('B', false)
)
SELECT NOT EXISTS (
  SELECT 1
  FROM dependencies AS d
  LEFT JOIN approvals AS a
    ON a.person = d.prerequisite
  WHERE d.task = 'C'
    AND a.approved IS DISTINCT FROM true
) AS c_can_proceed;
```

He also says the workflows are remarkably linear and contain many cycles, and later that a tool should find DAG violations (`c14`, `c19`). The talk page notes that those two descriptions are not yet one rule. No package implements either sentence (`c20`).

The platform team is the division JD names. No opened page is that team's strategy document or tool repository. The one GitHub repository opened for this name is a third-party profile (`c23`).

### Post-training

JD splits training in two. Given the right context, Claude's long analyses are too verbose and do not know which detail the client cares about. They post-train open-source models. He says he is a fan of Kimiko 26 and that other open-source models would do fine (`c17`). Then they put that model in an RL environment whose tools traverse the graph: same-person checks, and redundant cycles or DAG violations (`c19`).

The talk-page essay says this heard model is consistent with Kimi K2.6 and links the Hugging Face card. The card retrieved on 2026-12-15 is Moonshot AI's model: open-source, native multimodal, agentic, open-graph text of 1T parameters, Modified MIT for the code and the weights, and evaluation prompts shared with the Kimi K2.5 technical report at arXiv 2602.02276. The card does not print Kimiko. The capture has no release date, so this page does not establish that K2.6 existed on 2026-07-28 (`c18`). The slide caption on the talk page adds supervised fine-tuning and retrieval evaluations. The recording does not say supervised fine-tuning, and the essay says there is no reward specification (`c19`).

No Varick training repository, model card, or paper was found (`c20`). The Kimi card is not their trainer. The Hugging Face "fine-tune with HF Jobs" prompt on that card is Hugging Face boilerplate, not a Varick recipe, and it is not copied here.

### Platform

The recording names Varick OS as the place they spin agents up, monitor them, and keep a governance and eval suite, while the agents stay on Salesforce, NetSuite, Dynamics, or SAP (`c10`). The speaker page says the same platform sits above NetSuite, Microsoft Dynamics, SAP, and Salesforce (`c25`). The recording does not say Microsoft.

The Ashby posting, retrieved 2026-12-15, is the page that describes the runtime in operational language: long-running workflows against an ERP or CRM, retrieval and context, evals and tracing, a provider-agnostic model layer, and deployment tooling. It also says this particular role does not involve training or fine-tuning models (`c24`). That exclusion is the posting. JD's recording is about post-training. Both can be true of different jobs. The posting is not dated, so it is not a talk-day specification.

No SDK install, no repository path, and no commit were on the pages that describe Varick OS (`c20`, `c23`).

## Setup

No setup snippet. Context7 was not called. The three direction `docs.json` files record `queried: false`.

## Configuration

The only copied block is `sn1`, the talk-page SQL (`c16`). It is not a configuration file. `runnable` is true because the body was copied from that heading, not because it configures Varick OS.

## Code

There is no Varick example path. `api-evangelist/varick-agents` at `e1640b85b21c26f32b310247ff8624c27c082d83` (2026-10-29) says it is an independent profile and not the company's API (`c23`).

## Failure modes

- Equating Varick, Vas, Vass, Voss, Petey, and Vasuman Moza (`c1`, `c3`, `c8`).
- Reading the YouTube description's SAP sentence or its Postgres sentence as the recording (`c11`, `c15`).
- Treating the third stage as shipped because the description says the agent runs autonomously (`c13`).
- Treating Kimiko 26 as the Kimi K2.6 card (`c18`).
- Quoting 95 percent of pilots from the GenAI Divide executive summary. That summary's 95 percent is organizations getting zero return (`c21`).
- Using the homepage's Halden Group panel as a customer result. The page marks it sample data (`c27`).
- Installing from the API Evangelist repository (`c23`).

## Course-platform notes

Teach the three-stage split and the dependency-graph sentence from the recording (`c12`, `c14`). Use `sn1` only as the talk page's illustration of a prerequisite check (`c16`). Put the GenAI Divide executive summary next to the recording so the 95 percent sentences stay different (`c21`). Factory's deployed-engineering talk is the neighboring session, not this company's system (`c28`).

Claim ids for the curriculum handoff: `c11`, `c16`, `c18`, `c21`.

## Market-research notes

The printed public identity on the conference speaker page is Vasuman "Vas" Moza, Founder and CEO, Varick Agents (`c3`). The recording's self-name is Varick (`c1`). The organization page adds a 2025 founding and San Francisco (`c9`). Varick OS is named in the recording and described on a current job posting that also lists systems the talk does not (`c24`, `c25`). No price was opened. No named customer supports the migration quote or the ROI figures (`c22`, `c27`). The GitHub repository that was opened is a third-party profile, not a company source tree (`c23`). A Varick-owned repository was not opened (`c20`).

Claim ids for the publication handoff: `c3`, `c11`, `c22`, `c23`, `c24`, `c28`.

# Guide: deploying Devin through Cognition's deployed engineering

Video `RVxym6mmIns`. Catalog published 2026-07-28. Storage created 2026-08-21T02:59:00.249Z. Those dates are different (c2).

Earlier Cognition talks in the catalog are Scott Wu (`T7NWjoD_OuY`, `MI83buT_23o`), with no bundle. The later transmitted panel `QHBjufYK8TA` has Walden Yan at Cognition. Nubank appears later as Lucas Palma (`iKQ78wyJEXU`) and Aman Gupta (`KMR_RBoCa4M`). Windsurf catalog talks are Kevin Hou, Eashan Sinha, and Sam Fertig, and Windsurf is not recorded as a Cognition division. Factory `wpOA-UXynoM` and Varick Agents `l0FLhNqBOic` are the same conference theme and different companies (c30). This guide does not repeat those talks.

## Prerequisites

- Treat the heard name Gia as the recording, and the printed name Jia Wu as the YouTube title, the talk page, and the speaker page (c1, c2, c3).
- Treat SweepBench 13% as the recording, roughly 13% SWE-bench as the essay, and 13.86% as the 2024-03-15 technical report (c4, c5, c6, c7).
- The CLI commands below are from files dated after the talk (c27, c28).

## Coding agents and software engineering

### Entity

The speaker says they are a deployed engineering lead at Cognition (c1). The speaker page prints that role for Jia Wu and says the path ran through Codeium and Windsurf into Cognition's July 2025 acquisition (c3, c13). Scott Wu's post of 2025-07-14 is the acquisition note, including Windsurf's IP, product, brand, people, and $82M ARR (c12). The recording says the Windsurf side after the acquisition and does not say Codeium, July 2025, or $82M (c10, c12).

Devin Cloud is what the recording says the company is known for. The other surfaces named in the recording are a CLI, paired with Flood Code, and an IDE, paired with Cursor and Windsurf (c10). The talk page says the CLI is comparable to Claude Code (c11). Flood Code is not equated to Claude Code.

### Industry

The strategy is to enlarge the overlap between what Cognition ships and the customer's problems, then carry field problems back to the roadmap (c15). A day in the recording is four or five hours of customer calls and four or five hours of hands-on setup, so the agent can respond to alerts and events without a person triggering it (c14). Coding is described as mostly solved and usually only 20% of the problem. Testing, review, deploy, and maintenance are the rest (c14). Undirected deployment is called token maxing (c14).

One sentence in the recording places that feedback loop at Cockroach Labs. The surrounding sentences say Cognition. The names are not equated (c15).

Nubank is the public ETL example in the recording: 50 engineers and about one-third of the timeline, with Devin described as autonomous (c21). The customer page is a different account: an 8-year monolith, over 6 million lines, a headline of 8x, an overview sentence of 12x, a results line of 8–12x, and over 20x cost savings. The page defines 8–12x as engineering hours for a data-class migration versus hours spent prompting and reviewing Devin (c22).

The recording's second bank is unnamed, a tax-identification migration at about half the effort, with COBOL and JCLs named as languages people do not learn (c23). The slide caption names Itaú and Brazil's alphanumeric CNPJ, hundreds of COBOL modules, and 50%+ less engineering time (c24).

The third story is the built card in the recording and Bilt on the talk page and at `devin.ai/customers/bilt` (c26). The page states 800+ pull requests merged since February, 117 a week over the last 30 days, a greater-than-50% acceptance rate, and 10 engineers-worth of work each week, with a February 2025 rollout. The recording's 10x and order-of-magnitude acceptance lines are not those page figures.

The Brazil stay is contested: the recording says like 10 months, and the talk-page caption and essay say about two months (c25).

### Technical research

The recording and a slide caption name intelligent orchestration as the next era, with measurable outcomes, and those pages do not name a software package for that era (c16). No repository for that motion was found (c29). Current Devin CLI docs describe Fusion as a lead-model-plus-sidekick harness. Fusion is not in the recording, and this guide does not assign it to the talk (c28).

The tools piece is Devin, the CLI, the IDE-style interface, and Devin Cloud, as the recording and the talk page name them (c10, c11). The public CLI repository is later than the talk (c27).

`CognitionAI/devin-swebench-results` at `be68676ab9dc0c01997b99eee7c689f18afd9103` (2024-03-15) is the results repository the technical report links. Its README points at `https://cognition-labs.com/post/swe-bench-technical-report`. The page opened for the 13.86% sentence is `https://cognition.com/blog/swe-bench-technical-report` (c7, c9). SWE-bench itself is arXiv 2310.06770, submitted 2023-10-10 and revised 2024-11-11: 2,294 problems from 12 Python repositories, and Claude 2 at 1.96% in the abstract. The abstract does not name Devin (c8). There is no paper and no repository for the forward-deployed motion (c29).

## Evaluation, testing, and benchmarking

A session is the recording's unit: a trace or trajectory, used to estimate generated engineering hours and productive hours (c17). The spoken comparisons are about 150% plus headcount over three months, about an 82% delivery reduction, and almost double the pull requests versus single-point tools (c18, c19, c20). The YouTube description paraphrases the 82% line as something like an 82% reduction on the work they targeted (c19).

Slide captions add quantities the recording does not say: about 100,000 estimated hours in 120 days, about 150 or more FTEs per month at 160 hours per month, median epic cycle time from 80 to 14 business days, monthly commits up 130%, merged pull requests up 115%, and per-user gains of 84% and 62% (c18, c19). This guide does not treat 80-to-14 as the arithmetic of the spoken 82%.

The 2024 launch number in the recording is SweepBench 13% (c4). The report's 13.86% is 79 of 570 issues, a random 25% of the 2,294, with Devin limited to 45 minutes and not given the file list. The assisted baseline on that page is 4.80%, and the unassisted baseline is 1.96% (c7). The abstract's 1.96% is Claude 2 (c8).

## Setup

These commands are the current quickstart and the README at a commit after 2026-07-28. They are not on the slides.

From `https://docs.devin.ai/cli`, section Quickstart, indexed by Context7 as `/websites/devin_ai` with no version (c28):

```bash
curl -fsSL https://cli.devin.ai/install.sh | bash
```

```bash
brew install --cask devin-cli
```

From `CognitionAI/devin-cli` README at `eb11ea01cfa276b37cf1ffb00cca7dd097fdb5f9` (c27). The npm line is not in the Context7 quickstart section (c28):

```bash
npm install -g devin
```

```bash
devin
devin -- fix the failing test
```

## Failure modes

- Equating Gia with Jia Wu, SweepBench with SWE-bench, Flood Code with Claude Code, Cockroach Labs with Cognition, or Built with Bilt (c6, c10, c15, c26).
- Reading the customer-page 8x, 12x, or 20x as the recording's one-third timeline (c21, c22).
- Reading 117 pull requests a week, or a greater-than-50% acceptance rate, as the recording's order-of-magnitude acceptance line (c26).
- Treating the README install as what the 2026-07-28 talk demonstrated (c27).
- Filling the missing framework with Fusion or with any other harness the talk does not name (c16).

## Course-platform notes

Prerequisites are c1, c2, and c6: three name pairs that the sources do not collapse. A discussion can ask which Brazil duration is in the recording and which is on the talk page (c25), and which Nubank ratios are on the customer page rather than in the recording (c21, c22). A lab can install from the quickstart and then date the README commit against 2026-07-28 (c27, c28).

## Market-research notes

Actors are Cognition's deployed engineering group as the recording names it, Nubank as a named customer, an unnamed Latin American bank in the recording, Itaú on the slide caption, and Bilt on the customer page (c15, c21, c24, c26). The offer on the opened pages is Devin, with a later CLI. No price was opened. The acquisition post states Windsurf's $82M ARR, not a Cognition price (c12). The $5 trillion line in the recording is a hypothetical about whoever solves ROI measurement, not a valuation (c14).

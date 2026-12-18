# Guide — How Forward Deployed Engineering is done at Kepler

Video `1OMHGsUZiqA`. Catalog published 2026-07-28. Directions: `ai_product_ux_human_factors`, then `ai_platforms_developer_tooling`. Finance stays a domain on the earlier Kepler talk. It is not a team here.

The earlier talk by the same printed catalog string is `Tt2kX2sgQio`, bundle `knowledge/reports/worlds-fair/2026-07-29-Tt2kX2sgQio` (`c16`). That bundle is the verifiable-finance platform. This recording is the field function. This guide does not repeat that platform.

The company of this recording is Kepler, as the place the field function is being built with Susanna (`c1`). The heard company of the 2013 stories was not equated to Palantir (`c1`). The essay and the architecture page use the printed name Palantir (`c5`, `c12`).

## Prerequisites

- Keep the heard nickname apart from the printed name. The recording says venue.groovy (`c1`). The YouTube title and the speaker page print Vinoo Ganesh (`c2`, `c3`).
- Keep Sham apart from the essay's Shyam Sankar (`c5`). The social post was not opened.
- Keep Bram apart from the slide caption's Bagram (`c4`).
- Keep the recording's cobalt apart from the essay's COBOL (`c11`).
- Keep Park and Paret apart from the essay's Apache Parquet (`c9`).
- YouTube `datePublished` is 2026-07-28T09:00:00-07:00. Metadata duration is PT22M20S. The visible Length line is 22:20 (`c2`). The talk page prints 22:20 and an H1 that omits "at" (`c3`). Storage `created_at` is 2026-08-21T02:59:47.660Z and is not a publication date.
- Tavily returned HTTP 432. Search snippets were not used as evidence.

## Product, UX, and human factors

### Entity

The recording does not say a full name, a CEO title, or kepler.ai (`c1`, `c17`). It says the nickname venue.groovy came from a retention script, and that Nat, with no surname, could attest (`c1`). Susanna is a founding engineer at Kepler and is present (`c1`). She has no surname. The speaker page prints CEO & Co-Founder · Kepler · 2026 and adds Veraset, Ashler, and John McRaven (`c3`, `c17`). This recording does not say those three. The YouTube description does say seven years at Palantir (`c2`, `c17`).

### Industry

The recording's Kepler is the employer of the field function, not a priced product (`c1`, `c16`). No Kepler price page was opened (`c19`). The useful commercial distinction in the recording is stage: a company with 20 years can treat the field role as go-to-market, and an early company should use it to find the product (`c1`). Citadel, in the recording, is the later hedge-fund program and the setting where product leverage backs portfolio managers trading hundreds of millions of dollars (`c1`, `c6`). The essay's 350 sentence does not say hundreds of millions (`c6`).

The dispatch case is unnamed. A 47-page request became a Slack alert built in four hours after four months of scoping (`c8`). The slide chapter asks what the VP did on Monday. The recording says the dispatcher answered (`c8`).

### Technical research

#### Strategy

The strategy the recording takes from Sham is that the field role is not a role. It is how the product team discovers what to build (`c1`). The essay attributes the same sentence to a Shyam Sankar post (`c5`). Whoever defines the problem owns the later product (`c8`). Foundry, in the recording, is the general product that came out of tens of thousands of hours of that work (`c1`).

#### What to watch

Before building, the recording asks for the goal, what happens after the solution exists, and how the customer solves it today (`c8`). If the real fix is under a day, ship it and do not turn that one fix into the product strategy (`c8`).

The Maria story is the observation method. Repeated work, copies between tools, a visceral "I have to," tab switches, and a phone pulled out mid-task are the hints (`c9`). The badge and the contractor email are what the recording calls the permits (`c9`). The essay says the 17-hour to about-two-hour change is a tentative recollection (`c9`).

#### What not to keep

The calibration questions are a 2 a.m. call in six months, the product tradeoff, who receives the handoff, and whether the speaker will own the break (`c11`). The recording says every hack goes into production and points at 40-year-old cobalt on an IBM mainframe (`c11`). The slide caption says every hack may, and the essay says COBOL (`c11`).

#### Code

The essay includes a Groovy illustration that proposes `DELETE` or `KEEP` and deletes nothing (`c11`, `sn1`). It rejects a missing `createdAt`. It is not the script the recording says shipped, and no repository for that script was found (`c13`).

## Platforms and developer tooling

### Entity

Foundry is a product in the recording, not a company (`c1`). The current architecture page says Palantir's platforms are developed through Forward Deployed Engineering and that the Ontology system is the heart of the architecture (`c12`). That page does not date the sentence to 2013 and does not mention Phoenix, project frontline, or Kepler (`c12`).

### Industry

The ontology, as the recording and the essay tell it, is how an overloaded word becomes the platform's language (`c10`). Sales said customer, operations said client, finance said billing entity, and developers said org ID. The essay says this customer settled on customers (`c10`). A slide caption says the shared term was accounts (`c10`). The YouTube description says support says accounts (`c2`, `c10`). Those three wordings were not collapsed.

The same section uses skills and MCPs as examples of adopted language (`c10`). It does not specify an MCP implementation.

### Technical research

#### What the docs name

The architecture overview uses quoted nouns for objects and quoted verbs for actions in a supply-chain example (`c10`). The ontology overview instead defines objects, properties, and links, and action types and functions, and it does not use the words noun or verb (`c10`). An object type is the schema definition of a real-world entity or event (`c10`). An action type is a set of changes or edits a user can take at once, including side effects (`c10`). Context7 selected `/websites/palantir_foundry` with no version and no setup section that was copied (`c18`).

#### The 2013 storage failure

Phoenix is the recording's isolated design (`c7`). Blank values became 1 January 1970, ten-minute buckets ran through 2013, and the recording says Cassandra needs 5 megabytes per file handle, so 2.3 million key spaces would have required 14 terabytes of RAM (`c7`). The essay multiplies the stated count by the stated per-handle cost and gets 11.5 decimal terabytes (`c7`). No Cassandra documentation page was opened (`c13`).

#### Setup that is not this talk

`palantir/ontology-starter-react-app` at `7b31d4be74d4e584370afa795ae8520aaa2793db` (committer date 2024-09-19) is a public React and TypeScript skeleton for the Ontology SDK (`c14`). Its README says Node >= 18.5.0 and `npm install` (`c14`, `sn2`, `sn3`). The three ontology reference pages that were opened do not link it, and the recording does not name it (`c14`).

Apache Parquet's overview says the format is column-oriented and that `apache/parquet-format` hosts the specification (`c9`, `c15`). The master tip examined here is `c71c5eff3c6c9a1ce9352b83693bc589cf299b74`, committer date 2026-12-14, after the talk (`c15`). Context7 selected `/apache/parquet-site` with no version and no install line (`c18`).

### Failure modes

- Treating the 14-terabyte figure as a Cassandra rule. The essay says the other two stated numbers multiply to 11.5 decimal terabytes (`c7`).
- Shipping the essay's Groovy block as the customer's script (`c11`).
- Installing the Ontology SDK starter as if the talk demonstrated it (`c14`).
- Using a Parquet commit from 2026-12-14 as the file the July talk relied on (`c15`).

## Course-platform notes

Learners should separate heard strings from printed strings before they reuse a biography (`c1`, `c3`, `c5`). A discussion can ask which 350-person sentence is which source (`c6`), and which page says noun and verb versus object type and action type (`c10`). The under-a-day rule is a shipping heuristic in the essay, not a repository (`c8`, `c13`).

## Market-research notes

The actor on the printed title is Vinoo Ganesh at Kepler. The recording's actor is the unnamed speaker whose nickname is venue.groovy (`c1`, `c2`). Do not merge those strings. Kepler in this recording is the field function (`c16`). Price, filing counts, and investor names in the August packet were not opened (`c19`). The platform evidence that was opened is Palantir's current Foundry ontology documentation (`c10`, `c12`), plus a starter repository the talk does not cite (`c14`).

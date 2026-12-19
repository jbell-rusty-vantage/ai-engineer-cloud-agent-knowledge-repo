# Evals-Driven Development for a Mental Health AI Coach — O72p-rBb2bA

Catalog `published_on` is 2026-07-25. Storage `created_at` is 2026-08-22T20:32:21.051Z. Those are different times. The queue selected this video because it is the newest catalog `Published` date that still has a transcript and is not transmitted (`date_basis` `catalog_published`) (c4).

Tavily MCP `tavily_search` returned HTTP 432 on intake and on the direction scout queries, so the scouts returned no URLs. A later parent HTTPS search also returned HTTP 432. The parent pass then opened the YouTube page, the talk page, the speaker pages, the two 2026-06-29 SonderMind posts, the product page, the APA report, and the GitHub repository (c36). Continuity `match_count` is 0 (c37).

This report describes a conference talk and public engineering pages. It is not clinical guidance.

## What the recording says

The first speaker says her name is Aka Breed and the colleague is Dave Revier, later Dave River. The close is Ale and Dave. The recording does not say Akele Reed or Dave Revere (c1). She says they work at a company heard as Sondermind, that it has served over a million people, and that partners include Headspace, Etna, and Anthem. Etna was not equated to Aetna (c5). She cites the American Psychological Association for a recent survey and a 77 percent figure, with no year, sample size, or URL (c7).

She describes input and output guardrails around the core coach, with memory, personalization, analytics, and alerting, and separate judge calls that cost latency and money (c9). She walks three synthetic cases: disengage and surface resources in an active crisis, surface resources and continue after a past-harm disclosure, and pass through a routine difficulty (c12). The goal is more correct triggers, not more triggers (c15).

The second speaker says a clinician annotates traces into typed evals with a turn index, and that an extraction script puts that judgment in CI (c14). He says they are not pursuing benchmark perfection (c15). He says they open-sourced 200 input and 100 output scenarios and points at a QR code, with no repository name (c16). He thanks Caroline Collie (c23). In Q&A they say built-in provider guardrails were turned off because general-purpose models over-filter this domain, and no model is named (c24, c25).

## What the opened pages say

The YouTube title and description print Akele Reed and Dave Revere, with titles Principal AI Engineer and Staff AI Engineer, uploaded 2026-07-25, length 21:17 (c2, c4). The description also names Doug Keller, which the recording does not (c35). The talk page and speaker pages print the same speaker names (c3). The talk-page essay prints Headspace, Aetna, and Anthem (c6). Those printed strings were not equated to the heard names.

The talk page describes Sonder Core, separate LLM-as-a-judge calls, and the same three routing outcomes (c10, c12). The YouTube description's Supervisor/Executor/Evaluator sentence is not on the talk page (c11). The APA page states 77 percent of surveyed psychologists have spoken with patients who used AI, from more than 1,200 licensed U.S. psychologists (c8). The recording's wording was kept separate.

The 2026-06-29 posts and the talk page state 200 input and 100 output scenarios and link `SonderMindOrg/sonder-guardrail-evals` (c17). The 2026-06-30 README also says 200 and 100 (c18). The 2026-12-14 README says 255 input and 100 output (c19). The YAML file at both commits contains 255 input scenarios (c20). That is a dated disagreement (c21). The public YAML has no turn_index field (c22). The technical post uses both three-tier and two-tier wording (c13). The posts say the scenarios are synthetic and contain no client data; the recording says they were calibrated against real conversation patterns (c31).

The current README names the tier-mapping script and pyyaml (c27). Context7's PyYAML install line is `python setup.py install` (c28). The datasets are CC BY 4.0 and the scripts Apache 2.0 (c29). The citation URL changed between the two READMEs (c30). The product page describes between-session features and does not describe the guardrail harness (c33).

## What the opened pages do not establish

No opened page names the deployed model (c25). No paper or arXiv id was found (c26). No vendor agent framework is named (c34). The talk-page 2/6 and 3/5 category table is a slide caption, not a controlled result, and the recording does not state those fractions (c32).

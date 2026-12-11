# The State of Model Routing — QHBjufYK8TA

Question: what do the recording, the vendor posts, and the captured docs establish about model routing in the 2026-08-06 World's Fair panel with Cognition, OpenRouter, and NVIDIA?

The catalog Published date is 2026-08-06 (`c2`). The transcript object was stored later (`c3`). The private transcript is the record of what was said (`c1`). The AI Engineer talk page names the five seats and is an edited essay, not a substitute for that file (`c4`).

## Findings

Devin Fusion, as Walden describes it on the recording, keeps a frontier model for planning and uses a sidekick with a continuous context for implementation. He says that cuts the cost of Fable-level intelligence by 40 percent without claiming a capability gap above Fable (`c6`). The Cognition post dated 2026-06-29, as retrieved for this bundle, separates three figures: 35 percent at first publication, 41 percent for Fable 5 against a pure Fable 5 harness, and up to 60 percent on a FrontierCode chart update dated 2026-08-07 (`c7`). The 2026-09-11 Desktop post is later documentation of the lead-and-sidekick split (`c8`). The CLI command at the captured commit is `/fusion` (`c9`).

OpenRouter Fusion is a different product. `openrouter/fusion` runs a panel and is documented for deep research (`c10`). Alex's Terminal-Bench cost story does not match the Terminal-Bench 4.1 table captured here (`c28`). No design paper for either Fusion control plane was found (`c30`).

Cache price is the constraint under both designs. Standard Claude cache hits are 0.1 times base input, five-minute writes are 1.25 times, and the default lifetime is five minutes. Claude Fable 5.1 and 5.2 use a 0.025 times cache-hit multiplier on that page (`c12`). A model change misses the cache because the cache is per model (`c13`). Dynamo's KV-aware router exists so a worker that already holds the prefix does not recompute it (`c14`). The recording's Flex Run name has no product page (`c31`). The talk essay points at Flextron. The abstract states a nested elastic structure and names no repository. It does not walk through the method (`c32`).

Compaction is Walden's intelligence limit, including a personal ceiling near 200 thousand tokens (`c21`). Anthropic's note describes context rot as a gradient (`c22`). Headroom and RTK keep a retrievable original (`c16`, `c18`). The documented OpenClaw heartbeat default is 30 minutes, not the ten minutes Alex describes (`c25`, `c34`). Pareto Code picks a relative tier with `min_coding_score` (`c24`). The classification-spend claim that names Opus 5 is a 22 September 2026 post, after this catalog date (`c27`).

## Open questions

The LM router bench remark, about 10 percent accuracy, was not tied to a table (`c33`). Alex's advisor tool has no captured page (`c36`). Whether the 41 percent Fable figure was on the Cognition post on 2026-08-06, or only the 35 percent original, is not separated by the footnote. The footnote dates the 60 percent chart, not the 41 percent sentence (`c7`).

Course-platform and market-research notes are in `guide.md`. They cite the same claim ids.

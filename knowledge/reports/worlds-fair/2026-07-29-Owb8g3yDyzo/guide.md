# Guide: grounded financial advice and the Princeton simulation

Video `Owb8g3yDyzo`. Catalog published 2026-07-29 (`c2`). YouTube uploaded 2026-07-29, length 19:50 (`c1`). Storage `created_at` 2026-08-16T23:01:03.805Z is not a publication date.

Earlier Intuit talks stay named and are not repeated. Jaspreet Singh, `_zl_zimMRak`, catalog 2025-07-23, explains taxes. Mahesh Sathiamoorthy, `ewtOo0scUh0`, is Bespoke Labs; that bundle's Credit Karma example is a different division (`c20`).

The recording says Udy Menquez and into it (`c3`). The speaker page and the YouTube title print Udi Menkes and Intuit (`c4`). The guide keeps both strings.

## Prerequisites

- Catalog `published_on` is the publication date used here. The Fourth of July line in the recording is a spoken offset, not that date (`c24`).
- CEO-Bench v1 is 16 June 2026. v2 is 22 July 2026. The README commit is 17 November 2026 (`c8`, `c9`, `c19`).
- Tavily returned HTTP 432. Captures are Firecrawl or a direct arXiv read.

## Evaluation

Question. What does the recording state about the highlight study, the Princeton simulation, and the price illustration, and which paper states those results?

The recording's highlight is about 100,000 situations: 40 percent of frontier advice was essentially "acquire a customer," and another 14 percent was "raise product revenue" (`c5`). He says that research is about to be released. No paper for it was opened (`c15`).

The Princeton passage is a harness, 500 days, a million dollars, bankruptcy before the horizon, a rules-based system that beat almost all models, and profitable runs that failed when rerun. The recording does not say CEO-Bench (`c7`). The talk page links arXiv 2606.18543.

Read the version you mean:

1. v1 abstract, 16 June 2026. Only Claude Opus 4.8 and GPT-5.5 finish above $1M, and neither consistently turns a profit. No rule-based sentence (`c8`).
2. Current abstract, 22 July 2026. Only Claude Fable 5, GPT-5.6 Sol, and Claude Opus 4.8 finish above $1M, and every evaluated model stays under the rule-based baseline (`c9`).
3. v2 HTML. The company starts with zero customers and $1M. Cash strictly below zero is bankruptcy. The reported run is the best of three (`c10`).
4. ceobench.com on 15 December 2026. The rule-based baseline is $15.76M. GPT-6.3 Astra's mean is $1.56B, and that model's runs did not go bankrupt. The page still says published June 2026 (`c11`).

Those four statements are the contested comparison (`c23`). Do not merge them into one result.

The price illustration in the recording is $4,200 a day against $2,800 a day, a naive $1,400, and about $1,150 after accounting for businesses that were already stronger. He calls the measure Kate, conditional average treatment error. The talk page and the speaker page print conditional average treatment effect (`c12`).

### Setup

The talk page's further reading, not the recording, links this notebook at DoWhy v0.11.1 (`c18`). Context7 listed `/py-why/dowhy` at v0.14 and v0.12. The imports below are the v0.11.1 page (`sn1`).

```python
import dowhy
from dowhy import CausalModel
import dowhy.datasets

import econml

model = CausalModel(data=data["df"],
                    treatment=data["treatment_name"], outcome=data["outcome_name"],
                    graph=data["gml_graph"])
```

### Configuration

The simulator commands are README commit `e0d9fb810e22ada72142739924629aa0d52b61dd`, 17 November 2026, which is after the talk (`c19`, `sn2`). The v2 HTML that was read does not name that GitHub URL. The talk page's further reading does.

```shell
uv sync
uv run python -m saas_bench.agents.bash_agent.run_test \
    --model us.anthropic.claude-sonnet-4-6 \
    --provider bedrock \
    --reasoning-effort max \
    --seed 42 \
    --days 500 \
    --workspace bash_agent_runs
```

The README also shows provider keys in a `.env` example. Those values are not part of this snippet.

## Post-training

Question. What training steps does the recording state, and which repository or paper implements them?

The recording's procedure is three steps (`c13`).

1. Build millions of vectors. A state is a point-in-time summary. An action is something the books show, such as a campaign or payroll. An outcome is later profit, revenue, or cash flow. The products he names are QuickBooks, Turboax, Credit Karma, and Mailchimp.
2. Let a frontier model propose candidate actions. Train a reinforcement-learning model on the vectors to decide which candidate is a right move.
3. Train an LLM to produce that advice. He says a midsize cheaper model beat frontier models in the head-to-head, and that the advantage is the data.

The talk-page slide caption says the third step is GRPO. The essay prints TurboTax. The recording says an R model and Turboax (`c21`). Those words were not equated.

No Intuit repository for this pipeline was opened. The speaker page's `menkesu` repositories are personal product-management tools (`c14`). No paper for the 100,000-situation study was opened (`c15`).

The failure mode he wants the filter to catch is an action that sounds like the textbook and breaks a constraint: buying a second property while cash flow is negative, raising price when one customer is 70 percent of revenue, or cutting a vendor that is 97 percent of revenue (`c6`, `c22`).

## Product

Question. What does the recording say the advisor shows, and which page describes it?

The recording says the advisor is in beta in a research preview. It raises an opportunity, says why, and grounds the why in similar businesses (`c16`). The essay adds a staffing move and a 3 to 8 percent revenue recovery. The recording does not say that (`c21`).

Intuit Foresight calls AI Business Advisor a live experiment and says it compares books with thousands of similar businesses on QuickBooks (`c16`). Thousands on that card is not the recording's millions.

The YouTube description says 100M+ customers and a latency cut in half, with an accuracy gain and no percent (`c17`). That description is not the recording. A 5 percent accuracy figure was not on an opened page.

## Failure modes

- Treating v2's model list, or the December leaderboard, as what the recording said (`c23`).
- Treating the November README as the file that existed on 29 July 2026 (`c19`).
- Treating the DoWhy notebook as Intuit's trainer (`c18`).
- Equating the heard surname, the heard product spelling, or the heard word "error" with the printed page (`c3`, `c12`, `c21`).
- Using one company's books as if they were the outcomes of similar companies (`c13`).

## Entity

The recording's speaker string is Udy Menquez at into it (`c3`). The conference pages' string is Udi Menkes at Intuit (`c4`). Princeton on this talk is the CEO-Bench author block, not Sayash Kapoor's earlier catalog row (`c10`, `c20`). QuickBooks, Credit Karma, and Mailchimp are names in the recording. Turboax is the recording's fourth name (`c13`).

## Industry

Intuit here is the employer of the financial-intelligence advisory work, not the Credit Karma example in `ewtOo0scUh0` (`c20`). The opened offer is the Foresight card, with no price (`c16`). The description's 100M+ line is a packaging claim on the YouTube page (`c17`). CEO-Bench is a Princeton benchmark with a public repo, not an Intuit SKU (`c19`).

## Technical research

The method the recording names is reinforcement learning over state, action, and outcome vectors, with frontier models kept in the proposal role (`c13`). The method the slide caption names is GRPO (`c21`). The method the pages print for the price illustration is a conditional average treatment effect; the recording says error (`c12`). The paper method for the simulation is a 500-day company, a $1M start, a bankruptcy rule, and a best-of-three score (`c10`). An abstract alone is enough for which models finish above $1M (`c8`, `c9`). The best-of-three rule is the HTML, not the abstract (`c10`).

## Course-platform notes

Keep the heard name next to the printed name (`c3`, `c4`). Place each rule-based sentence on its date (`c8`, `c9`, `c11`, `c23`). Copy `sn1` from the v0.11.1 notebook and `sn2` from commit `e0d9fb81` (`c18`, `c19`). Leave GRPO and the staffing percent on the talk page (`c21`).

## Market-research notes

Actors are the printed Intuit speaker, the heard name, and the Princeton CEO-Bench authors (`c4`, `c10`). The offer with a page is Foresight's advisor (`c16`). The offer without a repository is the internal trainer (`c14`). The customer count is the YouTube description (`c17`).

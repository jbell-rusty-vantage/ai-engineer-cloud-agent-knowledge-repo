# Guide: synthetic personas from YnNF55QV0zs

Catalog `published_on` is 2026-07-29. Storage `created_at` is 2026-08-16T23:00:51.945Z and is not a publication date (c2). The YouTube length is 21:09 (c1). Continuity found no earlier bundle for this company. The Anthropic row `NamKkerrlnQ` stays a non-match.

The recording says Ishan Nand. The speaker page, the homepage, and the YouTube title print Ishan Anand (c3, c4). Use the printed pages for the public name and keep the heard surname beside it. The speaker page adds Layer0. The homepage adds Research Replay and three colleagues the recording does not name (c5, c6).

## Prerequisites

- A human response distribution to compare against. The recording's check is empirical, not a named model card (c14, c22).
- The papers below are the talk page's attributions. The recording says "the Argyle paper" and "the Subpop paper" and does not say the arXiv ids.
- No Insight Sciences package was found. Do not install a persona SDK from this talk (c26).

## Prompting

Argyle and colleagues' abstract describes GPT-3 silicon samples conditioned on socio-demographic backstories (c12). The HTML asks for the probability that "In [year], I voted for…" continues with a candidate, using Davinci at 175 billion parameters and temperature 0.7 (c13, sn1). The recording's example is an "I am" backstory ending in the 2016 vote. The talk page writes that example as "I am a strong liberal" through "In 2016, I voted for" (c14).

The same talk page says a separate voting study found that more model-generated persona detail moved the maps away from observed elections. That sentence is the conference essay. This session did not open `2503.16527`.

When the scene is underspecified, the recording's price curve inverts and he names expiration date and competing prices as the inferred confounders (c19). Gui and Toubia's abstract states the general problem: a blind simulated subject lets the treatment change variables that should stay fixed, and writing those variables into the prompt can make them artificially salient (c18). The talk page proposes a gold-watch block that freezes condition, setting, budget, and competitor prices, and it says that block still has to be validated (c30, sn3). The recording describes the improv and does not speak the block.

A later interface, in the Maier and colleagues abstract, asks for text and maps it to a Likert distribution by embedding similarity. On 57 surveys and 9,300 human responses they report 90 percent of human test-retest reliability and KS similarity greater than 0.85 (c20). The talk page calls the chart's shape score 1 minus KS distance. The abstract does not print that expression (c21).

## Evaluation

Keep three numbers apart (c7, c8, c9, c10).

| Account | Figure | What it measures |
| --- | --- | --- |
| Recording | about 83 percent, normalized by about 80 percent two-week consistency | The speaker's account of the demonstration |
| Talk-page caption | 66 percent divided by an 80 percent baseline, yielding 83 percent, on 1,052 people | The slide's arithmetic |
| arXiv v1, 2024-11-15 | 85 percent as accurate as the participants' own two-week GSS repeats | Relative accuracy, 1,052 people |
| arXiv v4, revised 2026-11-16 | 72.8 percent combined versus 79.5 percent test-retest | Absolute GSS accuracy after the talk |

Interview length is also unsettled: about two and a half hours in the recording, two hours on the talk page and in the v4 abstract (c11).

The recording says more synthetic draws do not create statistical significance. Compare distributions with a correlation-type metric and a shape-type metric, and estimate a noise floor by splitting the human sample when a retest is impossible (c22). The slide caption names Pearson, Spearman, total variation distance, JSD, KL, and normalized Wasserstein. The recording does not (c23).

## Fine-tuning

The talk page links the recording's Subpop paper to Suh and colleagues, arXiv 2502.16761. The abstract's dataset is 3,362 questions and 70K subpopulation-response pairs. Fine-tuning reduces the LLM-human gap by up to 46 percent and is reported to generalize to unseen surveys and subpopulations (c15). The recording's "almost the same degree" is a different magnitude (c16).

The install at commit `e0569aca48361415779aac7407aed1e2cbb67b4a` is the README fence (c17, sn2). The license on the repository is BSD-3-Clause. arXiv 2504.03822 is another Argyle paper and is not this repository (c25).

## Failure modes still open

The 50/50 order-bias average and the survey-versus-field split are in the recording. This session did not open a paper abstract that states them. The slide caption attributes the second chart's pattern to GPT-4 (c28). Generative agent-based modeling is named and not demonstrated (c27).

## Course-platform notes

Objectives a learner can check against the claims:

- Separate the heard surname from the printed speaker page (c4).
- Place 85 percent, 72.8 percent, and about 83 percent on different pages and dates (c8, c9, c10).
- Read the Argyle temperature and the SubPOP install from the cited locator, not from the slide (c13, c17).
- Treat the gold-watch block as the talk page's proposal (c30).

Discussion: which sentence is the recording, which is the YouTube description's "how you ask matters," and which percentage belongs to v1 rather than v4 (c29, c10)?

## Market-research notes

The public offer on the homepage is Research Replay, a self-service way to extend completed human studies, plus bespoke projects and white-label work (c6). No customer firm, price, headcount, or founding year is on that page. The recording does not name the product. The speaker page's role is chief AI officer at Insight Sciences in a 2026 conference affiliation, plus a Layer0 history the recording does not use (c5). There is no public persona repository to license from this talk (c26).

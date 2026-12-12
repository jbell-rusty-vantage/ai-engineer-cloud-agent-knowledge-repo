# Data and Environment Curation for Post-Training LLMs

Video `ewtOo0scUh0`. Catalog published 2026-07-31. Transcript storage `created_at` is 2026-08-16T22:57:18.273Z. Storage time is not a publication date. Status stays draft.

The queue selected this talk because it is the newest catalog `Published` date that still has a transcript and is not transmitted. Same-day neighbors already transmitted are `k35LeKZEhiE`, `_PdK6x7PQNM`, and `cJ0EOzey--o`.

## Entity

The talk page names Mahesh Sathiamoorthy of Bespoke Labs. The recording pronounces the surname Satyimi (`c1`). The essay says he is co-founder and CEO and that he previously worked at Google DeepMind (`c2`). DeepMind is the prior lab. It is not the company this talk is about, and it is not Google.

The co-founder he calls Alex is Alexandros G. Dimakis on the GEPA HTML, affiliated with UC Berkeley and BespokeLabs.ai (`c22`). He is not Alex Shaw. Continuity records Ryan Marten's earlier catalog talk `liG97YXaTSA` as the same company and a different person. The agent paper also lists Ryan Marten and Alexander Glenn Shaw. It does not list Sathiamoorthy (`c11`). The paper's Harbor pin is not his employer (`c30`).

The reasoning-paper byline spells Maheswaran Sathiamoorthy. Appendix B's Curator list spells Mahesh Sathiamoorthy (`c10`). Those spellings are both on the paper. They are not silently merged.

Nick, Ross, a heard Microsoft CSO, and the phrase slime world stay unresolved (`c32`).

## Industry

Bespoke Labs is the speaker's company. The public dataset `bespokelabs/Bespoke-Stratos-17k` exists. The recording does not say 17k (`c29`).

The production example is SeeWhy, a credit-card explanation model. The 27 June 2026 post names Intuit and not Credit Karma (`c18`). The 19 September 2026 blog, after this catalog date, names Intuit/Credit Karma (`c16`). The undated report's byline is Intuit Inc. and Bespoke Labs (`c17`). No opened page links to intuit.com or creditkarma.com (`c20`). Earlier Intuit talks by Jaspreet Singh and Udi Menkes are different people. The guide names them instead of repeating their talks.

Curator is the open-source library `bespokelabsai/curator`. The captured README, dated 25 October 2026 on that commit, is later than the talk. It documents Tinker and Fireworks trainers (`c21`). Context7 indexes that repository on `main` with no release version (`c28`).

## Technical research

### Reasoning-data recipe

OpenThoughts is arXiv 2506.04178, submitted 4 June 2025. The abstract comments do not name a venue (`c3`). The talk-page essay says the paper was published at ICLR 2026. That sentence is contested (`c26`).

The abstract states 53% on AIME 2025, 51% on LiveCodeBench 06/24-01/25, and 54% on GPQA Diamond (`c4`). Section 4.2 keeps at most two question sources and names OpenMath-2-Math, CodeGolf, OpenCodeReasoning, StackExchangePhysics, and OrganicChemistry-PDFs (`c5`). Sampling more answers for fewer questions performs similarly or better than the reverse (`c6`). The 1.2M card annotates each question 16 times with QwQ-32B and counts 850,000 math, 250,000 code, and 100,000 science rows (`c7`). QwQ-32B was the stronger teacher even though it is the weaker model next to DeepSeek-R1 (`c8`). Answer filtering did not beat the unfiltered baseline (`c9`). The code link is `open-thoughts/open-thoughts`, latest commit `e86cf2d` on the page (`c10`).

The recording says John Schulman and colleagues use the data at Thinking Machines. The slide caption on the talk page says he describes the datasets as useful for studying fine-tuning. No Thinking Machines post was opened (`c27`). No customer deployment page for the dataset was captured (`c33`).

### Agent-data recipe

OpenThoughts-Agent is arXiv 2606.24855, submitted 23 June 2026, before this catalog date (`c11`). The introduction states 54.0% on SWE-Bench Verified and 26.2% on Terminal-Bench 2.0, against 41.9% and 25.1% for Nemotron-Terminal-32B (`c12`).

Section 3.5's teacher result is GPT-5.3-Codex versus GLM-4.7-AWQ, about 5% lower on Terminal-Bench 2.0 for the stronger model. It does not say Qwen beat Claude (`c13`). Section 3.3 says task-description rewrites failed. Section 4 still augments the 997 Tezos tasks so scaling can continue after upsampling plateaus (`c14`). The recording's "didn't work" matches section 3.3. It does not cancel section 4.

The appendix separates an about-5-point RL gain over the SFT-only checkpoint from an about-18-point gain of SFT+RL over the Qwen3-8B base (`c15`). The recording's "last few percent" is his summary, not that table. Appendix D.8 pins the agent repo at `4e2b8422`, SkyRL at `ada3bd4f`, and `laude-institute/harbor` at `94f358bc`, as of run start 2026-02-27. The GitHub page's latest commit is later (`c31`). Harbor is a pin, not his employer (`c30`). No Terminal-Bench page listing Bespoke as a core contributor was captured, and no sandbox product was named for the checkpoint layer (`c33`).

### SeeWhy

Dynamic Semantic Tags, on the September blog, are semantic XML tags that bind a value to a product and an attribute (`c16`). The undated report's Table 1 puts card-name accuracy at 50.7% for gpt-4.1-mini, 76.2% for the Llama 3.1 8B base, and 100% for Llama 3.1 8B fine-tuned with GEPA. Rewards move from 98.9% to 98.3%, so the fine-tuned column is not higher on every row. Table 2 puts average latency at 3.41s versus 3.06s and throughput at 310 tok/s versus 440 tok/s (`c17`). The June post states the 15-20x serving-cost line without those percentages (`c18`). The recording's 0% APR example is not on these pages (`c19`).

### Curator and GEPA

The README commit `31585444` installs `bespokelabs-curator` and shows `TinkerTrainerConfig` and `FireworksTrainerConfig` (`c21`, `sn1`–`sn3`). The captured docs site does not mention those trainers. Context7's Tinker SDK id has no `TinkerTrainerConfig` section (`c28`).

GEPA is arXiv 2507.19457. Comments on the abstract say Accepted to ICLR 2026 (Oral). Section 3 shows the current prompt, the trajectory, the score, and the feedback to a reflection model, which proposes revised instructions (`c22`, `c23`). The abstract's six-task line is 6% over GRPO on average and up to 35x fewer rollouts (`c24`). The recording does not say those figures. The slide alt says GEPA where the recording says Japa (`c25`). `pip install gepa` and `gepa.optimize` are on README commit `a1c0d033` (`sn4`, `sn5`). Context7's v0.1.4 tag is a different revision (`c28`).

## Open questions

Nick, Ross, the Microsoft CSO, and slime world (`c32`). A primary Intuit or Credit Karma URL (`c20`). The 0% APR story (`c19`). Whether OpenThoughts was accepted at ICLR (`c26`). A Terminal-Bench contributor list and a named sandbox (`c33`). A Thinking Machines page for the Schulman remark (`c27`).

## Course-platform notes

Learners can separate a spoken summary from the paper's tables (`c13`, `c15`, `c19`). They can also date the SeeWhy blog after the talk (`c16`) and keep the essay's ICLR line off the abstract (`c26`).

## Market-research notes

Actors are Bespoke Labs, Intuit on the report byline, and Credit Karma on the later blog (`c16`, `c17`). Offers are Curator's Tinker and Fireworks trainers at the October 2026 README (`c21`) and GEPA as a prompt optimizer with a named Bespoke affiliation (`c22`). The rewards cell that does not improve is part of the case study, not a footnote (`c17`).

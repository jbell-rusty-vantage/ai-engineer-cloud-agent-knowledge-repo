# Guide: preference targets, verifiable rewards, and the later TypeSafe client

Talk `cJ0EOzey--o`, catalog published 2026-07-31. The YouTube upload date and the 18:04 length are on the video page (`c1`). Storage `created_at` for the transcript is 2026-08-15 and is not a publication date (`c2`).

Directions: `post_training_continual_learning` and `ai_product_ux_human_factors`. Coding-agent architecture, eval design, and model-foundations were not separate teams. Claude Code is an example in the talk. The Q&A aside about a classifier head is not developed here.

## Prerequisites

Read the catalog row and the YouTube upload metadata before treating a later TypeSafe page as part of the talk (`c1`, `c25`). The recording says Tiago Almeida. The catalog title, the YouTube description, and the talk page say Diogo Almeida of TypeSafe AI (`c3`). Those given names are not equated by any captured page.

InstructGPT is arXiv 2203.02155, submitted 4 March 2022 (`c4`). The OpenAI write-up is dated 27 January 2022 (`c5`). Tulu 3 is arXiv 2411.15124 (`c10`). Sutton's essay is dated 13 March 2019 (`c20`).

## Setup

The client that matches the later public API is `typesafe-sdk` at tag v0.7.6, commit `023fdc925d740a6ab4a7a31488b75c90e6bd289e`, dated on the repository page as 25 November 2026 (`c18`). That is after 31 July 2026. The README install line is:

```shell
uv add typesafe-sdk
```

The docs specialist resolved Context7 library id `/typesafe-ai/typesafe-sdk-python` at version v0.7.6 after the MCP quota error. The lines below are copied from the README, not from a Context7 paraphrase (`c18`).

The InstructGPT repository at commit `5c0534c78136809ab0118c5c1b74d159befa2467` holds the model card and labeling instructions. It is the repository the OpenAI post links (`c29`). It is not a TypeSafe training stack.

## Configuration

AllenAI's Tulu 3 reproduction note, at commit `f73ede5e4508b6daa6bdd1be200fb084f57a9f52`, sets a verifiable reward and turns the reward-model multiplier off (`c11`):

```shell
    --apply_verifiable_reward true \
    --output_dir output/rlvr_8b \
    --seed 3 \
    --num_evals 3 \
    --save_freq 100 \
    --reward_model_multiplier 0.0 \
```

The same page says `ppo_vllm_thread_ray_gtrl.py` was removed in commit `bac9393`. The block is historical configuration, not a command to run from the current tree (`c11`). The Tulu 3 abstract names RLVR and does not define it as log error rates of pure correctness (`c10`).

## Code

The README example sends a ticket state and a `Choice` question through `TypeSafeClient.system_one` (`c18`):

```python
from typesafe_sdk import Choice, TypeSafeClient

with TypeSafeClient() as client:
    response = client.system_one(
        state={"ticket": "I was charged twice. Please fix this ASAP."},
        questions={
            "category": Choice(
                instructions="What is this ticket about?",
                criteria={"billing": None, "technical": None, "other": None},
            ),
        },
    )

print(response.choices["category"].choice)
```

The recording does not show this call. TypeSafe's 15 September 2026 post is the first captured page that names RLCD and links `typesafe-ai/system-one-adapter-python` (`c13`).

## Failure modes

The InstructGPT abstract reports that labelers preferred 1.3B InstructGPT outputs to 175B GPT-3 outputs on the authors' prompt distribution (`c4`). It does not say that a reward model punishes uncertainty or that the method drops modes the way a GAN can (`c6`). The undated TypeSafe primer does say preference optimization causes mode dropping and compares that to GAN mode collapse (`c14`). Keep those pages apart.

The recording says RLVR optimizes for log error rates and that TypeSafe is doing something else (`c12`). The YouTube description retrieved on 2026-12-11 says verifiable rewards point the model at real automation (`c24`). The talk page says the speaker explicitly rejects RLVR as the third target (`c24`).

Sutton's essay is about computation, not a ranked stack of task, data, and compute (`c20`). The charter does not say the mission avoids profit. It defines AGI as highly autonomous systems that outperform humans at most economically valuable work, and it says the primary fiduciary duty is to humanity (`c21`).

## Entity

Diogo Almeida is the name on the InstructGPT author line, the GPT-4 contribution section, the TypeSafe team page, and this video's catalog and talk page (`c3`, `c4`, `c7`, `c8`). The team page says CEO, co-inventor of RLHF and InstructGPT, and previously Google Brain. The recording does not use those titles (`c8`). Sasha Sheng is labeled COO and Erik Gafni CTO on that page only (`c9`).

TypeSafe is the company the talk is about. OpenAI is the prior employer in the recording and on the team page. TypeSafe is not OpenAI (`c8`). Garry Tan, Y Combinator, has catalog talk `eBUyTS7SzV4` on 2026-07-17 and no committed bundle. This guide cites his 3 June 2026 post and does not retell that talk (`c22`).

## Industry

At the time of the recording, TypeSafe is described as still stealthy and releasing soon (`c25`). On 15 September 2026, TypeSafe's post and DCVC's note say the company had emerged, with DCVC leading a $40 million Series Seed and Jev in early access (`c13`, `c16`). The homepage's RLCD sentence has no publication date (`c15`).

The Jack & Jill post of 7 October 2026 says a scoring stage moved from Gemini 3.1 Flash Lite to Jev, with 88 percent lower cost and about 50 percent faster completion, and it prints $0.755 versus $0.092 per 1,000 candidates. It labels $500,000 as a projection from expected growth and $265,000 as the current-volume figure (`c17`). The talk named no customer.

Claude Code, on the product page, is a coding agent the user directs: it plans, writes code, runs tests, and opens pull requests (`c23`). Garry Tan's post is one sentence: "We're entering the golden age of just-in-time software." (`c22`).

## Technical research

InstructGPT collects demonstrations, fine-tunes GPT-3 with supervised learning, then fine-tunes further on rankings with reinforcement learning from human feedback (`c4`). The OpenAI post adds the intermediate reward model and PPO, and it says the alignment problems are not fully captured by simple automatic metrics (`c5`). The GPT-4 report says the model was fine-tuned with RLHF and withholds the training method (`c7`).

Tulu 3's abstract lists SFT, DPO, and RLVR (`c10`). The reproduction command is the captured configuration for a verifiable reward with the reward-model multiplier at zero (`c11`). The recording's "log error rates of pure correctness" is not that abstract (`c12`).

TypeSafe's September post contrasts string outputs from RLHF or RLVR with type-safe values and calibrated probabilities from RLCD (`c13`). The primer uses the same three-way split and adds the mode-dropping account (`c14`). The November SDK call is the captured client for that later contract (`c18`). The organization page lists client libraries, including the adapter and the two SDKs, among 12 repositories, and the captured view does not name a weights repository (`c19`).

The talk page describes a 19 percent "more time with AI tools" slide and does not name the study (`c26`). It also reads the detour line as being about RLHF, while the audio is heard as "Arlatech" (`c27`).

## Course-platform notes

Learners should be able to point at the InstructGPT abstract for the preference-ranking step and to say that the GAN sentence is not on that page (`c4`, `c6`). They should be able to say what Tulu 3 names and what it does not define (`c10`, `c12`). A lab that copies the SDK block should date it 25 November 2026, not 31 July (`c18`). Discussion: why a preference reward and a verifiable check are different targets, and why a case study dated 7 October cannot be what the July talk demonstrated (`c12`, `c17`).

## Market-research notes

Actors to keep distinct are Diogo Almeida as named on the team page, TypeSafe, OpenAI as the prior employer, DCVC as the 15 September investor note, Jack & Jill as the 7 October vendor case study, and Garry Tan as the author of the one-sentence post (`c8`, `c16`, `c17`, `c22`). The offer that exists on a dated page after the talk is Jev / System One, not a product the recording names (`c13`, `c25`). The $40 million figure and the 88 percent cost figure belong to those later posts (`c16`, `c17`). No captured page states a measured share of all LLM usage trained with RLHF (`c28`).

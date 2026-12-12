# Guide: data and environment curation for post-training

Video `ewtOo0scUh0`. Mahesh Sathiamoorthy, Bespoke Labs. Catalog published 2026-07-31. Draft.

Earlier Bespoke Labs talk: Ryan Marten, `liG97YXaTSA`, catalog 2025-07-19, OpenThoughts data recipes. Different person. Earlier Intuit talks: Jaspreet Singh, `_zl_zimMRak`, and Udi Menkes, `Owb8g3yDyzo`. Different people, and neither is this Credit Karma example. Terminal-Bench talk `jRCpXUjz4CI` is Alex Shaw and Ryan Marten at Laude Institute. Laude is not assigned to Mahesh (`c30`).

## Prerequisites

The recording assumes SFT, rollouts, and RL environments. The papers assume the named benchmarks. DeepMind is his former lab (`c2`). Do not treat the spoken surname Satyimi as the page spelling (`c1`).

## AI data engineering

Question. What do the two OpenThoughts papers and their code establish about mixing, repeated answers, teachers, and filters?

The reasoning paper is arXiv 2506.04178, submitted 4 June 2025 (`c3`). Keep at most two question sources (`c5`). More annotations on fewer questions can match or beat more questions (`c6`). The released card uses 16 annotations from QwQ-32B (`c7`). That teacher beat DeepSeek-R1 in section 4.6 (`c8`). Do not filter answers (`c9`). Code: `open-thoughts/open-thoughts` at `e86cf2dbbe69ae178aec302be33a3454a7183457` (`c10`).

The agent paper is arXiv 2606.24855, submitted 23 June 2026 (`c11`). Do not rewrite task descriptions if you are copying section 3.3 (`c14`). If you are copying the scaling step, section 4 augments Tezos after upsampling stalls. The teacher comparison on the page is GPT-5.3-Codex versus GLM-4.7-AWQ, not Qwen versus Claude (`c13`).

Failure mode. The essay's ICLR 2026 line is not on the abstract (`c26`). The latest GitHub commit is not the paper's pin (`c31`).

## Post-training and continual learning

Question. What do the pages establish about SFT versus RL, and about the Credit Karma example?

The appendix's RL-specific gain is about 5 points over the SFT checkpoint. The full pipeline's gain over Qwen3-8B is about 18 points (`c15`). The recording's "last few percent" is a different sentence.

SeeWhy, on the undated report, is Llama 3.1 8B fine-tuned with Dynamic Semantic Tags and GEPA. Table 1 card-name cells are 50.7%, 76.2%, and 100%. Rewards fall from 98.9% to 98.3% (`c17`). Table 2 latency is 3.41s to 3.06s and throughput is 310 to 440 tok/s. The 19 September 2026 blog repeats the accuracy and latency lines and adds 15–20× serving cost. It omits throughput (`c16`). The 27 June 2026 post has the cost line and not the table (`c18`). The recording's 0% APR example is not on these pages (`c19`).

No setup snippet for the tag format was copied. The June post describes XML tags around compliance-critical values. It was not treated as a runnable block because the capture renders the tag names as empty braces.

## Developer tooling

Question. What do the Curator repository and docs establish about setup, including Tinker and Fireworks?

Install from README commit `315854449f10a73dfe88c6c7c89274a12e13a4ab` (`c21`, `sn1`).

```bash
pip install bespokelabs-curator
```

Tinker, on that same README (`sn2`, `sn3`):

```bash
pip install bespokelabs-curator tinker
export TINKER_API_KEY="your-tinker-key"
```

```python
from bespokelabs.curator import TinkerTrainer, TinkerTrainerConfig

config = TinkerTrainerConfig(
    base_model="Qwen/Qwen3-8B",
    epochs=3,
    batch_size=4,
    lora_config={"rank": 16, "alpha": 32, "dropout": 0.05},
    checkpoint_every_epoch=True,
)
```

The placeholder is the README's string, not a live key. The captured docs site does not mention Tinker or Fireworks. Context7's Tinker library id does not document `TinkerTrainerConfig` (`c28`). The README's Fireworks section is the same commit and was captured. It is not repeated here because the Tinker block is the configuration the talk's tooling claim needs.

`bespokelabs/Bespoke-Stratos-17k` is a dataset page, not a Curator case study (`c29`). The README citation is a software entry and does not name an arXiv id (`c21`).

## Prompting

Question. What do the GEPA paper and repository establish, and do they name the lab the recording points at with Japa?

The abstract comments say Accepted to ICLR 2026 (Oral). Dimakis's HTML affiliation includes BespokeLabs.ai (`c22`). Section 3 updates a prompt from the trajectory, the score, and text feedback (`c23`). The abstract states 6% over GRPO on average and up to 35x fewer rollouts (`c24`). The slide alt says GEPA. The recording says Japa (`c25`).

Setup from `gepa-ai/gepa` commit `a1c0d0339aaac1b547448c3b7f0aa7eab63ecc47` (`sn4`, `sn5`):

```bash
pip install gepa
```

```python
import gepa

trainset, valset, _ = gepa.examples.aime.init_dataset()

seed_prompt = {
    "system_prompt": "You are a helpful assistant. Answer the question. "
                     "Put your final answer in the format '### <answer>'"
}

result = gepa.optimize(
    seed_candidate=seed_prompt,
    trainset=trainset,
    valset=valset,
    task_lm="openai/gpt-4.1-mini",
    max_metric_calls=150,
    reflection_lm="openai/gpt-5",
)
```

Context7's v0.1.4 docs are a different git revision (`c28`). Do not treat that tag as this commit.

## Three layers

Entity. Sathiamoorthy and Bespoke Labs on the talk page (`c1`). Dimakis on the GEPA paper (`c22`). Intuit and Bespoke Labs on the report byline (`c17`).

Industry. SeeWhy explains a recommended card. The later blog names Credit Karma. The June post does not (`c16`, `c18`). Curator packages generation and two trainer classes (`c21`).

Technical research. Repeated answers and a weaker teacher for OpenThoughts (`c6`, `c8`). A failed rewrite stage that is not the same experiment as Tezos scaling (`c14`). Tags plus a small fine-tune for the card text (`c17`). Reflective prompt edits for the layer the slide calls GEPA (`c23`, `c25`).

## Course-platform notes

Discussion. Why can a weaker teacher win (`c8`)? Why does section 3.3 fail while section 4 still augments Tezos (`c14`)? Which SeeWhy number is the blog, which is the table, and which did the recording not say (`c16`, `c17`, `c19`)?

## Market-research notes

Bespoke Labs sells the curation practice and ships Curator. Intuit is the named collaborator on the report. Credit Karma is named on the September blog, after the talk (`c16`). The rewards rubric is the cell that does not improve (`c17`). GEPA's Bespoke affiliation is on the paper, not a revenue claim (`c22`).

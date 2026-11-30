# Guide — XEd_SRVHBgU

Catalog title: Adaption Labs: Gradient-Free Continual Learning — Sara Hooker, Adaption. Catalog published date: 2026-08-12 (`v-c1`). YouTube upload date on the watch page is 2026-08-12 (`v-c3`). Storage `created_at` for `ai-dot-engineer/XEd_SRVHBgU.txt` is 2026-08-14T02:59:19.635Z (`v-c2`). Those three times are not interchangeable.

Continuity found no earlier Sara Hooker or Adaption Labs talk. Samuel Denton, Applied Compute, video `ZTA0GwpAUak`, is a different person and company. The overlap is the continual-learning topic only.

## Entity

The recording never says Sara Hooker, Adaption, gradient-free, or continual learning (`v-c4`). The catalog title, the YouTube title, and the AI Engineer speaker page name Sara Hooker as co-founder and chief executive of Adaption Labs (`v-c1`, `v-c3`, `v-c15`). Role for the ledger is executive. Division is null. Adaption Labs is the company, not a division of Cohere or Google.

She says she did her PhD and worked at DeepMind and other frontier labs (`v-c5`). The speaker page says she was a research scientist at Google Brain, now part of Google DeepMind, vice president of research at Cohere, and that her doctorate is from Mila (`v-c15`). The recording does not say Google Brain, Cohere, or Mila. DeepMind is not recorded as Google.

She attributes the phrase "the unreasonably narrow path" to herself and to Rosanne Liu, and she says "this is Yans' actual career" (`v-c5`). Yans was not resolved. She says Merve was here and that this is Merve's tweet about GPU poor versus GPU rich (`v-c6`). No surname and no tweet URL were settled, so Merve was not merged with Merve Noyan.

## AI Platforms and Developer Tooling

### What the platform is

AutoScientist, on its product page, is a hosted loop: set an outcome, co-optimize data and training recipes until the model converges, then deploy (`p-c1`, `t-c9`). Tiny AutoScientist is the same loop for models below 10B, in the 0.8B to 8B range (`p-c2`, `t-c10`). Adaptive Data is a hosted data platform with Invent a Dataset, Forge, Blueprint, and Expand Your World, and Expand Your World is described as translating a dataset into 242 languages (`p-c5`). The product pages do not name a paper or the AI Singapore pilot (`p-c3`, `p-c7`). Figures on those pages, including a displayed -96% relative improvement and an 82% quality-gain line, are undefined on the page (`p-c4`, `p-c6`).

### Prerequisites

Python 3.9 or higher (`p-c8`). An Adaption API key. Getting started says a created key cannot be viewed again, and that applications and CI set `ADAPTION_API_KEY`, which `Adaption()` reads (`p-c10`). Context7 has no library id for the Adaption Labs package `adaption`. Setup text is the captured docs, not Context7.

### Setup

The library page says the SDK is generated with Stainless and installs from PyPI (`p-c8`).

```shell
# install from PyPI
pip install adaption
```

The AutoScientist quickstart requires `adaption >= 0.7.0` (`p-c12`). The Adaptive Data quickstart says the current parquet download shape requires `adaption >= 0.9.0`, because earlier releases returned a string and corrupted binary formats (`p-c11`).

```shell
pip install "adaption>=0.7.0"
```

Optional async extra on the library page (`p-c8`):

```shell
pip install adaption[aiohttp]
```

### Configuration

Getting started constructs the client with no key argument when the environment variable is set (`p-c10`).

```python
from adaption import Adaption

client = Adaption()
```

The Adaptive Data quickstart maps Alpaca columns and caps a run (`p-c11`).

```python
column_mapping = {
    "prompt": "instruction",
    "completion": "output",
    "context": ["input"],
}
job_specification = {"max_rows": 5_000}
```

The AutoScientist quickstart creates a run with `client.autoscientist.create`, waits with `wait_for_completion`, and streams the best checkpoint to `best-checkpoint.tgz` (`p-c12`).

### Demonstration

Runbooks live in `adaptionlabs/adaption-runbooks`, latest commit `40b3c6a93022b1dfec59262bdf8248a85b4a7d24` on 17 November 2026, with zero tags (`p-c14`, `t-c14`). The notebook `autoscientist/autoscientist.ipynb` is commit `c88529e49b62cc5cfca6b370084e4085f6a43cdc` and contains `%pip install -q adaption` (`p-c15`). Local start from the overview (`p-c13`):

```shell
export ADAPTION_API_KEY=...
uv run --with adaption --with jupyterlab jupyter lab
```

The docs also link `github.com/adaptionlabs/adaption-api-docs` as the docs source (`p-c16`). They link `github.com/adaptionlabs/adaption-python` for the client tree (`p-c9`). A fetch of that repository URL returned GitHub's not-found page, with no README and no commit SHA (`p-c21`).

### Case study

The 4 August 2026 post says Adaption collaborated with AI Singapore, a national initiative driven by MDDI, IMDA, and NRF, whose SEA-LION models had a first release in December 2023 (`p-c17`). The pilot used Adaptive Data on AISG's SEA-Instruct-2602 dataset and AutoScientist in place of manual hyperparameter optimization (`p-c18`, `t-c21`). Sample counts, about 750,000 new samples, 56 engineering hours, and "under a month" are the post's figures and are not independently defined (`p-c19`, `t-c22`).

### Failure modes

A parquet download is a gzipped tar of shards. `adaption` before 0.9.0 corrupted that binary by returning a string (`p-c11`). The May 2026 launch post names catastrophic forgetting, overfitting on small or low-quality data, and conflicting training signals as the usual reasons training attempts fail outside a frontier lab (`t-c25`). None of the ten platform pages names an arXiv id for AutoScientist or Adaptive Data (`p-c20`).

## Post-Training and Continual Learning

### What the talk says

She says the question is intelligence that continuously adapts. A few weeks before the talk they released Auto Scientist, which co-optimizes from data through alignment and self-evolves for the domain, and she says it outperformed research staff because staff know certain model types while the search covers architectures, sizes, and dense and mixture-of-experts models (`v-c7`). It only paid off when data quality was co-optimized instead of leaving data creation to the agent. The win-rate figures sit at 60 plus because the budget let what she calls the genetic flow exit above 60 (`v-c8`). They announced a beta about four weeks earlier. Demand she names is medical, sciences, legal, and code. They will cover 242 languages from day one (`v-c9`). The product page's vertical list is medical, technology, finance, and enterprise (`p-c4`). Those lists stay unmixed.

In questions she says probably fewer than 5,000 people know how to train frontier models at scale, and that agentic and post-training compute do not require the same GPU hoarding (`v-c11`). She distinguishes AutoScientist, which she says lets people customize models locally, privately, or inside a company, from the open-source question, and she says she does not claim open source carries no risk (`v-c12`). An AutoScientist for harnesses would only work if the harness is co-optimized with the model (`v-c13`). She says she is not telling everyone to use a 0.8B, that size still matters, and that the speech-to-text renders the pretraining remark as "four exercise" their model again (`v-c14`). The YouTube description rewrites that remark as quadruple (`v-c3`). The recording's words are "four exercise." The beta offers the GPUs for free (`v-c18`).

### What the pages publish

The homepage says the platform covers custom model training, data optimization, and continuous learning at inference (`t-c1`). The 9 October 2026 post What Is Adaptive AI labels Adaptive AI's learning method as inference-time, gradient-free adjustments, and traditional AI's method as gradient-based retraining (`t-c3`). It defines gradient-free adaptation as changing outputs without altering permanent core weights, and it says applying that at inference is how builders get continual learning (`t-c4`). The same section says many test-time methods still update weights and points at arXiv:2411.03687. It gives no Adaption algorithm, parameters, or method repository for that layer (`t-c5`).

The AutoScientist overview is a different loop. Each run adds data, then trains with SFT or DPO, LoRA or full fine-tuning, and the current hyperparameter recipe, then measures against `target_win_rate` and records loss, learning rate, and gradient norm (`t-c11`). Instruction datasets are for supervised fine-tuning. Preference pairs are for DPO (`t-c12`). That shipped loop is gradient-based (`t-c23`). The 13 May 2026 launch post says real-time adaptation without training is near-future work (`t-c7`). Its 35 percent average and the move from 48 percent to 64 percent win rate are the vendor's in-house comparison (`t-c8`). The recording does not state those percentages. It states the 60-plus budget stop (`v-c8`).

### Paper

arXiv:2610.01674, Invent a Dataset: Measuring Dataset Generation Abilities with Zero Seed Data, by Shivalika Singh, Andrija Djurisic, Gbemileke Onilude, Sudip Roy, and Sara Hooker, submitted 1 October 2026 and revised as v2 on 18 October 2026 (`t-c15`). The abstract describes a prompt-based system that builds post-training datasets from a description when no seed data exists, and it states 17 percent relative quality gains and 19 percent relative diversity gains. The abstract names no code repository. PDF locator: `https://arxiv.org/pdf/2610.01674`.

The HTML affiliates the authors with Adaption. The downstream comparison post-trains Llama-3.3-70B-Instruct, Gemma-4-31B-it, and Qwen3.5-9B with LoRA SFT on 20K Medical QA samples. AutoScientist picks one hyperparameter configuration on one variant, and that configuration is applied to every generator's dataset (`t-c16`). The Invent API fine-tune ranks first on 54 percent of held-out medical prompts for Llama-3.3-70B and on 41 percent for Gemma-4-31B-it (`t-c17`). The company post dated 1 October 2026 says a model trained on 20,000 Invent API samples won outright on 54 percent of the same questions (`t-c20`). Limitations: the method produces instruction and preference datasets for SFT and alignment, and it does not yet produce tool-call traces or multi-step agentic trajectories (`t-c18`). The only `github.com` URL on the HTML is `tatsu-lab/stanford_alpaca`, cited as Stanford Alpaca (`t-c19`).

No captured page links a public gradient-free continual-learning repository (`t-c24`). EvoCL, arXiv:2504.01219, is a different paper and is not used here.

## Model Foundations and Behavior

She says she wrote a paper called So Death of Scaling, that pretraining size is not the most lucrative axis, and that an Open LLM Leaderboard chart of the daily best small model under 13B versus larger models flips over time (`v-c10`). Pretraining compute, in her account, has to be co-located and large. Inference compute can be more distributed (`v-c10`).

The SSRN page opened for that title is On the Slow Death of Scaling, Sara Hooker, abstract 5877662, DOI 10.2139/ssrn.5877662, affiliation Adaption (`m-c1`). Written 6 December 2025, posted 12 December 2025, last revised 6 January 2026, 30 pages (`m-c2`). The abstract says scaling model size and training data has been the accepted formula, and that the relationship between training compute and performance is highly uncertain and rapidly changing (`m-c3`). The page lists no arXiv id (`m-c4`). Delivery.cfm returned the abstract HTML, not the essay PDF (`m-c5`). The under-13B comparison is not in the captured essay text (`m-c6`). An abstract supports that this essay exists and what the abstract says. It does not support how her chart was computed.

The speaker page links a different SSRN URL, abstract 4957834, under the same short title. That URL returned HTTP 410 and SSRN's notice that the paper is under review or has been removed (`v-c16`). Nothing captured shows that 4957834 and 5877662 are the same posting (`v-c17`).

### What the leaderboard page measures

The current About page evaluates six tasks with the Eleuther harness: IFEval at 0 shots, BBH at 3 shots, MATH Level 5 at 4 shots, GPQA at 0 shots, MuSR at 0 shots, and MMLU-PRO at 5 shots, with the metrics named on that page (`m-c7`). It defines a pretrained model separately from continuously pretrained, domain fine-tuned, chat, and merge types (`m-c16`). v1 was archived in June 2024 and scored a different suite (`m-c8`). The 26 June 2024 Hugging Face post says v1 had saturated, shown contamination, or contained errors (`m-c10`). The archive points reproduction at `EleutherAI/lm-evaluation-harness` tree `b281b0921b636bc36ad05c0b0b0763bd6dd43463` (`m-c9`).

`EleutherAI/lm-evaluation-harness` at commit `d6de81643928d653435c431bae19945d41d32520` (14 September 2026) says the harness is the Open LLM Leaderboard backend (`m-c13`, `m-c14`). The About page says current results are reproduced from the Hugging Face fork `huggingface/lm-evaluation-harness` at `main`, with `--tasks=leaderboard`, because its pull requests are not all merged upstream (`m-c15`). Context7's library id is `/eleutherai/lm-evaluation-harness`. Its leaderboard install section uses `pip install -e ".[math,ifeval,sentencepiece]"`, which is a different file from the captured README's `pip install -e .` and `pip install "lm_eval[hf]"`. The README capture was not overwritten. Context7 did not return a literal `--tasks=leaderboard` command. That command is the About page (`m-c15`).

The Space heading says the leaderboard is archived (`m-c12`). The contents dataset lists `#Params (B)` and 4,576 rows (`m-c11`). That table was not used to recompute her under-13B ratio (`m-c6`).

README install at the captured commit (`m-c13`):

```shell
git clone --depth 1 https://github.com/EleutherAI/lm-evaluation-harness
cd lm-evaluation-harness
pip install -e .
```

```shell
pip install "lm_eval[hf]"
```

## Course-platform notes

Prerequisites are the AutoScientist overview's loop stages (`t-c11`) and the distinction between that loop and the gradient-free sentence on the adaptive-AI post (`t-c3`, `t-c23`). A lab can install `adaption`, set `ADAPTION_API_KEY`, and run the quickstart only against a key the learner already holds (`p-c8`, `p-c10`, `p-c12`). Discussion: which sentence is the recording's 60-plus budget stop (`v-c8`), and which numbers are the May 2026 post's 35 percent and 48-to-64 percent (`t-c8`)? Which SSRN id was opened as the live abstract (`m-c1`), and which id on the speaker page returned 410 (`v-c16`, `v-c17`)?

## Market-research notes

Actors: Adaption Labs; Sara Hooker as co-founder and chief executive on the speaker page (`v-c15`); AI Singapore with MDDI, IMDA, and NRF (`p-c17`). Offers: AutoScientist and Tiny AutoScientist (`p-c1`, `p-c2`); Adaptive Data including Expand Your World at 242 languages (`p-c5`); the Python SDK on PyPI (`p-c8`); a beta she says includes free GPUs (`v-c18`). Dates: catalog and YouTube 2026-08-12 (`v-c1`, `v-c3`); AutoScientist launch post 2026-05-13 (`t-c6`); AI Singapore post 2026-08-04 (`p-c17`); adaptive-AI explainer 2026-10-09 (`t-c3`); Invent a Dataset v2 2026-10-18 (`t-c15`); SSRN essay written 2025-12-06 and posted 2025-12-12 (`m-c2`). The 35 percent, 56 hours, and product-page percentages stay vendor figures (`t-c8`, `t-c22`, `p-c4`).

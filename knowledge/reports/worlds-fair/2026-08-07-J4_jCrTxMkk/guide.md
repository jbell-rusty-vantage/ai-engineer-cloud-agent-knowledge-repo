# Guide — Compression at the Edge

Video `J4_jCrTxMkk`. Catalog title: Compression at the Edge — NVIDIA, Unsloth, HuggingFace, Ollama. Catalog published date: 2026-08-07. Storage `created_at` for the transcript object is 2026-08-15T03:58:45.507Z and is not that publication date. The World's Fair 2026 page dates the event June 29–July 2, 2026, in San Francisco, at Moscone West. Status of this bundle stays `draft`.

This guide follows four directions: `inference_model_systems`, `model_foundations_behavior`, `evaluation_testing_benchmarking`, and `post_training_continual_learning`. Application domains stay facets. Unsloth, Hugging Face, and Ollama are not NVIDIA divisions. NVIDIA Nemotron is the moderator's division. NVIDIA Model Optimizer is the quantization-tool division. They are not the same group.

## Prerequisites

- Treat the catalog `Published` column, the June 29–July 2 event window, and storage `created_at` as three different times (`c1`, `c2`, `c3`).
- Read speaker names from the talk page. The automatic transcript does not carry the surnames Han, Beevi, Noyan, and Sareen (`c4`).
- Chris Alexiuk already appears, with the same NVIDIA Nemotron division, on transmitted talk `FWMJQDH3iK0`. That panel is about open models, Prime Intellect, and Arcee. This one is about compression. Do not reuse its claims as this panel's results (`c5`).
- Daniel Han's earlier catalog talk is `TKmfBnW0mQA` (2024-07-31, Unsloth). Merve Noyan's earlier catalog talk is `OV56RddyFuU` (2026-05-13, Hugging Face, Hermes Agent). Neither has a committed bundle (`c6`).
- A search snippet is not a source. The sentences below cite claims whose pages were opened.

## Setup

NVIDIA Model Optimizer's Hugging Face PTQ example loads a recipe instead of separate `--qformat` and `--kv_cache_qformat` flags. The built-in recipe on the captured README is `general/ptq/nvfp4_default-kv_fp8_cast` (`c9`, `sn1`).

```bash
python hf_ptq.py \
  --pyt_ckpt_path <huggingface_model_card> \
  --recipe general/ptq/nvfp4_default-kv_fp8_cast \
  --export_path <quantized_ckpt_path>
```

When a recipe is not used, KV-cache format is `--kv_cache_qformat`. The captured README says the default is `fp8_cast`. An NVFP4 body with a calibrated NVFP4 KV cache is a different command (`c9`, `sn2`).

```bash
python hf_ptq.py --pyt_ckpt_path <model> --qformat nvfp4 --kv_cache_qformat nvfp4 --export_path <path>
```

QLoRA's reference repository configures 4-bit loading with `BitsAndBytesConfig`, `nf4`, and double quantization (`c16`, `sn4`). Unsloth's captured Llama 3.1 Alpaca notebook sets `load_in_4bit = True` before `FastLanguageModel.from_pretrained`. That notebook path is a raw file on `unslothai/notebooks`, not a commit the raw URL printed (`c17`).

Quantization-aware distillation in the captured Model Optimizer example quantizes `Qwen/Qwen3-8B` with `general/ptq/nvfp4_default-kv_fp8`, then trains against the same model as teacher (`c19`, `sn3`). Context7 was over its monthly quota. The docs calls used the HTTPS API for Model Optimizer 0.48.0, bitsandbytes 0.50.2, Unsloth on `main`, and TRL `v1.16.0`. Those version labels are the API tags, not sentences inside the excerpt bodies (`c20`).

## Configuration

The shipped Model Optimizer recipe `nvfp4_default` is NVFP4 (E2M1, block-16, FP8 block scales) weight-and-activation 4-bit on every linear. `nvfp4_default-kv_fp8` keeps that body and uses an FP8 KV cache with max calibration. `nvfp4_experts_only` limits NVFP4 to MoE routed experts and leaves dense layers, shared experts, and attention in BF16 (`c8`).

The NVFP4 blog, dated June 24, 2025, describes the same E2M1 layout, one shared FP8 scale per 16 values, and a second-level FP32 scale per tensor. It says the footprint is about 3.5 times smaller than FP16. The recording, as read for intake, states the 16-wide FP8 scale and does not state the E2M1 layout, the FP32 scale, or the 3.5x figure (`c7`).

gpt-oss is a different 4-bit format. The `openai/gpt-oss-20b` card says the MoE weights were post-trained in MXFP4, that the 20B model runs within 16 GB, and that `gpt-oss-120b` runs on one 80 GB GPU. Ollama's August 5, 2025 post says those MoE weights are 4.25 bits per parameter and that Ollama serves MXFP4 without a further quantization (`c13`). Hugging Face Hub's Ollama doc defaults to `Q4_K_M` when that scheme is in the repository. That default is not MXFP4 (`c14`).

## Code

The QAD block below is copied from `examples/llm_qat/README.md` at commit `28ec42150ae18b08a85a374ea0e9c97f789c3165` (`c19`, `sn3`).

```bash
# 1. Quantize
python quantize.py \
  --model_name_or_path Qwen/Qwen3-8B \
  --dataset_config configs/dataset/blend.yaml \
  --recipe general/ptq/nvfp4_default-kv_fp8 \
  --output_dir qwen3-8b-quantized

# 2. Train with distillation
accelerate launch --config-file configs/accelerate/fsdp2.yaml train.py \
  --config configs/train/qad_nvfp4.yaml \
  --model_name_or_path qwen3-8b-quantized \
  --teacher_model Qwen/Qwen3-8B \
  --output_dir qwen3-8b-qad-nvfp4

# 3. Export
python export.py --pyt_ckpt_path qwen3-8b-qad-nvfp4 --export_path qwen3-8b-qad-deploy
```

The QLoRA configuration block is copied from `artidoro/qlora` at commit `7f4e95a68dc076bea9b3a413d2b512eca6d004e5` (`c16`, `sn4`).

```python
    model = AutoModelForCausalLM.from_pretrained(
        model_name_or_path='/name/or/path/to/your/model',
        load_in_4bit=True,
        device_map='auto',
        max_memory=max_memory,
        torch_dtype=torch.bfloat16,
        quantization_config=BitsAndBytesConfig(
            load_in_4bit=True,
            bnb_4bit_compute_dtype=torch.bfloat16,
            bnb_4bit_use_double_quant=True,
            bnb_4bit_quant_type='nf4'
        ),
    )
```

Identifying a super weight in the paper's repository is one line, copied from `scripts/figure3_how_to_identify_superweight.sh` at commit `232e4eeb3039fb95132d93e8beba38bba28dd9a5` (`c12`, `sn5`).

```bash
python analyze.py plot-down-proj-input-output
```

## Failure modes

- On the Unsloth GLM-5.2 page, dynamic 1-bit is about 76.2% top-1 and 86% smaller, and the analysis calls that case only 24% less capable. The opening's "about 18% less accurate" belongs to dynamic 2-bit at about 82% accuracy and 84% smaller (`c10`).
- The talk page says the spoken 1.5 TB to 250 GB cut is called 86% and that the rounded sizes imply about 83.3% in decimal units (`c11`).
- Table 1 of the Super Weight paper is a pruning result: Llama-7B average accuracy 70.11 to 35.14, WikiText-2 perplexity 5.67 to 1211.11, C4 7.08 to 763.65, when the scalar `layers[2].mlp.down_proj.weight[3968, 7003]` is removed. The recording's "about 20 percent" is not that table (`c12`).
- Accuracy can stay within about 1–2 percent while answers flip. The paper's Spearman correlation of KL-divergence with percent flips on MMLU is 0.981. Up to 13.6% flips appear for schemes other than GPTQ W8A16 (`c15`).
- The named TRL notebook path `examples/notebooks/sft_trl_lora_qlora.ipynb` returns 404 on `huggingface/trl` `main`. Do not copy a command from that path (`c21`).
- No separate primary page was found for the phone-sized vision-language model anecdote, for a paper that compares a 35B BF16 model with a 120B 4-bit model at the same disk budget, or for a paper that is the linear-attention long-context quantization failure (`c22`).

## Entity

Chris Alexiuk moderates. The talk page says he introduces himself as a NVIDIA product research engineer working on Nemotron. Daniel Han is from Unsloth. Asma Beevi builds NVIDIA Model Optimizer. Merve Noyan is from Hugging Face. Parth Sareen is from Ollama (`c4`).

The same Chris Alexiuk, NVIDIA Nemotron, is on `FWMJQDH3iK0` (`c5`). Daniel Han's catalog row `TKmfBnW0mQA` and Merve Noyan's catalog row `OV56RddyFuU` are earlier and are not this bundle (`c6`). Asma Beevi and Parth Sareen have no earlier ledger match.

NVIDIA Model Optimizer's repository is `NVIDIA/Model-Optimizer`. bitsandbytes is `bitsandbytes-foundation/bitsandbytes`. The Super Weight code that was captured is `mengxiayu/LLMSuperWeight`, which the paper HTML does not link (`c8`, `c12`). REAP's HTML names `CerebrasResearch/reap`. The abstract page does not (`c26`).

## Industry

Four companies sit on one panel and stay separate. NVIDIA's captured offer on this question is the NVFP4 format, dated June 24, 2025, and Model Optimizer recipes that export checkpoints (`c7`, `c8`). Unsloth's captured GLM-5.2 page is the public write-up of dynamic 1-bit and 2-bit GGUF quants of a 1.5 TB model. The 24% figure is the 1-bit case. The 18% figure is the 2-bit case (`c10`). Unsloth's January 27, 2025 post says DeepSeek-R1 671B was quantized to a 131 GB 1.58-bit dynamic GGUF, an 80% cut from 720 GB, with some layers left higher than the MoE layers at 1.5-bit (`c18`). Ollama's August 5, 2025 post says it serves gpt-oss MXFP4 without requantizing (`c13`). Hugging Face Hub's Ollama integration is a different default, `Q4_K_M` (`c14`).

The talk page says that after the GGML team joined Hugging Face, the Hugging Face speaker moved further into llama.cpp, and its further-reading line labels the announcement 2026-02-20. This bundle did not open that announcement (`c4`).

No captured page names the companies behind the "millions" of reranker-distillation savings. That case study stays unresolved (`c22`).

## Technical research

### Inference and model systems

NVFP4, as the June 24, 2025 blog defines it, is an E2M1 4-bit float with a shared FP8 scale on each block of 16 values and an FP32 scale per tensor. The blog's memory comparison is about 3.5x versus FP16 and about 1.8x versus FP8 (`c7`).

Model Optimizer's recipe file separates the body scheme from the KV-cache scheme. `nvfp4_experts_only` is the captured statement that attention can stay in BF16 while routed experts go to NVFP4 (`c8`). The Hugging Face example's recipe flag overrides `--qformat` (`c9`).

REAP, arXiv:2510.13999, revised May 13, 2026, scores an expert by the average of router gate value times activation L2 norm on tokens where that expert is active, and prunes the lowest scores. The code link is on the HTML paper, not the abstract (`c26`).

The Rubin architecture post says Rubin accelerates attention by combining activation sparsity with adaptive compression, and that one path loads dense QK intermediate scores into a structured 2:4 sparse form. The captured section says "activation sparsity". It does not use the phrase "dynamic activation sparsity" (`c27`).

gpt-oss MXFP4 and Hub `Q4_K_M` are different defaults (`c13`, `c14`).

### Model foundations and behavior

A super weight, in section 3 of arXiv:2411.07191v2 (revised July 7, 2025; submitted November 11, 2024), is a single scalar that is not necessarily the largest weight and that matters more than thousands of other outliers. For Llama-7B the directory entry is layer 2, `mlp.down_proj`, coordinates `[3968, 7003]`. Pruning that scalar is Table 1, not a 20% quantization result (`c12`). The paper's abstract also says that preserving the super weight and clipping other outliers lets round-to-nearest quantization use larger block sizes. That sentence is the quantization claim. It does not state a 20% accuracy drop (`c12`).

The 35B-versus-120B comparison and a paper for linear-attention quantization failure on long context were searched and not identified (`c22`).

### Evaluation

Accuracy is Not All You Need, arXiv:2407.09141, submitted July 12, 2024, with authors at Microsoft Research, Bangalore, on the HTML page. Section 2 defines flips as answers that change from correct to incorrect and the reverse, and defines KL-divergence as the mean token-level KL between the baseline and quantized option distributions. Section 4.1 states a Spearman correlation of 0.981 between KL-divergence and percent flips on MMLU. The introduction says most accuracy gaps are at most about 2 percent while flips can be at least 5 percent, and that schemes other than GPTQ W8A16 show up to 13.6% flips (`c15`). The talk page says the moderator recommends this paper. The Spearman figure is the paper's, not a number the intake found in the recording (`c4`, `c15`).

The Leaderboard Illusion, arXiv:2504.20879, revised May 12, 2025, says preferred providers can test private variants and publish the best score, and that this best-of-N selection inflates the published arena rating. Shivalika Singh is affiliation index 1. The HTML affiliation list begins with Cohere Labs and Cohere. The talk page says the Hugging Face speaker refers to work by Singh and colleagues, likely this paper. "Likely" is the page's hedge (`c23`).

### Post-training

QLoRA, arXiv:2305.14314, stores the base weight as 4-bit NormalFloat and dequantizes it to BF16 for the forward and backward pass. Gradients are computed for the BF16 LoRA adapters. The abstract footnote names `artidoro/qlora` and `TimDettmers/bitsandbytes` (`c16`).

The NVFP4 QAD report, arXiv:2601.20088v3, March 3, 2026, says QAD distills a full-precision teacher into a quantized student with a KL-divergence loss, and that this is aimed at models whose post-training already includes SFT, RL, and merging, where matching the original loss and data is impractical. The HTML names Model Optimizer's `examples/llm_qad` (`c24`).

The captured `llm_qat` README is the setup that uses recipe `general/ptq/nvfp4_default-kv_fp8` and a teacher checkpoint (`c19`). The TRL notebook the scout named is not on `main` (`c21`).

## Course-platform notes

Learning objectives use `c7`, `c8`, `c9`, `c12`, `c15`, `c16`, and `c19`.

- Run the captured `hf_ptq.py` recipe command and say what the recipe overrides.
- Separate the Super Weight paper's prune-one-scalar table from a spoken "20 percent".
- Compute the difference between an accuracy gap and a flip, using the paper's own definitions.
- Trace one QAD command from quantize, to teacher, to export, and name the recipe string.

Prerequisites: catalog date versus event date versus storage time (`c1`, `c2`, `c3`); Nemotron is not Model Optimizer (`c4`, `c5`).

Discussion: which Unsloth sentence is the 1-bit quant, and which is the 2-bit quant (`c10`)? Why is the talk page's 83.3% arithmetic not the spoken 86% (`c11`)?

## Market-research notes

Actors are Chris Alexiuk (NVIDIA Nemotron), Asma Beevi (NVIDIA Model Optimizer), Daniel Han (Unsloth), Merve Noyan (Hugging Face), and Parth Sareen (Ollama) (`c4`). Offers with captured pages are NVFP4 and Model Optimizer recipes (`c7`, `c8`), Unsloth dynamic GGUF for GLM-5.2 and for DeepSeek-R1 (`c10`, `c18`), Ollama's native MXFP4 serving of gpt-oss (`c13`), and the QAD report's NVFP4 recovery path (`c24`).

Dates to keep apart: catalog published 2026-08-07 (`c1`); event June 29–July 2, 2026 (`c3`); NVFP4 blog June 24, 2025 (`c7`); Super Weight submitted November 11, 2024 and revised July 7, 2025 (`c12`); Accuracy paper July 12, 2024 (`c15`); Leaderboard Illusion revised May 12, 2025 (`c23`); Unsloth DeepSeek post January 27, 2025 (`c18`); Ollama gpt-oss post August 5, 2025 (`c13`); QAD report March 3, 2026 (`c24`); pages retrieved 2026-12-05.

No price, headcount, or funding figure is taken from the August packet. The reranker "millions" sentence has no named operator (`c22`).

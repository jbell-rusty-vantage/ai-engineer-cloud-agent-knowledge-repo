# Compression at the Edge — J4_jCrTxMkk

Catalog publication date 2026-08-07. The event page places AI Engineer World's Fair 2026 on June 29–July 2 at Moscone West in San Francisco. The transcript object was stored on 2026-08-15. Those three times are not interchangeable (`c1`, `c2`, `c3`).

The talk page names moderator Chris Alexiuk (NVIDIA, Nemotron), Daniel Han (Unsloth), Asma Beevi (NVIDIA Model Optimizer), Merve Noyan (Hugging Face), and Parth Sareen (Ollama). Chris Alexiuk's Nemotron appearance on `FWMJQDH3iK0` is a different panel (`c4`, `c5`). Daniel Han and Merve Noyan have earlier catalog rows and no committed bundles (`c6`).

## Findings

NVFP4, in NVIDIA's June 24, 2025 blog, is E2M1 with an FP8 scale on every 16 values and an FP32 scale per tensor. The blog's memory figure is about 3.5x versus FP16. Model Optimizer recipes split that body from the KV cache: `nvfp4_default-kv_fp8` is W4A4 on linears plus an FP8 KV cache, and `nvfp4_experts_only` leaves attention in BF16 (`c7`, `c8`, `c9`).

gpt-oss uses MXFP4 on MoE weights. Ollama's August 5, 2025 post says it serves that format at 4.25 bits per parameter without a second quantization. Hugging Face Hub's Ollama default is `Q4_K_M` when the repo contains it (`c13`, `c14`).

Unsloth's GLM-5.2 page states dynamic 1-bit at about 76.2% top-1 and 86% smaller, and calls that case only 24% less capable. The opening's about 18% less accurate is the dynamic 2-bit quant, at about 82% accuracy and 84% smaller. The talk page says the spoken 1.5 TB to 250 GB cut is called 86% while the rounded sizes imply about 83.3% (`c10`, `c11`).

The Super Weight paper's Table 1 is a prune of one Llama-7B scalar, `layers[2].mlp.down_proj.weight[3968, 7003]`: average accuracy 70.11 to 35.14 and WikiText-2 perplexity 5.67 to 1211.11. That is not a 20% quantization result (`c12`).

Accuracy is Not All You Need defines flips and a token-level KL, and it reports a Spearman correlation of 0.981 on MMLU. The Leaderboard Illusion documents private best-of-N arena submissions. The talk page marks the Singh identification as likely (`c15`, `c23`).

QLoRA keeps the base in 4-bit NormalFloat and trains BF16 LoRA adapters. The NVFP4 QAD report uses KL divergence against a full-precision teacher. The captured `llm_qat` README runs that path with recipe `general/ptq/nvfp4_default-kv_fp8` (`c16`, `c19`, `c24`).

REAP's HTML defines a router-and-activation saliency and links `CerebrasResearch/reap`. The Rubin post describes activation sparsity that stores intermediate attention scores in a structured 2:4 form (`c26`, `c27`).

The open hunts are the unnamed 35B-versus-120B paper, a linear-attention quantization paper, a primary page for the phone VLM, a named reranker-distillation operator, and the missing TRL notebook path (`c21`, `c22`).

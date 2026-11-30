# Scaling up continual learning

Video `zL1kLftVTlo`, catalog Published 2026-08-12 (`c2`). Storage time is not that publication date (`c3`). The speaker page names Ronak Malde as co-founder and chief executive of Trajectory (`c4`). The recording says he started Trajectory after a two billion acquisition at DeepMind (`c1`). The question is which public paper, repository, benchmark, and product page the talk's method actually matches.

## Findings

The recording scores SFT, DPO and RLHF, and GRPO on four properties, and compares a sequence-level GRPO score to an essay marked 87 out of 100 (`c6`). It then describes one model as its own teacher: a privileged hint in the teacher prompt, and the student matched at every token (`c7`).

Two papers match those two names. On-Policy Self-Distillation, arXiv 2601.18734, uses one model as teacher and student and names `siyan-zhao/OPSD` (`c8`, `c9`, `c17`). Self-Distillation Policy Optimization, arXiv 2601.20802, writes a per-token KL in section 2, and the HTML author block names `lasgroup/SDPO` (`c10`, `c18`). Trajectory's May 2026 field note writes the loss as a per-token reverse KL and attributes the hint recipe to Hübotter et al. (`c12`).

On the SDPO paper's February–May 2025 LiveCodeBench v6 slice, Qwen3-8B reaches 48.8% with SDPO and 41.2% with GRPO (`c11`). That leaderboard page does not list those rows (`c16`). Trajectory's own APEX-Agents figure is GPT-OSS-120B, SDPO++ at 25% against a 5% zero-shot baseline (`c13`). The recording's 12B mercur-apex result and its token-collapse count are not on those pages (`c14`). APEX-Agents is Mercor's benchmark, with a 250-step cap in the v1 HTML and a 100-step default in the Archipelago example (`c15`).

The recording's step-level divergence weights were not found in the captured method pages (`c21`). Anchored residual guidance is a separate June 2026 abstract that does not name Trajectory (`c20`). OpenClaw-RL is a Gen-Verse repository; Trajectory's pages do not name OpenClaw (`c22`).

Trajectory's docs install `trajectory-sdk` and say the customer's harness runs the loop (`c24`, `c29`). The manifesto says control surface. The recording says control plane (`c23`). The speaker calls the present stage pseudo-continual learning (`c27`). The captured numeric customer result is Trajectory's Harvey LAB note, 5.8% all-pass for post-trained Nemotron 3 Ultra (`c25`). Decagon and Rogo have no captured deployment metric (`c26`).

Earlier continual-learning talks on the same catalog day are Samuel Denton at Applied Compute (`ZTA0GwpAUak`), Sara Hooker at Adaption Labs (`XEd_SRVHBgU`), and Yu Su at NeoCognition (`I6aiEf3aEFQ`). They are different speakers and companies. The catalog row immediately before this one is Parth Asawa on measuring continual learning (`iqloyWCGYQQ`).

## Open questions

- A public implementation of the step-level divergence weights (`c21`).
- A page that states the spoken 12B APEX-Agents result or the spoken token collapse (`c14`).
- A Decagon or Rogo page that reports a Trajectory deployment (`c26`).
- A public source repository for the Trajectory platform (`c30`).

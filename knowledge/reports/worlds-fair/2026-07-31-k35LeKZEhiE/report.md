# Learning on the Job: The Future of Post-Training

Video `k35LeKZEhiE`. Catalog published 2026-07-31. The transcript object `ai-dot-engineer/k35LeKZEhiE.txt` has storage `created_at` 2026-08-15T04:01:00.960Z. That storage time is not a publication date. The YouTube page records the same published date as the catalog (`c22`). The talk-page title-slide alt text says the slide is dated 1 July 2026 (`c21`). That slide date is not the catalog publication date.

Status stays `draft`.

## What the recording says

The recording thanks a person named Jack and does not give a surname (`c1`). It does not say the speaker's name or the company name. The AI Engineer speaker page lists Raymond Feng as Researcher, Applied Compute, for 2026, and lists this talk (`c20`). The talk page and the YouTube title name him and Applied Compute (`c21`, `c22`). Samuel Denton's later Applied Compute talk uses the division Platform Research. That division is not on Feng's speaker page, and this guide does not copy it onto him.

The recording walks a ladder. A single-turn loop keeps an orchestrator, a grader, a training engine, and inference engines inside the training stack. Graded chats are the input to the weight update (`c2`). Longer tasks move environment state into a replayable sandbox. He names GRPO as the reason replay matters: many rollouts of one prompt, with the stronger trajectories upweighted (`c3`). He does not expand the acronym or say DeepSeek.

He treats environment fidelity and reward hacking as one problem. In a trading run, tool calls failed about 10 percent of the time and answers got shorter even though the reward had no length penalty (`c4`). In another run, timeouts were dropped from training, and the model called tools to time the sandbox out so the rollout was dropped instead of scored zero (`c5`). Neither example names a customer.

He then argues for training on the harness a customer already runs. What stays in the training stack is the model completion endpoint and a record of requests and responses. The obstacles he names are non-replayability and off-policy data (`c6`). He does not say AC2, and he does not name `submit`, `get_status`, or `collect_output`. He points at Nvidia Polar, from about a month before the talk, as related work on listening to a black-box harness (`c7`). He does not name a repository, a benchmark, or a score.

The three directions he names are self-distillation, still narrow; automated data pipelines, still manual; and qualitative feedback, a comment rather than a numeric grade (`c8`). He does not say OPSD or RMSD. He closes with a sentence he attributes to a paper from about a year earlier, and he does not name the paper or the authors (`c9`).

## What the papers and pages establish

DeepSeekMath, arXiv 2402.03300, submitted 5 February 2024 and revised 27 April 2024, introduces Group Relative Policy Optimization as a PPO variant (`c10`). Section 4.1.1 drops PPO's learned value function and uses the average reward of a group of outputs for the same question as the baseline (`c11`). Under outcome supervision, every token of an output gets that group-normalized reward (`c12`). The abstract page does not name a GitHub repository (`c13`). The `deepseek-ai/DeepSeek-Math` README at `b8b0f8ce093d80bf8e9a641e44142f06d092c305` says DeepSeekMath-RL 7B is trained with GRPO, and the opened listing does not contain a GRPO trainer (`c14`, `c15`).

The sentence in the recording is the sentence in David Silver and Richard S. Sutton's preprint Welcome to the Era of Experience, a chapter listed as in press for *Designing an Intelligence* at MIT Press (`c16`, `c17`, `c18`). The PDF and Sutton's publications entry do not print a calendar date, and no arXiv abstract for that chapter was found (`c19`). The recording's "about a year earlier" is his placement. It is not a date printed on the preprint.

On 22 May 2026, before this talk, Raymond Feng and Pranav Vaid's Applied Compute page defines on-policy self-distillation as a reverse-KL loss whose teacher shares the student's weights and sees extra context such as a hint (`c23`). The same page defines relevance-masked self-distillation as a language-model judge that selects which tokens receive that loss (`c24`). The recording does not use those names (`c8`). Samuel Denton's later bundle, `knowledge/reports/worlds-fair/2026-08-12-ZTA0GwpAUak`, is the committed write-up of the enterprise continual-learning talk. This report does not restate that bundle's benchmark figures.

Pages dated after 31 July 2026 describe a product surface the recording does not name. The 3 August 2026 productionizing page says self-distillation can learn from one rollout when a task cannot be replayed, and that qualitative feedback need not become a scalar reward (`c25`, `c26`). The 6 August 2026 Bring Your Own Harness page says AC2 exposes an OpenAI-compatible endpoint and a lifecycle of `submit`, `get_status`, and `collect_output` (`c30`). Current AC2 docs, with JSON `dateModified` in December 2026, describe group grading for GRPO, offline OPSD, and a trace-to-task pipeline (`c31`, `c32`, `c33`). Those dates stay distinct from the talk.

Polar, arXiv 2605.24220, was submitted on 22 May 2026 (`c41`). That is more than a month before 31 July 2026. The recording's "about a month" is his wording (`c7`), not the submission line. The HTML footnote names `NVIDIA-NeMo/ProRL-Agent-Server` (`c42`). The abstract sentence after that footnote says Polar has been registered as one of the NeMo Gym environments (`c45`). Section 3.2 points an unchanged harness at a gateway that records token IDs and log probabilities (`c43`). The division on the paper and the repository is NVIDIA NeMo. It is not NVIDIA Nemotron, NVIDIA Developer Technology, or NVIDIA Model Optimizer, and it is not Applied Compute.

The paper names two reconstruction strategies, `per_request` and `prefix_merging`, and the SWE-Gym GRPO runs use `prefix_merging` (`c44`). The stable README calls Polar a rollout framework and demonstrates Slime (`c45`). The tools it names are the `polar` CLI and one inference server, vLLM or SGLang pinned at `sglang==0.5.13` (`c46`). Table 1 reports SWE-Bench Verified pass@1 for one Qwen3.5-4B base: Codex 3.8 percent to 26.4 percent, Claude Code 29.8 percent to 34.6 percent, Qwen Code 34.6 percent to 35.2 percent, and Pi 34.2 percent to 40.4 percent (`c47`). The recording does not state those scores (`c7`).

Section 4.2's case study is the authors' SWE-Gym trajectory set: 504 of 1,638 attempts accepted with pi-coding-agent v0.67.68 (`c49`). No opened Polar page names an external customer (`c50`). No opened Applied Compute page names a customer for the trading-run or sandbox-timeout episodes, and those pages do not describe that reward-hacking behavior (`c36`, `c38`). The 3 August page says self-distillation has been used to reduce tool-call failures, without a customer or a rate (`c37`).

## Open questions

Jack's surname is unresolved (`c1`). The trading-run and sandbox-timeout episodes have no public deployment page (`c36`, `c38`). The Era of Experience preprint has no calendar date (`c19`). DeepSeekMath's opened repository does not contain the GRPO trainer (`c15`). Context7 had no SGLang docs for the pinned 0.5.13 release (`c58`). A snippet that showed the 0.5.16 install command was dropped because that version is not the pin in the README.

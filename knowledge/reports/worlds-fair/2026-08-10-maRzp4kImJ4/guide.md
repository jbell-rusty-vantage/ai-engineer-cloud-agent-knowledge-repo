# Guide: cross-datacenter RL weight sync

Video `maRzp4kImJ4`, catalog title Taking Reinforcement Learning Cross Datacenter — Nan Jiang, Modal. Catalog published 2026-08-10 (`tr-c1`). Storage `created_at` 2026-08-14T02:59:49.566Z is not a publication date. Directions are `post_training_continual_learning`, `inference_model_systems`, and `ai_platforms_developer_tooling`. Earlier Modal talks by other speakers stay in the catalog only.

## Prerequisites

Read a served checkpoint as a lower-precision view of FP32 master weights. The recording excludes FP32 optimizer state and Adam moments from the object that rollout sees (`tr-c4`). BF16's visible step is on the order of the weight magnitude over 256 (`tr-c5`, `pt-c2`). The 3 Dec 2026 Stitch README is a later snapshot than this 10 Aug 2026 talk (`plat-c1`, `plat-c6`).

## Post-training and continual learning

The recording treats cross-datacenter RL as a capacity problem. A full Kimi-scale NVFP4 checkpoint of about 500 GB is too slow when updates should land in seconds (`tr-c2`, `tr-c3`). Under 1% of served weights are supposed to change, and the reconstruction has to be bitwise (`tr-c4`).

The speaker's name for the mechanism is Adam absorption (`tr-c5`). The paper he shows calls the same effect update absorption and turns it into PULSESync (`pt-c1`, `pt-c2`). Use the abstract for the measured claim: about 99% of per-step BF16 updates are invisible, gradients stay dense, and the patch is lossless (`pt-c1`, `pt-c2`, `tr-c7`). Section 4.2 stores an index and a replacement value, not a floating-point delta (`pt-c3`). Do not quote byte sizes from the HTML math rendering. Those digits are doubled in the capture. The abstract's "over 100x" is the communication claim (`pt-c1`).

Full-parameter patches are small because of absorption. LoRA patches are small because the base is frozen (`tr-c6`). The LoRA abstract says the base stays frozen and the update is a low-rank injection (`pt-c7`). The 2014 Adam abstract does not state the rounding bound (`pt-c6`).

There is no official code repository on the abstract page and no captured notebook (`pt-c5`, `pt-c12`). The internal GLM 4.7 Air FP8 run, 0.15% then about 0.05%, stays a recording claim (`tr-c11`, `pt-c13`).

Composer 2's report, section 4.1, uses Adam on the full parameter set with independent training and rollout workers (`pt-c10`). That is the public page behind the recording's Composer 2 example. The next syllable is unresolved (`pt-c11`).

The paper says the Adam-style guarantee may not transfer to Muon (`pt-c4`). The recording asks the same question and names Moonshot plus an unresolved ASR token (`tr-c13`). KellerJordan/Muon at `f98f1cacc0263b04290753e32be8d498c1efc806` optimizes hidden weights and leaves other parameters on AdamW (`pt-c9`). arXiv 2502.16982 is the scaling paper's existence claim only (`pt-c8`).

## Inference and model systems

Hierarchical NVFP4 is not group-scaled INT4. Training in the recording stays BF16 (`tr-c12`). Transformer Engine 2.18 defines NVFP4 as E2M1, sixteen elements per FP8 E4M3 block scale, and one FP32 tensor scale (`inf-c1`):

```text
x = x_e2m1 * s_block * s_global
```

OCP MXFP4 is E2M1 with block size 32 and an E8M0 scale (`inf-c2`). Those block sizes are the specs, not sentences from the recording. The Transformer Engine page does not say Modal runs that library.

The recording's layout is a Hugging Face saved-tensor file. The ASR engine names are "sjet" and "VLM," not the strings SGLang and vLLM (`tr-c14`). Separately, safetensors loads with `safe_open` (`inf-c3`), SGLang's `--load-format auto` tries safetensors (`inf-c4`), and vLLM's default load does the same (`inf-c5`). The vLLM README that lists NVFP4 and MXFP4 is a 4 Dec 2026 commit (`inf-c6`).

The version-aware path in the recording proxies a current engine, applies missing transitions, or returns not ready (`tr-c9`). Versions are published to a bulletin board and named on the request (`tr-c10`).

## AI platforms and developer tooling

In the recording, Stitch is the Modal implementation and is framework-agnostic, async-first, and agentic-first (`tr-c8`). It does not name slime, Miles, or Volume v2 (`plat-c6`).

The README at `68276276d9be8198afa625cd5c3e95d092f73f3f` (3 Dec 2026) is the setup source for the repository as it existed on the capture date (`plat-c1`). Install and volume creation from that file:

```bash
uv add "stitch @ git+https://github.com/modal-projects/stitch@v0.1.0"
modal setup
```

```bash
modal volume create --version=2 stitch-versions-v2
# Optional: separate volume for multi-LoRA pools
modal volume create --version=2 stitch-adapters-v2
```

Modal's volume guide states the same `--version=2` flag (`plat-c2`). The FFT mode on that README is a lossless XOR and Zstd chain. Miles is pointed at the pool with `--rollout-external-url` and `--update-weight-transfer-mode gpu-delta` (`plat-c1`). Tag `v0.1.0` pairs `modal-projects/sglang@stitch` and `modal-projects/miles@stitch`. Context7 has no library id for that git package. The README does not cite an arXiv paper (`plat-c4`). The cookbook URLs on `main` were absent at this commit (`plat-c5`).

Datacurve, 3 Dec 2026, is a named deployment: slime plus Stitch, with Modal scheduling the trainer and the inference workers separately (`plat-c3`). That page is not the talk.

## Failure modes

- Treating the 99% or the 100x figure as a Modal production measurement. The recording attributes the 99% comparison to the paper (`tr-c7`, `pt-c1`).
- Reading "about 039" in the ASR as a printed 0.0039 without the paper. The paper's written threshold is about |w|/256 (`tr-c5`, `pt-c2`).
- Using doubled digits from the HTML math capture as checkpoint sizes.
- Back-dating the 3 Dec 2026 README or the Datacurve article onto the 10 Aug 2026 talk (`plat-c1`, `plat-c3`, `plat-c6`).
- Equating NVFP4's block of 16 with MXFP4's block of 32 (`inf-c1`, `inf-c2`).
- Merging this speaker with the UIUC Nan Jiang or with Zhengyao Jiang. A shared surname is not a match. AWS is not Modal.

## Three layers

**Entity.** Catalog speaker Nan Jiang, organization Modal, no division in the recording (`tr-c1`). The paper authors are Miahi and Belilovsky (`pt-c1`). Composer 2 is Cursor's report (`pt-c10`). Datacurve is a later operator of Stitch (`plat-c3`).

**Industry.** Modal's offer in the recording is Stitch as the implementation of the sync protocol (`tr-c8`). The repository offer on 3 Dec 2026 is a pinned git package, Volume v2, and Miles or SGLang branches (`plat-c1`). Datacurve's offer is long-horizon RL on slime with Stitch disaggregation (`plat-c3`). No price or headcount is asserted.

**Technical research.** Update absorption plus PULSESync is the method (`pt-c1`, `pt-c2`, `pt-c3`). The formats are the two block-scaled FP4 specs (`inf-c1`, `inf-c2`). The configuration that can be copied is the README at the cited commit (`plat-c1`).

## Course-platform notes

Separate the speaker's Adam absorption (`tr-c5`) from the paper's update absorption and PULSESync (`pt-c1`, `pt-c3`). State the 99% and over-100x figures as the abstract (`pt-c1`). Keep the two FP4 block sizes distinct (`inf-c1`, `inf-c2`). Ask which sentence is the recording and which sentence is the 19 May 2026 abstract (`tr-c7`, `pt-c1`).

## Market-research notes

Actors are Modal, the paper authors, Cursor's Composer 2 training report, and Datacurve (`tr-c1`, `pt-c1`, `pt-c10`, `plat-c3`). The repository offer is dated 3 Dec 2026, after the 10 Aug 2026 talk (`plat-c1`). The recording does not claim a production deployment (`plat-c6`).

# Performance agents at Netflix, as the recording states them

Catalog published date 2026-07-28. Storage `created_at` is 2026-08-21T03:00:27.314Z and is not a publication date. Date basis is `catalog_published`.

This is the AI platform organization's model-hosting performance loop. It is not the other Netflix catalog rows `AbZ4IYGbfpQ` or `eIoohUmYpGI`. Those non-matches stay in [continuity](intake/continuity.json). Status stays `draft`.

## What the recording and the YouTube page print

The storage object says the speaker is Rajat Shah, a staff software engineer at Netflix in the AI platform organization, building large-scale distributed systems for machine learning model hosting, and it closes on `shaharrajat.com` (c1). The YouTube title uses that same name and Netflix, uploaded 2026-07-28, length 33:38, and the description prints `shahrajat.com`, `github.com/shahrajat`, and the talk page (c2). The two hosts were not equated (c3). The talk page prints length 33:39 (c17).

The description says a canary confirmed the case without anyone stepping in, and that the same pattern turned up in seven other services. It does not print 6.5 percent or 8.8 percent (c4). The recording keeps a human on the approval and calls the canary ground truth rather than an unattended ship (c5).

## The loop, the catalog, and the levels

The recording's first finding is an immutable map copy inside a tensor merge method, called quadratic, at 8.8 percent of CPU in the profile window, with a review in less than 5 minutes. The seven-service finding is a counter object for spectator metrics, at 0.5 to 4.6 percent of CPU if fixed. He says the CPU and latency savings were on the slide and does not say 6.5 percent or 3 percent (c6). The slide captions do say 6.5 percent less EC2 CPU, 3.0 percent lower p90 latency, and 0.5–4.6 percent self CPU (c7).

The catalog he describes is markdown in one Git repository, not a vector database. He names a Jeff Dean blog post, with no title, and a PyTorch torch fix repo for kernel and model-graph anti-patterns. The canary is two machines and the same traffic for a period he gives as let's say 10 minutes (c8). Level two is the fixed weekly profile, download, analyze, canary, and suggested fix. Level three needs sandboxing for prompt injection. He names no open-source agent framework (c9).

## What the linked pages actually say

The talk page joins Abseil, TorchFix, and Jeff Dean, and it links `meta-pytorch/torchfix`, the Abseil hints page, and the Spectator registry overview (c10). The TorchFix README at `0d9c3fe9` (2025-08-23) is a PyTorch linter: `pip install torchfix`, `flake8 --isolated --select=TOR0,TOR1,TOR2`, `torchfix .`, and `torchfix --select=ALL .`. It does not catalog kernel or model-graph anti-patterns (c11, sn1–sn4). GitHub search on 2026-12-18 marks that repository archived and does not give the archive date (c12).

The Abseil page byline is Jeff Dean and Sanjay Ghemawat, original version 2023/07/27, last updated 2025/12/16, and it says most examples are C++ (c13). The recording did not say Abseil or Sanjay Ghemawat.

`Netflix/spectator` at `ddd7316f` (2025-09-09) shows `registry.counter(cntId).increment()` and says a registry lookup costs more than a local counter variable (c14, sn5). The registry overview shows the same call and says batching `withTags` is better for performance. It does not state the seven-service range (c15, sn6).

No harness repository, no arXiv id, and no external customer were opened. Tavily returned HTTP 432 (c16). Continuity `match_count` is 0 (c18).

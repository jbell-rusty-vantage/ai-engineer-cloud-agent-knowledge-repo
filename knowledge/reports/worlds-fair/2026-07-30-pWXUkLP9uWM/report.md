# First Steps Toward Automated AI Research

Video `pWXUkLP9uWM`, catalog published 2026-07-30. Status draft. Question: what do the recording, the conference pages, Recursive's update, the June 11 artifact repository, the SOL-ExecBench abstract, and the You.com search overview establish about this talk?

## Selection

`date_basis` is `catalog_published`. The catalog row is the newest published date that still has a transcript and is not transmitted (`c1`). Storage `created_at` 2026-08-21T02:58:20.001Z is when the object was stored, not when the talk was published (`c2`). Tavily MCP and the HTTPS API returned HTTP 432. Discovery after that used Firecrawl and GitHub.

## Who is speaking

The recording does not say Richard Socher or CEO. It says the work is with people at Recursive.com and some people at AIX Ventures, and that some slides come from co-founder Tim Rocktäschel (`c3`). The speaker page attaches the full name, CEO and co-founder of You.com and Recursive Superintelligence, and this one talk (`c4`, `c5`). There is no earlier ledger line for this person at either company. Sakana's Recursive Self-Improvement Lab is a different organization (`c7`).

## The loop

The recording's Eureka machine has four pillars and an agent swarm, and it treats a NanoChat improvement as a weak form of self-improvement rather than a system that rewrites its own stack (`c8`). Its three words are ideation, implementation, and validation. The company article uses a longer sequence: propose, implement, run, validate, and choose the next experiment, with reward-hack and variance checks (`c9`). No public framework, no named agent tool list, and no arXiv id for that system were opened (`c12`, `c13`, `c14`). The repository at `a962ec43e2e3d7c018e59a2ece623fe6e232fdfb` is the run artifacts, committed 2026-06-11, Apache-2.0 (`c11`).

The article's own page prints two dates for itself. The title block says Oct 18, 2026. The Related card says Jun 11, 2026 (`c10`). The old `/articles/` URL returned 404 (`c37`).

## Three proof points

The article table is one locator: NanoChat 0.9372 to 0.9109 validation BPB, nanoGPT 79.7 s to 77.5 s at validation loss 3.28, and SOL-ExecBench 0.699 to 0.754 mean SOL across 235 kernels (`c16`). The recording rounds the first two to about 0.93, 0.91, and 70 seconds (`c17`, `c18`). The June 11 READMEs are a third set. NanoChat's best listed script is 0.9109 over 10 seeds on one B200 for five minutes, beside 1.0587 and 0.9344 (`c20`). The speedrun README's from-best mean is 77.34 s, not 77.5 and not 70, and it still marks the PrimeIntellect official timing as pending (`c22`). The root README says 77.3 s (`c17`).

The change the article explains is gated hashed bigram and trigram embeddings on the attention value path (`c19`). The vanilla-start numbers on that same article are 1.059 in the prose and 1.0587 in the figure caption (`c21`).

## Kernels

The benchmark paper is arXiv 2603.19173, submitted 19 March 2026. The abstract defines 235 problems from 124 models, SOLAR bounds, and a harness that locks clocks, clears L2, isolates the subprocess, and checks common reward hacks. It does not mention Recursive (`c23`). Recursive's article describes its own reward-hack filters and does not say NVIDIA staff ran them (`c25`). The talk-page essay says the speaker said the team worked with NVIDIA (`c26`). Ten example kernels are public. Their scores are not the 0.754 mean (`c24`). The NVIDIA benchmark site was not opened (`c35`). The recording's roughly 30 percent mixture-of-experts utilization is not in the article (`c27`).

## Search

You.com, on the opened overview, is `POST https://ydc-index.io/v1/search` with `X-API-Key` (`c28`). The talk's picture of thousands of long snippets versus ten blue links is the essay, not that page (`c30`). The overview's SDK sentence says 3.6.0 and later. The indexed quickstart does not (`c29`). No customer and no search-API repository were opened (`c15`).

## Open

The book title The Eureka Machine is on a Related card for a 9 September 2026 interview, not in the recording (`c36`). Engram's abstract and the three upstream training repositories were not opened (`c33`, `c34`).

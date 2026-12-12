# Ending AI slop

Catalog talk `lCBf9slCanI`, published 2026-07-31. The talk page names Thais Castello Branco, Founder of Taste Labs (c1, c2). The recording says Tais and does not say the surname (c3). Storage `created_at` is 2026-08-16T22:58:18.130Z. That is not the publication date (c4).

This guide is a draft. The July recording describes a way to split a fuzzy design task. The December 2026 skills repository is a later install path. Do not treat that repository as what the talk demonstrated.

Training Taste, `sDMGWK4wZ_w`, is the same person and company (c23). Its claims stay on that talk.

## Prerequisites

- Catalog published_on, storage `created_at`, the June 2026 launch date on the organization page, the manifesto date, and the skills commit date are different clocks (c4, c13, c14, c19).
- The recording's reduct example and the talk page's Reducto link are the same slide only as the page presents them (c9).
- No customer result and no Taste Labs paper are established here (c18, c22).

## AI Data Engineering

The recording's data claim is that preference labels without a person collapse to the mean, and that a smaller set of specific judgments is the useful set (c10, c11). Keep who prefers what, why, and when. Tie a landing-page comment to the code component it concerns. Treat disagreement about alignment as a possible error and disagreement about style as data. When they work with labs they often do not get a feedback loop of exactly what affected the outcome, so the controllable checks are selection, specificity, and that link to code (c11).

The June 16, 2026 manifesto is the founder's essay. The recording does not read it (c19). arXiv 2605.20731 is a designer-annotated dataset from a different author group (c17, c18).

## Evaluation, Testing & Benchmarking

Capability follows measurability. Code decomposes, verifies, and executes. Design does not arrive with that test (c7). The talk page adds Jason Wei's Verifier's Law on a slide note the recording does not speak (c8).

For a brand, decompose colors, typography, motion, animation, and textures. Ask for a new page, and grade it on that ground truth rather than on a copy of the original. The recording treats a single LLM judge as open to reward hacking and hallucination. The talk page says this Reducto task is an illustration, not a reported training score (c9). The LLM-as-a-judge paper on the further-reading list was not opened (c21).

## Post-training & continual learning

The recording routes a problem before it picks a method. Pieces that can be checked, especially in code, are candidates for RL environments. Pieces that depend on context, time, or preference are candidates for human data (c6, c7). The preference vector is the recording's name for keeping those labels from being averaged. The talk page says it is not an implemented format (c10).

The organization page's $18.5 million seed, Amplify Partners, CRV, and team of 20 are not in the recording (c13). The homepage's product split matches the two audiences the recording names, and it adds Taste Engine and Taste Makers (c12). Pluralistic alignment, arXiv 2402.05070, defines Overton, steerable, and distributional models. It is further reading, not a method the recording cites (c20).

## Setup

The install below is README.md of `Taste-AI/skills` at commit `881d1ace`, committed 2026-12-12 (c14, sn1, sn2). The recording does not mention it.

```bash
npx skills add Taste-AI/skills
npx skills add Taste-AI/skills --list
```

The skills CLI documents the same shorthand against a different repository. Context7 library `/vercel-labs/skills`, section `docs/commands.md`, shows `npx skills add vercel-labs/agent-skills` (c16, sn5). The captured section lists versions through v1.10.0 and does not pin the block to one version.

## Configuration

The same README connects Claude Code to Taste Engine. `npx skills add` installs instructions, not the tools (c14, sn3).

```bash
claude mcp add --transport http taste-engine https://mcp.tastelabs.com/mcp
```

A new account on that page starts with 20 credits. An agent with no credentials can register a trial of 10 credits through the README's auth.md link. Those credit counts are the README's, not the recording's (c14).

## Code

At the same commit, `skills/brand-adherence/SKILL.md` grades a reachable page with `verify_brand_adherence`. Fast mode returns no score. It compares colors, typography, surfaces, gradients, and logos, and it sets `overall_adherence`. Full mode adds a visual judge and a score (c15, sn4).

```text
verify_brand_adherence(reference_url=<the brand site>, candidate_url=<your page>, mode="fast", session_id=<session_id>)
```

The skill says a loopback page is invisible to the verifier. Use a deployed or preview URL, or skip the remote check and say so. That constraint is the skill file, dated after the talk (c15).

## Failure modes

An LLM judge on an unspecified brand can reward a shortcut (c9). Pooling preferences without the person attached treats real disagreement as noise (c10). A silent fix that is not written down is not a verification, which is the skill file's own warning, not a result from the talk (c15). No captured page reports a before-and-after score for the Reducto illustration (c9, c22).

## Entity

Thais Castello Branco is the catalog and conference-page name. Tais is the recording (c1, c2, c3). Taste Labs is the company, with homepage https://tastelabs.com and GitHub organization Taste-AI (c12, c14). Reducto is the talk page's name for the brand example (c9).

## Industry

Taste Labs, on the pages captured in December 2026, sells preference data, rubrics, and evaluation environments to labs, and context and verification to application companies (c6, c12, c13). The June 2026 launch figure and the investor names are the organization page. The recording only says the company had come out of stealth a few weeks before the talk (c3, c13). No customer deployment was opened (c22).

## Technical research

The method the recording names is decomposition, then a route: verification where a ground truth can be written, human judgment where it cannot (c7, c9, c11). The later code that implements a brand check is `verify_brand_adherence` in `Taste-AI/skills`, not a snippet from the talk (c14, c15). The pluralistic-alignment abstract is a 2024 framework for representing several preferences. It is not the recording's method (c20).

## Course-platform notes

Prerequisites are a basic picture of RL environments, preference data, and why an average label can erase a minority taste (c6, c10). A discussion prompt is why grading a new page against brand tokens is a different task from asking a model whether the page is great (c9). Another is which disagreements a second reviewer should be allowed to keep (c11). Learning objective: install the skills at the cited commit and point at the fast-mode call without describing it as the July talk's code (c14, c15).

## Market-research notes

Actors are Thais Castello Branco and Taste Labs (c1, c2). The offer on the organization page is preference datasets, reasoning data, rubrics, and evaluation environments, plus later agent infrastructure on the homepage (c12, c13). The dated public code is `Taste-AI/skills` at `881d1ace` (c14). The seed round and headcount are the organization page and are absent from the recording (c13). Training Taste is a second World's Fair talk by the same founder and is not this bundle (c23).

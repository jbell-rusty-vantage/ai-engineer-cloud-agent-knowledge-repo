# Guide: Factory deployed engineering and the Droid harness

Video `wpOA-UXynoM`. Catalog published 2026-07-28. Status stays `draft`.

Earlier Factory talks to read instead of repeating: `bjNYEc908oQ`, `iheWKg2Tkrk`, and `ShuJ_CN6zr4` (Eno Reyes), plus `ow1we5PzK-o` (Luke Alvoeiro, same company, different person). No bundle exists for those ids (c27).

## Prerequisites

- Treat catalog `published_on` 2026-07-28 as the publication date. Storage `created_at` 2026-08-21T02:58:34.749Z is when the transcript object was stored (c1, c2).
- The introducer and the talk page supply the name Eno Reyes and the title co-founder and CTO. The speaker does not. Hugging Face and Microsoft appear only in the introducer's previous-employment sentence, with no Microsoft division. This talk is about Factory (c3, c4).
- The recording names no repository, paper, or customer. Public Factory repositories below were retrieved after the talk and are not what the recording cited (c20, c21).

## Coding agents and software engineering

### Entity

Factory is the company the introducer and the speaker name. The talk page prints Co-Founder & CTO (c3, c4). The speaker gives the address `eno@factory.ai` and says the careers role is called engineer, deployed (c5).

### Industry

Deployed engineers, in this recording, are a product channel. Factory declines a customer's request to perform a consulting modernization on the customer's behalf (c6). The engineers sit with large customers and send that practice back into the product so deployment can self-assemble (c7). He illustrates scale as 45,000 people, maybe hundreds of thousands of engineers, and maybe tens of thousands of codebases. That is a hypothetical, not a named customer's headcount (c7).

The YouTube description's "equities systems at a bank" sentence is not the recording's migration example (c12). The talk-page caption's 84 out of 100 and 12 of 47 repositories are not figures the recording states (c15). His "billion-dollar" line for code review, incident response, QA, and testing is an assessment, not opened revenue (c30).

### Technical research

Agent readiness in the recording is the density of deterministic validation loops: linters, type checkers, security scans, and tests that pass or fail. More loops, he says, let agents run longer. Maybe 30 to 40 percent of the low-hanging fruit is something he would ask Droid to fix; some of the rest is a workflow change (c10).

The current Agent Readiness doc, retrieved 2026-12-15, is a five-level model. Passing 80 percent of the previous level's criteria unlocks the next. Level 1 examples are a README, a linter, a type checker, and unit tests. Commands on that page are `/readiness-report` and `/readiness-fix` (c18). Do not substitute those five levels for the recording's density sentence. `ShuJ_CN6zr4` is the earlier catalog talk whose title is Making Codebases Agent Ready (c27).

### Setup

These commands are from commits after 2026-07-28. They are not in the recording.

Python SDK `Factory-AI/droid-sdk-python` at `aa6fd945e3c487f9bbfb39bf8fbffb061070886a` (2026-09-24), heading Install and authenticate (c22):

```bash
pip install droid-sdk
```

TypeScript SDK `Factory-AI/droid-sdk-typescript` at `e0da5fa758a20a4030cae385f8cb5d2c3cf6b49d` (2026-11-28), heading Installation. The same paragraph says the package declares Node.js 18, and that 0.10.0 needs Web Crypto which Node.js 18 provides only with `--experimental-global-webcrypto` (c23):

```bash
npm install @factory/droid-sdk
```

The live docs page indexed as Context7 `/websites/factory_ai` says Node.js 18 or later and has no 0.10.0 slice (c26). Use the README sentence for 0.10.0 and the docs sentence for the unversioned page.

`Factory-AI/droid-code-review` at `fa58733ee0cdfbde5bc81f01260b1314330afceb` (2026-08-07) says the action is deprecated in favor of `Factory-AI/droid-action` (c24).

### Failure modes

The recording's failure mode for autonomy is a missing validator. Legal droid can be maintained because the workflow is contained. Terminal flickering on the core harness cannot be closed because they do not have a check for it (c13). The current Missions page says a mission cannot reliably verify work without a scriptable way to exercise the app, and it warns that Missions are being deprecated (c17).

## Agent architecture and harnesses

### Strategy

Factory's strategy in the recording is to refuse services work, keep deployed engineers as the feedback path into the product, and leave the customer able to extend a working example. The division is Factory. It is not Microsoft, not Hugging Face, and not Palantir. Palantir is the historical origin the introducer and the speaker name for forward-deployed engineering (c6, c7).

### Framework

The framework he names is the software-factory loop plus Droid. Signals, plans, validation, and deploy stay in one loop, and humans move to maintaining that system (c8). Droid is model-independent, exposes the data that flows through it, applies centralized governance, and can be air-gapped for finance, healthcare, and government partners (c9).

Missions are the long-running harness: plan a bounded task, define a verifiable completion, then spend inference until the checks pass (c11). The current product page says "From a single agent to multi-day missions" and lists an Air-Gapped tier as no external network access (c16). The enterprise docs page that was opened describes Factory Managed and Factory Private and does not say air-gapped (c19).

The current Missions overview says the feature is deprecated, workstreams replace it, and `/missions` is the command. It does not give a publication date, so the deprecation is a 2026-12-15 page state, not a talk-day fact (c17).

### Tools

The recording's tools are the validation loops: review, QA, security analysis, SAST, linters, and type checkers (c8, c10). It also names observability, cost controls, and automatic model routing as product surfaces he would change from customer work, without a configuration (c8).

Current repositories add commands the recording does not say. `Factory-AI/droid-action` at `df3e4d9a60bcb38298e3bf289b12404c0cf8d097` (2026-12-15), heading Quick Setup with `/install-code-review` (c25):

```bash
droid
> /install-code-review
```

The TypeScript README at the commit in c23 also points at `npx tsx examples/node/mission.ts` for a mission example. That file was not opened. No page that was opened uses the phrase "deployed engineers" as a documented product setting.

### Code

Python one-turn example from `Factory-AI/droid-sdk-python` README at `aa6fd945e3c487f9bbfb39bf8fbffb061070886a`, heading One turn or a conversation (c22):

```python
import asyncio
from droid_sdk import run


async def main() -> None:
    result = await run("Summarize this repository.", timeout=60)
    print(result.text if result.success else result.subtype)


asyncio.run(main())
```

The same heading says `droid` must be on `PATH` and that keys go through the child environment, never command arguments (c22).

### What was not found

No arXiv id is in the recording, and Tavily returned HTTP 432 before any paper query was sent (c20). No named customer deployment is in the recording. Packet names such as EY and Comarch were not opened and are not this talk's evidence (c21). The talk-page essay includes a bash validation script as its own illustration. That block is not a file in the repositories above and is not a snippet here.

## Course-platform notes

- Separate a recording sentence from a YouTube description sentence and from a slide caption (c12, c13, c15).
- Install the Python and TypeScript SDKs from the post-talk commits, and notice that Node.js 20 in the 0.10.0 README is not the Node.js 18 sentence on the unversioned docs page (c22, c23, c26).
- Discussion: why can Legal droid close a loop when terminal flicker cannot (c13)? Why does the current Missions page tell a new project to start as a workstream (c17)?

## Market-research notes

- Actor: Factory, with the printed speaker Eno Reyes, co-founder and CTO on the talk page. The speaker does not say the title (c3, c4).
- Offer: Droid as a model-independent harness the customer can air-gap, plus a software factory the customer builds rather than a services engagement Factory will staff (c6, c8, c9, c16).
- Dates: catalog and YouTube publication 2026-07-28; SDK and review-action commits from 2026-08-07 through 2026-12-15; Missions deprecation observed 2026-12-15 with no page date (c1, c17, c22, c23, c24, c25).
- No opened price, funding round, or named customer. The billion-dollar stage line stays his assessment (c21, c30).

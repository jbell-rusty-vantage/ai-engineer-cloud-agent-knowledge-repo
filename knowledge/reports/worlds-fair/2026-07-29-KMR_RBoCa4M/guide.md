# Guide: simulation before a live support-agent test

Catalog date 2026-07-29. Storage `created_at` for the transcript is 2026-08-16T23:01:16.829Z and is not a publication date. Status stays `draft`.

An earlier Nubank talk, Lucas Palma on product-security review of skills (`iKQ78wyJEXU`, bundle `2026-07-29-iKQ78wyJEXU`), is a different speaker and a different division. This guide does not repeat that review (c25).

## Prerequisites

- Keep the recording's Shrea, Snow Globe, Ammon, Amen, and New Bank beside the pages that print Shreya Rajpal, Snowglobe, Aman Gupta, and Nubank (c1, c2, c3).
- Keep the recording's Japa beside the essay's GEPA link and the paper's DSPy settings (c12, c13).
- Do not merge the slide's 26 percentage-point average, the recording's doubled TNPS and 4 percent SSR, or the paper's 37 and 29 percentage-point card-delivery results (c8, c9, c10).

## Entity

The YouTube page and the speaker pages print the names and titles above (c1, c2). The talk page uses the same byline and spells the human role Xpeers on a slide (c4). The recording uses the heard forms in c3. Harvey's acquisition of Guardrails AI is dated September 2026 on the speaker page, after this catalog date (c22).

## Industry

The recording and the essay say quarterly revenue crossed five billion in Q1 2026 and do not state a currency (c6). No results release was opened (c7). Customer counts on the opened pages are 135 million, 135M, 139 million by Q2 2026, and 130 milhões (c5). The product the talk page describes is Snowglobe pointed at a support-agent endpoint, with personas, mocked tools, and thousands of multi-turn conversations (c18).

## Technical research

### Evaluation, testing, and benchmarking

The paper HTML defines tNPS as transactional NPS asked after a support interaction and SSR as the share of needs resolved without human escalation, and it says the two can trade off (c8). Its card-delivery deployment reports +37 percentage points of AI tNPS and +29 percentage points of SSR, within 10 percentage points of expert humans, across five named domains at 100M+ users (c8). The conference line is KDD '26, August 09–13, 2026, Jeju Island. The talk page links that paper at 2:03. The recording says a KD paper in Korea in August and does not say the id (c14). The paper does not name a code repository or Snowglobe (c15).

The talk-page chart is a different result: average tNPS +26 percentage points across five deployments, about 10 points below experts, with the essay saying the speaker calls the chart stale (c9). The recording's production sentences are a doubled TNPS on one agent, a 4 percent SSR case, and an 80 percent domain-expert label check for mature and greenfield agents (c10). The correlation numbers 0.80 and 0.74 appear on a slide caption and not in the essay, and the YouTube description's "about 80 percent of the time" is a third wording (c11).

A later abstract, 2609.30137, submitted 2026-09-24, states 36.69 tNPS points and 8.82 percentage points of SSR for a Snowglobe workflow. It is not this talk (c24).

Section 5.2 says eval instructions were refined with GEPA inside DSPy: `auto=light`, about 500 iterations, reflection minibatch size 3, Pareto selection, GPT-4.1-mini as the base model, and GPT-5.1 as the reflection model (c12). That is the paper's method. It is not a sentence the recording says.

### Platforms and the SDK

`pip install snowglobe` is the install line on PyPI project `snowglobe` 1.3.1, uploaded 2026-09-01, after the talk. The sample imports `CompletionRequest` and `CompletionFunctionOutputs` and defines `completion_fn` (c16). `pip install snowglobe-sdk` is a different project. Its page title is 0.2.6, dated Sep 16, 2025, and the history also lists prereleases through 1.0.1a4 on Aug 21, 2026 (c17). The Guardrails overview URL and `guardrails-ai/snowglobe-sdk` returned HTTP 404. Context7 has no library id for either package. No captured page states the recording's "no code changes" line (c19, c20).

### Agent harness

The talk page's strategy is to compare simulations with production conversations, take domain-expert review, and then launch one live A/B test instead of a series of preliminary tests. Snowglobe is the tool that page names (c18, c23). The speaker page does not name a division such as AI Core. The paper's ReAct sentence is not in the recording (c23). The heard optimizer name remains Japa (c13). The public GEPA install line below is from a README commit dated 2026-12-09 (c21).

## Setup

The `snowglobe` 1.3.1 install, copied from the PyPI page (c16):

```shell
pip install snowglobe
```

The import on that same sample (c16):

```python
from snowglobe.client import CompletionRequest, CompletionFunctionOutputs
```

The GEPA README install at commit `a1c0d0339aaac1b547448c3b7f0aa7eab63ecc47` (c21). Context7 library `/gepa-ai/gepa` describes `main` and the same line. This command is not a sentence from the recording.

```shell
pip install gepa
```

## Configuration

The paper's GEPA run, which is configuration of an eval optimizer and not a Snowglobe setting, uses `auto=light`, about 500 iterations, and reflection minibatch size 3 inside DSPy (c12). The `snowglobe` 1.3.1 page also shows a `completion_fn` that calls `request.to_openai_messages()` and returns `CompletionFunctionOutputs`. That body is a wrapper, which is the opposite of a no-code claim (c16, c19).

## Failure modes

A higher satisfaction score can come from sending hard cases to humans and keeping easy cases for the agent. The paper states that tradeoff for tNPS and SSR (c8). The recording says the team improved SSR rather than giving it up, and it gives one 4 percent case (c10). A slide caption says +4pp SSR, and the essay says that spoken 4 percent does not settle whether the unit is relative or percentage points (c26).

Using the September 2026 `snowglobe` 1.3.1 wrapper as if it were the July talk's SDK will not reproduce a no-code integration (c16, c20). Using `snowglobe-sdk` as if it were the same package will install a different project (c17).

## Course-platform notes

Discuss which sentence is the recording, which is a slide caption, and which is section 6.3.1 (c8, c9, c10, c11). Ask why the paper can explain GEPA inside DSPy while the recording still says Japa (c12, c13). A lab can install `snowglobe` 1.3.1 and read the wrapper, then say what that sample does not show about the July talk (c16, c19).

## Market-research notes

Actors are the printed speaker pages, the heard names, Nubank as the catalog organization, and Snowglobe as the product the talk page names (c1, c2, c3, c18). The five-billion sentence has no currency (c6). The homepage capture does not state it (c7). Customer counts on opened pages disagree (c5). Snowglobe's September 2026 package date is not the talk date (c16). Harvey's acquisition date is not the talk date (c22). The earlier Nubank bundle is a different speaker (c25).

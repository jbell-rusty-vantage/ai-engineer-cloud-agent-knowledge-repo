# Guide: a level-two performance loop for model hosting

Audience: course platform and market research. Status stays `draft`. The division is Netflix's AI platform organization and the machine-learning model hosting systems in the recording. It is not all of Netflix (c1, c18).

## Prerequisites

Read the storage introduction before the YouTube description. The recording and the title use Rajat Shah. The recording's site string is `shaharrajat.com`. The description prints `https://shahrajat.com/` (c1, c2, c3). The talk page length is 33:39 and the YouTube length is 33:38 (c17).

Keep three numbers apart. The recording says 8.8 percent of CPU and 0.5 to 4.6 percent of CPU cycles, and it says the other savings were on a slide (c6). The slide captions say 6.5 percent less EC2 CPU and 3.0 percent lower p90 latency (c7). The description says the case was confirmed without anyone stepping in (c4). The recording still wants a human to approve the review (c5).

## Setup

There is no opened install for the Netflix loop. The recording's foundations are tests, a canary the agent can call, and a Git catalog both people and agents can edit (c8, c9). The public bootstrap the talk page links is TorchFix, and that README's PyPI line is `pip install torchfix` at commit `0d9c3fe9` (c11, sn1). That commit is 2025-08-23, before the 2026-07-28 talk. GitHub search on 2026-12-18 marks the repository archived (c12).

## Configuration

TorchFix as a Flake8 plugin, from that same README, is `flake8 --isolated --select=TOR0,TOR1,TOR2`. The standalone form that enables the other codes is `torchfix --select=ALL .` (c11, sn2, sn4). Those codes are deprecated-API and best-practice checks. They are not the kernel and model-graph catalog the recording described (c8, c11).

The catalog entry the recording describes has query hints, symbols, confirmed services, a confidence level, and both a bad pattern and a good pattern. Confidence is for opening a review (c5, c8). No public catalog file was opened (c16).

## Code

The linter's standalone command on that README is `torchfix .` (c11, sn3). The README says to add a `--fix` parameter and warns that autofix is best effort. That flag was not copied as its own line because the README does not show one combined command.

`Netflix/spectator` at `ddd7316f` records a count with `registry.counter(cntId).increment()` and says the lookup is more expensive than a local counter variable (c14, sn5). The registry overview uses `registry.counter(reqId).increment()` and says batching tag changes with `withTags` is better for performance (c15, sn6). Neither file states the seven-service finding.

## Failure modes

A rising error rate on the canary is a red signal in the recording, because a performance edit can break business logic (c5, c8). Level three, an agent that plans and acts, is the step he says needs sandboxing for prompt injection. The talk he says he covered is level two, a fixed weekly workflow, and he names no framework for it (c9, c16).

The YouTube description's unattended confirmation and the recording's human gate disagree (c5). The TorchFix README and the recording's kernel catalog disagree (c8, c11).

## Entity

Rajat Shah, as the recording and the title spell him, is a staff software engineer at Netflix in the AI platform organization (c1, c2). Catalog rows `AbZ4IYGbfpQ` and `eIoohUmYpGI` are other Netflix talks. `Iwe_RY-fYgI` and `XLEYtv3cMlw` share only a surname (c18). Jeff Dean is the byline on the Abseil hints page, with Sanjay Ghemawat. The recording named Jeff Dean and did not name Abseil or Sanjay (c8, c13).

## Industry

The offer is an internal playbook for model-hosting performance work: a markdown catalog, a weekly profile-to-canary loop, and a human review (c8, c9). The description tells other teams to copy the loop. No price, no external customer, and no public harness repository were opened (c4, c16). Spectator is Netflix's public metrics library, and the seven-service range is the talk, not that README (c6, c14).

## Technical research

Strategy, from the recording: start at level one, run level two as a fixed weekly workflow in the AI platform organization, and treat level three as a later security investment (c9). Framework: insufficient. No page named the runtime (c16). Tools: Git, an unnamed profiler, an unnamed canary, and the markdown catalog (c8, c9). TorchFix and the Abseil hints page are the public bootstrap pages the talk page links, and they document a linter and a C++ tuning note rather than the Netflix loop (c10, c11, c13).

## Course-platform notes

Teach the spoken 8.8 percent and the slide's 6.5 percent as different sentences (c6, c7). Teach `pip install torchfix` only as the linter install at `0d9c3fe9` (c11, sn1). Teach the Spectator counter only as the library's lookup cost, not as the seven-service case (c14, c15).

## Market-research notes

The division is the AI platform organization's model hosting, not Netflix as a whole (c1). The description's unattended line is not the recording's approval rule (c5). There is no opened arXiv id and no opened harness repository (c16).

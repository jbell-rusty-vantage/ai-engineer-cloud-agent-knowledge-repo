# Designing agents around the floor

Video `jHMiYtjoJfA`. Catalog title: Designing Agents (The Floor Is the Frontier) — Ben Hylak, Raindrop. Catalog Published date 2026-08-12 (`c2`). Storage `created_at` 2026-08-14T02:59:07.972Z is not that date (`c3`). The recording says the speaker is CTO and co-founder of Raindrop (`c1`). It does not say the name Ben Hylak. The catalog does.

This report answers one question: what do Raindrop's pages, Sentry's vitest-evals, OpenAI's macro-evals notebook, and Cloudflare's Code Mode post establish about the floor-raising method in this talk? Status stays draft. Claim ids point at `claims.jsonl`.

Earlier catalog talks this report does not restate: Ben Hylak with Sid Bendre, `eSvXbb2EBYc`, published 2025-07-24, and Danny Gollapalli and Zubin Koticha on Raindrop observability, `-aM2EDTiaMs`, published 2026-05-07. Neither has a committed bundle.

## What the talk asks

The speaker treats a thousand-example tool-call eval set as something that breaks when the harness changes. His example is an eval that must call a tool, then a switch to Claude Code CLI, after which he says 80% of your evals suck. He asks whether people delay a model upgrade by two weeks to update evals, and he thinks most would say no (`c22`). He says clusters are not issues, that temporal clustering has research and is hard, that classifiers should run in a sandbox over traces, and that a keyword-frequency spike is something an agent can investigate after you have already found it (`c24`). Those sentences are his. The product pages use different words (`c20`).

## What the pages establish

Workshop is the open-source local debugger. The README installs it with one curl command and instruments an agent with `/instrument-agent` (`c6`). The README blob is commit `2036de6222a5f21b8ca875cbbf07db0b746f824d` on 2026-06-04. The repository tip captured the same day as this research is `435670a549ca5cd24c3c39c6317285304648684e`, tag `v0.1.24`, on 2026-11-05. Self Diagnostics on the Vercel AI SDK path is `selfDiagnostics.enabled` inside `raindrop.wrap` (`c23`).

Raindrop's 2026-06-03 post says Raindrop 2.0 is already running at Vercel, Speak, Clay, and Framer, and at Fortune 100 enterprises, and it describes a VPC deployment with SOC 2 Type II, PII redaction, SSO, and role-based access (`c4`). Clay is on that list and is not named in the recording. Speak's case study quotes Andrew Hsu on coding agents that use Raindrop MCP to open a prompt pull request, and it says Speak serves well over 15 million users (`c5`). No page opened here is a Vercel case study of what changed (`c26`).

howtoeval.com, published May 2026 with no day on the page, says to keep 5 to 10 golden cases and to make offline evals look like Vitest, pytest, or jest over the real agent path (`c7`). Sentry's vitest-evals docs say the current package is 0.18.1 and show that shape (`c8`, `c9`, `c10`).

OpenAI's cookbook, dated 2026-05-19, uses macro evals for repeated problems across many traces, with Promptfoo as the lower-level layer and a notebook that needs no API key (`c11`, `c12`). howtoeval.com uses the same name for a single-loop trajectory grade. Those procedures disagree (`c13`).

Raindrop's issues docs separate one-off Stumbles from Issue Detection, which records severity and affected event and user counts and requires Pro (`c14`). Signals 2, dated 2026-08-11, runs generated classifier code in an isolated environment with no credentials or outbound internet, and it reports match rates of 0.9% to 4.6% on 2,000 traces (`c15`). A Triage example names 43 conversations and a start of April 22 (`c16`). The Opine case study reports the before-and-after rates in `c17`. Those rates are the vendor's account.

Cloudflare's Code Mode post is the page that matches the talk's "code mode" name. It turns MCP tools into a TypeScript API and runs the code in a sandbox (`c18`). The Agents SDK docs indexed at 0.34.1 show a different import (`c25`). TraceAegis, arXiv 2510.11203, is a security anomaly-detection paper. It is not the temporal-clustering paper the talk alludes to, and that paper was not found (`c19`, `c21`).

## Open questions

The talk's "clusters are not issues" sentence, the keyword-frequency detector, and a paper on temporal clustering of agent issues stay unsupported by the pages captured here (`c20`, `c21`). What Vercel changed after adopting Raindrop is not on a page this session opened (`c26`).

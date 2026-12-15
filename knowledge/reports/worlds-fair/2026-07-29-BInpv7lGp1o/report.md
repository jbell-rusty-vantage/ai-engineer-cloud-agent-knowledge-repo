# Your Agent Didn't Fail. Your Harness Did.

Bundle `2026-07-29-BInpv7lGp1o`. Status `draft`. Catalog `published_on` is 2026-07-29. Storage `created_at` is 2026-08-16T23:01:55.217Z. `date_basis` is `catalog_published`. Storage time is not a publication date.

The question is what the recording, the YouTube page, the talk-day OpenClaw README, and OpenAI Agents SDK release 0.19.1 establish about the harness contract in World's Fair talk `BInpv7lGp1o`.

## What the pages and the recording establish

The Drive catalog prints the title "Your Agent Didn't Fail. Your Harness Did. — Vinoth Govindarajan, OpenAI" and the date 2026-07-29 (`c2`). On 2026-12-15 the YouTube page for the same id is titled "The Model Was Right. The Harness Failed. — Vinoth Govindarajan, OpenAI", with upload time 2026-07-29T16:00:06Z (`c1`). The description says Vinoth Govindarajan uses OpenClaw as a public case study, and that a model only proposes, the harness commits, and a receipt proves it (`c3`). It also lists `https://x.com/iamvinoth`, a LinkedIn URL, and `https://theagentstack.substack.com/` (`c4`). The X and LinkedIn pages were not opened.

The recording says the speaker is Ben and that he works on core data and AI infrastructure at OpenAI, after distributed-systems work at Apple and Uber (`c5`). It does not say Vinoth Govindarajan. The two given names stay separate (`c6`). The recording calls the case study open claw and open clause, says "daughter of OpenClaw", and says this is not a product pitch (`c7`). It names no repository owner and no issue number.

The contract he states is that a model proposes, the harness commits, and the receipt proves it. The three labels are own the state, order the mutation, and prove the action (`c8`). He names five shapes — a state hole, overlapping writers, a dangling tool call, approval drift, and missing edge proof — and five audit questions: what woke it up, what state it inherited, which authority it used, what executed, and what evidence survived (`c9`). The description's timestamp list says "Idempotency". The recording says "item potency" (`c10`).

## Repositories that existed that day

The OpenClaw README at `c6dfee1b78b465ff858fdb6396537d7c2227b36f` was committed at 2026-07-29T15:53:57Z, before the YouTube upload at 16:00:06Z. It calls the Gateway a single control plane for sessions, channels, tools, and events. It says the OpenClaw Foundation, a non-profit, develops the project, and that Peter Steinberger and the community built it for Molty. The license badge reads MIT (`c11`). Install is `npm install -g openclaw@latest` and `openclaw onboard --install-daemon`, with Node 24.15+ recommended (`c12`). Session tools named there are `sessions_list`, `sessions_history`, and `sessions_send` (`c13`).

Agents SDK commit `ddc39d0e54c92dfda4700cc9c43d6e00b5041e17` is "Release 0.19.1 (#4010)" at 2026-07-29T07:42:45Z. The README requires Python 3.10 or newer, shows `pip install openai-agents`, and lists Guardrails, Human in the loop, Sessions, and Tracing. The license at that ref is MIT (`c14`). `SQLiteSession` stores history in SQLite. The docstring says the default database is in memory and is lost when the process ends. Persistent storage needs a file path. The constructor default is `":memory:"` (`c15`).

The human-in-the-loop page at that commit pauses a run when a tool sets `needs_approval` and resumes through `RunState`. It does not say an expiration must terminate, and it does not list the recording's fields for session, run, lifetime, outcome, and receipt (`c16`).

## What was looked for and not found

Issue 104544, created 2026-07-11, says Telegram and the Control UI can show different final content after an explicit message-tool send, and that Telegram delivery succeeded (`c17`). That is not the recording's sentence that the message did not render. Search for issues created before 2026-07-29 did not return a title for the five heard shapes (`c18`). No arXiv abstract was opened. Tavily returned HTTP 432 and was not retried (`c19`).

`vingov/the-agent-stack-labs` was created 2026-08-16, after publication (`c20`). The Agent Stack homepage on 2026-12-15 says the publication is by Vinoth Govindarajan and shows OpenClaw Architecture cards from February and March 2026 and Agent Stack cards from March through May 2026. The subscriber line on that retrieval is not a talk-day count, and the post bodies were not opened (`c21`). PyPI on 2026-12-15 reports openai-agents 0.27.0 (`c22`). npm on 2026-12-15 reports openclaw 2026.12.12 (`c23`).

No opened page states a strategy, a framework, and a toolset for the division the recording names, core data and AI infrastructure at OpenAI (`c24`). Dominik Kundel's Codex talk `shRR1e2HXMk` is a different person and a different OpenAI division (`c25`). The recording says the first QR points at the agents SDK and the second at the agent stack (`c26`). The description's Substack URL is a separate sentence from that spoken QR (`c4`).

Earlier Codex harness research stays in `shRR1e2HXMk`. This guide does not repeat it.

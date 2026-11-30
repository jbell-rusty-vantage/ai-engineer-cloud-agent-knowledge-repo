# Evolution of agentic surfaces

Question: what do the Applied AI article, the engineering essay, and the current Managed Agents docs establish about the surfaces in World's Fair talk `K0X9QDRkIdg`, and which repository, paper, case study, or demonstration is actually there?

Catalog publication date 2026-08-11. Storage object `ai-dot-engineer/K0X9QDRkIdg.txt` was created 2026-08-14. Those are different times. The fair's event window is 29 June through 2 July 2026.

## What the talk is for

Gagan Bhat and Isabella He write as Members of Technical Staff on Anthropic's Applied AI team (`ah-c1`). Their article describes a path from the 2023 Claude API, through a tool loop each customer built, to the Claude Agent SDK on the Claude Code harness, and then to Claude Managed Agents (`ah-c2`). The recording walks the same three surfaces and adds the field lessons: credentials, latency, session logs, and where tool execution runs.

Earlier Anthropic talks in the catalog are a different speaker. Barry Zhang's effective-agents talk, Boris on Claude Code, and Katelyn Lesse on the agent APIs are the nearest neighbors. This report does not restage them. The engineering essay that the article links is Lance Martin, Gabe Cemaj, and Michael Cohen. It is not an Applied AI byline (`ah-c7`).

## Architecture

The article's three resources are the agent, the environment, and the session (`ah-c3`). The platform overview adds a fourth concept, events (`ah-c9`). The article's brain is the harness that calls Claude. The hands are the sandbox. The session is an append-only log (`ah-c4`). The essay uses the same split and says each part can fail or be replaced independently (`ah-c6`).

The Messages API remains the stateless surface. Each request sends the full history (`ah-c10`). Managed Agents is the stateful surface: long-running sessions that resume and store history, sandbox state, and outputs on the server, under beta header `managed-agents-2026-04-01` (`orch-c10`, `orch-c11`).

The Python package is `claude-agent-sdk` in `anthropics/claude-agent-sdk-python`. The captured commit is v0.2.189 on 25 November 2026, after this talk (`ah-c12`). The demos repository lists local examples including `hello-world` and `research-agent` (`ah-c13`). No arXiv abstract of the architecture was on the shortlist (`ah-c17`).

## Durability

Recovery is specified on the engineering essay. A dead container becomes a tool-call error. `provision({resources})` runs only if Claude retries (`orch-c2`). A dead harness reboots with `wake(sessionId)` and `getSession(id)` and resumes from the last event (`orch-c3`). `getEvents()` reads positional slices of the log, which is the durable copy outside the context window (`orch-c4`, `ah-c16`).

The reference names four session statuses: `session.status_running`, `session.status_idle`, `session.status_rescheduled`, and `session.status_terminated` (`orch-c12`). The recording says rescheduling. The event string is `rescheduled`. The idle webhook name is `session.status_idled` (`orch-c22`). History is kept until delete. Sandbox state is kept 30 days (`orch-c21`).

The latency sentence on that essay is specific: p50 time to first token dropped roughly 60 percent and p95 dropped over 90 percent, measured from accepting work to the first response token (`obs-c4`, `orch-c5`). The word roughly is part of the sentence.

No paper of this recovery method was opened, and the Vercel starter file body was not captured (`orch-c25`, `orch-c24`).

## Memory

Context anxiety is on both the Applied AI article and the 24 March 2026 harness post. Sonnet 4.5 wrapped work up early near the context limit. Context resets compensated. Opus 4.5 dropped the behavior, and the resets became overhead, including bad cache behavior in the recording. The harness post says resets were removed in favor of the Agent SDK's compaction (`mem-c5`, `mem-c6`).

Dreaming, on the dreams page, reads one memory store plus 1 to 100 session transcripts and writes a new store (`mem-c1`, `mem-c2`). The memory essay's examples are a corrected Pokémon note and a wiki over internal Stainless files (`mem-c13`, `mem-c14`). It cites sleep-time compute, arXiv 2504.13171, as the related idea. That paper rewrites stored context before the query and names `letta-ai/sleep-time-compute`. It does not say it is Claude dreaming (`mem-c15`, `mem-c16`, `mem-c20`). No official dreaming repository was captured, and no page says organizational memory (`mem-c21`, `mem-c24`).

## Credentials and private networks

The vaults page stores an environment-variable secret as a placeholder and substitutes it at egress for allowed hosts, and it does not say decrypted (`sec-c3`, `sec-c5`, `sec-c7`). The Applied AI article says a proxy decrypts vault tokens only on demand and names envelope encryption (`art-c1`). The recording uses that verb. The article and the current vaults page do not describe the same mechanism (`cont-c1`).

Self-hosted sandboxes are public beta. The loop stays on Anthropic infrastructure. Tool execution moves to the customer or to Cloudflare, Daytona, Modal, or Vercel (`sec-c8`, `sec-c9`). Environment-variable credentials are not yet supported there unless the customer runs the egress proxy (`sec-c10`, `sec-c11`). MCP tunnels are research preview: one outbound gateway, no public inbound endpoint (`sec-c12`, `sec-c13`). The MCP specification repo does not document those product features (`sec-c16`).

## Outcomes and the console

Outcomes, opened from the current docs, starts a grader in its own context window against a required rubric and iterates until the result is `satisfied`, `needs_revision`, `max_iterations_reached`, `failed`, or `interrupted` (`out-c1`, `out-c3`). The feature is beta and is not zero-data-retention eligible except on self-hosted Managed Agents (`out-c4`). The May 2026 article's claim of up to 10 points, and of faster Wisedocs reviews, is the vendor's test (`out-c5`, `out-c6`).

The console lists sessions and opens a viewer with a thread timeline, tool calls, and inspector tabs (`obs-c1`, `obs-c2`). The cookbook's `sre_incident_responder.ipynb` is a demonstration of an investigate-and-pull-request flow (`obs-c7`). The talk's Atlas dashboard is not a published customer (`obs-c8`).

## What was not established

A named deployment of the Atlas investigator, an arXiv paper of Managed Agents itself, an official source repository for the dreaming service, a self-hosted sandbox configuration block, and a customer that deployed MCP tunnels and stated what changed (`obs-c8`, `ah-c17`, `mem-c21`, `sec-c32`, `sec-c33`). Sleep-time compute is a cited neighbor, not the product (`mem-c20`).

# Guide

Justin Smith, who says he is one of the founding product engineers at Resolve AI, argues that faster coding has moved the bottleneck onto running production. The catalog Published date is 2026-08-09. The fair page places the event at Moscone West on June 29 through July 2, 2026, and does not give this session a clock, room, or day. Read [Dates](#dates) before treating a June, September, or November 2026 product page as the talk.

No earlier committed World's Fair bundle matches Justin Smith or Resolve AI. Catalog rows for other people named Justin, and for Granola, Slack, and GitHub, are different speakers and different companies.

## Dates

The catalog Published column is 2026-08-09 (`tr-c1`). The transcript object `ai-dot-engineer/vSx5IULvBns.txt` was stored at 2026-08-14T03:00:09.481Z. That storage time is not a publication date. The World's Fair page's event window is June 29 through July 2, 2026, at Moscone West, and the captured page does not slot this talk (`tr-ins-slot`).

The June 11 event page and the June 23 post are before the YouTube date. The July 2 on-call post is also before it. The Zscaler customer page is dated Sep 20, 2026. The plugin README shows commit `50d3898ed5e46cf0e010e33586cc8006d2cc2fe4` on Nov 6, 2026. The SRE-1 citation block says November 2026 and does not give a day. Those later pages are not the recording.

## Entity

The recording identifies the speaker as a founding product engineer at Resolve AI, with about 15-plus years in monitoring and observability, an architect role on the Splunk observability suite, and about 10 years at VMware (`tr-c2`). The speaker page uses the same role and names the Splunk Observability Suite (`tr-c11`). Resolve AI is the company the talk is about. It is not Resolve Systems, ResolveAI at resolveai.co, or Rezolve AI. Splunk Observability is a prior employer. A search snippet calls Splunk a Cisco company. The talk is not about Cisco. VMware is the other prior employer. The talk is not about Broadcom.

Slack and Microsoft Teams are the surfaces where he says the agent should show up (`tr-c10`). GitHub, in the demo, is a release-tag event. Granola is the notes app that appeared on stage. None of those is his company.

## Agent architecture and harnesses

Resolve AI is the operator. There is no parent division in the recording.

### Strategy

The June 11 session page says Resolve has been running always-on background agents on its own production for deployment monitoring, anomaly analysis, operational reports, and resource reviews (`aa-c1`). That page is a product session on June 11. It is not the World's Fair slot. A September 26, 2024 post by Mayank Agarwal, before this talk, describes an earlier goal: automate 80% or more of alerts, keep a knowledge graph without upfront training, and never train a model on customer data (`aa-c2`). The recording does not use those sentences.

### Framework

In the recording, the architecture is models, context, reasoning, actions, and a learning system that has to keep up with a particular environment (`tr-c5`). Background agents are defined by when they run, how they run, and how they know what to do: schedule, event, or message; a cloud sandbox with a filesystem; and tasks, skills, and integrations (`tr-c6`). The four workloads are deployment monitoring, scheduled health checks, operational reports and handoffs, and a Slack watcher that stays quiet unless it is confident (`tr-c7`).

Justin Smith's June 23, 2026 post writes the same split as task equals execution times production context, and it adds that the sandbox filesystem, tasks, memory, and files persist across restarts and that skills can load from a Git repository (`aa-c3`). It also says Resolve runs the agents internally on every push, for daily summaries, for an issue tracker, and as PR watchers (`aa-c5`). Where the pages disagree with the recording: the post runs deployment checks at five and fifteen minutes, and the recording says that wait is not hardcoded and that the agent may wait an hour or come back in three days (`aa-c4`, `tr-c8`).

The November 2026 SRE-1 report is a later investigation model, a 27B model trained from Qwen3.8-27B. Its harness section describes tool-result caps, append-only token ids, randomized harness attributes, and separate turn and context budgets (`aa-c6`, `aa-c7`). The recording does not name SRE-1. The page gives no arXiv id and no code repository for that report (`aa-ins-arxiv`).

### Tools

The integrations page says connections use MCP, APIs, and webhooks, with read-only access to the minimum data (`aa-c8`). The custom-agents page says most teams start with MCP and lists an MCP server beta under May 2026 and a public API under April 2026 (`aa-c9`). The recording says MCP servers and bring-your-own skills. It does not say API or those months (`tr-c9`).

The public repository this run opened is `resolve-ai-oss/resolve-ai-plugins`, not the background-agent runtime (`aa-ins-runtime`).

## Observability and production workloads

The recording's on-call agent triages an alert and can continue into root cause. Background agents cover the work that does not page (`tr-c4`, `tr-c7`). The demo he narrates is a fake Slack: a GitHub tag, a checkout change that replaces a currency service, and a Kafka pipeline in the causal chain (`tr-c8`).

The talk page's slide chapters add an IDC 2025 citation for the 70% line, name Zscaler, DoorDash, and Coinbase, and give a demo all-clear at 10 minutes and a checkout P95 of about 24.7ms at 15 minutes (`tp-c1`, `tp-c2`, `tp-c3`). The spoken recording does not.

The July 2, 2026 post, bylined Varun Krovvidi, says scoped alerts, runbook or alert-context triage, parallel hypothesis agents, and a human approval before write credentials are used (`ob-c1`). The Zscaler page dated Sep 20, 2026 says Zscaler deployed Resolve AI against existing logs, metrics, alerts, and change events, and it states a 75 percent reduction in investigation time and more than 30 percent fewer engineers per incident (`ob-c2`). The same page and the July 2 post describe a DNS finding more than two hours before an incident bridge, and the July 2 post says DoorDash cut time to root cause by up to 87% (`ob-c3`). Those percentages are single-vendor sentences. They do not define the window. They are not the recording.

`https://docs.resolve.ai/about-the-playground` came back as Page Not Found and does not document the checkout demo. The Kafka consumer-lag prompt is a different fraud-detection scenario (`ob-ins-demo`). No arXiv abstract was found for these workloads (`ob-ins-paper`).

## Tools, protocols, and integrations

The recording's integration sentence is that the capabilities he showed are reachable through MCP servers, and that a team should bring skills it already has (`tr-c9`). He does not name a spec date.

The specification page at the 2026-07-28 path describes JSON-RPC 2.0 and has no client-configuration block (`mcp-c1`). The connect-local-servers page on that same date pins `@modelcontextprotocol/server-filesystem@2.4.1` for a Claude Desktop filesystem example (`mcp-c2`). That package is not Resolve. Context7's indexed docs for `/modelcontextprotocol/servers` served v2.5.0 when 2.4.1 was requested, and the served NPX section does not pin 2.4.1, so that block was not copied (`ctx-c1`).

The Resolve doc prints `https://agent.resolve.ai/mcp/v2`, Streamable HTTP, and OAuth or a bearer token (`mcp-c3`). The skills doc says a skill written for another agent can be imported from GitHub (`mcp-c4`). The November 6 README is the setup this run copied. It also says Cursor support is still being tested (`mcp-c5`, `aa-c10`). No paper and no named MCP-graft case study were captured (`mcp-ins-paper`, `mcp-ins-case`).

### Setup

These two lines are the Claude Code install block on the README at commit `50d3898ed5e46cf0e010e33586cc8006d2cc2fe4`. They are not a sentence from the recording (`sn2`).

```text
/plugin marketplace add resolve-ai-oss/resolve-ai-plugins
/plugin install resolve-ai@resolve-ai-plugins
```

### Configuration

This is the Cursor example under Other MCP clients on that same README. `RESOLVE_API_KEY` is the page's environment variable, not a secret from this run. The README says Cursor marketplace distribution is still being tested (`sn1`, `mcp-c5`).

```json
// Cursor mcp.json — references env vars as ${env:NAME}, not the bare ${NAME}
"resolve": {
  "type": "http",
  "url": "https://agent.resolve.ai/mcp/v2",
  "headers": { "Authorization": "Bearer ${env:RESOLVE_API_KEY}" }
}
```

## Failure modes

The recording's failure mode is production work that has no page: deploys, drift, handoffs, and Slack questions, made worse when coding gets faster (`tr-c3`, `tr-c7`). The July 2 post adds a control the recording does not: write credentials are used only after a person approves (`ob-c1`). The integrations page says the default data access it describes is read-only (`aa-c8`).

## Course-platform notes

Prerequisites are a CI/CD check versus a check that reads the changeset, and an MCP client config versus the product the recording names (`tr-c8`, `mcp-c2`).

A discussion can ask which wait time is the recording and which is the June 23 post (`aa-c4`), and why the SRE-1 harness is not the background-agent method (`aa-c7`). A lab can paste `sn1` into a local MCP config and stop before any token is entered, using the README's warning that Cursor distribution is still being tested (`mcp-c5`).

## Market-research notes

The actor is Justin Smith at Resolve AI (`tr-c2`). The offer on the recording is background agents plus an on-call agent, reached through MCP servers (`tr-c4`, `tr-c9`). Later pages add an API, a public plugin, a November 2026 27B investigation report, and a Sep 20, 2026 Zscaler page whose percentages are vendor claims (`aa-c9`, `aa-c6`, `ob-c2`). No captured page is a named customer's MCP integration (`mcp-ins-case`).

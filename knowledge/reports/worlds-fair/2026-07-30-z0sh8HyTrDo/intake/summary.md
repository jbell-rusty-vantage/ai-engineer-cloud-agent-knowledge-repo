# Intake — Your Finance Agent's Bottleneck Is You

Video `z0sh8HyTrDo`. Catalog `published_on` is 2026-07-30. Storage `created_at` is 2026-08-16T22:59:36.775Z. `date_basis` is `catalog_published`. The transcript is at `ai-engineer-transcripts/ai-dot-engineer/z0sh8HyTrDo.txt` (sha256 `1c1bcd4a13bf752f9e0bab1a21edbf19fd05dee8602c28bed498dca338d0e94d`). Tavily MCP and the Tavily HTTPS API both returned HTTP 432. Discovery of unknown URLs used Firecrawl search after that failure. Page text below comes from pages this session opened.

## Why it matters

The recording argues that production finance agents fail when they meet customer data they have not seen, and that waiting for another model, GPU, or framework does not fix the bug in front of the team. The proposed response is a faster developer loop: parallel work on separate checkouts, reusable procedures, connections to the systems that hold logs and tickets, and a single place to watch the work. Finance still needs a person who can sign off. That split, between automating handoffs and keeping a named verifier, is the part a course or a market note can use.

## Contextualized summary

The Drive catalog and the AI Engineer speaker page name Ramana Siddanth Emani, Data Scientist at Auditoria AI, for the World's Fair 2026 talk published in the catalog on 2026-07-30. The recording's opening says Siddhant Imani, data scientist at Auditoria AI. The GitHub profile title pairs the login SiddanthEmani with Ramana Siddanth Emani. Those pages settle the public name. The audio spelling was not used by itself to do that.

Auditoria.AI's homepage describes agents for accounts payable and accounts receivable, plus SmartResearch. The speaker page says he worked on SmartResearch in 2026. The recording does not say SmartResearch, and it does not name the homepage's customers. The talk is about the developer harness around production finance agents. It is not a walkthrough of those customer deployments.

The talk page (13:42) reads the harness as four responsibilities, with Git worktrees supporting the subagent fleet rather than standing as a fifth primitive. It says the spoken 50-worktree figure on a 48 GB MacBook has no workload measurement on the page. It also says the example still includes team pull-request review. The recording says the human belongs at steps 1 and 9.

## Transcript-only summary

The speaker says demos are easy and production bugs are not, because new customers bring data the agent has not seen. He rejects waiting for a new model, faster GPUs, a new framework, or RALF loops as the fix. He wants a faster developer loop. He describes sub-agents in separate worktrees, skills as organization recipes, MCP connections to other systems, and a macOS widget that puts dashboards, logs, tickets, pull requests, and a cloud code session in one place. He says a human auditor and a controller still sign off under socks compliance, and that you cannot blame Cloud when production is wrong. He then describes feeding failures back into the harness, setting a goal and a loop, and letting an agent compact repeated customer sessions. The human stays the verifier and is not the throughput ceiling.

## Corrections against the August packet

The August packet is a lead. These points differ from pages and the recording opened here.

- The packet equates the speaker's skills primitive with Auditoria SmartFlow Skills. The recording does not say SmartFlow. The homepage and company page opened here do not use that product name.
- The packet states about 101 employees and $65.5 million raised. Those figures are not on the homepage or company page opened here.
- The packet says the recording's MCP primitive is Anthropic's November 2024 specification and quotes later adoption counts. The recording names MCP tools. This session did not open the specification. The talk page lists an MCP architecture page under Updates since the talk.
- The packet's nine-step list is more enumerated than the recording. The recording refers to steps 1 to 9 and describes the path from a ticket through tests, a pull request, Docker, and stage. The talk page supplies a seven-item reading and says review remains.
- The packet treats homepage products as the implementation of the talk. The recording's implementation example is the developer loop, not a named customer deployment.

# Guide — Your Finance Agent's Bottleneck Is You

World's Fair talk `z0sh8HyTrDo`. Catalog published 2026-07-30. The transcript object was stored 2026-08-16T22:59:36.775Z. Those dates are not the same (`c1`, `c2`). Status stays `draft`.

The recording's opening says Siddhant Imani, a data scientist at Auditoria AI (`c3`). The speaker page says Ramana Siddanth Emani, Data Scientist · Auditoria AI · 2026 (`c4`). The GitHub profile title is SiddanthEmani (Ramana Siddanth Emani) (`c5`). Use the speaker-page name in course materials, and keep the recording form next to it.

## Prerequisites

The talk page says the session is 13 minutes 42 seconds and that Git branches, pull requests, automated tests, and deployment environments are the background the workflow assumes (`c8`). No Auditoria SDK is installed in this guide. The public GitHub user SiddanthEmani has six repositories, and none of their descriptions is a finance-agent repair harness. The organization URL in the profile bio, `github.com/siddanth-auditoria`, returned 404 on 2026-12-15 (`c6`).

## Coding agents and software engineering

### What the loop is

The recording's problem is a demo that meets customer data it has not seen. The speaker's answer is developer-loop speed, not a newer model, a faster GPU, or a new framework (`c7`, `c13`, `c23`). He names Fable 5, Mythos 5, and GPT 5.6 as models a team might swap. This session did not open product pages for those names (`c13`). He also says RALF loops are not the answer. The talk-page essay says RLHF. Those strings stay different (`c14`).

### Setup

Git worktrees are the isolation mechanism the talk page documents. The recording says "get work trees" and describes them as separate folders (`c7`). The manual's synopsis is (`c15`, `sn1`):

```text
git worktree add [-f] [--detach] [--checkout] [--lock [--reason <string>]]
		 [--orphan] [(-b | -B) <new-branch>] <path> [<commit-ish>]
git worktree list [-v | --porcelain [-z]]
```

That block was copied from the git-worktree SYNOPSIS. It does not print a Git version. Creating the directory does not start an agent. The talk page's `fix/FIN-101` commands are the essay's illustration of this form. They were not copied from the manual, so they are not a snippet here.

The talk page says a QA ticket is the unit of work, and that 50 worktrees on a 48 GB MacBook is the speaker's suggestion without a workload or throughput figure on the page (`c7`, `c8`).

### The path back to QA

The recording says a person is required at steps 1 and 9: to see the work, and to validate it after it reaches stage (`c9`). The talk page's reading of the middle of the loop is: parse the ticket and do root-cause analysis, gather traces and logs into that worktree, implement with tests, open a pull request, merge, build a Docker image for development, then build and deploy to stage and hand the ticket back to QA (`c10`). The same section says team review is in the example and that the talk does not show review being removed (`c10`).

### Failure modes

- Treating 50 worktrees as a benchmark (`c8`).
- Dropping pull-request review because steps 1 and 9 were the spoken human checkpoints (`c9`, `c10`).
- Using the homepage customer stories as the talk's deployment. Those stories are on auditoria.ai. The recording does not name them (`c19`).

## Agent architecture and harnesses

Auditoria.AI is the company. It is not a division of a parent (`c4`, `c18`). The harness direction needs a strategy, a framework, and tools.

### Strategy

Automate the repeated handoffs in the developer loop, and keep a person as the verifier rather than as the limit on how much work can be in flight (`c9`, `c25`). The recording says one or two days and five to six bug tickets, then about a month until a one-sentence fix. The talk page says five or six tickets and says that month is a proposed progression, not a measured result (`c25`).

In the finance example, a human auditor reviews the code and a controller signs off. The recording says socks compliance. The talk page spells SOX and says this is his example, not a universal control procedure (`c11`). The recording says you cannot say Cloud is doing this. The talk page says blaming Claude does not settle accountability, and it describes a Claude Code session in the widget (`c12`).

### Framework

Insufficient. The recording says frameworks can be swapped and does not name one. No public repository in the opened GitHub list is that framework (`c23`). There is no arXiv id on the talk-page resources, and a search of the speaker name with arxiv did not return a paper id (`c22`).

### Tools

The recording names worktrees, skills as organization recipes, MCP connections, and one pane for the work (`c7`). MCP is a name in the recording. This session did not open the protocol specification. The talk page files an MCP architecture link under updates since the talk.

The talk page's further reading points at Claude Code skills and subagents. Those pages are current docs, not a repository from the talk, and their headings do not print a version. A skills example on the docs page (`c16`, `sn2`):

```markdown
---
name: api-conventions
description: API design patterns for this codebase
---

When writing API endpoints:
- Use RESTful naming conventions
- Return consistent error formats
- Include request validation
```

A subagent file example on the docs page (`c17`, `sn3`):

```markdown
---
name: code-improver
description: Scans files and suggests improvements for readability, performance, and best practices. Use after writing or modifying code.
tools: Read, Grep, Glob
model: sonnet
---

You are a code improvement specialist. For each issue you find, explain
the problem, show the current code, and provide an improved version.
```

Context7's MCP lookup returned a monthly quota error. An HTTPS library search returned `/websites/code_claude` and `/anthropics/claude-code` and no version. The snippets above were copied from the Firecrawl captures of the two docs URLs.

### Failure modes

- Calling the Claude Code examples Auditoria's harness (`c6`, `c16`, `c17`).
- Equating the recording's Cloud, socks, RALF, and get work trees with the talk page's Claude, SOX, RLHF, and Git without saying which source used which word (`c11`, `c12`, `c14`).
- Treating SmartResearch as the system the recording demonstrated. The speaker page says he worked on it. The recording does not say the name (`c24`).

## Three layers

### Entity

Ramana Siddanth Emani is the speaker-page name. Auditoria.AI is the employer on that page and the company at auditoria.ai (`c4`, `c18`). Rohit Gupta is printed as CEO and co-founder, Adina Simu as chief commercial officer, chief product officer, and co-founder, and Tao "Tony" Tong as chief technical officer (`c20`). The AI Engineer organization page also names Gaurav Bhatia as a founder. The company page opened here does not (`c21`).

### Industry

The homepage describes agents for accounts payable and accounts receivable, SmartResearch, and certifications SOC 2 Type II, ISO 27001, HIPAA, and DPF, with integration logos for Workday, SAP, Oracle, NetSuite, ServiceNow, Sage, and Coupa (`c18`). The scoreboard prints vendor figures for Momentum Telecom, Boddie-Noell Enterprises, Bluberi Gaming, and Denny's (`c19`). Those figures are one vendor page. The company page prints 2019, 20K finance professionals, and $35B+ processed annually (`c20`). The organization page prints a 2025 split of more than $2.4 billion in collections and $9 billion in invoicing and points at press releases this session did not open (`c21`). Do not add those figures together.

### Technical research

The mechanism the talk actually specifies is ticket isolation with Git worktrees, a path through tests and a pull request to stage, and a person at validation (`c8`, `c9`, `c10`, `c15`). Skills and subagent files are documented by Claude Code's current docs, which the talk page recommends (`c16`, `c17`). The self-improvement month, the dreaming pass over customer sessions, and the 50-worktree capacity are proposals in the talk, not results with a paper or a repository (`c8`, `c22`, `c25`).

## Course-platform notes

Teach the difference between a worktree and an agent first (`c15`). Then put steps 1 and 9 next to the talk page's review sentence so students do not delete code review (`c9`, `c10`). A lab can run `git worktree list` from `sn1` in a scratch repository. Do not grade students on reproducing 50 concurrent agents. Discussion: which words belong to the recording, and which belong to the talk-page essay (`c11`, `c12`, `c14`).

## Market-research notes

Auditoria sells finance operations agents and SmartResearch (`c18`, `c24`). This talk is the speaker's account of the developer loop around that work, not a customer case study of the product. The homepage scoreboard is the customer evidence that was opened, and it is vendor-reported (`c19`). There is no public harness repository and no paper to cite as the implementation (`c6`, `c22`, `c23`).

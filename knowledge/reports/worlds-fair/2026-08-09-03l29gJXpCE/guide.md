# Guide

Anirban Chatterjee, product marketing at Sonar, spoke on Thursday, July 2, 2026. The catalog Published date is 2026-08-09. Read the dates in [Dates](#dates) before treating a December 2026 documentation page as the talk.

Earlier Sonar talks stay in the catalog and are not repeated here. Tariq Shaukat's keynote the day before is `VrpEyglYgeU`. Prasenjit Sarkar's May 31, 2026 talk is `NuePCNMpWGc`. Neither has a bundle. Codex as a product appears only as a Vortex integration. The Codex harness itself is the bundle for `shRR1e2HXMk`.

## Dates

Sonar's June 18, 2026 press release places this session at 11:40 a.m.–12:00 p.m. PT on Thursday, July 2, Track 4, and titles him Director, Product & Solutions Marketing (`tr-c14`). The catalog Published column is 2026-08-09 (`tr-c1`). The transcript object `ai-dot-engineer/03l29gJXpCE.txt` was stored at 2026-08-14T03:00:01.163Z. That storage time is not a publication date.

Speed at the Cost of Quality is arXiv version 3 on 26 January 2026, with a journal line of MSR '26, April 13–14, 2026 (`ev-c1`). Sonar's Vortex post is 30 June 2026 (`ca-c3`). The Gartner date on Sonar's page is 20 May 2026 (`sec-c5`). The quality-gate and install pages were retrieved 2026-12-04 and identify SonarQube Server 2026.5 or SonarQube CLI 1.11.0 or newer. They are later than the talk.

## Entity

The speaker says he does product marketing at Sonar (`tr-c2`). The press release uses Director, Product & Solutions Marketing (`tr-c14`). He is not the CEO. Tariq Shaukat is. Sonar is the company. It is not a division of another firm on these pages.

The products in the loop are SonarQube, Sonar Vortex, Gitar, and the SonarQube Remediation Agent (`ca-frame`). The recording says Gitarr. The product page says Gitar (`ca-c4`). The recording says Any Gravity. The install page is Google Antigravity (`ca-c7`). Claude Code is Anthropic's product. Codex is OpenAI's product. This guide does not restate their harnesses.

## Coding agents

### Strategy, framework, and tools

The June 30, 2026 post states the strategy: put Guide and Verify inside the agent's coding loop, and put Solve on the backlog, instead of waiting for a pull request (`ca-strat`, `ca-c3`). That matches the recording's inner loop and outer CI loop (`tr-c10`).

The framework on the current AC/DC page is three stages. Guide sets context. Verify runs SonarQube's deterministic analysis and Gitar's review. Solve is the remediation agent (`ca-frame`, `ca-c1`, `tr-c8`). The March 3, 2026 press release is an earlier account: four stages, including Generate, with context augmentation and agentic analysis still in beta (`ca-c2`). Do not teach the March page as the July talk.

The tools on the December 2026 pages are the SonarQube plugin for each coding agent, the SonarQube CLI, and the `sonarsource/sonarqube-mcp` container (`ca-tools`).

### Setup

These commands are copied from the install pages retrieved 2026-12-04. They are not a transcript of the July 2 demo. The pages say the CLI steps describe SonarQube CLI 1.11.0 or newer (`ca-c7`).

Cursor, from the plugin step and the CLI step (`ca-sn1`, `ca-sn2`):

```text
/add-plugin sonarqube
```

```bash
sonar integrate cursor
```

Claude Code (`ca-sn3`, `ca-sn4`):

```bash
claude plugin install sonarqube@claude-plugins-official
sonar integrate claude
```

Codex (`ca-sn5`, `ca-sn6`):

```bash
codex plugin marketplace add SonarSource/sonarqube-agent-plugins
sonar integrate codex
```

Antigravity (`ca-sn7`, `ca-sn8`):

```bash
agy plugin install https://github.com/SonarSource/sonarqube-agent-plugins
sonar integrate antigravity
```

The MCP install page exports a placeholder token, and the MCP server README pulls the container (`ca-sn9`, `ca-sn10`):

```bash
export SONARQUBE_TOKEN="{<YourUserToken>}"
docker pull sonarsource/sonarqube-mcp
```

The README at `SonarSource/sonarqube-mcp-server` commit `68e79b9ef2c01cba12b09e3aee1b3bf69554b37e` also shows an example pin `sonarsource/sonarqube-mcp:1.19.0.2785`. That tag is an example on the page, not a version the July talk named (`ca-c10`).

### Pull request and backlog

On the CI page, SonarQube computes the quality gate and Gitar adds review comments (`ca-c5`). Gitar does not replace SonarQube. Core is $20 per user per month and Pro is $40 per user per month, billed annually (`ca-c4`). The remediation agent re-analyzes a fix and surfaces it only when the original issue is gone and no new issue was added (`ca-c6`). On SonarQube Server 2026.5 or newer that agent needs Enterprise or Data Center plus a separate subscription (`ca-c6`).

No arXiv paper of Vortex, Gitar, or AC/DC was found (`ca-ins-paper`). No public Gitar application repository was found. `sonar-samples/aie-ny-workshop-gitar` at `a2caef44a8a91f73900d817cb3ba45cb9c92c10a` is a workshop sample (`ca-ins-gitar-repo`). `SonarSource/sonarqube` was at `f344297fa50479d3a37e10df29710aaf8ac6fc17` (`ca-c10`).

### Cisco

Sonar's Cisco story says Cisco put SonarQube in front of the pull request for both developer-written and AI-generated code, names Stephen Byrnes, and describes an internal agent, Coda, that reads SonarQube and Jira, plans a fix, and opens a pull request (`ca-c8`). The same page says one program fixed 27,000 issues in three months. The page does not name Vortex, Gitar, or AC/DC (`ca-c9`). Treat the 27,000 figure as Sonar's account of Cisco, not as an independent measurement.

## Evaluation

The recording's Carnegie Mellon sentence is a three-month spike and persistent warnings (`tr-c3`). The paper is more specific and disagrees on the window (`tr-contest-window`).

Velocity is monthly commit count and lines added (`ev-c2`). The only significant velocity gain is the first two months: commits +55.4 percent then +14.5 percent, lines added +281.3 percent then +48.4 percent (`ev-c3`). Section 5.1.1 says that gain vanishes after two months. The adoption signal is a `.cursorrules` file or a `.cursor` folder, in 806 repositories with at least 10 stars (`ev-c4`). A local SonarQube Community server measured warnings +30.26 percent and complexity +41.64 percent (`ev-c5`). The recording does not state those percentages.

The abstract names `https://arxiv.org/pdf/2511.04427` and no code repository (`ev-c6`). The replication README is `hehao98/CursorStudy` at `df08c6d49dda9c8588f006d576ca74f5cfeb3cb1`.

The Wharton figures in the recording match Study 1 of the paper: 92.7 percent of AI-accurate trials and 79.8 percent of AI-faulty trials, conditional on using the assistant (`tr-c4`, `ev-c7`). The task is an adapted Cognitive Reflection Test, N of 1,372 and 9,593 trials. It is not a code review. The recording's code-review warning is the speaker's extrapolation (`ev-c9`). The SSRN and PsyArXiv abstracts do not contain 92.7 or 79.8 (`ev-c8`).

The leaderboard about page does not state one total of about 4,000 tasks (`ev-ins-4000`). For Java it states about 3,900 ComplexCodeEval tasks, about 400 MBPP tasks, and about 160 HumanEval tasks, scored with pass@1, complexity per KLOC, and vulnerabilities, bugs, and code smells per MLOC (`ev-c10`). Metadata last updated 2026-11-18. The leaderboard markdown on 2026-12-04 had column headers and no model rows, so Opus 4.6 and Sonnet 4.6 were not visible (`ev-c11`, `tr-c5`).

## Security and governance

The recording defines zero trust as one regime regardless of author, using a different method from the generator, and multi-layered as computational review plus LLM review (`tr-c7`). The CI page uses the same zero-trust and multi-layered wording for SonarQube plus Gitar (`ca-c5`).

SonarQube Server 2026.5 says a quality gate answers whether the project is ready for release, and it recommends Sonar way for agentic AI (`sec-c1`). That gate's six conditions on new code are: no new reliability issues at Low or higher, no new security issues at Low or higher, no new maintainability issues at Medium or higher, no new dependency risks at Low or higher when Advanced Security is subscribed, coverage at least 80 percent, and duplication at most 3 percent (`sec-c2`).

Security hotspots on that same doc version are being phased out (`sec-c3`). The Enterprise audit log records accounts, permissions, and project create or delete. It does not record that a quality gate ran (`sec-c4`, `sec-ins-audit`). The recording's compliance trail is therefore not this page. No Sonar page was found for the recording's same-day CVE sentence (`sec-ins-cve`, `tr-c7`).

Sonar's pages cite Gartner, Magic Quadrant for Technical Debt Management, 20 May 2026, and say Sonar was a Leader (`sec-c5`). The Gartner report was not opened, so that placement stays provisional. The recording does not name the quadrant (`sec-c6`).

## Course-platform notes

Teach three distinctions, each tied to a claim. The session is July 2, 2026, and the upload is 2026-08-09 (`tr-c14`, `tr-c1`). The paper's velocity window is two months, and the recording says about three months (`tr-contest-window`, `ev-c3`). The six gate conditions are a 2026.5 document, and the audit log is not evidence the gate ran (`sec-c2`, `sec-ins-audit`).

A discussion prompt: which percentage is in the recording, and which percentage is only in section 4.1.1? Another: why is `sonar integrate cursor` not a quote from the July 2 demo?

## Market-research notes

Actors are Sonar, Anirban Chatterjee, Tariq Shaukat, Gitar, and Cisco (`tr-c14`, `ca-c8`). Offers with a page behind them are Vortex as a generally available inner-loop check as of the June 30, 2026 post (`ca-c3`), Gitar at the prices above (`ca-c4`), and the agentic quality gate on SonarQube Server 2026.5 (`sec-c2`). The 7 million developers and 750 billion lines are the speaker's sentence (`tr-c12`). The Leader line is Sonar's citation of Gartner, not the Gartner PDF (`sec-c5`).

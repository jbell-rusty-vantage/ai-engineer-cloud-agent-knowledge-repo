# Guide, Verify, Solve — Anirban Chatterjee, Sonar

Anirban Chatterjee's July 2, 2026 World's Fair session argues that coding agents need a guide, verify, and solve loop. The YouTube publication date is 2026-08-09. The pages below were retrieved on 2026-12-04.

## What the recording says

The catalog row is `03l29gJXpCE`, organization Sonar, category Coding Agents & Software Engineering, Published 2026-08-09 (`tr-c1`). In the recording he says he does product marketing at Sonar (`tr-c2`). Sonar's June 18, 2026 press release schedules the session for Thursday, July 2, 2026, 11:40 a.m.–12:00 p.m. PT, Track 4, under the longer title Guide, Verify, Solve: The Engineering Discipline Agentic Development Demands, and it titles him Director, Product & Solutions Marketing (`tr-c14`). Tariq Shaukat's keynote is the day before (`tr-c14`). That keynote is catalog video `VrpEyglYgeU`. It has no bundle in this repository. An earlier Sonar talk by Prasenjit Sarkar, `NuePCNMpWGc`, also has no bundle.

He describes a Carnegie Mellon study of Cursor on GitHub: a productivity spike of about three months, then persistent static-analysis warnings and complexity, measured with SonarQube (`tr-c3`). He cites a Wharton result of 92.7 percent compliance when the AI was right and nearly 80 percent when it was wrong (`tr-c4`). He describes a Sonar leaderboard of about 4,000 tasks and a slide of Claude Opus 4.6 and Claude Sonnet 4.6 (`tr-c5`). He mentions Fable without a version (`tr-c6`).

The framework he names is ACDC: Guide, Verify, and Solve (`tr-c8`). Verification should be zero trust and multi-layered (`tr-c7`). Gitarr, the San Mateo acquisition, is the AI review on the pull request, and automatic merge is optional (`tr-c9`). Sonar Vortex and the remediation agent are generally available that week (`tr-c10`). The demo is Cursor calling Vortex; he also names Claude Code, Codex, and Any Gravity (`tr-c11`). Codex's own harness is already in the bundle for `shRR1e2HXMk`. He closes with bounded autonomy, one verification platform, over 7 million developers, close to 750 billion lines a day, and a Gartner Magic Quadrant leader line that does not name the quadrant (`tr-c12`, `tr-c13`).

## What the papers and product pages add

Speed at the Cost of Quality, arXiv 2511.04427, version 3 on 26 January 2026, defines velocity as monthly commits and lines added (`ev-c1`, `ev-c2`). The significant velocity gain is the first two months: commits +55.4 percent then +14.5 percent, lines added +281.3 percent then +48.4 percent, and section 5.1.1 says the gain vanishes after two months (`ev-c3`). That window disagrees with the recording's three months (`tr-contest-window`). Adoption is a `.cursorrules` file or a `.cursor` folder, 806 repositories with at least 10 stars (`ev-c4`). A local SonarQube Community server measured warnings +30.26 percent and complexity +41.64 percent (`ev-c5`). The abstract does not name a repository; `hehao98/CursorStudy` at `df08c6d49dda9c8588f006d576ca74f5cfeb3cb1` calls itself the replication package (`ev-c6`).

The Wharton PDF states 92.7 percent and 79.8 percent conditional on using the assistant, on an adapted Cognitive Reflection Test, not a code review (`ev-c7`). The SSRN and PsyArXiv abstracts do not contain those figures (`ev-c8`). The recording's move from that test to code review is the speaker's (`ev-c9`).

The leaderboard about page, last updated 2026-11-18, does not state one total of 4,000 tasks (`ev-c10`, `ev-ins-4000`). The leaderboard capture on 2026-12-04 had no model rows (`ev-c11`).

The live AC/DC page is three stages, with Vortex generally available in the inner loop (`ca-c1`, `ca-frame`). The March 3, 2026 press release still has four stages and beta labels (`ca-c2`, `f8`). The June 30, 2026 post is the general-availability statement (`ca-c3`, `ca-strat`). Gitar does not replace SonarQube; Core is $20 and Pro is $40 per user per month, billed annually (`ca-c4`). The December 2026 install pages show the plugin and `sonar integrate` commands for Cursor, Claude Code, Codex, and Antigravity, on CLI 1.11.0 or newer (`ca-c7`, `ca-tools`). No arXiv paper of Vortex or Gitar turned up, and no public Gitar application repository turned up (`ca-ins-paper`, `ca-ins-gitar-repo`). Sonar's Cisco story describes SonarQube and an internal agent named Coda, and it does not name Vortex or Gitar (`ca-c8`, `ca-c9`).

SonarQube Server 2026.5 recommends Sonar way for agentic AI and lists six new-code conditions (`sec-c1`, `sec-c2`). Security hotspots are being phased out (`sec-c3`). The Enterprise audit log records instance security changes and does not record that a quality gate ran (`sec-c4`, `sec-ins-audit`). Sonar's pages cite the 20 May 2026 Magic Quadrant for Technical Debt Management and say Sonar was a Leader; that report was not opened here (`sec-c5`). The recording does not name the quadrant (`sec-c6`). No Sonar page was found for same-day CVE exploitation (`sec-ins-cve`).

## Open points

The December 2026 docs are not the July 2 talk. The leaderboard capture did not show Opus 4.6 or Sonnet 4.6. The recording's "Any Gravity" is Google Antigravity on the install page, not a separate company.

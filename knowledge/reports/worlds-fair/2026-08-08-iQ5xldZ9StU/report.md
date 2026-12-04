# Realtime multiplayer, automation, and you! — Idan Gazit, GitHub Next

Question: what do GitHub Next's pages, the gh-aw docs, the agentics sample pack, and the current Ace repository establish about World's Fair talk `iQ5xldZ9StU`?

Status is draft. Catalog Published date is 2026-08-08 (`tr-c1`). Storage `created_at` is 2026-08-14T03:00:13.952Z and is not a publication date. The fair page's event window is June 29 through July 2, 2026, in San Francisco, at Moscone West (`tr-c9`). This session's clock was not on the captured speaker card (`tr-ins-slot`).

## What the recording says

The introduction is transcribed as Eitan. He says he leads GitHub Next, the labs team of GitHub, that they created Copilot, and that the work is in the open (`tr-c2`). The fair page and the speaker page name Idan Gazit, Head of GitHub Next (`tr-c9`, `tr-c10`). The durable theme is groups of people doing more, split into automation and collaboration (`tr-c3`).

Automation is a Markdown playbook. A prompt is not the guardrail (`tr-c4`). The block he shows uses `read-all`, a network list that includes the npm ecosystem, GitHub, and the Astro docs, one pull request, and an explicit permission to do nothing (`tr-c5`). Secrets stay outside the jail, and the agent asks a warden (`tr-c6`). He says the workflows are in public preview, that GitHub has used them internally on an issue triager and an N+1 hunt, and that Home Assistant's first workflow closes issues whose stack traces are not in their code (`tr-c7`, `tr-c8`). Ace, on the recording, is cloud microVMs (`tr-c7`). The 5% typing study is unnamed (`tr-c8`).

## What the pages establish

GitHub Next's own talk page calls the group GitHub's labs team (`aa-c1`). Continuous AI points at Agentic Workflows and at `githubnext/agentics` (`aa-c2`). The about page says GitHub Next maintains `gh-aw`, that `gh aw compile` writes the Actions lock file, and that writes go through safe outputs (`aa-c3`). Copilot is the default engine on the creating-workflows page (`aa-c4`). The FAQ's four layers are read-only, safe outputs, threat detection, and a network allowlist (`aa-c5`).

`read-all` means read access to all scopes (`sec-c1`). `create-pull-request` defaults to max 1. `noop` is always available, listed at max 2 (`sec-c2`). The architecture example's npm id is `node`. That example does not list Astro docs (`sec-c3`). No captured gh-aw page says warden (`sec-ins-warden`).

`idan/gazit.me` has a workflows commit whose message adds a daily Astro upgrade workflow, and a later commit message that moves Astro from `^5.18.0` to `^7.1.6` (`code-c1`). The file body was not opened (`code-ins-body`). Kempé's April 11, 2026 post is his own v6.1.2 pull request and an MVP Summit attribution (`code-c2`). The agentics README lists Issue Triage, Repo Assist, CI Doctor, and Daily Team Status (`code-c3`). The Home Assistant file and the internal N+1 page were not found (`code-ins-ha`, `code-ins-n1`).

Install is `gh extension install github/gh-aw`. Compile is `gh aw compile`. Lock files sit beside the Markdown in `.github/workflows` (`orch-c1`, `orch-c2`, `orch-c3`). The `v0.1.0` pin and Context7's `v0.64.5` pin are examples (`orch-c1`, `ctx-c1`). arXiv `2609.27263` was submitted September 23, 2026. Its abstract counts 1,248 files from 276 repositories and does not explain the compiler (`orch-c4`).

## Where the sources disagree

The current Ace page says this version runs on your own machine (`ace-c1`). The architecture note says old Ace was a cloud VM and that Ace will not operate a hosted service (`ace-c2`). The essay, and the recording, describe a cloud microVM on a branch (`ace-c3`, `tr-c7`). Maggie Appleton's earlier catalog talk is `ClWD8OEYgp8`. Rahul Pandita's is `1oySeF37SZc`. Neither is this video.

No customer case study, no Home Assistant workflow file, and no public internal-triage writeup were captured (`aa-ins-case`, `code-ins-ha`, `code-ins-n1`). No GitHub Next paper was captured (`aa-ins-paper`).

## Audiences

Course notes should keep the three clocks separate and should copy the install and compile lines from the docs (`tr-c1`, `tr-c9`, `sn1`, `sn2`). Market notes have a division, a CLI extension, a sample pack, and an experiment whose public page no longer matches the cloud demo. They do not have a price (`aa-c3`, `code-c3`, `ace-c1`).

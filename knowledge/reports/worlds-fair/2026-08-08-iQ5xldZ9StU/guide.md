# Guide

Idan Gazit, head of GitHub Next, splits the talk into automation and collaboration. Automation is GitHub Agentic Workflows: a Markdown playbook whose front matter is the guardrail, compiled into a GitHub Actions workflow. Collaboration is Ace, a shared session. The catalog Published date is 2026-08-08. The fair page places the event in San Francisco, at Moscone West, from June 29 through July 2, 2026, and lists him as Head of GitHub Next. It does not print this session's clock. Read [Dates](#dates) before treating a September 2026 paper, or the current Ace site, as the talk.

Earlier catalog talks from the same division are Maggie Appleton, `ClWD8OEYgp8`, and Rahul Pandita, `1oySeF37SZc`. Neither has a committed bundle. This guide names them and does not restate those talks. No earlier committed bundle matches Idan Gazit.

## Dates

The catalog Published column is 2026-08-08 (`tr-c1`). The transcript object `ai-dot-engineer/iQ5xldZ9StU.txt` was stored at 2026-08-14T03:00:13.952Z. That storage time is not a publication date. The World's Fair page says June 29 through July 2, 2026, in San Francisco, and its venue section is Moscone West (`tr-c9`). The captured speaker card on that page does not give this talk a day, room, or clock (`tr-ins-slot`).

The Kempé post is dated April 11, 2026, and it describes an MVP Summit demo, not this recording (`code-c2`). arXiv `2609.27263` was submitted on September 23, 2026 (`orch-c4`). Context7's gh-aw index was last updated November 23, 2026, and the sections it returned cite `blob/main` (`ctx-c1`). Those later pages are not the recording. Pages in this bundle were retrieved on 2026-12-04.

## Entity

The recording's introduction is transcribed as Eitan. He says he leads GitHub Next, the labs team of GitHub, that the team created Copilot, and that the work is in the open at githubnext.com (`tr-c2`). The fair page lists Idan Gazit, Head of GitHub Next, GitHub (`tr-c9`). The speaker page says he leads GitHub Next and links this YouTube id at 21:41. It also links gazit.me. Django, Heroku, and the Office of the CTO are on that page and are not in the recording (`tr-c10`).

GitHub Next is the division. GitHub is the company. He says the booth is inside the Microsoft booth because they are a Microsoft company (`tr-c2`). The talk is about GitHub Next, not about Microsoft, Azure, or other GitHub product groups. Maggie Appleton is named in the Ace demo and has the earlier catalog talk `ClWD8OEYgp8`. Rahul Pandita's catalog talk `1oySeF37SZc` is the same division and a different speaker. Russ, Kristoff, and David stay unresolved.

## Agent architecture and harnesses

GitHub Next is the operator. The required pieces are the strategy, the framework, and the tools.

### Strategy

The GitHub Next talk page, bylined Idan Gazit and Maggie Appleton, says they work at GitHub Next, GitHub's labs team (`aa-c1`). The Continuous AI project page says the project explores agents whose home is GitHub, and it points at GitHub Agentic Workflows for natural-language workflows and at `githubnext/agentics` for examples (`aa-c2`). The recording says the job is to reach for the GitHub of next year, that most of the work is in the open, and that the durable theme is groups of people doing more, through automation and collaboration (`tr-c2`, `tr-c3`).

### Framework

On the recording, Agentic Workflows is Markdown. Copilot expands a short message into a playbook. The YAML is a compiled artifact (`tr-c4`, `tr-c7`). The about page says `gh-aw` is an open-source GitHub CLI extension maintained by GitHub Next. A workflow is YAML front matter plus a Markdown body. `gh aw compile` generates the `.lock.yml` file GitHub Actions executes. The agent job defaults to sandboxing and read-only permissions, and writes go through safe outputs (`aa-c3`). The creating-workflows page says Copilot is the default engine, and that Claude Code, OpenAI Codex, Google Gemini, or Pi are selected with `engine:` (`aa-c4`). The recording names Copilot as the authoring tool and does not name those other engines.

### Tools

The recording's tools are Copilot for authoring, GitHub Actions as the runtime, and the front-matter allowlists (`tr-c4`, `tr-c5`). The FAQ's four layers are a read-only agent, safe outputs in separate jobs, threat detection before writes, and a network allowlist it calls the Agent Workflow Firewall (`aa-c5`). The public repository opened for the framework is `github/gh-aw`. The sample pack is `githubnext/agentics` (`code-c3`).

### Ace, and the runtime that moved

The recording says Ace sessions are cloud microVMs and that each session is a branch (`tr-c7`). Maggie Appleton's essay describes that earlier shape: a session backed by a sandboxed cloud microVM on its own git branch (`ace-c3`). Her catalog talk is `ClWD8OEYgp8`.

The current Ace page says the experiment started in the cloud and that this version runs on your own machine (`ace-c1`). The architecture note at `githubnext/ace` commit `a0df423fac7ed5633305a7add601f3213d14c101` says current Ace runs on the team's own machines, that old Ace ran one process per channel inside a cloud VM, and that Ace will not operate a hosted service (`ace-c2`). Those three descriptions are not one runtime. No arXiv paper from GitHub Next was captured for this harness (`aa-ins-paper`). No page captured here is a named customer deployment with an operator and a measured change (`aa-ins-case`).

## Security, safety, and governance

The recording's point is that a prompt is not a guardrail. He uses a Bitcoin example. The block he shows sets `read-all`, lists tools, limits the network to default sites, the npm ecosystem, GitHub, and the Astro docs, allows one pull request, and explicitly allows doing nothing (`tr-c4`, `tr-c5`). He states four principles and says secrets stay outside the agent's jail, with the agent asking a warden (`tr-c6`). The third principle is transcribed as "rights."

The permissions page defines `read-all` as read access to all scopes (`sec-c1`). The safe-outputs page says the agent requests actions and separate jobs execute them. `create-pull-request` has default max 1, and it is configurable. `noop`, `report-missing-tool`, and `report-missing-data` are always available. The handler table lists `noop` at max 2. `noop: false` disables it (`sec-c2`). The FAQ states the four layers in [Tools](#tools) (`aa-c5`).

The architecture page's network example allowlist is `defaults`, `python`, `node` (commented as the npm ecosystem), and a custom domain. It does not name Astro docs (`sec-c3`). None of the captured gh-aw pages says "warden" (`sec-ins-warden`). No captured page is a named deployment of this control set (`sec-ins-case`). No paper was captured for the guardrail mechanism (`sec-ins-paper`).

## Coding agents and the demonstrations

The recording's upgrade demo is his personal site, Astro, a minor point release, then Astro 5 to Astro 7 with Astro 6 skipped, and a preview deploy. He names Cloudflare, then any host with preview deploys (`tr-c5`). The speaker page links gazit.me (`tr-c10`). The repository page `idan/gazit.me`, branch tip `a0643477e74b7e46f17f1bf208cdc93cfc3c1dda`, shows a `.github/workflows` commit `08d07b69729d9640bed7d6d09f90aa5c6a673bfb` whose message says it adds a daily Astro upgrade agentic workflow, and a later commit `88d8bf3257d512bdf8e062cd9e09c771f63be5e4` whose message says it upgrades Astro from `^5.18.0` to `^7.1.6` (`code-c1`). The workflow file body was not opened (`code-ins-body`).

Laurent Kempé's post, dated April 11, 2026, says an agent opened a pull request titled "chore: upgrade astro to v6.1.2" on his own blog, and he attributes the spark to an Idan Gazit demo at the MVP Summit (`code-c2`). That is not this recording, and v6.1.2 is not the Astro 7 line on the gazit.me commit message.

`githubnext/agentics` at `139fa09ef17cde4135e696ff8e7af09bc5ddfa6e` lists Issue Triage, Repo Assist, CI Doctor, and Daily Team Status (`code-c3`). The recording names that library and also says GitHub used the workflows internally to spike an issue triager and to hunt N+1 queries in the monolith (`tr-c7`). No public page captured here states that internal use (`code-ins-n1`). Home Assistant is the outside example on the recording: a first workflow that walks a Python stack trace and closes the issue if the bug is not in their code (`tr-c8`). No workflow file URL was found (`code-ins-ha`). The 5% typing study stays unnamed (`tr-c8`). No paper was captured for these demos (`code-ins-paper`).

## Orchestration and durable execution

Markdown is the source. Actions YAML is the compiled artifact (`tr-c7`, `aa-c3`). The CLI page and the creating-workflows page both show:

```text
gh extension install github/gh-aw
```

and `gh aw compile` (`orch-c1`, `sn1`, `sn2`). The workflow-structure page puts `*.md` sources and `*.lock.yml` outputs in `.github/workflows`, and it pairs `ci-doctor.md` with `ci-doctor.lock.yml` (`orch-c2`). GitHub's Actions concept page says a workflow is YAML checked into `.github/workflows` (`orch-c3`).

The CLI page's pin line `gh extension install github/gh-aw@v0.1.0` is an example of pin syntax (`orch-c1`). Context7's releases example `github/gh-aw@v0.64.5` is also an example. Neither line is the version the `main` sections describe (`ctx-c1`).

arXiv `2609.27263`, submitted September 23, 2026, is an empirical study of gh-aw Markdown. The abstract says those files compile into GitHub Actions workflows and reports 1,248 files from 276 repositories. It does not name a code repository. It does not explain the compiler. This bundle does not use it for the compile steps (`orch-c4`). No named deployment of the compile path was captured (`orch-ins-case`).

### Setup

`sn1` is the install line under Installation on the CLI page, and the same line on the creating-workflows page (`orch-c1`).

```text
gh extension install github/gh-aw
```

### Configuration

`sn2` is the compile command on the workflow-structure page (`orch-c2`).

```text
gh aw compile
```

`sn3` is the network example on the architecture page, copied with the blank lines the capture stored between keys. `node` is the npm ecosystem id. The custom domain is the page's placeholder. This block does not list Astro docs (`sec-c3`).

```yaml
engine: copilot

network:

  firewall: true

  allowed:

    - defaults     # Basic infrastructure

    - python       # PyPI ecosystem

    - node         # npm ecosystem

    - "api.example.com"  # Custom domain
```

`runnable` is true for `sn1`, `sn2`, and `sn3` because each body was copied from the captured page.

### Failure modes

The current Ace page and the architecture note describe a local or team-operated process. The recording and the essay describe a cloud microVM. Do not treat ace.githubnext.com as the demo (`ace-c1`, `ace-c2`, `ace-c3`, `tr-c7`).

The recording's warden is not a word on the captured docs. The docs' substitutes are safe outputs, threat detection, and the firewall (`tr-c6`, `sec-ins-warden`, `aa-c5`).

The recording's network line includes the Astro docs. The captured example does not (`tr-c5`, `sec-c3`).

A prompt instruction is not the guardrail. Front matter is compiled in. The Markdown body loads at runtime (`tr-c4`, `aa-c5`).

## Course-platform notes

Prerequisites are a GitHub Actions workflow file, a permissions block, and the difference between a prompt and a compiled allowlist (`orch-c3`, `sec-c1`, `tr-c4`).

Objectives: keep 2026-08-08 distinct from storage time and from June 29 through July 2 (`tr-c1`, `tr-c9`). State the recording's cloud Ace next to the current local experiment and the architecture note (`tr-c7`, `ace-c1`, `ace-c2`). Copy `gh extension install github/gh-aw` and `gh aw compile` from the docs, and do not treat `v0.1.0` or `v0.64.5` as the current release (`orch-c1`, `ctx-c1`).

Discussion: which sentence is the recording's warden, and which sentence is the FAQ's four layers? Which Astro version is gazit.me's commit message, which is Kempé's April post, and which is the talk?

## Market-research notes

The actor is GitHub Next, a division of GitHub. The parent company on the recording is Microsoft, and the talk is not about Microsoft (`tr-c2`, `tr-c9`).

Offers the pages support: `gh-aw` as a GitHub CLI extension maintained by GitHub Next (`aa-c3`); the sample pack `githubnext/agentics` (`code-c3`); Ace as a GitHub Next experiment that the current page says runs on your own machine (`ace-c1`). The recording says Agentic Workflows is in public preview and that Ace is hopefully in technical preview later that month (`tr-c7`). The about page does not use those stage words. No price, seat count, or revenue figure was captured.

The September 23, 2026 paper is a later third-party study of 1,248 files. It is not a GitHub Next case study (`orch-c4`, `aa-ins-case`).

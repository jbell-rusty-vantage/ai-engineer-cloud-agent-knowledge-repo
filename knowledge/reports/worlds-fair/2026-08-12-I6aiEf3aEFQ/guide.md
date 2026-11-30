# Guide: intelligence, expertise, and what NeoCognition has published since

Video `I6aiEf3aEFQ`. Speaker: Yu Su, NeoCognition (`t-c4`, `pl-c2`). YouTube lists the upload at 2026-08-12 (`t-c4`). The manifest records storage `created_at` 2026-08-14T02:59:23.334Z for the private transcript object. That storage time is not the publication date. The bundle status is draft. Claim ids point at `claims.jsonl`.

This guide does not restate earlier continual-learning talks. Soheil Feizi, Relai, `2IxD9OB3XuQ`, published 2026-07-05. Parth Asawa, UC Berkeley, `iqloyWCGYQQ`, published 2026-08-12. Ronak Malde, Trajectory, `zL1kLftVTlo`, published 2026-08-12. Jack Morris, Engram, `WiqDvX6isc4`, published 2026-08-12, is the preceding definition the speaker points at. Sara Hooker, Adaption Labs, `XEd_SRVHBgU`, committed bundle `knowledge/reports/worlds-fair/2026-08-12-XEd_SRVHBgU`. Samuel Denton, Applied Compute, `ZTA0GwpAUak`, committed bundle `knowledge/reports/worlds-fair/2026-08-12-ZTA0GwpAUak`. Those are different people and companies.

## Prerequisites

- The private transcript, if you need the spoken definitions (`t-c5`, `t-c6`, `t-c8`). It names no repository, paper, SDK, or product (`t-c9`).
- NeoCognition's site, if you need the company's own description of specialized agents (`pl-c1`, `ag-c1`). There is no install command on the captured company pages (`pl-c15`, `pl-c25`).
- The Early Experience README, only if you want the Ohio State reproduction the company's research page lists (`cl-c8`, `cl-c21`). The talk does not name it (`t-c9`).
- Codex or Claude Code, only if you want the harnesses the September 2026 ApprenticeBench post uses for evaluation (`ag-c9`). That post is later than this talk.

## Entity

Yu Su is the speaker. The private transcript renders the name as Isu, the affiliation as professor at The Ohio State, and the company title as COO of The Neo Cognition (`t-c1`). The public YouTube caption text renders the same opening as IU and CEO of Neocognition (`t-c2`). NeoCognition's press page, datelined 21 April 2026, says Yu Su is CEO and co-founder and that he leads an agent lab at Ohio State (`cl-c22`, `pl-c10`). The title in the recording is contested across those renderings (`t-c3`). The ledger role is executive. The company is NeoCognition. The Ohio State lab is not the company (`ag-c3`, `ag-c7`).

The press About section says the founders are Yu Su, Xiang Deng, and Yu Gu, and that the company is headquartered in Palo Alto (`cl-c24`, `pl-c9`). The homepage names the same three co-founders (`pl-c2`). A Unite.AI interview dated 9 June 2026 says he previously spent more than six years as a Senior Researcher at Microsoft (`ag-c7`). That is a prior employer. This talk is not a Microsoft talk, and it is not an Azure talk.

## Post-training and continual learning

### What the talk says

The speaker says the talk is conceptual (`t-c5`). Intelligence, in his working definition, is the capacity to reason through an unfamiliar problem from the context in front of you, with episodes largely independent (`t-c6`). Expertise is accumulated, situated competence. The slide notes render that as acting reliably, efficiently, and with judgment to achieve reproducibly superior performance in a domain (`t-c7`). The private transcript's phrasing of that last clause is garbled. Use the slide notes for the wording.

He defines continual learning as adaptive compression of experience into reusable structures for future behavior, and he calls it the bridge from intelligence to expertise (`t-c8`). He does not name an algorithm, a repository, or a paper for that definition (`t-c9`).

He says Anthropic's revenue grew 400 times in under two years to 40 billion, and that the newest figure may be 60 billion annualized runway (`t-c10`). The slide notes for that chapter read the chart as an annualized run rate from $0.1B in early 2024 to $44.0B in 2026 (`t-c11`). Those are two different readings. No Anthropic filing was captured for either (`t-c12`).

He attributes to Andrew Ng a "decade of agents" line about computer use and continual learning (`t-c13`). He attributes to Satya, about two weeks before the talk, a company learning loop that becomes institutional memory (`t-c14`). Neither primary post was captured. Satya Nadella is not the speaker. Microsoft is not NeoCognition.

### What the company and the lab published around the talk

AgentCL, arXiv `2606.02461`, version 3, was submitted 1 June 2026 and revised 26 September 2026 (`cl-c1`). The abstract lists Yu Su among the authors (`cl-c2`). It describes an evaluation framework that separates dependent streams, conventional streams, and held-out independent tasks, and it describes MemProbe in one sentence as a probing method that stores interactions, insights, and skills while filtering unreliable experiences (`cl-c3`, `cl-c4`). The method section was not read, so this bundle does not say how MemProbe works (`cl-c5`). The abstract names no code repository (`cl-c6`). The talk does not name AgentCL (`t-c9`).

`OSU-NLP-Group/EarlyExperience` at commit `3810f05ef7d98465e3abefd38d1c0e7441d4dee0` (8 July 2026) says the repository is supported by OSU NLP and by NeoCognition (`cl-c7`, `cl-c8`). The README describes Implicit World Modeling and Self-Reflection and points at the paper "Agent Learning via Early Experience," arXiv PDF `2510.08558`, OpenReview `N3dXUHY5dD`, ICML 2026 (`cl-c9`, `cl-c10`). That paper's text was not captured (`cl-c11`). The research page lists Early Experience under Self-Improvement, separate from ApprenticeBench (`cl-c21`). The README's ALFWorld table, on a unified setup the note says differs from the paper, reports Qwen2.5 7B Instruct at 58.6% imitation learning, 68.8% Implicit World Modeling, and 74.2% Self-Reflection (`cl-c13`).

Setup copied from that README (`cl-c12`). `skill/README.md` was not captured.

```bash
git clone https://github.com/OSU-NLP-Group/EarlyExperience.git && cp -r EarlyExperience/skill /path/to/your/project/
```

The research page also links SeeAct, UGround, Mind2Web, and SkillWeaver to `osu-nlp-group.github.io` (`cl-c25`). The press page attributes Mind2Web, MMMU, and SeeAct to the Ohio State lab (`ag-c3`). Those pages were not fetched. They are not a NeoCognition framework (`ag-c8`).

## Platforms and developer tooling

The catalog primary category is AI Platforms and Developer Tooling. The talk does not demonstrate a platform or an SDK (`t-c9`). The captured site does not name a package (`pl-c15`, `docs-c3`).

The homepage says NeoCognition is building many specialized agents, each learning one micro-world, rather than one super agent (`pl-c1`, `ag-c1`, `ag-c24`). It invites design partners and business customers (`pl-c4`). The 21 April 2026 press release says the company left stealth with a $40 million seed round co-led by Cambium Capital and Walden Catalyst Ventures (`pl-c6`). That figure is the company's announcement (`pl-c9`, `cl-c23`). The same release says the research aim is agents that learn a world model of work (`pl-c8`, `ag-c2`).

The GitHub organization `neo-cognition` links to `https://neocognition.io` and states that it has no public repositories (`pl-c17`, `pl-c18`). No customer deployment is named (`pl-c19`, `ag-c17`).

The terms, last updated 22 May 2026, are issued by NeoCognition, Inc., at 1881 Page Mill Rd, Suite 100, Palo Alto (`pl-c20`). They cover the website, browser extensions, electronically delivered software, and a service that connects third-party agents to a user's computer or browsing (`pl-c20`). Some software may be offered under an open-source license made available on written request, and the terms do not name that software (`pl-c21`). The service description says agent outputs can be inaccurate and that an agent may take actions the user did not intend (`pl-c23`). No product price is stated. The terms say fees may be charged and a subscription renews at the then-current price (`pl-c16`, `pl-c26`). The captured pages are a research-lab site and an inquiry form, not a self-serve developer platform (`pl-c29`).

## Agent architecture

### Strategy

The company's stated strategy is an abundance of specialized agents, each learning the structure, workflows, and constraints of one environment (`ag-c1`, `ag-c2`). Yu Su's press quotation says current AI is unreliable at work that requires deep expertise, and that the company's approach is meant to replace extensive manual customization (`ag-c25`, `pl-c27`). The June 2026 interview says the focus is agents that form an evolving operational model inside a domain, rather than static fine-tuning or retrieval alone (`ag-c5`). It names research areas and does not name a software framework or a production tool stack (`ag-c6`).

### Framework

Insufficient. No captured page names a software framework NeoCognition builds or operates (`ag-c8`).

### Tools

Insufficient for the company's own agents (`ag-c10`). The tools below belong to a later benchmark's evaluation setup, not to a product the August talk demonstrated.

ApprenticeBench is a NeoCognition benchmark post dated September 2026, after this talk's 12 August upload (`cl-c14`, `t-c4`). The post calls it the first end-to-end benchmark of computer use, continual learning, and long-horizon agents, set in a real job (`cl-c14`). The setting is a simulated company, Acme Home Builders, on Odoo, scored across 100 sequential tasks (`ag-c12`, `cl-c15`). That is a benchmark, not a customer case study (`cl-c15`, `ag-c17`). The site shows a Fable 5.1 trace of invoice processing (`ag-c22`). An embedded YouTube trace is not a notebook or a conference demo (`cl-c16`). No arXiv id for the benchmark was on the captured pages (`ag-c19`).

The evaluation harness uses Codex for OpenAI models and Claude Code for other models (`ag-c9`). The agent runs in a Linux workspace with Bash, filesystem, and PDF tools, a browser, and computer-use tools, and it keeps Markdown memory notes through the harness Read and Write tools (`ag-c11`, `ag-c15`). The API setting uses MCP tools based on Odoo's backend APIs (`ag-c11`). The post defines a CUA tax as the drop from the API setting to the GUI setting and says that gap disappears for Fable 5.1 and GPT-6 Astra (`ag-c23`).

The September post says Fable 5.1 reached 72% cumulative success in the computer-use setting, against 51% for the best human tester, at $18.23 per task versus an estimated $7.21 (`ag-c13`, `cl-c17`). The leaderboard on `apprenticebench.com`, labeled last updated 16 November 2026, still lists Fable 5.1 on Claude Code at 72% and $18.23, and ranks Opus 5.5 on Claude Code first at 77% and $9.50 (`ag-c14`). The post says human testers became faster with practice while the agents generally became slower as their notes grew (`ag-c16`, `cl-c19`).

These install lines are the harness docs Context7 returned for the products the benchmark names. They are not in the talk, and they are not a NeoCognition package. Neither docs page names a release (`docs-c1`, `docs-c2`).

```bash
npm install -g @openai/codex
```

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

## Failure modes

- Treating the spoken revenue sentence and the slide-note run rate as one number (`t-c10`, `t-c11`, `t-c12`).
- Treating COO and CEO as two people. They are two renderings, and the press page says CEO (`t-c1`, `t-c2`, `t-c3`).
- Treating ApprenticeBench, AgentCL, or Early Experience as something the August talk demonstrated (`t-c9`). The benchmark post is September 2026 (`cl-c14`).
- Treating the Ohio State project pages as NeoCognition's framework (`ag-c8`, `cl-c25`).
- Reading a self-serve SDK into the terms. The terms describe software and a third-party-agent service and name no package (`pl-c15`, `pl-c21`).

## Course-platform notes

Learning objectives, each tied to a claim: separate intelligence from expertise using the talk's definitions (`t-c6`, `t-c7`); state the continual-learning definition the speaker gives and the fact that the recording names no implementation (`t-c8`, `t-c9`); date ApprenticeBench after the talk and read its scores as the benchmark's own report (`t-c4`, `cl-c14`, `ag-c13`, `ag-c14`).

Discussion: which sentence is the spoken revenue claim (`t-c10`), and which sentence is the slide note (`t-c11`)? What would count as a NeoCognition framework, given `ag-c8`?

Prerequisites for a lab: the Early Experience clone (`cl-c12`) reproduces that repository's skill copy. It does not reproduce ApprenticeBench. The benchmark harness expects Codex or Claude Code (`ag-c9`, `docs-c1`, `docs-c2`).

## Market-research notes

Actors: NeoCognition, Inc.; Yu Su; Xiang Deng; Yu Gu; the Ohio State agent lab as a separate affiliation (`pl-c9`, `cl-c22`). Investors named on the 21 April 2026 release include Cambium Capital, Walden Catalyst Ventures, and Vista Equity Partners (`pl-c6`). The offer on the site is a design-partner or business-customer inquiry, not a priced seat (`pl-c4`, `pl-c16`). The AI Engineer organization page says the company plans to sell agent systems primarily to enterprises (`ag-c21`). That page lists sources checked on 28 August 2026. No named customer deployment was captured (`pl-c19`).

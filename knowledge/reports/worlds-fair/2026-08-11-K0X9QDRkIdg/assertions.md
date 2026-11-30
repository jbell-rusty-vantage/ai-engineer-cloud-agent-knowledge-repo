# Assertions

Status of this bundle is draft. A claim is asserted only when an opened page or the stored transcript pointer supports the sentence. Search snippets are not sources.

The verifier rejected the earlier wording of `mem-c25` and `sec-c7`. Those two records now state only what their sources support. `art-c1` records the Applied AI article's decrypt-on-demand sentence, which the vaults page does not use.

## Contested

- `cont-c1` is contested. The recording says vaults decrypt credentials only at tool-execution time so the model never sees the tokens. The vaults documentation does not say decrypted. It says the sandbox stores a placeholder and the real secret is substituted at egress for the hosts the credential allows. Sources: tr-s1, sec-s1. Locator: Recording field lesson on credentials; vaults page environment_variable credential.

## Insufficient

- `ah-c17` is insufficient. The scout shortlist contained no arXiv abstract for this managed-agents architecture; the only arXiv link on a captured page is https://arxiv.org/pdf/2512.24601, which the research essay cites as prior work on storing context outside the context window.
- `mem-c20` is insufficient. The arXiv HTML page for 2504.13171 does not identify sleep-time compute as Claude managed-agents dreaming.
- `mem-c21` is insufficient. No captured page names an official Anthropic source repository that implements the dreaming service.
- `mem-c23` is insufficient. No captured page names a customer case study of dreaming, of reading discarded context back from a session log, or of organizational memory.
- `mem-c24` is insufficient. None of the captured pages uses the term organizational memory.
- `mem-c25` is insufficient. The memory direction's opened pages do not describe getEvents() selecting slices of a session log. That sentence is on the engineering essay and is recorded as ah-c16.
- `mem-c26` is insufficient. Two Firecrawl scrapes of the akitaonrails/ai-memory notes file returned HTTP 503 and GitHub's outage page, so this capture does not establish that file's commit or its contents.
- `orch-c7` is insufficient. This capture does not establish the recording's account of session recovery, because the transcript object was not opened and its bytes were not copied.
- `orch-c24` is insufficient. The opened SPEC.md capture identifies vercel-labs/claude-managed-agents-starter on branch main and does not include the file body or a commit SHA, so this direction does not establish that starter's session API.
- `orch-c25` is insufficient. No arXiv abstract was on this direction's shortlist, no opened page is an arXiv paper of the durable session method, and the engineering post's link to https://arxiv.org/pdf/2512.24601 was not opened.
- `orch-c26` is insufficient. No named customer deployment is established: the ZenML page describes architectural principles rather than a conventional customer case study and says the material does not identify a named external deployment with measured business results.
- `obs-c8` is insufficient. No captured page names a customer deployment of an Atlas SRE Investigator.
- `obs-c9` is insufficient. No arXiv paper for this managed-agents work was on the shortlist or opened.
- `sec-c16` is insufficient. The modelcontextprotocol/modelcontextprotocol page does not describe what a vault stores, where a self-hosted sandbox runs, or what an MCP tunnel does.
- `sec-c17` is insufficient. No arXiv paper was on the shortlist, and none of the captured pages is an arXiv abstract or names an arXiv id for managed-agent vaults, self-hosted sandboxes, or MCP tunnels.
- `sec-c20` is insufficient. The Buddy README does not say what a vault stores, when a credential is decrypted, or what an MCP tunnel does.
- `sec-c22` is insufficient. The Daytona guide does not describe an MCP tunnel.
- `sec-c23` is insufficient. The Daytona guide does not say what a vault stores or when vault credentials are decrypted.
- `sec-c24` is insufficient. The New Stack article does not say what a vault stores or when credentials are decrypted.
- `sec-c26` is insufficient. The May 19, 2026 Claude announcement does not say what a vault stores or when credentials are decrypted.
- `sec-c27` is insufficient. The June 9, 2026 Claude announcement does not say where a self-hosted sandbox runs or what an MCP tunnel does.
- `sec-c28` is insufficient. The vaults documentation page does not describe an MCP tunnel or where a self-hosted sandbox runs.
- `sec-c29` is insufficient. The secure-deployment page does not describe an MCP tunnel.
- `sec-c32` is insufficient. No captured official Anthropic page includes a self-hosted sandbox configuration block.
- `sec-c33` is insufficient. No captured page names a customer that deployed MCP tunnels and states what changed.
- `sec-c42` is insufficient. A completed DoorDash deployment is not established: the May 19, 2026 Claude post quotes DoorDash co-founder Andy Fang as excited to evaluate Claude Managed Agents on Modal, and the New Stack sentence that DoorDash is building an internal productivity agent is secondary coverage beyond that quote.
- `sec-c43` is insufficient. Rakuten, Actively AI, and Ando are named on the June 9, 2026 post for scheduled deployments, and that page does not say those three changed vault storage, self-hosted sandbox placement, or MCP tunnels.
- `out-c8` is insufficient. No captured page is an arXiv paper of the outcomes grader.

## Provisional

- `ah-c15` is provisional. Both the Applied AI article and the research essay say this architecture cut time-to-first-token by roughly 60 percent at p50 and by over 90 percent at p95.
- `orch-c27` is provisional. The ZenML page says a key choice is to separate the durable agent controller from the execution environment, and that if an execution sandbox dies or loses connectivity the durable agent can recover, retry, or create another execution environment.
- `orch-c28` is provisional. The ZenML page labels the operator Anthropic and the year 2025, and it does not name Applied AI.
- `obs-c10` is provisional. ZenML and BigGo describe the talk's live demonstration of an SRE Investigator against a dashboard whose P99 latency spikes to 10x baseline, built from an agent definition, a networked sandbox, and MCP tools for deploys and metrics. BigGo names that dashboard Atlas.
- `sec-c19` is provisional. That Buddy README says Anthropic owns the agent loop, session state, event history, and the self-hosted work queue.
- `sec-c21` is provisional. The Daytona guide, a third-party demonstration, says filesystem and shell tools run in a Daytona sandbox, web tools and MCP server tools are dispatched by Anthropic, and MCP calls use vault credentials proxied on Anthropic's side so the sandbox is not in that path.
- `sec-c25` is provisional. The New Stack, a secondary article published May 19, 2026 and modified October 27, 2026, reports the public beta of self-hosted sandboxes and the research preview of MCP tunnels, with tool execution on customer or provider infrastructure and the agent loop remaining on Anthropic's side.
- `out-c5` is provisional. Anthropic's 19 May 2026 article says that in testing, outcomes improved task success by up to 10 points over a standard prompting loop, and improved file generation by 8.4 percent on docx and 10.1 percent on pptx in internal benchmarks.
- `out-c6` is provisional. That article says Spiral by Every scores drafts with outcomes against a rubric of editorial principles and the user's voice, and says Wisedocs grades each review against internal guidelines and that those reviews now run 50 percent faster.
- `out-c7` is provisional. That article says Harvey uses dreaming so agents remember filetype workarounds between sessions and that completion rates went up about six times in their tests, and says Netflix's platform team uses multiagent orchestration to analyze build logs in parallel.

## Asserted

- `ah-c1` is asserted from ah-s1 at Opening paragraph and the byline after The future of building managed agents.
- `ah-c2` is asserted from ah-s1 at Heading Evolving the agent architecture.
- `ah-c3` is asserted from ah-s1 at Heading When and why to use Claude Managed Agents.
- `ah-c4` is asserted from ah-s1 at Heading Evolving the agent architecture, paragraph beginning Managed Agents solves these problems.
- `ah-c5` is asserted from ah-s2 at Opening virtualization paragraph and heading Conclusion.
- `ah-c6` is asserted from ah-s2 at Heading Decouple the brain from the hands.
- `ah-c7` is asserted from ah-s2 at Opening paragraph and heading Authors & acknowledgements.
- `ah-c8` is asserted from ah-s3, ah-s4 at Comparison table at the top of the managed-agents overview and of Using the Messages API.
- `ah-c9` is asserted from ah-s3 at Heading Core concepts.
- `ah-c10` is asserted from ah-s4 at Heading Multiple conversational turns.
- `ah-c11` is asserted from ah-s3 at Heading Supported tools; heading Beta access; heading Data handling.
- `ah-c12` is asserted from ah-s5 at Latest commit; README headings Installation and Claude Agent SDK for Python.
- `ah-c13` is asserted from ah-s6 at Latest commit; README heading Available Demos.
- `ah-c14` is asserted from ah-s8 at Heading What teams are building.
- `ah-c16` is asserted from ah-s2 at Heading The session is not Claude's context window.
- `mem-c1` is asserted from mem-s1 at How it works.
- `mem-c2` is asserted from mem-s1 at Create a dream; Availability.
- `mem-c3` is asserted from mem-s1 at Availability; Data handling.
- `mem-c4` is asserted from mem-s2 at Building for production and scale on Managed Agents.
- `mem-c5` is asserted from mem-s2 at When and why to use Claude Managed Agents.
- `mem-c6` is asserted from mem-s5 at Why naive implementations fall short; The architecture.
- `mem-c7` is asserted from mem-s5 at Why naive implementations fall short.
- `mem-c8` is asserted from mem-s6 at Overview; Client-side compaction.
- `mem-c9` is asserted from mem-s6 at Using with the memory tool.
- `mem-c10` is asserted from mem-s8 at How the Three APIs Map to the Problem.
- `mem-c11` is asserted from mem-s8 at Compaction output; Session 2 comparison.
- `mem-c12` is asserted from mem-s3 at Memory notes; opening.
- `mem-c13` is asserted from mem-s3 at Dreaming can correct memory.
- `mem-c14` is asserted from mem-s3 at Dreaming can build new memory representations.
- `mem-c15` is asserted from mem-s3 at opening paragraph.
- `mem-c16` is asserted from mem-s4 at Abstract; 3 Sleep-time Compute.
- `mem-c17` is asserted from mem-s4 at Abstract; 5.1; 5.3.
- `mem-c18` is asserted from mem-s4 at 3 Sleep-time Compute; Appendix K Implementation Details.
- `mem-c19` is asserted from mem-s4 at Abstract.
- `mem-c22` is asserted from mem-s2 at How customers are building on Managed Agents today.
- `mem-c27` is asserted from mem-s3 at closing paragraph.
- `mem-c28` is asserted from mem-s8 at Step 0: Environment Setup.
- `orch-c1` is asserted from orch-s2 at Managed Agents follow the same pattern.
- `orch-c2` is asserted from orch-s2 at The harness leaves the container.
- `orch-c3` is asserted from orch-s2 at Recovering from harness failure.
- `orch-c4` is asserted from orch-s2 at The session is not Claude’s context window.
- `orch-c5` is asserted from orch-s2 at Many brains, many hands.
- `orch-c6` is asserted from orch-s2 at Authors & acknowledgements.
- `orch-c8` is asserted from orch-s3 at Anthropic offers two ways to build with Claude.
- `orch-c9` is asserted from orch-s3 at Core concepts.
- `orch-c10` is asserted from orch-s3 at Beta access.
- `orch-c11` is asserted from orch-s3 at Beta access.
- `orch-c12` is asserted from orch-s4 at Session events.
- `orch-c13` is asserted from orch-s4 at Session events.
- `orch-c14` is asserted from orch-s4 at Session events.
- `orch-c15` is asserted from orch-s5 at Event types.
- `orch-c16` is asserted from orch-s5 at Respond when the session goes idle.
- `orch-c17` is asserted from orch-s5 at Answer tool calls that pause the session.
- `orch-c18` is asserted from orch-s5 at Resume an idle session.
- `orch-c19` is asserted from orch-s5 at Next steps.
- `orch-c20` is asserted from orch-s5 at Stream events; Send events; List past events.
- `orch-c21` is asserted from orch-s6 at Monitor sessions and review retention.
- `orch-c22` is asserted from orch-s6 at Monitor sessions and review retention.
- `orch-c23` is asserted from orch-s6 at Monitor sessions and review retention.
- `obs-c1` is asserted from obs-s2, obs-s3 at Inspect a session in the Console: "The list shows every session in the workspace with its status, agent, token usage, cost, creator, and creation time.".
- `obs-c2` is asserted from obs-s2, obs-s3 at Inspect a session in the Console. Transcript bullet: "including thinking, tool calls with their inputs and results, and message text as it streams." Timeline bullet: "with one lane for each thread." Inspector table tabs: Session, Events, Tools, Resources, Threads..
- `obs-c3` is asserted from obs-s2, obs-s3 at Debugging tips: "The session reports errors through session.error events.".
- `obs-c4` is asserted from obs-s4 at Many brains, many hands. Exact sentence: "Using this architecture, our p50 TTFT dropped roughly 60% and p95 dropped over 90%." Definition on the same page: "time-to-first-token (TTFT), which measures how long a session waits between accepting work and producing its first response token.".
- `obs-c5` is asserted from obs-s4 at Opening: "a session (the append-only log of everything that happened)." Decouple the brain from the hands: "the session log sits outside the harness" and "emitEvent(id, event)" and "getSession(id)". The session is not Claude's context window: "getEvents()". The page does not itemize event-type names..
- `obs-c6` is asserted from obs-s7, obs-s8 at README heading Claude Managed Agents cookbooks: "sessions that persist files, tool state, and conversation across turns." Guided tutorials row for CMA_coordinate_specialist_team.ipynb: "the thread_created / thread_message_received event types.".
- `obs-c7` is asserted from obs-s7 at Applied cookbooks bullet for sre_incident_responder.ipynb: "a pager alert starts a session, the agent investigates and opens a PR, then pauses for human approval before merging.".
- `obs-c11` is asserted from obs-s8 at Page title claude-cookbooks/managed_agents at main. Latest commit link d4bd2fb364a7daa77fa90390800ba3aafffd2d1f. Not a 404..
- `sec-c1` is asserted from sec-s1 at captures/platform-claude-vaults.md; Create a vault; Reference the vault at session creation.
- `sec-c2` is asserted from sec-s1 at captures/platform-claude-vaults.md; Add a credential.
- `sec-c3` is asserted from sec-s1 at captures/platform-claude-vaults.md; Add a credential.
- `sec-c4` is asserted from sec-s1 at captures/platform-claude-vaults.md; Add a credential.
- `sec-c5` is asserted from sec-s2 at captures/platform-claude-secure-deployment.md; Keep credentials in vaults.
- `sec-c6` is asserted from sec-s4 at captures/claude-blog-whats-new-managed-agents.md; Vaults: store environment variables to authenticate CLIs and other tools.
- `sec-c7` is asserted from sec-s1 at environment_variable credential and cloud environment placeholder.
- `sec-c8` is asserted from sec-s3 at captures/claude-blog-managed-agents-updates.md; Self-hosted sandboxes: keep agent execution within your perimeter.
- `sec-c9` is asserted from sec-s3 at captures/claude-blog-managed-agents-updates.md; opening status line and Getting started.
- `sec-c10` is asserted from sec-s2 at captures/platform-claude-secure-deployment.md; Choose where the agent runs.
- `sec-c11` is asserted from sec-s1 at captures/platform-claude-vaults.md; Add a credential.
- `sec-c12` is asserted from sec-s3 at captures/claude-blog-managed-agents-updates.md; MCP tunnels: Connect to services within your private network.
- `sec-c13` is asserted from sec-s3 at captures/claude-blog-managed-agents-updates.md; MCP tunnels: Connect to services within your private network.
- `sec-c14` is asserted from sec-s3 at captures/claude-blog-managed-agents-updates.md; MCP tunnels: Connect to services within your private network.
- `sec-c15` is asserted from sec-s5 at captures/github-modelcontextprotocol-modelcontextprotocol.md; Latest commit; Repository files readme.
- `sec-c18` is asserted from sec-s6 at captures/github-buddy-claude-managed-agents.md; How it works; third-party demonstration.
- `sec-c30` is asserted from sec-s2 at captures/platform-claude-secure-deployment.md; Limit the network.
- `sec-c31` is asserted from sec-s1 at captures/platform-claude-vaults.md; Add a credential; Environment variable.
- `sec-c34` is asserted from sec-s3 at captures/claude-blog-managed-agents-updates.md; Choose your sandbox client; Clay quote attributed to Ryan Chang, AI Engineering.
- `sec-c35` is asserted from sec-s3 at captures/claude-blog-managed-agents-updates.md; Choose your sandbox client; Rogo quote attributed to Strib Walker, Head of Product.
- `sec-c36` is asserted from sec-s3 at captures/claude-blog-managed-agents-updates.md; Choose your sandbox client.
- `sec-c37` is asserted from sec-s3 at captures/claude-blog-managed-agents-updates.md; quote block under the Mason image.
- `sec-c38` is asserted from sec-s4 at captures/claude-blog-whats-new-managed-agents.md; Teams are using environment variables in vaults; Notion quote attributed to Quan Nguyen, Public API Lead.
- `sec-c39` is asserted from sec-s4 at captures/claude-blog-whats-new-managed-agents.md; Teams are using environment variables in vaults; Milana quote attributed to Raghav Sethi, Co-founder and CTO.
- `sec-c40` is asserted from sec-s4 at captures/claude-blog-whats-new-managed-agents.md; Teams are using environment variables in vaults; KERNEL quote attributed to Catherine Jue, Co-founder and CEO.
- `sec-c41` is asserted from sec-s4 at captures/claude-blog-whats-new-managed-agents.md; Teams are using environment variables in vaults; Browserbase quote attributed to Ziray Hao, Product Lead.
- `out-c1` is asserted from out-s1 at Opening paragraphs.
- `out-c2` is asserted from out-s1 at Create a session with an outcome, Python sample.
- `out-c3` is asserted from out-s1 at Outcome evaluation end table.
- `out-c4` is asserted from out-s1 at Availability and Data handling.
- `art-c1` is asserted from ah-s1 at Credentials are kept out of the sandbox.

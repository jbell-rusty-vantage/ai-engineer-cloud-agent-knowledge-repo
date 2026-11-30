# Guide: Evolution of agentic surfaces

Video `K0X9QDRkIdg`. Catalog published 2026-08-11. Storage `created_at` 2026-08-14T02:59:41.807Z is not that date. The World's Fair event window on the conference page is 29 June through 2 July 2026. That is not the YouTube publication date.

Gagan Bhat and Isabella He, Members of Technical Staff on Anthropic's Applied AI team, write that infrastructure is what separates a prototype from a production agent (`ah-c1`). The recording says the same division. No earlier ledger line matches either speaker. Catalog matches are the company, not the person: Barry Zhang on effective agents (`D7_ipDqhtwk`, 2025-04-04), Boris on Claude Code (`OKs6EO_klBg`, 2025-07-10), Katelyn Lesse on Claude APIs for agents (`aqW68Is_Kj4`, 2025-12-04), Theodora Chu on MCP (`x-8pBqWiTzk`), and John Welsh on remote MCP (`0NHCyq8bBcM`). This guide does not repeat those talks. The research essay on stable interfaces is signed by Lance Martin, Gabe Cemaj, and Michael Cohen and does not identify them as Applied AI (`ah-c7`).

## Prerequisites

- The three-surface path in the Applied AI article: a developer-built tool loop, the Claude Agent SDK, then Managed Agents (`ah-c2`).
- The beta header `managed-agents-2026-04-01` on Managed Agents requests (`orch-c11`, `ah-c11`).
- Python 3.10 or later for `claude-agent-sdk`. The captured README shows commit `6c1b03f920981a5e93efae884a31fadbfabb9418`, release v0.2.189, dated 25 November 2026 (`ah-c12`). That commit is later than this talk. It is the repository state on the capture day.

## Entity

Applied AI is the division. Anthropic is the parent. Claude is the product, not the company. The article's environment can run on Anthropic's cloud or on infrastructure the customer controls (`ah-c3`). Claude Code is the harness the Agent SDK packages (`ah-c2`). The recording also names Claude Tag as an internal product the team is excited about. The intake settled that name to Anthropic's Claude Tag announcement. This guide does not treat Tag as a second company.

## Industry

Managed Agents is the hosted offer. The 8 April 2026 launch article names Notion, Rakuten, Asana, Vibecode, and Sentry as teams shipping on it, quotes Atlassian, General Legal, and Blockit, and says Anthropic's own sales team runs inbound on it (`ah-c14`). The 19 May 2026 update names further teams for specific features. Harvey for dreaming, Netflix's platform team for multiagent log analysis, Spiral by Every and Wisedocs for outcomes (`out-c6`, `out-c7`). Those sentences are the vendor's account, so the performance figures stay provisional. The on-stage Atlas SRE Investigator is not a named customer deployment (`obs-c8`).

The ownership split in the Applied AI article is the commercial boundary: the customer keeps the product, the task, and the context; Managed Agents supplies the harness and the sandbox (`ah-c2`, `ah-c3`).

## Technical research

### Agent architecture and harnesses

The Applied AI article's path starts at the 2023 Claude API, one request and one model turn, then a developer-built tool loop, then the Claude Agent SDK on the Claude Code harness, then Managed Agents (`ah-c2`). The platform docs put the Messages API and Managed Agents side by side. The Messages API is stateless by default, so each request sends the full history (`ah-c8`, `ah-c10`). Managed Agents requests use `/v1/agents`, `/v1/sessions`, and `/v1/environments`, with Bash, file operations, web search and fetch, and MCP servers (`ah-c11`).

The article says three primary resources. An agent is a model, a prompt, tools, and guardrails. An environment is the sandbox, networking rules, and packages. A session pairs an agent with an environment (`ah-c3`). The overview lists four concepts and adds events, the messages between the application and the agent (`ah-c9`). Count three when quoting the article or the recording. Count four when quoting the current overview.

The article decouples the brain from the hands and links that sentence to the engineering essay (`ah-c4`). The essay defines the brain as Claude and its harness, the hands as sandboxes and tools, and the session as the event log, each able to fail or be replaced on its own. It calls the result a meta-harness with stable interfaces (`ah-c5`, `ah-c6`).

Strategy for this division, from the Applied AI byline, is that the surface has to move when the model moves, and that production infrastructure is the part customers should stop rebuilding (`ah-c1`, `ah-c2`). The framework is Managed Agents, with the Agent SDK as the previous packaged harness (`ah-c2`, `ah-c12`). The tools the pages name are the Messages API, the Agent SDK, the Managed Agents HTTP resources, and MCP servers (`ah-c8`, `ah-c11`, `ah-c12`). No arXiv abstract for this architecture was on the shortlist. The essay's only arXiv link, `https://arxiv.org/pdf/2512.24601`, was not opened (`ah-c17`).

The Python SDK repository is `anthropics/claude-agent-sdk-python` (`ah-c12`). The demos repository `anthropics/claude-agent-sdk-demos`, commit `826b268506a5f3707623c9e6140b200befcbebae` on 13 March 2026, says its examples are for local development only and names `hello-world`, `research-agent`, and `resume-generator` among others (`ah-c13`).

### Orchestration and durable execution

The engineering essay is the recovery procedure, and it is not an Applied AI byline (`ah-c7`, `orch-c6`). If the container dies, the harness reports a tool-call error. A new container is created with `provision({resources})` only if Claude retries (`orch-c2`). If the harness fails, a new one boots with `wake(sessionId)`, reads the log with `getSession(id)`, and resumes from the last event. During the loop the harness writes with `emitEvent` (`orch-c3`). Context sits in that log, outside the model's window. `getEvents()` selects positional slices, including rereading context before an action (`orch-c4`, `ah-c16`). The dreams page in the memory direction does not carry that sentence (`mem-c25`).

The overview says sessions are long-running, resume after pauses, and store history, sandbox state, and outputs on the server (`orch-c10`). The reference's session events are `session.status_running`, `session.status_idle`, `session.status_rescheduled` for a transient error that retries automatically, and `session.status_terminated` for an unrecoverable error or an archive. Thread events use the same four words (`orch-c12`, `orch-c13`). The idle webhook is named `session.status_idled` while the event is `session.status_idle` (`orch-c22`). Webhook delivery can be missed, so idle sessions should also be listed on a schedule (`orch-c23`). Sandbox state is kept for 30 days after the sandbox is created. Session history is kept until the session is deleted (`orch-c21`).

The recording's four spoken states are idle, running, rescheduling, and terminated. The reference's retry word is `rescheduled`, not rescheduling. Use the event name when writing a client.

No arXiv paper of this recovery method was opened (`orch-c25`). The Vercel starter's `SPEC.md` body was not captured, so that repository is not established here (`orch-c24`). ZenML describes a controller-versus-sandbox split and names no external customer (`orch-c26`, `orch-c27`).

### Context engineering and memory

The 10 June 2026 Applied AI article and the 24 March 2026 harness post both say Claude Sonnet 4.5 rushed to finish near the end of its context, a pattern they call context anxiety. The harness fix was context resets. Opus 4.5 no longer showed the behavior, and the resets became overhead. The harness post says this harness then dropped resets and relied on the Agent SDK's automatic compaction (`mem-c5`, `mem-c6`). Compaction summarizes earlier conversation in place. A context reset clears the window and depends on a handoff (`mem-c7`).

Context-editing docs say server-side `clear_tool_uses_20250919` and `clear_thinking_20251015` edit the prompt before it reaches the model, while the client keeps the full history. SDK compaction replaces the message history with a summary (`mem-c8`). The cookbook maps compaction to `compact_20260112`, tool clearing to `clear_tool_uses_20250919`, and memory to `memory_20250818` (`mem-c10`). Those tool identifiers are the doc's names on the capture day. They are later than this talk.

A dream reads one existing memory store and 1 to 100 past session transcripts, writes a separate output store, and does not modify the input (`mem-c1`). Create it with `client.beta.dreams.create`. Dream endpoints need the `dreaming-2026-04-21` header as well as the Managed Agents header (`mem-c2`). The Applied AI article calls dreaming a scheduled process over session logs and memory stores (`mem-c4`). The 6 November 2026 memory essay defines agent memory as experience retained between sessions as readable context, excluding weight changes, in-context learning, and compaction (`mem-c12`). It describes a Pokémon folder whose wrong PokéCenter note was rewritten from the transcript, and a wiki over about 350,000 internal Stainless files, graded from 13 percent at 2 sessions to 48 percent at 128 sessions (`mem-c13`, `mem-c14`). Those are the essay's examples.

The essay cites arXiv 2504.13171, sleep-time compute, by researchers at Letta and UC Berkeley, as the related idea (`mem-c15`). The paper page, dated 17 April 2025, describes prompting a model to rewrite stored context before the query. It names `letta-ai/sleep-time-compute`. That repository was not opened. The paper does not identify itself as Claude managed-agents dreaming (`mem-c16`, `mem-c19`, `mem-c20`). No captured page names an official Anthropic repository that implements the dreaming service. The essay links a cookbook and a quickstart that this capture did not open (`mem-c21`, `mem-c27`). No page uses the term organizational memory (`mem-c24`). No page is a customer case study of dreaming or of session-log recovery (`mem-c23`).

### Observability

The Claude Console Sessions page lists every session with status, agent, token usage, cost, creator, and creation time (`obs-c1`). The session viewer shows a timeline minimap with one lane per thread, a transcript grouped by model request, and an inspector with tabs Session, Events, Tools, Resources, and Threads (`obs-c2`). Errors surface as `session.error` events (`obs-c3`). The essay says the session is the append-only log, written with `emitEvent` and read with `getSession` and `getEvents` (`obs-c5`).

The same essay says that after the brain was decoupled from the sandbox, p50 time to first token dropped roughly 60 percent and p95 dropped over 90 percent. It defines that interval as how long a session waits between accepting work and producing its first response token (`obs-c4`, `orch-c5`). Keep the word roughly.

The cookbook README in `anthropics/claude-cookbooks`, directory commit `d4bd2fb364a7daa77fa90390800ba3aafffd2d1f`, describes `sre_incident_responder.ipynb` as a pager alert that starts a session, investigates, opens a pull request, and pauses for human approval (`obs-c6`, `obs-c7`, `obs-c11`). That notebook is a demonstration. It is not the Atlas customer story. No page names a customer deployment of an Atlas SRE Investigator (`obs-c8`). No arXiv paper was opened for this observability claim (`obs-c9`).

### Security

A vault is the collection of credentials for an end user. A session references it by id (`sec-c1`). MCP credentials of type `mcp_oauth` or `static_bearer` are keyed by `mcp_server_url`, and the token is injected when the agent connects to that URL (`sec-c2`). An `environment_variable` credential is keyed by `secret_name`, stored in the sandbox as an opaque placeholder, and substituted at egress when the agent makes an outbound request (`sec-c3`). On a cloud environment the sandbox sees the placeholder, and the real secret is swapped in only for outgoing HTTPS to the hosts the credential allows (`sec-c5`). Values passed as `token` or `secret_value` are write-only (`sec-c4`). The vaults page does not say decrypted (`sec-c7`). The Applied AI article does: a proxy fetches vault tokens and decrypts them only on demand, and credentials are stored with envelope encryption (`art-c1`). The recording uses the article's verb. The current vaults page uses egress substitution (`cont-c1`).

The 19 May 2026 post says a self-hosted sandbox runs on infrastructure the customer controls, or with Cloudflare, Daytona, Modal, or Vercel, while the agent loop stays on Anthropic infrastructure. Self-hosted sandboxes are in public beta. MCP tunnels are in research preview (`sec-c8`, `sec-c9`). The secure-deployment page says environment-variable credentials are not yet supported on self-hosted sandboxes. A customer can run a proxy so a self-hosted sandbox does the same egress substitution (`sec-c10`, `sec-c11`). Set networking to `limited` and list `allowed_hosts`. Omitting networking may leave it unrestricted (`sec-c30`).

An MCP tunnel connects Managed Agents to MCP servers inside the customer's private network. The customer deploys a gateway that makes one outbound connection, with no inbound firewall rules (`sec-c12`, `sec-c13`). The MCP specification repository at commit `1f91d4918d3ac1bcba1ecfa06832c2ef1429994c` does not describe vaults, self-hosted sandboxes, or tunnels (`sec-c15`, `sec-c16`). No arXiv paper of those three features was opened (`sec-c17`). No page names a customer that deployed MCP tunnels and states what changed (`sec-c33`).

Named sandbox and vault uses on Anthropic's own posts, still the vendor's account: Clay's Sculptor on Managed Agents and Daytona, Rogo on Vercel Sandbox, Amplitude's Design Agent on Cloudflare, a Mason quote on Modal, Notion rolling a CLI with vault environment variables, Milana connecting a product engineer to a customer's codebase, KERNEL connecting agents to usage databases, and Browserbase authenticating a browse CLI through vaults (`sec-c34` through `sec-c41`). DoorDash is an evaluation quote, not a completed deployment (`sec-c42`).

### Outcomes

The recording's outcomes feature is the Define outcomes page, opened in the parent pass. Defining an outcome provisions a grader in a separate context window. Feedback returns to the agent (`out-c1`). `user.define_outcome` carries a description and a required rubric. `max_iterations` defaults to 3 and caps at 20 (`out-c2`). An evaluation ends as `satisfied`, `needs_revision`, `max_iterations_reached`, `failed`, or `interrupted` (`out-c3`). Outcomes is beta, uses the Managed Agents header, and is not eligible for zero data retention except on self-hosted Managed Agents (`out-c4`). The 19 May 2026 article's point gains, up to 10 points and the docx and pptx percentages, are an internal test (`out-c5`). No arXiv paper of the grader was opened (`out-c8`).

## Setup and configuration

Context7's indexed Agent SDK page is v0.2.159, not the captured v0.2.189. The install line below is the README string at commit `6c1b03f920981a5e93efae884a31fadbfabb9418`. `runnable` is false because that commit's doc was not the Context7 page (`ah-sn1`).

```shell
pip install claude-agent-sdk
```

The vault create sample is copied from the vaults page (`sec-sn1`).

```python
vault = client.beta.vaults.create(
    display_name="Alice",
    metadata={"external_user_id": "usr_abc123"},
)
print(vault.id)  # "vlt_01ABC..."
```

The network limit is copied from the secure-deployment page. The example is `type: cloud`, not a self-hosted block (`sec-sn2`, `sec-c32`).

```yaml
name: support-agent
config:
  type: cloud
  networking:
    type: limited
    allowed_hosts:
      - help.example.com
```

Dream create and context-editing samples are on the dreams and context-editing pages (`mem-sn1`, `mem-sn3`). They require the beta headers those pages name. The cookbook printout that says `anthropic` SDK 0.109.0 was not the version Context7 served, which was v0.102.0 for the install section.

## Failure modes

- A harness fix for one model becomes overhead on the next. Context resets are the example (`mem-c5`, `mem-c6`).
- Putting the loop and the sandbox in one container blocks the first token on container setup and takes both down together (`ah-c6`, `obs-c4`).
- Treating the article's "decrypts them only on demand" as the current vaults API. That page says egress substitution of a placeholder (`art-c1`, `sec-c7`, `cont-c1`).
- Treating three article resources and four overview concepts as the same list (`ah-c3`, `ah-c9`).
- Expecting environment-variable vault credentials on a self-hosted sandbox. The secure-deployment page says they are not supported yet (`sec-c10`).
- Reading `session.status_idled` as the event name. The event is `session.status_idle` (`orch-c22`).
- Taking the Atlas demo, or a vendor percentage, as a measured customer deployment (`obs-c8`, `out-c5`).

## Course-platform notes

Learning objectives, each tied to a claim: separate Applied AI's three resources from the overview's four concepts (`ah-c3`, `ah-c9`); name the recovery calls `provision`, `wake`, and `getSession` (`orch-c2`, `orch-c3`); state why the Sonnet 4.5 reset was removed for Opus 4.5 (`mem-c5`); keep the latency sentence at roughly 60 percent and over 90 percent (`obs-c4`); distinguish the article's decrypt-on-demand sentence from egress substitution on the vaults page (`art-c1`, `sec-c7`, `cont-c1`). A discussion prompt: which sentence in `mem-c20` stops sleep-time compute from being the implementation of dreaming?

## Market-research notes

The actor is Anthropic's Applied AI team for the talk and the 10 June 2026 article (`ah-c1`). The engineering essay is a different byline (`ah-c7`). The offer is Claude Managed Agents, with the Agent SDK as the prior packaged harness and the Messages API as the stateless surface (`ah-c2`, `ah-c8`). Packaging on the capture day is a beta API with the header `managed-agents-2026-04-01`. Self-hosted sandboxes are public beta. MCP tunnels and, on the dreams page, dreaming are research preview (`sec-c9`, `mem-c2`). Named teams are the ones in `ah-c14`, `sec-c34` through `sec-c41`, `out-c6`, and `out-c7`. No price was captured. Dates to keep apart: catalog publication 2026-08-11, storage `created_at` 2026-08-14, event window 29 June through 2 July 2026, speaker article 2026-06-10, engineering essay 2026-04-08, outcomes article 2026-05-19, and the SDK commit 2026-11-25.

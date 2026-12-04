# Guide: Codex, behind the harness

Video `shRR1e2HXMk`, catalog title Codex, Behind the Harness — Dominik Kundel, OpenAI. Catalog published 2026-08-10 (`tr-c1`). Storage `created_at` 2026-08-14T02:59:53.640Z is not a publication date. The division is Codex. OpenAI is the parent. ChatGPT is not this division.

Directions are `agent_architecture_harnesses`, `tools_protocols_integrations`, `coding_agents_software_engineering`, `security_safety_identity_governance`, and `context_engineering_memory`.

Earlier Codex-division talks stay named and are not repeated here: Jason Liu's workshop `il1c1a2FufU` (2026-07-24) and Fouad Matin's securing-agents talk `w7IMuYsBNr8` (2025-07-30). Brian John's BetterUp talk `5eJqXtevlXg` uses the same CLI from another company. Kundel's 2024 Twilio talk `AVjrkXGnF2M` is the same person at a prior employer.

## Prerequisites

The recording splits one message into an app server, UI to harness, and the Responses API, harness to inference (`tr-c3`). The 4 February 2026 post is the pre-talk write-up of that app server (`ah-f7`). Files on `openai/codex` `main` dated September through December 2026 are later snapshots (`ah-s4` 2026-12-02, `ah-s5` 2026-12-01, `ah-s6` 2026-09-09). The recording does not speak `openai/codex` or `codex-rs`, and it does not state the August packet's WSE-3, 128k, or 80/30/50 WebSocket figures (`tr-c16`).

## Entity

Dominik Kundel is the speaker the catalog and the speaker page name. The transcript does not say his name. Role for this talk is engineer, organization OpenAI, division Codex. David Wiesen is the author of the 13 May 2026 Windows sandbox article, Member of Technical Staff, not the speaker (`sec-f19`). Theo Browne's employer is unresolved. Remote X and the spoken "nano Codex" demo do not settle to a URL. Seatbelt has no captured Apple manual (`sec-f4`, `sec-ins-bwrap-args`).

## Industry

The Codex platform page says the open-source harness powers the Codex app, CLI, and IDE (`ah-f2`). The 4 February 2026 post says the same harness powers the web app, CLI, IDE extension, and macOS app (`ah-f6`). The recording's clients of the app server are T3 Code, Remote X, a Cloud-code plugin, and Doom (`tr-c4`). Captured pages support T3 Code driving a signed-in Codex (`tp-f26`), the Claude Code plugin wrapping the local app server (`ah-f27`, `tp-f29`), and Kundel's Doom post (`ah-f29`). Remote X stays unresolved. The plugin commit `db52e28f4d9ded852ab3942cea316258ae4ef346` is 8 July 2026, before this talk. The Doom post is 3 April 2026.

The recording says partners including Ollama, LM Studio, and Nvidia worked on an open responses schema (`tr-c5`). The Open Responses specification that was captured names OpenAI, Anthropic, Gemini, or local models (`tp-f18`). It does not name those three companies.

## Agent architecture

This is how the Codex division runs agents.

Strategy. The Codex platform page says the harness manages conversation state, streaming, tools, sandbox and approval policy, and cross-turn work (`ah-f1`, `ah-f2`). The February post adds Codex Web to that same harness (`ah-f6`).

Framework. Codex Web launches the App Server binary in a container and keeps a JSON-RPC-over-stdio channel (`ah-f7`). A process has a stdio reader, a message processor, a thread manager, and one core session per thread (`ah-f8`). The primitives are an item, a turn, and a thread (`ah-f10`). Current app-server docs say the wire format is bidirectional JSON-RPC 2.0 without the `jsonrpc` header, default transport stdio (`ah-f12`, `tp-f2`, `tp-f3`). A client sends `initialize`, then `initialized`, then `turn/start` (`tp-f6`, `tp-f8`).

Tools. The recording describes a spawn-agent tool and a send-input tool (`tr-c7`). A later `multi_agents_spec.rs` (commit `9f02599a9a6cd6c8f5b5fc87aa1a224225521607`, 1 December 2026) registers `spawn_agent` and `wait_agent` (`ah-f21`, `ah-f22`). Goal continuation in the recording injects a prompt until an "update plan update goal" tool (`tr-c13`). Current docs expose `thread/goal/set`, `thread/goal/get`, and `thread/goal/clear` (`ah-f16`). `codex-rs/ext/goal/src/spec.rs` at `fa7af3883df4d14861f825f9a6aadbe1ffebe63d` (9 September 2026) names `get_goal`, `create_goal`, and `update_goal` (`ah-f23`). Those identifiers are later than the talk.

No arXiv paper for this loop was captured (`ah-ins-paper`).

## Tools and protocols

App-server requests carry `method`, `params`, and `id`. The initialize example identifies the client as the Codex VS Code extension (`tp-sn1`).

The Responses API overview says inputs can be text and image, outputs are text, and a previous response can be passed back as input (`tp-f13` family: the overview capture). WebSocket mode uses one connection to `/v1/responses` and `stream_id` for parallel conversations (`tp-f15`). Open Responses forbids multiplexing in-flight responses on one socket (`tp-f22`). Those two pages disagree (`tp-c-conflict-ws`). The specification requires `application/json`. The 15 January 2026 reference also allows form-urlencoded.

There is no captured paper and no standalone demo repository for these protocols (`tp-ins-paper`). Inline examples live on the docs pages. Context7's `/openai/openai-python` at v3.35.1 is a later install line, `pip install openai` (`docs-c2`). The WebSocket guide's own extra is `pip install "openai[realtime]>=3.8.0"` (`tp-sn3`).

## Coding agents

The recording trains apply-patch from GPT-5 onward and uses a shell, plus a shipped Ripgrep, for everything else (`tr-c9`). The current Responses guide enables `tools: [{ type: "apply_patch" }]` and describes `create_file`, `update_file`, and `delete_file` (`ca-f1`). Its sample model is `gpt-6.2-astra`, which the recording does not use (`ca-snip1`). The shell guide offers a hosted `container_auto` environment or a local runtime, and it says to sandbox execution (`ca-f5`, `ca-snip4`).

On `openai/codex`, `convert_apply_patch_to_protocol` maps add, delete, and update changes (`ca-f9`). The shortlisted grammar path `codex-rs/apply-patch/apply_patch_tool_instructions.md` is a 404 on `main` (`ca-f11`). The `*** Begin Patch` envelope is in `openai/openai-cookbook` `examples/gpt-5/apply_patch.py`, not in that missing Codex file (`ca-f16`, `ca-snip12`).

Pull request 3660, merged 24 September 2025 as `af37785bca4c95d6f5e1c72381b3e3a98d17ba10`, vendors `rg` into the npm package after `@vscode/ripgrep` `^1.15.14` failed to download (`ca-f12`). A later `doctor/runtime.rs` reports `bundled` or `system` (`ca-f13`, `ca-snip10`). The BurntSushi README defines `rg` and does not mention Codex (`ca-f15`). No paper and no customer case study were captured (`ca-ins-paper`, `ca-ins-case`).

## Security

macOS sandboxing in the current Codex doc uses the built-in Seatbelt framework (`sec-f4`). The doc does not include an `.sbpl` policy. Issue 20613, opened 1 May 2026, names `seatbelt.rs` and hypothesizes `/usr/bin/sandbox-exec`. That file was not opened.

Linux and WSL2 use `bwrap` on `PATH` or a bundled helper (`sec-f9`). Bubblewrap's README says the caller supplies the security policy (`sec-f12`). Codex's own `bwrap` arguments were not captured (`sec-ins-bwrap-args`). The repo-page commit `10041dc38b56305317862a0f69d61f8f2113f774` is 25 November 2026 and is not a Codex pin.

The 13 May 2026 article by David Wiesen describes an unelevated prototype and an elevated redesign it calls current (`sec-f19`). It does not mention MXC. The undated Windows docs call `mxc` recommended and `elevated` a legacy fallback (`sec-f16`, `sec-f25`). Issue 54100, 14 October 2026, pins tag `rust-v0.162.0-alpha.17.2` and was not used as the design source.

Auto-review does not move the sandbox boundary (`sec-f27`). With `approvals_reviewer = "auto_review"` a separate reviewer approves or denies the crossing (`sec-snip1`). The 30 April 2026 post says a separate agent grades escalations and that this is not a deterministic guarantee (`sec-f34`, `sec-f35`). The recording's reviewer cannot spawn and is read-only (`tr-c11`). No arXiv paper was captured (`sec-ins-paper`).

## Context

The recording caps the skills list at 2% and marks tools deferred since GPT-5.4 (`tr-c6`). The build-skills page says the same 2%, or 8,000 characters when the window is unknown, with `skills.max_context_tokens` up to 10,000 (`ctx-f7`). `render.rs` on the captured `main` defines `SKILL_METADATA_CONTEXT_WINDOW_PERCENT` as 2, the character budget as 8,000, and the token cap as 10,000 (`ctx-f11`, `ctx-snip3`). That file's blob commit is `2edc8dcb0c55dd66c866948437b5725241169615` and is a later snapshot than 10 August 2026.

Tool search on the Responses guide is `defer_loading` for gpt-5.4 and later (`ctx-f4`). Server-side compaction is `context_management` with `compact_threshold` (`ctx-f1`, `ctx-snip1`). The compaction samples use `gpt-6.2-astra` and do not name Codex (`ctx-f2`). The recording says compaction can be manual or automatic (`tr-c14`).

arXiv 2608.01326, submitted 2 August 2026, studies context compaction and names Anthropic's endpoint. The abstract does not name Codex (`ctx-f13`, `ctx-ins-codex-paper`). There is no Codex case study and no separate demonstration beyond the docs.

## Failure modes

The license string in the recording names MIT and Apache 2 and does not pick one (`tr-c2`, `tr-c17`). Speech-to-text leaves "fiable," "cashability," and "service-side events" unsettled (`tr-c12`, `tr-c13`). The live demo server crashes; the backup is one item versus nine, not a protocol spec (`tr-c12`). Auto-review is not a proof that an action inside the sandbox was safe (`sec-f35`). Hosted shell containers delete their filesystem when the container expires (`ca-f8`).

## Course-platform notes

Prerequisites are a Responses turn, a sandbox boundary, and the difference between a catalog date and a later commit (`tr-c1`, `ah-f7`). Objectives: separate the two protocols (`tr-c3`); name Codex rather than OpenAI or ChatGPT (`tr-c1`, `ah-f2`); state the 2% cap as both the recording and the current skills page (`tr-c6`, `ctx-f7`); refuse to treat arXiv 2608.01326 as the Codex method (`ctx-ins-codex-paper`). Discussion: which sentence in `sec-f25` is the May article, and which is the undated MXC doc?

## Market-research notes

Actors are the Codex division, David Wiesen on the Windows sandbox, T3 Code, and the Claude Code plugin (`sec-f19`, `tp-f26`, `ah-f27`). Offers are the open harness, the app server, Responses tools (apply patch, shell, tool search, WebSocket, compaction), and auto-review (`tr-c15`, `ca-f1`, `sec-f34`). Dates to keep apart: catalog 2026-08-10, app-server post 2026-02-04, Windows article 2026-05-13, auto-review post 2026-04-30, ripgrep PR merge 2025-09-24, goal spec 2026-09-09, spawn-agent file 2026-12-01 (`tr-c1`, `ah-f7`, `sec-f19`, `sec-f34`, `ca-f12`, `ah-f23`, `ah-f21`).

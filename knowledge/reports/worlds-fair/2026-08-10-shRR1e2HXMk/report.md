# Codex, behind the harness

Catalog published date 2026-08-10. Storage created 2026-08-14. The question is what the app-server pages, the Responses guides, and the later `openai/codex` snapshots establish about Dominik Kundel's World's Fair talk `shRR1e2HXMk`.

## What the recording establishes

The catalog row is the title, the OpenAI organization column, and the Agent Architecture category (`tr-c1`). The transcript does not say the speaker's name. The division the talk is about is Codex.

A sent message crosses an app server and then the Responses API (`tr-c3`). The harness is described as open source, Rust, and both MIT and Apache 2, without a single license (`tr-c2`, `tr-c17`). Clients he names are T3 Code, Remote X, a Cloud-code plugin, and Doom (`tr-c4`). Partners he names for an open responses schema are Ollama, LM Studio, and Nvidia (`tr-c5`).

Inside the harness he caps the skills list at 2% and defers tools since GPT-5.4 (`tr-c6`), spawns agents and background terminals (`tr-c7`), runs computer use as code and the browser through Playwright (`tr-c8`), edits files with apply-patch from GPT-5 and a shell plus Ripgrep otherwise (`tr-c9`), and sandboxes with Seatbelt, Bubblewrap, and a Windows sandbox he attributes to David (`tr-c10`). Auto-review is a read-only subagent that cannot spawn (`tr-c11`). Spark on Cerebras at 1,000 tokens per second moves the bottleneck to the network (`tr-c12`). Goals continue until an update tool, and compaction is server-side (`tr-c13`, `tr-c14`). He does not state the August packet's chip, context length, or WebSocket percentages (`tr-c16`).

## What the pages establish

The 4 February 2026 post is the strategy and the framework from before the talk: one harness, a worker, JSON-RPC over stdio, and item, turn, and thread (`ah-f6`, `ah-f7`, `ah-f10`). Current docs add the handshake (`tp-f6`). December and September 2026 files name `spawn_agent`, `wait_agent`, and the goal tools (`ah-f21`, `ah-f23`). Those names are later than the recording.

Open Responses does not list Ollama, LM Studio, or Nvidia (`tp-f18`). Its WebSocket rule conflicts with OpenAI's `stream_id` guide (`tp-c-conflict-ws`). T3 Code and `openai/codex-plugin-cc` are captured clients (`tp-f26`, `ah-f27`). Doom is Kundel's 3 April 2026 post (`ah-f29`). Remote X is not.

apply_patch and the shell tool are current Responses guides (`ca-f1`, `ca-f5`). The Begin Patch grammar on `main` is a 404; the cookbook script has that envelope (`ca-f11`, `ca-f16`). Ripgrep was vendored in September 2025 (`ca-f12`).

David Wiesen's 13 May 2026 article is the Windows design that predates the talk and does not mention MXC (`sec-f19`, `sec-f25`). Auto-review's 30 April 2026 post says the reviewer is not a deterministic guarantee (`sec-f35`). The 2% skills cap is in the current Codex docs and in `render.rs` (`ctx-f7`, `ctx-f11`). arXiv 2608.01326 does not name Codex (`ctx-ins-codex-paper`).

No captured paper specifies the harness, the protocols, apply_patch, or the sandbox design (`ah-ins-paper`, `tp-ins-paper`, `ca-ins-paper`, `sec-ins-paper`).

## Audiences

Course notes and market notes are in `guide.md`. They cite the claim ids above. Status of this bundle is draft.

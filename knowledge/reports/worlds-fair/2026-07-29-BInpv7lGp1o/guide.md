# Guide — harness contract, talk-day SDK, and OpenClaw README

Video `BInpv7lGp1o`. Catalog published 2026-07-29 (`c2`). YouTube upload 2026-07-29T16:00:06Z (`c1`). Storage created 2026-08-16T23:01:55.217Z is not a publication date.

Directions: `agent_architecture_harnesses`, `orchestration_durable_execution`, `observability_reliability_llmops`. Security stayed inside the harness direction because the taxonomy exclusion sends a reliability frame that is not security-primary to observability, and the approval page that was opened is an interruption API (`c16`).

## Prerequisites

Keep three clocks apart. The catalog and the YouTube upload are 2026-07-29 (`c1`, `c2`). SDK release 0.19.1 is 2026-07-29T07:42:45Z (`c14`). The OpenClaw README commit used here is 2026-07-29T15:53:57Z (`c11`). PyPI 0.27.0 and npm 2026.12.12 are 2026-12-15 retrievals (`c22`, `c23`).

The recording says Ben, core data and AI infrastructure at OpenAI (`c5`). The YouTube title and description print Vinoth Govindarajan (`c1`, `c3`). Those strings are not equated (`c6`). Dominik Kundel at Codex is an earlier transmitted talk, `shRR1e2HXMk`, and a different division (`c25`).

Python 3.10 or newer is the 0.19.1 README requirement (`c14`). The OpenClaw README recommends Node 24.15+ (`c12`).

## Entity

The recording's speaker sentence is Ben at OpenAI, division core data and AI infrastructure, with earlier work at Apple and Uber (`c5`). The printed name Vinoth Govindarajan is on the catalog, the YouTube title, the YouTube description, and the 2026-12-15 Agent Stack homepage (`c2`, `c1`, `c3`, `c21`). The description links an X profile and a LinkedIn profile that this session did not open (`c4`).

OpenClaw, on the talk-day README, is developed by the OpenClaw Foundation and was built for Molty by Peter Steinberger and the community (`c11`). The recording's heard forms are open claw, open clause, and "daughter of OpenClaw" (`c7`). The YouTube description uses the printed name OpenClaw (`c3`).

The Agents SDK repository is `openai/openai-agents-python` (`c14`). The labs repository `vingov/the-agent-stack-labs` did not exist on the publication day (`c20`).

## Industry

The YouTube description presents the talk as a public OpenClaw case study of harness failure, not as a priced product (`c3`). The talk-day OpenClaw README describes a local Gateway and an MIT license badge (`c11`). It does not state a price. The Agents SDK README at 0.19.1 is MIT (`c14`). Current package versions are later (`c22`, `c23`).

No opened page gives a strategy document for core data and AI infrastructure (`c24`). The Agent Stack homepage is a publication byline, and the essay bodies were not opened (`c21`). The recording says the second QR points at the agent stack, where he writes (`c26`).

## Technical research

### Harness

The recording's contract is proposal, commit, and receipt, with one owner and one replay path for a fact, one ordered commit path for shared mutable state, and a receipt that is not the transcript (`c8`). The description states the same three-part contract and names OpenClaw (`c3`). The five shapes and five audit questions are spoken (`c9`). The description's word Idempotency is not the recording's "item potency" (`c10`).

The talk-day OpenClaw README is the framework page that existed before upload. The Gateway is the control plane. The named session tools are `sessions_list`, `sessions_history`, and `sessions_send` (`c11`, `c13`). That is the tool piece the README actually lists. It does not name a queue, a mutex, or the five issue titles.

The Agents SDK README is the other framework page from that morning. It lists Sessions, Tracing, Guardrails, and Human in the loop (`c14`). The recording says the SDK already contains the harness pieces (`c26`). The README does not say the division core data and AI infrastructure (`c24`).

### Durable execution

`SQLiteSession` at 0.19.1 is the session store in the tree. The default database does not survive the process (`c15`). A file path is how that class becomes persistent. That is a narrower fact than the recording's "one ordered commit path".

The approval page pauses on `needs_approval` and resumes with `RunState` (`c16`). It does not encode the recording's rule that expiration must terminate, and it does not carry the spoken field list. Strategy, framework, and tools for the named OpenAI division were not on these pages (`c24`).

### Receipt and tracing

The 0.19.1 README describes Tracing as built-in tracking so a caller can view, debug, and optimize workflows (`c14`). It does not list the five audit questions (`c9`). Those questions remain a spoken checklist.

Issue 104544 is the pre-talk issue that was opened. It records a successful Telegram send and a different Control UI final (`c17`). The five heard shapes still have no issue URL (`c18`). There is no arXiv id (`c19`).

## Setup

SDK, from README commit `ddc39d0e` (`c14`, `sn1`):

```bash
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install openai-agents
```

OpenClaw, from README commit `c6dfee1b` (`c12`, `sn5`, `sn6`):

```bash
npm install -g openclaw@latest
```

```bash
openclaw onboard --install-daemon
```

`openclaw@latest` did not pin 2026.12.12 on that day (`c23`).

## Configuration

Minimal OpenClaw config from that README (`c13`, `sn7`):

```json5
{
  agents: {
    defaults: {
      model: "<provider>/<model-id>",
    },
  },
}
```

`SQLiteSession` constructor defaults, from `src/agents/memory/sqlite_session.py` at `ddc39d0e` (`c15`, `sn3`):

```python
    def __init__(
        self,
        session_id: str,
        db_path: str | Path = ":memory:",
        sessions_table: str = "agent_sessions",
        messages_table: str = "agent_messages",
        session_settings: SessionSettings | dict[str, Any] | None = None,
    ):
```

Pass a file path when the history has to outlive the process (`c15`).

## Code

Text agent from the 0.19.1 README (`c14`, `sn2`):

```python
from agents import Agent, Runner

agent = Agent(name="Assistant", instructions="You are a helpful assistant")

result = Runner.run_sync(agent, "Write a haiku about recursion in programming.")
print(result.final_output)
```

Approval flag from `docs/human_in_the_loop.md` at the same commit (`c16`, `sn4`):

```python
from agents import Agent
from agents.decorators import tool


@tool(needs_approval=True)
async def cancel_order(order_id: int) -> str:
    return f"Cancelled order {order_id}"
```

The page then says to convert a result to `RunState`, call `state.approve(...)` or `state.reject(...)`, and resume with `Runner.run` (`c16`).

## Failure modes

A channel send can succeed while the next turn has no durable record. That is the recording's opening shape (`c8`, `c9`). The default `SQLiteSession` is one concrete way a process-local history disappears (`c15`).

Two surfaces can disagree after a message tool runs. Issue 104544 says Telegram received the explicit send and the Control UI later showed a different assistant final (`c17`). The recording's missing-edge sentence, that the message did not render, is not that issue (`c18`).

An approval that outlives its authority is spoken (`c9`). The 0.19.1 page documents a pause and a resume, not an expiry that must terminate (`c16`).

## Course-platform notes

Use `c5` and `c6` before any slide that prints a speaker name. Use `c8` and `c9` for the contract and the audit. Use `c15` as the lab: construct `SQLiteSession` with the default path, restart the process, and see that the history is gone, then repeat with a file path. Use `c16` to show that `needs_approval` is not the spoken expiry object. `shRR1e2HXMk` is the Codex harness talk and stays named rather than repeated (`c25`).

## Market-research notes

Actors to keep distinct are the recording's Ben at core data and AI infrastructure (`c5`), the pages that print Vinoth Govindarajan (`c1`, `c3`, `c21`), the OpenClaw Foundation and Peter Steinberger on the talk-day README (`c11`), and Dominik Kundel at Codex (`c25`). The offers with a license line are openai-agents MIT at 0.19.1 (`c14`) and the OpenClaw MIT badge (`c11`). No price was opened. The five-shape case study has a description sentence (`c3`) and no issue URL (`c18`). There is no arXiv id (`c19`) and no division strategy page (`c24`).

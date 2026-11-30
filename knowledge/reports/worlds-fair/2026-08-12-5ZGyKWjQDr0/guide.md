# Guide: consumer memory, file memory, and weight updates

Video `5ZGyKWjQDr0`. Speaker: Shlok Khemani, independent (`c2`, `c4`). Catalog Published date 2026-08-12 (`c2`). Storage time 2026-08-14T02:59:04.139Z is not that date (`c3`). This guide follows three categories. Claim ids point at `claims.jsonl`. Status of the bundle is draft.

Earlier catalog talks this guide does not restate: Lance Martin, `9QebvrrY3KY`, on dreaming; Daniel Chalef, `T5IMo5ntyhA`, on not using RAG as memory; Merve Noyan, `OV56RddyFuU`, on Hermes Agent. Those are other speakers.

## Prerequisites

- A ChatGPT account if you want to inspect the controls in the help page: saved memories, chat history, and the memory summary (`c8`). The help page does not pin a client version.
- Claude on a plan that includes chat search if you want the retrieval tool the help page describes. Memory and chat search are separate settings (`c10`).
- For the file layouts below, Claude Code's memory doc (`c15`), OpenClaw at commit `3469937645ac6751611e4004e7eae9efe4c40255` (`c16`), and Hermes Agent at commit `7ee8472abf8b0c0c8462517253bfb488d1c56cb8` (`c17`). Those commits are the blob pages that were captured. They are branch tips, not release tags.
- No SDK is required for the consumer products. No official repository for ChatGPT, Claude, or Gemini consumer memory was found (`c23`).

## Context engineering and memory

### Entity

ChatGPT, Claude, and Gemini are the products the vendor pages describe. Poke is named by the speaker and was not documented in a captured architecture page (`c1`, `c24`). The division is the product: ChatGPT is not all of OpenAI, Claude is not all of Anthropic, and the Gemini app pages are not DeepMind (`c11`, `c12`).

### Industry

OpenAI's February 13, 2024 post is the saved-memory control: ask to remember, view, delete, and do not expect chat deletion to clear memory (`c5`). From the April 10, 2025 update, memory is two switches, saved memories and chat history (`c6`). The June 4, 2026 post is the dreaming system: background synthesis, then a visible summary the user can correct (`c7`). The help page says memory may also use custom instructions, files, and connected apps (`c8`).

Claude's help page is the current product description: chat search on one side, a settings memory list on the other, and a 24-hour summary only for legacy users (`c10`). Shlok's September 11, 2025 post is the earlier blank-slate design he published, with the tool schema he recorded (`c9`). Treat that schema as his write-up. `runnable` is false on the snippet.

Gemini Advanced's February 13, 2025 post is past-chat recall (`c11`). The help page caps remembered items and instructions at 18 months (`c12`).

### Technical research

Lewis et al. retrieve Wikipedia passages with a dense index and generate with a seq2seq model (`c13`). The speaker's "chunk, embed, vector search" assumption is related to that family and is not what the paper evaluates on chat profiles. The paper's code link is the transformers `examples/rag/` tree, unpinned (`c14`).

The speaker's token budgets and the claim that ChatGPT deleted the fact list stay contested (`c25`, `c26`). Gemini per-memory timestamps stay contested (`c30`).

### Configuration

There is no setup snippet for ChatGPT or Claude chat memory. The controls are settings, described in `c5`, `c8`, and `c10`.

The tool definition Shlok published is below. It is not an Anthropic SDK sample (`c9`).

```json
{
  "description": "Search through past user conversations to find relevant context and information",
  "name": "conversation_search",
  "parameters": {
    "properties": {
      "max_results": {
        "default": 5,
        "description": "The number of results to return, between 1-10",
        "exclusiveMinimum": 0,
        "maximum": 10,
        "title": "Max Results",
        "type": "integer"
      },
      "query": {
        "description": "The keywords to search with",
        "title": "Query",
        "type": "string"
      }
    },
    "required": ["query"],
    "title": "ConversationSearchInput",
    "type": "object"
  }
}
```

## Coding agents

### Entity

Claude Code is Anthropic's coding agent, documented at `code.claude.com`, separate from the Claude chat app (`c15`). OpenClaw is `openclaw/openclaw` (`c16`). Hermes Agent is `NousResearch/hermes-agent` (`c17`). arXiv:2604.14228 is a comparison paper, not a vendor manual (`c18`).

### Setup

Claude Code auto memory (`c15`):

```text
~/.claude/projects/<project>/memory/
├── MEMORY.md           # Index, one line per memory, loaded at session start
├── user_role.md        # One memory
├── feedback_testing.md # One memory
└── ...                 # Any other topic files Claude creates
```

The first 200 lines or 25KB of `MEMORY.md` load at session start. `CLAUDE.md` is a different file hierarchy.

OpenClaw loads `USER.md`, `MEMORY.md`, `memory/YYYY-MM-DD.md`, and optional `DREAMS.md`. A dreaming sweep moves material from daily notes into `MEMORY.md`. The default heartbeat prompt does not do that maintenance (`c16`).

### Configuration

Hermes Agent (`c17`), from commit `7ee8472abf8b0c0c8462517253bfb488d1c56cb8`:

```yaml
# In ~/.hermes/config.yaml
memory:
  memory_enabled: true
  user_profile_enabled: true
  memory_char_limit: 2200   # ~800 tokens
  user_char_limit: 1375     # ~500 tokens
  write_approval: false     # false = write freely (default) | true = require approval
  prefetch_spill_enabled: false  # external recall stays intact unless explicitly enabled
```

The yaml above is the captured configuration (`c17`). It is not a claim about ChatGPT or Claude.

### Failure modes

Do not treat a heartbeat as the memory writer for these three. Claude Code's captured docs do not describe one (`c28`). OpenClaw says the default heartbeat prompt performs no memory maintenance (`c16`). No captured page uses a knowledge base as the memory store (`c29`).

The paper's comparison is useful as a map of file layouts (`c18`). It is not a substitute for the docs at the commits above. Its repository, `VILA-Lab/Dive-into-Claude-Code`, was named on the abstract and was not the source of the snippets.

## Post-training and continual learning

### What the essay says

Gwern argues for a model finetuned to one principal, with the persona in the slow weights, updated by dynamic evaluation (`c19`). The essay date line runs 2025-12-01 through 2026-06-05. The citation date on the page is 2025-12-01. Those are not the catalog date of this video.

### What the method paper says

arXiv:2403.01518 is online fine-tuning at test time. Parameters become memory past the context window (`c20`). The captured pages do not present this as ChatGPT or Claude, and they name no repository. There is no setup snippet.

### What the products say

Anthropic excludes weight changes from the definition of agent memory (`c21`). The captured page discusses dreaming as reorganization of context, which is a different mechanism from Gwern's weight update. OpenAI's "Improve the model for everyone" control can use chats and remembered information for personal accounts, and the February 2024 post says Team and Enterprise content is not used to train models (`c22`). That is an aggregate control. It is not a per-user weight write (`c27`).

## Failure modes

- Mixing the speaker's Turkey and Thailand profile with OpenAI's published staleness example. OpenAI's June 4, 2026 post uses a trip that should become past tense. The Turkey story is the speaker's (`c1`, `c7`).
- Reading the YouTube description's "one budget question" back into the transcript. The description says that. The transcript's sourced claim in this bundle is the version history, not that phrase (`c4`).
- Using Shlok's September 2025 tool schema as Claude's current API (`c9`, `c10`).
- Treating RAG-over-Wikipedia as the architecture ChatGPT shipped (`c13`).

## Course-platform notes

Prerequisites are the settings pages in `c8` and `c10`, plus the two pinned docs in `c16` and `c17`.

Learning objectives, each tied to a claim: distinguish saved memories from chat history (`c6`); separate Claude chat search from the memory list and from legacy 24-hour synthesis (`c10`); put coding-agent memory in the files the docs name (`c15`, `c16`, `c17`); keep a proposed per-user weight update distinct from Anthropic's saved-context definition (`c20`, `c21`, `c27`).

Discussion prompts: which sentence in `c25` is the speaker's, and which sentence is OpenAI's June 4, 2026 post? Why is `sn3` not runnable?

## Market-research notes

Actors are OpenAI's ChatGPT product, Anthropic's Claude and Claude Code, the Gemini app, OpenClaw, and Nous Research's Hermes Agent (`c5`, `c10`, `c11`, `c15`, `c16`, `c17`). Shlok Khemani is an independent writer, not a vendor (`c4`, `c9`).

Offers that the pages actually describe: ChatGPT saved memories, chat-history reference, and the June 2026 dreaming summary (`c6`, `c7`); Claude chat search and a settings memory list (`c10`); Gemini Advanced past-chat recall and an 18-month remember control (`c11`, `c12`). Poke has no captured offer (`c24`).

Dates to keep apart: catalog publication 2026-08-12 (`c2`); OpenAI memory post 2024-02-13 with updates dated 2025-04-10 and, on the dreaming post, 2026-06-04 (`c5`, `c6`, `c7`); Shlok's Claude post 2025-09-11 (`c9`); Gemini past-chat post 2025-02-13 (`c11`); Guardian Angels date line 2025-12-01–2026-06-05 (`c19`); dynamic evaluation submitted 2024-03-03 (`c20`). Storage `created_at` is none of these (`c3`).

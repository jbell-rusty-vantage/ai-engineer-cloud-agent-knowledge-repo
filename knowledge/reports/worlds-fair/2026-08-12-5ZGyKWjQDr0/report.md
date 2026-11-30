# Lessons from Studying Every Memory System

Video `5ZGyKWjQDr0`. Catalog title: Lessons from Studying Every Memory System — Shlok Khemani, Independent. Catalog Published date: 2026-08-12 (`c2`). The transcript object was stored at 2026-08-14T02:59:04.139Z (`c3`). That storage time is not the publication date. The private transcript is `ai-engineer-transcripts/ai-dot-engineer/5ZGyKWjQDr0.txt` on project supabase-blue-ocean (`c1`). This bundle does not copy the transcript.

Status is draft. Audiences are the course platform and market research.

The August packet labeled the talk AI Platforms & Developer Tooling. Taxonomy 1.0.0 puts a talk whose subject is context construction, memory, or durable conversational state in `context_engineering_memory`, and it reserves `ai_platforms_developer_tooling` for a platform, SDK, or developer tool. This talk is a comparison of consumer memory products, so the platform label was not kept. Two secondary directions carry code and a paper: coding-agent file memory, and Gwern's Guardian Angels essay.

## Who is speaking

The recording introduces the speaker with a speech-to-text rendering, not the catalog name. The catalog row and the YouTube page name Shlok Khemani, independent (`c2`, `c4`). He says this talk's memory means personalization for consumer AI, and that he reverse-engineered ChatGPT, Claude, Gemini, and Poke from the outside (`c1`). The YouTube description says the same: the account is his reading, not vendor documentation (`c4`).

No earlier catalog row is Shlok Khemani. Lance Martin's catalog talk `9QebvrrY3KY` (Claude for Long-Horizon Tasks, 2026-07-22) is the dreaming talk this speaker points at. This report names it and does not restate it. Other memory titles in the catalog — Daniel Chalef's `T5IMo5ntyhA`, Richmond Alake's `W2HVdB4Jbjs`, Stefania Druga's `R3-anFK1YM8` — are different speakers and different systems. The only committed World's Fair bundle is Vivek Trivedy's `CvRngaQZQ3Y`. He is not this speaker.

ChatGPT is OpenAI's ChatGPT product. Claude and Claude Code are Anthropic product lines, not all of Anthropic. Gemini here is the Gemini app, not DeepMind. The captured past-chat post is bylined to the Gemini app, and the help page is Gemini Apps (`c11`, `c12`). Neither is a DeepMind page.

## What the vendor pages support

OpenAI's February 13, 2024 post says ChatGPT can be asked to remember something or can pick up details, that people can view and delete memories in settings, and that deleting a chat does not delete the memory (`c5`). The April 10, 2025 update on that page splits memory into saved memories and chat history, with separate off switches (`c6`). The June 4, 2026 dreaming post dates saved memories to April 2024 and the first dreaming pass to April 2025, and it describes a visible memory summary the user can correct (`c7`). It does not say the saved-memory list was removed. The help page adds custom instructions, saved files, and connected apps as sources memory can use, and it gives no calendar date (`c8`).

The speaker says a start-of-June change deprecated the fact list (`c25`). That sentence and the June 4, 2026 post disagree. The post says dreaming supplemented saved memories. The bundle leaves the disagreement in place.

Claude's current help page separates paid chat search, which it calls retrieval-augmented generation tool calls, from a memory topic list the user can read and delete (`c10`). A 24-hour synthesis is written only for people still on legacy memory. The page does not give a token count. Shlok's own post of September 11, 2025 describes an earlier Claude he observed: a blank start, `conversation_search`, and `recent_chats`, with no preloaded profile (`c9`). That post is his observation. It is not Anthropic's current help page.

The Gemini app's February 13, 2025 post says Gemini Advanced can recall past chats (`c11`). The help page says remembered facts and instructions last at most 18 months (`c12`). Neither page states the per-memory created and updated timestamps the speaker describes (`c30`).

Poke is named in the transcript (`c1`). No official page describing its memory architecture was captured (`c24`).

## Retrieval is the contrast, not the product

The speaker says he had assumed memory meant chunking conversations, embedding them, and searching a vector store, and that ChatGPT and Claude did not ship that. Lewis et al., arXiv:2005.11401, define retrieval-augmented generation as a seq2seq model conditioned on a dense index of Wikipedia, with the December 2018 dump split into 100-word chunks (`c13`). That is a knowledge-intensive NLP model. It is not a consumer chat-memory system, and it is not evidence that ChatGPT or Claude implemented it. The HTML paper points at a Hugging Face transformers example under `examples/rag/` and at Fairseq, without a commit SHA (`c14`). No official GitHub repository for the ChatGPT, Claude, or Gemini memory products was found (`c23`).

## Coding agents keep memory in files

Claude Code's memory doc puts auto memory at `~/.claude/projects/<project>/memory/MEMORY.md` and loads the first 200 lines or 25KB (`c15`). OpenClaw, at commit `3469937645ac6751611e4004e7eae9efe4c40255`, uses `USER.md`, `MEMORY.md`, dated daily notes, and an optional `DREAMS.md`, and it says a dreaming sweep distills daily notes into `MEMORY.md` (`c16`). The same page says the default heartbeat prompt does no memory maintenance. Hermes Agent, at commit `7ee8472abf8b0c0c8462517253bfb488d1c56cb8`, caps `MEMORY.md` at 2,200 characters and `USER.md` at 1,375 (`c17`).

arXiv:2604.14228 compares those three systems and says they use file-based memory rather than an opaque database (`c18`). Its code repository is `VILA-Lab/Dive-into-Claude-Code`. The speaker's list also includes a heartbeat and a knowledge base as the memory store. The captured Claude Code docs do not describe a heartbeat (`c28`), and no captured page makes a knowledge base the store (`c29`).

## Weights stay a proposal

The speaker asks whether the profile loop will move into model weights and points at an essay the recording calls Guardian Angels, by a name rendered as Guan, about one model a person. The page at `gwern.net/guardian-angel` is Gwern's essay. Its date line is 2025-12-01–2026-06-05. It says the persona is finetuned into the slow weights and that online learning here reduces to dynamic evaluation, citing arXiv:2403.01518 (`c19`). It does not use the phrase "one model per person."

That paper defines dynamic evaluation as test-time online fine-tuning, so the weights themselves are a changing memory (`c20`). It does not mention ChatGPT or Claude and names no repository. Anthropic's agent-memory page defines memory as context saved to read later and excludes weight changes (`c21`). OpenAI's help page separates a per-user memory from an optional "Improve the model for everyone" control (`c22`). No captured page shows one person's running profile written into that person's weights (`c27`).

## Open questions

The speaker's 4,000-token and 1,000-token profile sizes are not on the vendor pages captured here (`c26`). Whether ChatGPT removed the saved-memory list is contested (`c25`). Poke's architecture was not found (`c24`). A per-user weight update remains a proposal in Gwern and a method in arXiv:2403.01518, not a product deployment (`c27`).

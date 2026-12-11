# Guide — MCP Apps from the recording and the spec

Video `-jY2T2PiJBE`. Catalog published 2026-08-02. Storage `created_at` 2026-08-15T03:59:34.615Z is not a publication date (c1, c2, c3). Status stays draft.

Earlier talks by these speakers are catalog rows `kR64LOqBBCU` (AgentCraft, 2026-04-25) and `o-zkvb0iFDQ` (MCP UI, 2026-05-06). Postman's `hCMrEfPG2Yg`, GitHub's `_xIwFcnHqp4`, and PostHog's `juoNbJiZUi0` and `zMiSRliEzv4` are other people at companies this recording names. None of those ids has a committed bundle (c28). This guide does not repeat them.

## Prerequisites

- The recording's resource prefix is not the specification's `ui://` field. Use the recording for what was said and the 2026-01-26 spec for the field names (c7, c8).
- Four install surfaces were open on 2026-12-11: npm 2.0.4, GitHub release v2.1.0 from 2026-11-10, a quickstart titled v1.1.2 that installs `@modelcontextprotocol/sdk`, and the README at `ceb8dba` that installs the split SDK packages (c12, c15).
- The mcp-ui raw HTML example imports `@modelcontextprotocol/ext-apps@0.4.1` from esm.sh. That pin is not the v2.1.0 install (c16).
- `basic-host` at `ea3e9d0` is dated 2026-11-10, after the YouTube upload (c25).
- Co-pilot and OpenCloud have no settled URL (c27). The 800 million figure was not measured here (c26).

## Entity

Ido Salomon and Liad Yosef are the names on the YouTube title, the SEP-1865 author table, and the 17 June 2026 A2UI post (c2, c4, c19). The recording is heard as Ido Sadan and Adi (c6). Ido says he is on the MCP steering committee. That committee is not Anthropic and not OpenAI. The recording says they partnered with both companies (c6). The January blog names Nick Cooper at OpenAI in the acknowledgements and lists ChatGPT, Claude, Goose, and Visual Studio Code as clients that shipped (c9). Liad's YouTube card links `https://ora.ai`. The recording says Aura (c2, c6).

MCP-UI is the precursor the blog and the README describe. The recording splits MCPY and MCPUI (c5, c6). The repository URL `idosal/mcp-ui` loaded `MCP-UI-Org/mcp-ui` at commit `2b10490910943640deeb2d9012ad417d4c0e9025`.

The official spec and SDK repository is `modelcontextprotocol/ext-apps`. The recording calls it X apps (c6, c15).

## Industry

The recording's offer is a way for a service to put its own interface inside a host that already has users, with the host keeping the next step (c7, c17). Hosts the recording names include Claude, VS Code, Slack, Cursor, ChatGPT, Postman, and GitHub, plus an unresolved co-pilot. Early MCPUI names are 11 Labs, Shopify, Postman, and Goose, and Goose is called the first client. Block's agentic commerce release is an announcement in the talk, not a page this session opened (c10).

The January 2026 blog's host list is narrower: ChatGPT, Claude, Goose, and Visual Studio Code (c9). The blog's list and the recording's list are both kept.

The distribution numbers stay in the recording as something someone said, plus the speaker's comparisons. They are not a market table (c26).

## Technical research

### Protocol

A tool in the stable spec points at a UI resource with `_meta.ui.resourceUri`. The HTML MIME type is `text/html;profile=mcp-app`. The host fetches it and the iframe talks JSON-RPC 2.0 over `postMessage` from another origin. SEP-1865 says that channel is loggable and that the host can require approval before a UI-started tool call (c8, c30). The overview page says the same fetch-and-iframe shape (c30).

The recording's three levels are notify, request a prompt, and release the journey. The opened spec headings are `ui/message`, `tools/call`, and `ui/update-model-context`. The page does not say view tools (c17). The YouTube description says app tools are still part of what the spec is evolving toward (c18).

There is no arXiv paper in the captured spec or README (c11).

### SDK setup

For a server, the README at `ceb8dba531b4b381f9167b850ee30c221c806e8f` is the install this guide copies (c15). Context7's v2.1.0 quickstart uses that split-package shape. It is not the v1.1.2 document (c29).

`examples/quickstart/server.ts` at `8e1b3bd62ca9bb6e668249450ea14cc81de3a175` registers `get-time` with resource `ui://get-time/mcp-app.html` and imports `McpServer` from `@modelcontextprotocol/server` (c14). The view file at `2109dccadb539bbb3fede948e1d18e9cf2a8d55f` is the button labeled Get Server Time (c13). Those two commits are not the same commit.

`examples/basic-host` at `ea3e9d0e624a20bc1c51310292f09d9b8ed17161` is the reference host in the repo. Its architecture note says the inner iframe uses `srcdoc` and the outer iframe is another origin (c25).

### UX spectrum

The 15 December 2025 A2UI post, by the Google A2UI Team, already places MCP Apps on the sandboxed HTML-resource side and A2UI on a client catalog of components, and it says the format was at v0.8 (c21). The 17 June 2026 post by Salomon and Yosef names three combination patterns and the `a2ui://` scheme with MIME type `application/a2ui+json` (c19). Treat the match to the recording's "few days ago" as provisional (c20).

Chrome documents WebMCP as proposed, with an imperative API, a declarative API, and an origin trial from Chrome 149. The page was published 2026-05-18 and updated 2026-10-07 (c22). The recording's "Google standard" is not that status line (c23).

json-render.dev limits generation to a catalog the developer defines (c24). The package `@json-render/mcp` appears on a README commit dated 2026-12-11, which is after this video's upload. Context7 served `/vercel-labs/json-render` at v0.24.0 for `defineCatalog`. That is documentation of the library, not a sentence from the talk.

## Failure modes

- Installing from the v1.1.2 quickstart and then pasting `server.ts` from `8e1b3bd` mixes `@modelcontextprotocol/sdk` with `@modelcontextprotocol/server` (c12, c14).
- Pasting the mcp-ui example's `ext-apps@0.4.1` import next to the v2.1.0 install mixes generations (c16).
- Treating the November 2026 `basic-host` note as the sandbox the speakers demoed puts a later commit into the talk (c25).
- Reading the 800 million line as a measured fact skips the words "someone said" (c26).

## Course-platform notes

A lab can diff the recording's resource sentence against `_meta.ui.resourceUri` in `server.ts` at `8e1b3bd` (c7, c14). A second pass asks which heading on the 2026-01-26 spec corresponds to "ask the chat to run a prompt," and the honest answer is that the page's name is `ui/message`, not the recording's three-level list (c17). Prerequisites are the version split and the date split between upload and storage (c3, c12).

## Market-research notes

The actors to keep distinct are the MCP project, Anthropic, OpenAI, and Ora at the URL on the YouTube card (c2, c9). The January blog's shipped-host list is the dated one. The recording's longer host list is the talk (c9, c10). The June 2026 interoperability post is a joint byline, not a Google acquisition of MCP Apps (c19). User-count comparisons stay unmeasured (c26).

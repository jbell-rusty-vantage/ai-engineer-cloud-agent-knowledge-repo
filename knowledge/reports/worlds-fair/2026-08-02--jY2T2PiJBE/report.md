# MCP Apps, as the recording and the spec pages describe them

Video `-jY2T2PiJBE`. Catalog published 2026-08-02. Storage `created_at` 2026-08-15T03:59:34.615Z is not a publication date (c1, c2, c3). This bundle stays draft.

Ido Salomon's AgentCraft talk is catalog row `kR64LOqBBCU`, published 2026-04-25. The same two speakers' earlier MCP UI talk is `o-zkvb0iFDQ`, published 2026-05-06. Neither has a committed bundle (c28). This report names those rows and does not summarize them.

## What the recording says

The first speaker is heard as Ido Sadan. He says he created MCPY and Adam Craft, and that he is a co-creator of MCP apps on the steering committee. The second speaker is heard as Adi. He says he created MCPUI in May last year and that he recently co-founded Aura (c6). The catalog title and the YouTube description spell Ido Salomon and Liad Yosef, and the description links `https://ora.ai` on Liad's card (c1, c2). SEP-1865 lists both GitHub names as authors (c4). The January 2026 blog says they created MCP-UI. The MCP-UI README says the project is by Ido Salomon in collaboration with Liad Yosef (c5). Those pages and the recording do not use the same sentence.

The talk's mechanism, in its own words, is a tool call linked to a resource with a prefix, HTML in that resource, a sandbox, and a callback. In that architecture turn the model issues the next tool call. A separate turn says the host decides whether to call the tool the app recommends (c7). The words `ui://`, `_meta.ui.resourceUri`, `postMessage`, and JSON-RPC are not in the recording.

He says an app can notify the chat, ask the chat to run a prompt, or release the journey to the chat (c17). He says view tools are in the spec and will be released soon. The YouTube description, not the spec page, calls the chat-initiated action app tools and puts it under future developments (c18). The 800 million weekly-user line is something someone else said. No measurement page was opened (c26). Co-pilot and OpenCloud stay unresolved (c27).

## What the pages say

The stable specification dated 2026-01-26 links a tool to HTML with `_meta.ui.resourceUri`, uses MIME type `text/html;profile=mcp-app`, and says the iframe speaks JSON-RPC 2.0 over `postMessage` from a sandbox on another origin. SEP-1865 says that traffic is loggable and that a host can require approval (c8, c30). The same day's blog names ChatGPT, Claude, Goose, and Visual Studio Code as clients that had shipped, and it shows `App.connect`, `ontoolresult`, `callServerTool`, and `updateModelContext` (c9).

No arXiv paper was found (c11). No primary case-study page for the PostHog funnel or the Block announcement was opened (c10).

The install surfaces disagree. npm showed `@modelcontextprotocol/ext-apps` at 2.0.4. GitHub's latest release was v2.1.0, published 2026-11-10. The quickstart document titled v1.1.2 installs `@modelcontextprotocol/sdk`. The README at `ceb8dba` installs the split `@modelcontextprotocol/server`, `node`, and `express` packages at `^2.0.0` (c12, c15, c29). The get-time example that matches the split import is `examples/quickstart/server.ts` at `8e1b3bd` and `mcp-app.html` at `2109dcc` (c13, c14). An mcp-ui example still imports `ext-apps@0.4.1` from esm.sh (c16).

The 17 June 2026 Google post by these two speakers is the interoperability page that was opened. The recording's "a few days ago" does not state that date, and the YouTube upload is 2026-08-02 (c19, c20). Chrome's WebMCP page says the feature is proposed. The recording calls it a Google standard (c22, c23). `json-render` constrains output to a catalog. The `@json-render/mcp` line is on a README commit dated 2026-12-11 (c24).

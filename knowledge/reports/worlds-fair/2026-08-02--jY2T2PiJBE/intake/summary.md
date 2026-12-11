# Intake summary — MCP Apps: Extending the Frontier

Catalog published: 2026-08-02. Storage `created_at`: 2026-08-15T03:59:34.615Z. The storage timestamp is when the transcript object was stored. It is not a publication date.

Catalog category: Tools, Protocols & Integrations. Catalog organization: Model Context Protocol. Video id: `-jY2T2PiJBE`.

## Why it matters

The talk is the speakers' account of how an MCP server can return an interactive interface instead of a wall of text, and how that interface stays inside the host's control. They treat it as a distribution problem: a service keeps a recognizable UI inside assistants that already have users, rather than asking each host to rebuild that UI. They name hosts they say already support it, show a PostHog funnel inside Claude, and describe a working group that meets every three weeks.

## Contextualized summary

The catalog, the YouTube title, GitHub user `idosal`, `mcpui.dev`, and `liad.me` spell the speakers Ido Salomon and Liad Yosef. The storage recording is heard as "Ido Sadan" and "I'm the Adi."

Ido Salomon says he is a co-creator and maintainer of MCP apps on the MCP steering committee. His GitHub profile is https://github.com/idosal. The AI Engineer speaker page says he created MCP-UI and AgentCraft. `https://mcpui.dev/about` and `https://mcpui.dev/team`, opened in this intake, say MCP-UI is a project by Ido Salomon, in collaboration with Liad Yosef. The about page links the repository https://github.com/idosal/mcp-ui and the MCP Apps specification repository https://github.com/modelcontextprotocol/ext-apps. That repository's title calls it the official spec and SDK for MCP Apps. The recording calls the same repository "X apps."

Liad Yosef's site https://www.liad.me says he is co-founder and CTO of Ora at https://ora.ai, an agent-readiness lab. The recording says he recently co-founded Aura. His site also says he is a co-creator of MCP Apps.

The recording's "Adam Craft" is AgentCraft. The product site https://getagentcraft.com was opened. It installs with `npx @idosal/agentcraft`. The earlier catalog row `kR64LOqBBCU` is his AgentCraft talk.

The recording's "Libra Chat" matches LibreChat, https://www.librechat.ai, repository https://github.com/LibreChat-AI/LibreChat. "OpenCloud," named beside Claude and ChatGPT, stays unresolved: search returns both opencloud.ai and the separate OpenCloud file product.

Pages place MCP-UI's public introduction in May 2025. The recording says "May last year" and does not say 2025. The AI Engineer speaker page says MCP Apps was introduced as an official extension in January 2026 and links a Model Context Protocol blog post. The recording says the partnership with Anthropic and OpenAI was "a few months ago" and does not give that date.

The 800 million weekly ChatGPT users line is something "someone said." It is not treated here as a measured fact. The speaker then offers his own comparisons: about 10 percent of the world, a web-growth comparison of about 13 years, growth of over 1 billion, and about 170 times the Apple App Store's market at launch.

## Transcript-only summary

Two people speak. The first says he is Ido Sadan, creator of MCPY, co-creator and maintainer of MCP apps on the MCP steering committee, and creator of Adam Craft. The second says he is "the Adi," that he works with Ido on MCPY, that he is co-creator and maintainer of the MCP apps spec, and that he recently co-founded Aura. In a later turn he says he created MCPUI in May last year, an open protocol for interactive applications over MCP, and that a few months ago they partnered with Anthropic and OpenAI to make MCP apps the official extension, drawing on MCPUI, an apps SDK, and other work. He says the launch started with Claude and VS Code, and that OpenAI and others adopted it after that.

They argue that text is a poor way to show rich information, and that companies resist an MCP server because they do not want to become a textual database or lose brand identity. Examples on the slide include Shopify, Hugging Face, and Monday. Early MCPUI adopters named in the talk are 11 Labs, Shopify, Postman, and Goose. Goose is called the first client. The same turn says Block released an agentic commerce product based on MCP apps, and that Goose is now part of Block's product. Hosts they say support MCP apps include Cursor, "co-pilot," GitHub, ChatGPT, Postman, and Claude. Slack is named with ChatGPT and VS Code as a place these apps already appear. They say OpenAI recommends MCP apps as the way to build ChatGPT apps.

They point people to a repository they call X apps, under the Model Context Protocol organization, for the spec and SDK, and to a working group in the MCP committee that meets every three weeks with Anthropic, OpenAI, and other partners.

The architecture, in the words of the talk: a prompt, a tool call linked to a resource, a resource prefix, HTML, a host that supports MCP apps, and the MCP UI SDK as a React component or web component that takes the resource plus a callback and renders it in a sandbox. A click sends the event back through that callback. The model can then issue another tool call. A later slide calls the predefined UI a black-box iframe. A PostHog funnel is shown in Claude: text first, then a branded interactive widget, then a generated explanation the speaker says uses MCP apps, then a click that sends a prompt back to the model.

The second half describes an agentic web. Personal assistants compose small UI pieces from services such as Google Calendar, Amazon, and Booking, plus Shopify. The assistants named for that composition are "my cloud," ChatGPT, and OpenCloud, using MCP UI. They say the host, not the embedded app, controls the journey, and that MCP apps defines three levels: notify the chat, ask the chat to run a prompt, or release responsibility to the chat.

They say the spec is still moving. Reusable views are the ask from heavy apps such as Autodesk, so a view is not rebuilt every turn. View tools, which they compare with web MCP as a Google standard for agents acting in web views, let the host talk to the app, for example to fill a form. They say view tools are in the spec and will be released very soon. On a spectrum they place predefined MCP apps, declarative UI such as JSON render and A2UI, and fully generative UI. They say a guide from a few days earlier covers interoperability: a server can write A2UI for Gemini and wrap it as an MCP app for ChatGPT, and the reverse. They say the same codebase runs in Libra Chat, which they call open source, and in ChatGPT.

The user-count sentence is "someone said" that ChatGPT has 800 million weekly users, which they call about 10 percent of the world. From that they argue the web took about 13 years to reach a similar number, that recent growth passed 1 billion, and that this is about 170 times the Apple App Store's addressable market at launch. They close on write once, run everywhere.

## Corrections against the August packet

The August packet is a lead. These are the places it disagrees with the storage recording or with a page opened in this intake.

- Speaker names. The recording is heard as "Ido Sadan" and "I'm the Adi." The packet uses Ido Salomon and Liad Yosef. Those spellings match the catalog, the YouTube title, https://github.com/idosal, https://mcpui.dev/about, and https://www.liad.me.
- Who created MCP-UI. The packet summary says Liad created MCP-UI in May 2025. The packet organizations and technologies notes say the project is by Ido Salomon in collaboration with Liad Yosef. The storage recording splits the claim: the first speaker says he created MCPY, and the second speaker says he created MCPUI in May last year. The opened about and team pages say MCP-UI is a project by Ido Salomon, in collaboration with Liad Yosef. The AI Engineer speaker page says Salomon introduced MCP-UI in May 2025. This intake keeps the recording's wording separate from that page.
- MCPY, MCPUI, and Adam Craft. The packet collapses the precursor to MCP-UI and does not mention AgentCraft. The recording says MCPY, MCPUI, and Adam Craft. AgentCraft is the opened product at https://getagentcraft.com. MCPY has no separate official page.
- Strings that are not in the recording. The packet uses SEP-1865, `ui://`, `_meta.ui.resourceUri`, `postMessage`, and JSON-RPC. None of those appear in the storage transcript. The recording says a resource prefix, HTML, a sandbox, a callback, a React or web component, and later a black-box iframe.
- The 800 million line. The packet states 800 million weekly ChatGPT users, about 10 percent of the world, and 170 times the Apple App Store launch market as facts. The recording attributes the 800 million figure to "someone said," then continues into the 10 percent, 13-year, 1 billion, and 170-times comparisons. Those comparisons are not a measurement opened here.
- Dates the recording does not speak. The packet says the spec was finalized on 2026-01-26 and that an A2UI interoperability guide was published on 2026-06-17. The recording says the Anthropic and OpenAI partnership was a few months ago, and that an A2UI guide came out a few days before the talk. The speaker page links a January 2026 post. That date is not in the transcript.
- View tools. The packet calls reusable views and view tools upcoming and unreleased. The recording says reusable views are still being designed, and that view tools are already in the spec and will be released very soon.
- Spoken product names. "X apps" is the recording's name for the ext-apps repository. "Libra Chat" matches LibreChat. "11 Labs" matches ElevenLabs. "OpenCloud" is not settled. "Aura" is Ora on https://www.liad.me. "Cloud" in the demo is Claude.
- Adopters the packet summary drops. The recording names Slack, 11 Labs, Goose as the first MCPUI client, and a Block agentic commerce release. The packet summary's host list is Claude, VS Code, ChatGPT, Cursor, Copilot, and GitHub. The recording says "co-pilot" without the word GitHub in that clause.
- The lab. The packet summary does not mention the lab the second speaker says he co-founded.

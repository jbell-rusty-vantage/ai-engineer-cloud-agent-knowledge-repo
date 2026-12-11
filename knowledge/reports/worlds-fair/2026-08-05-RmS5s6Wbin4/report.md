# Gadgets — Kenton Varda, Cloudflare Workers

Catalog published date 2026-08-05 is the publication date for RmS5s6Wbin4 (c1, c2). Storage created_at 2026-08-15T03:59:11.142Z is not that date (c3). The YouTube description says the talk was recorded a month before launch and that Cloudflare OS was released on the day of the upload (c4). The recording itself says the release is not happening that day (c9). No earlier committed World's Fair bundle is this speaker or the Workers division. A Ben Hylak bundle cites Cloudflare Code Mode. This README uses that product name for a different system (c28).

## What the recording says

Speech-to-text renders the name as Kenton Varta. The YouTube title spells Kenton Varda (c5). He says he created Cloudflare Workers in 2017 when he joined Cloudflare, that he is still the lead engineer, and that Workers has millions of developers and serves trillions of requests per day (c5, c6). Those scale figures are his sentences. No captured Workers page was used to restate them as a published metric.

The one point, which he attributes to Swix, is that personal AI codegen breaks traditional cloud infrastructure (c7). Gadgets is the side project: one application instance per shared object, blueprints as code without data, and sharing implemented by the platform (c7). Colleague Philip, a Cloudflare product manager, built the slide builder. The recording gives Philip no surname, and it gives the CTO it calls Dne no surname (c9, c25).

He says the UI runs in a null-origin iframe with a content security policy, able only to postMessage the parent, over a captain-web RPC session to a durable object in a dynamic worker sandbox, and that both sides cannot reach the rest of the world (c8). He says there are no containers and no database, only durable objects, and that the demo is running locally on workerd (c8). He names Home Assistant and Spotify connectors and says the external-service design would take further talks (c8). He had promised to publish that day. He says that is not happening (c9).

## What the launch pages say

The August 5, 2026 Cloudflare post, bylined Phillip Jones and Dan Carter, says a new version of Cloudflare OS is open source that day, links https://os.cloudflare.app/ and `cloudflare/cloudflare-os`, and names `cloudflare/cloudflare-os-starter` (c10). Phillip Jones is not identified as the recording's Philip (c25). The same post says a May internal version reached every person at Cloudflare and that thousands use it daily (c11). "Thousands" is not defined on the page.

The post says each app's server is a Dynamic Worker instantiated as a Durable Object Facet with its own SQLite database, that the client calls the server with Cap'n Web, and that a blueprint copy includes code and not SQLite data (c12). It also says global outbound networking is disabled and that client code runs in a sandboxed frame (c13). It does not say null-origin, and it does not use the word iframe.

Kenton Varda's post the same day calls Cloudflare OS a Sandstorm remake on Workers and defines a Gadget as one sandboxed app instance, so the same agent that uses the gadget can modify its code (c22). The recording does not say Sandstorm.

## The current repository

The README at commit `88f6190d7a30b7e06013300e1eb26daa601db087` still calls a private slide-deck instance a gadget, says a missing feature is something you ask the agent to add, and says a blueprint is a copy of the code (c14, c26). The YouTube description is the page that names strikethrough, centering, and the SVG box (c26). The README's client rule is a sandboxed iframe, Cap'n Web over `postMessage()`, and a content security policy (c14). It does not say null-origin. Its server default is different from the recording and from the August 5 post: the Dynamic Worker may read public websites, and it may not write to them or touch private data (c14). The README row's commit subject is "Let gadgets, executeCode and gatekeepers fetch under one policy" (c14).

Local run is `pnpm run-local`, then http://localhost:8787, and that path is not the production deploy (c15). The section on deploying to your own server with workerd is marked coming soon (c15). The README calls the built-in agent a Code Mode agent and links a post this run did not open, so this report does not describe how Code Mode works (c28).

`workerd` at commit `2aa1d68a67cdb14174fb4217ededc95ac2cd1b20` is the open-source Workers runtime. Its quick start is a SQLite-backed Durable Object served with `npx workerd serve` (c16). The same README says workerd is not a hardened sandbox (c16). That sentence is about the runtime, not a retraction of the gadget iframe rule.

Cap'n Web's September 22, 2025 post says the library compresses to under 10 kB (c18). The README at `cf9c192b36bb9a09ce7bb7adb8919c74582c798c` says under 16 kB, lists `postMessage()` with HTTP and WebSocket, and installs with `npm i capnweb` (c17). Those are two pages, not one size. The MessagePort doc is a transport example, not the talk's iframe wiring (c19).

The Home Assistant and Spotify gatekeeper READMEs are the connectors he named and did not explain (c20, c21). Neither page is a basement deployment (c24). No captured page is an arXiv paper for this architecture (c23).

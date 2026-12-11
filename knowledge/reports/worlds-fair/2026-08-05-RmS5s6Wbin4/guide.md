# Guide — Gadgets and Cloudflare OS

Video RmS5s6Wbin4. Catalog published 2026-08-05. Storage created_at 2026-08-15T03:59:11.142Z is not a publication date (c1, c2, c3). The description says the recording is a month earlier than the launch note on that upload (c4). Status of this bundle stays draft.

No committed World's Fair bundle is Kenton Varda or Cloudflare Workers. Catalog rows for Lizzie Siegle, Rita Kozlov, Harshil Agrawal, Sunil Pai, and Matt Carey are other Cloudflare speakers and are not this division. The Ben Hylak bundle cites Cloudflare Code Mode. This README uses that name for the Cloudflare OS agent (c28). It is not the same talk.

## Prerequisites

- The spoken product name is Gadgets. Cloudflare OS is the name on the catalog, the upload description, and the August 5, 2026 post (c4, c10). The recording says the project is not published that day (c9).
- Cap'n Web is the protocol the recording renders as captain web. It is not Cap'n Proto (c17, c18).
- Philip, the product manager who built the slide builder, and the CTO rendered as Dne have no surnames on the captured pages (c25). Phillip Jones, a byline on the launch post, is not identified as that Philip.
- A Workers scale figure in the recording is the speaker's sentence (c6). It is not restated from a captured Workers marketing page.

## Entity

Kenton Varda is the speaker. The recording says Kenton Varta, lead engineer of Cloudflare Workers, started in 2017 when he joined Cloudflare (c5). The YouTube title is the spelling source used here. Workers is the division. Cloudflare is the employer. Gadgets, later announced as Cloudflare OS, is the product (c7, c10). Swix is the person credited with the one-point rule. No surname was settled (c7, c25).

## Industry

The recording's offer is a personal-app platform: one gadget instance per document, blueprints as exported code without data, and sharing owned by the platform so the app does not implement access control (c7). The August 5 post offers that platform as open source, with a core repository and an example deployment repository, and it points at https://os.cloudflare.app/ (c10). It also says a May internal version was already in daily use (c11). That count is the post's wording.

The current README says the repository is version 2, early access as of the August 2026 release, and that a large portion of Cloudflare's workforce uses it (c15). "A large portion" is not a measured adoption figure. The same README says the product can be deployed to a Cloudflare account at https://os.cloudflare.app/deploy and that a self-hosted workerd production path is still marked coming soon (c15).

Kenton Varda's August 5 post adds a lineage the recording does not: he calls the release a remake of Sandstorm on Workers, and he defines a Gadget as the same idea as a Sandstorm grain (c22).

## Technical research

### Platform

A gadget is a private instance of an application, for example one slide deck, sandboxed apart from other instances (c14). A blueprint is a copy of the code without that instance's data (c12, c14). The August 5 post says the server is loaded as a Dynamic Worker and instantiated as a Durable Object Facet, and that the facet has its own SQLite database (c12). The recording says there is no database, only durable objects (c8). Those sentences are both in the record. They are not the same sentence. `workerd`'s own quick start configures Durable Object storage as `sqlite` (c16).

Local trial of the product README is one command (c15). The runtime README is a separate quick start for workerd itself (c16).

### Security

Three captured texts describe outbound access, and they do not match.

- The recording says the iframe and the dynamic worker sandbox cannot talk to the rest of the world, so an XSS bug in the vibe-coded code has nowhere to leak (c8).
- The August 5 post says the Dynamic Worker has global outbound networking disabled, the client runs in a sandboxed frame, and neither reaches the Internet except through capabilities (c13). It does not say null-origin and it does not say iframe.
- The current README says the client is a sandboxed iframe that can only use a Cap'n Web session over `postMessage()`, blocked by content security policy and iframe sandbox settings (c14). It says the Dynamic Worker, by default, can read public websites and cannot write to them or touch private data (c14). The file row's commit subject is about letting gadgets fetch under one policy (c14).

Null-origin is the recording and the YouTube description (c8). It is not a sentence on the README or the August 5 post.

`workerd` says it is not a hardened sandbox and that possibly malicious code should run in a virtual machine or another sandbox (c16). That is the runtime README. It is a different claim from the gadget iframe rule. Do not treat the runtime warning as the gadget rule, and do not treat the gadget rule as a statement that workerd is a security product.

### Cap'n Web

The September 22, 2025 post by Kenton Varda and Steve Faulkner introduces Cap'n Web as an object-capability RPC with no schemas, JSON on the wire, and HTTP, WebSocket, and `postMessage()` transports (c18). It says the build compresses to under 10 kB. The repository README at `cf9c192b36bb9a09ce7bb7adb8919c74582c798c` repeats the transports and says under 16 kB (c17). Use the page you are reading. The MessagePort transport doc shows `newMessagePortRpcSession` between the two ends of a `MessageChannel` (c19). That is the library's browser transport. It is not a capture of the gadget parent's iframe wiring.

### Connectors

The recording names Home Assistant and Spotify and does not explain them (c8). The gatekeeper READMEs do. Home Assistant uses a long-lived access token and an instance URL, stored in the per-user Durable Object after `GET /api/` (c20). A Cloudflare-hosted deployment needs a publicly reachable instance. A self-hosted workerd deployment is described as accepting LAN URLs (c20). Spotify uses OAuth, rejects `localhost` as a redirect URI, and says playback control requires Spotify Premium (c21). Both sit behind an approval queue (c20, c21). Neither README is his basement deployment (c24).

### The agent and the slide app

The YouTube description says Claude added strikethrough, text centering, and a raw-SVG box to the slide app, then generated the SVG (c26). The README's general rule is the same shape without those three features: if the slide app lacks a feature, ask the agent to add it, because the instance is yours (c14, c26). The README also says the built-in agent is a Code Mode agent that writes code and runs it (c28). The linked Code Mode post was not captured. This guide does not explain that method.

## Setup

Cloudflare OS, from the README quick start, commit `88f6190d7a30b7e06013300e1eb26daa601db087` (c15, sn1):

```
pnpm run-local
```

Then open http://localhost:8787. The README says this uses wrangler and workerd and is not the production server path (c15).

workerd's own quick start, commit `2aa1d68a67cdb14174fb4217ededc95ac2cd1b20`, configures a Durable Object with SQLite storage (c16, sn2) and serves it with `npx workerd serve ./app/wrangler.json` (sn3).

Cap'n Web installs as `npm i capnweb` (c17, sn4). A WebSocket client on the README is `newWebSocketRpcSession` (sn5). The MessagePort example is sn6.

Spotify's local redirect and env names are on the gatekeeper README (c21, sn7). Home Assistant's TypeScript calls are on that package README (c20, sn8). The August 5 post's capability call is sn9. It is an illustration on the post, not a file in the repository.

## Configuration

The workerd sample sets `compatibility_date` to `2026-10-01` and `storage` to `sqlite` (c16, sn2). That date is the sample's compatibility date. It is not the talk's publication date and not a workerd release date established in this bundle.

Spotify's README says the redirect must be the loopback literal `127.0.0.1`, and that the Workshop should be opened on that host so the OAuth popup stays on one host (c21, sn7). The env values on the page are placeholders.

## Failure modes

- Copying the recording's "no database" into the August 5 architecture drops the SQLite sentence the post uses for the facet (c8, c12).
- Copying the recording's "cannot talk to the rest of the world" onto the current README overwrites a default that allows public reads (c8, c14).
- Treating workerd as the security boundary the talk describes ignores the runtime README's own warning (c16).
- `pnpm run-local` is a local trial. The self-hosted production section is still "COMING SOON" (c15).
- Spotify rejects `localhost` and returns 403 on player writes without Premium (c21).
- The September 2025 post and the current Cap'n Web README do not state the same compressed size (c17, c18).

## Course-platform notes

Prerequisites are c1 through c4 and the three outbound wordings in c8, c13, and c14. A discussion can ask which page a student is implementing: the recording, the August 5 post, or the README at `88f6190`. Another can ask why the workerd warning and the gadget iframe rule are different objects (c16). Philip and Dne stay unresolved (c25). The lab path that is actually on a captured page is sn1 plus sn7, with the Premium and localhost constraints from c21.

## Market-research notes

Actors are Kenton Varda, Cloudflare Workers, and the product named Gadgets in the recording and Cloudflare OS on the August 5 post (c5, c10). The offers on captured pages are the open-source core, the starter deployment repo named but not opened, hosted deploy at os.cloudflare.app, and gatekeeper packages for external services (c10, c15, c20, c21). Dates that must stay distinct are catalog publication 2026-08-05, the description's "a month prior" with no calendar day, Cap'n Web's post on 2025-09-22, the May internal rollout named on the August 5 post, and storage created_at 2026-08-15 (c3, c4, c11, c18). The X post's like count is on the capture and is not an adoption metric for the product (c22).

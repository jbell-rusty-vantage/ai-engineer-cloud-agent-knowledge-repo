# MCP Tasks (async) — Cornelia Davis, Temporal

Catalog published date 2026-08-02. Storage `created_at` 2026-08-15T03:59:46.982Z is not a publication date (`c1`). The question is what the recording, the November tasks page, the 2026-07-28 extension, and the purchase-order repository establish about World's Fair talk `s4r6nk5WsZw`.

The recording says the November tasks text was experimental and that a July redesign was still coming (`c3`). The YouTube upload is 2026-08-02, after the July 28 specification post (`c1`, `c17`). Her live demo stays on the earlier design (`c3`, `c4`).

Client authors, in her account, skipped tasks because `tasks/list` has no filter and `tasks/result` holds a connection open for human input (`c5`, `c6`). The 2025-11-25 page matches that shape: tasks are experimental, they MUST start in `working`, `tasks/list` takes a cursor and no filter field, and `tasks/result` MUST block until a terminal status (`c9`, `c10`).

The 2026-07-28 extension uses `tasks/get`, `tasks/update`, and `tasks/cancel`, drops `tasks/list`, and says clients SHOULD persist task IDs (`c11`, `c12`). The recording still says task result remains (`c15`). The YouTube description says the server pushes updates; the recording and `tasks/update` say the client sends the update (`c27`).

The purchase-order repository `temporal-community/durable-async-mcp` matches the demo and names her. Its README points the slides at the MCP Dev Summit, not at this video, so the identification stays provisional (`c19`, `c33`). FastMCP's current docs show the tasks extra. The official Python SDK index says that extension is not implemented (`c23`, `c26`). No paper and no named customer were found (`c29`, `c30`).

Status stays `draft`.

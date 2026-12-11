# Assertions

Video `s4r6nk5WsZw`. Retrieved 2026-12-11. Status stays draft.

## Asserted

Catalog published and the YouTube upload are 2026-08-02. Storage `created_at` is 2026-08-15 (`c1`). The recording says technologist at Temporal. The talk page says Principal Technologist (`c2`). She says November was experimental, July is coming, and the live demo stays on the earlier design (`c3`, `c4`).

The 2025-11-25 page says tasks are experimental, MUST start in `working`, paginates `tasks/list` with a cursor and no filter field, and MUST block on `tasks/result` (`c9`, `c10`). The 2026-07-28 extension says clients SHOULD persist task IDs and defines `tasks/get`, `tasks/update`, and `tasks/cancel` (`c11`). The changelog removes `tasks/list` and replaces `tasks/result` under SEP-2663 (`c12`). Angie Jones's May 27, 2026 post is the stateless-core article (`c16`).

`temporal-community/durable-async-mcp` at README commit `968ed09` describes `PurchaseOrderWorkflow` and `TaskTrackerWorkflow` and names Cornelia Davis. It does not name this video (`c19`). Temporal defines signals as asynchronous writes and resumes by replaying event history (`c20`, `c21`, `c22`). FastMCP's captured pages show `pip install "fastmcp[tasks]"`, `TasksExtension`, and `task=True`, and the PrefectHQ README says Prefect made FastMCP (`c23`, `c24`, `c25`).

## Provisional

The durable-async-mcp repository is the repo she holds up only because the demo shape and her GitHub user match. The README attributes the slides to the MCP Dev Summit NA 2026 (`c33`).

## Contested

SEP-1686 starts tasks at `submitted` and includes `unknown`. The 2025-11-25 page says tasks MUST begin in `working` (`c14`). The recording keeps task result in the newer design. SEP-2663 and the changelog replace it (`c15`). The YouTube description says the server pushes updates. The recording and `tasks/update` say the client sends the update (`c27`). The recording is heard as Agoric. The slide caption and the May post name the Agentic AI Foundation (`c28`).

## Insufficient

No arXiv paper (`c29`). No named customer (`c30`). The summit schedule page did not scrape, so March stays her wording and April 2 is not asserted (`c31`). The talk page's `gofastmcp.com/v2/clients/tasks` link and its `InvoiceState` mapping were not copied from an opened file (`c32`).

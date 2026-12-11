# MCP tasks, from the November text to a durable client

Cornelia Davis asks why agents are not implementing MCP tasks. The catalog published date is 2026-08-02. The YouTube page gives the same upload date and a length of 23:54 (`c1`). Storage `created_at` is 2026-08-15T03:59:46.982Z. That is not a publication date.

Two earlier clocks matter. She says the tasks specification came out in November and was experimental, and that a new one is coming in July (`c3`). The 2025-11-25 tasks page and the 2026-07-28 extension are those documents (`c9`, `c11`). Her wording at the microphone is still future tense for July, and she does not switch the live demo (`c3`). The upload date is after the July 28 post (`c1`, `c17`).

## Dates

| Clock | Date | Claim |
| --- | --- | --- |
| Catalog published and YouTube upload | 2026-08-02 | `c1` |
| Storage `created_at` | 2026-08-15 | `c1` |
| Experimental tasks page | 2025-11-25 | `c9` |
| Angie Jones post | 2026-05-27 | `c16` |
| Tasks extension and changelog | 2026-07-28 | `c11`, `c12` |
| durable-async-mcp README commit | 2026-06-30 | `c19` |
| FastMCP tree commit | 2026-11-01 | `c25` |

Speech time, the upload, and the specification dates are different. Do not treat the July 28 pages as words she spoke.

## Who

The recording says she is a technologist at Temporal (`c2`). The talk page calls her Principal Technologist. Neither the recording nor this guide settles Developer Advocate or a February 2025 start. Temporal is her company and the durable-execution system in the demo. She says the talk is not about Temporal (`c4`, `c7`).

The protocol project is the Model Context Protocol. She says it now lives at a foundation. The recording is heard as Agoric. The talk page's slide caption shows an Agentic AI Foundation article titled MCP Is Growing Up, and that post is on aaif.io (`c28`, `c16`). The Agentic AI Foundation is not Anthropic. Temporal is not the protocol project.

Angie Jones is the person she credits for the May post, responsible for developer experience (`c7`). The post's bio calls her VP of the Agentic AI Foundation (`c16`). She is not the speaker of this video. Earlier catalog talks by her are `ZD9-4fW2HhM` (2026-06-25) and `whue9_YquGA` (2026-06-28). This guide names them and does not repeat them.

Earlier Temporal talks by other people are Mason Egger `KJ9eZYTWS1Y` (2025-06-27), Preeti Somal `1izYWsokr9s` (2025-07-28), and Johann Schleier-Smith `qLqttdO33UM` (2025-11-24). None has a bundle here. Denys Linkov's Wisedocs talk `7vn4WpqNpck` uses Temporal as a coding task. That speaker is not Cornelia Davis and that company is not Temporal.

The same-day MCP Apps talk `-jY2T2PiJBE` is the other catalog row whose organization column is Model Context Protocol. Its division is MCP Apps, not tasks. She points at MCPUI two talks earlier as an example of an extension. She does not name those speakers (`c7`).

FastMCP is the library on the client splash screen (`c8`). PrefectHQ/fastmcp says Prefect made it (`c25`). Prefect is not Temporal. The recording does not say Prefect.

## What the November text requires

She walks a purchase order. Goods are received, then inventory and notifications run beside an invoice tool. That tool validates against an ERP, waits for approval, and reconciles again (`c4`). A task call returns a handle. She says a launched task cannot disappear across crashes and disconnects.

For the version she calls tasks version one, the lifecycle on the slide is working, input required, back to working, then complete, canceled, or fail (`c5`). `tools/call` stays, with metadata when the call is async. Task get, cancel, and list are request-response. Task result keeps a connection open so the server can elicit input (`c5`). Task list has no filter. She uses a million tasks as a scale story, not as a measurement (`c6`). The reference client, she says, answered multiple input-required tasks first-in-first-out, and her client works around that (`c8`).

The 2025-11-25 page says tasks are experimental, MUST begin in `working`, and shows `tasks/list` with an optional cursor and no filter field (`c9`). `tasks/result` MUST block until a terminal status when the task is `working` or `input_required` (`c10`). That is the page behind her version-one diagram.

SEP-1686 calls itself a historical record of that experimental feature and starts its machine at `submitted`, including `unknown` (`c14`). The 2025-11-25 page does not. Use the specification page for the lifecycle she describes. Do not treat SEP-1686's start state as the page she is summarizing.

## What the July pages change

She says the May post is the stateless-core announcement, that tasks become an extension, that task list goes away, and that the client sends an update the way a Temporal signal enters a workflow (`c7`). Task result, in her preview, stays and loses the long session. The lifecycle does not change. Clients should persist task IDs. She asks why that is not a must (`c7`).

Angie Jones's post is dated May 27, 2026. It says the protocol is becoming stateless and spells the removed method `tasks/lists`. It says the final specification was expected on July 28, 2026 (`c16`).

The 2026-07-28 changelog moves experimental tasks into `io.modelcontextprotocol/tasks`, replaces blocking `tasks/result` with `tasks/get` and `tasks/update`, removes `tasks/list`, and names SEP-2663 (`c12`). The extension specification says clients SHOULD persist task IDs (`c11`). The overview says to store them so polling can resume, and it does not include method schemas (`c18`). SHOULD on the specification page is the normative line. Her wish for MUST is her judgment (`c7`).

The same changelog item that introduces `subscriptions/listen` lists tools, prompts, and resources list changes and does not name task IDs there (`c12`). The tasks extension specification does: `subscriptions/listen` can carry a list of task IDs (`c13`). Her notifications idea, one endpoint that says which task changed, is work she says she has not taken far (`c8`). Do not equate that sentence with a finished mapping onto either page.

SEP-2663 calls experimental `tasks/result` a blocking trap. The changelog says it is replaced. The recording says it stays (`c15`). The shipped text and the preview she spoke are not the same design. The YouTube description goes further and says the server pushes updates (`c27`). `tasks/update` is the client sending `inputResponses` (`c11`). The description is the page that reverses the direction.

## Durable execution

This direction needs a strategy, a framework, and the tools, for her demo rather than for a named company's agent program.

Strategy. Once list is gone, the client has to keep the task ID (`c11`). In the demo, the client is a task-tracker workflow, one per task, and approval is a signal (`c4`, `c7`). The README of `temporal-community/durable-async-mcp` at `968ed09b761c4d9437d0225b292c332e2515dbbf` says a parent `PurchaseOrderWorkflow` runs `process_invoice` as a child `TaskTrackerWorkflow` while inventory, notifications, and PO close run together, and that the UI talks only through Temporal signals and queries (`c19`). That is the strategy the repository states. She also says a submission survived servers that were not started, and that a mid-flight kill would have continued. She does not perform the kill (`c4`).

Framework. Temporal says a signal is an asynchronous write into a running workflow, and the caller cannot await a response (`c20`). Resume does not restore a memory snapshot. The worker starts the workflow code from the beginning and replays event history. An example history includes Received Signal Z. Activities are not run again during replay (`c21`). After a worker crash, replay returns to the state just before the crash and continues (`c22`). Her employer is Temporal. These pages are the framework definition, not a claim that this talk is a Temporal product talk.

Tools. FastMCP is what she names on the splash screen, with server-side support and some client-side support already, plus a client she wrote because she says the client side was unimplemented (`c8`). Both remarks are in the recording. The current server doc, which says the feature is new in version 4.0.0, installs with `pip install "fastmcp[tasks]"`, registers `TasksExtension`, and sets `task=True` (`c23`, `sn1`, `sn2`). The capability is negotiated on `2026-07-28` connections. The client page is opt-in: import `fastmcp_tasks`, then `call_tool` (`c24`, `sn3`). Status values on that page include `input_required`. Prefect made FastMCP. Docket, on the server page, was originally built by Prefect (`c25`). The tree commit `a3a30d651ec6a016a52cd7a3bf22c46d0e59394a` is dated 2026-11-01 and its message mentions a v4.1.5 changelog. The snippets are the docs pages, not that commit's file bytes.

The README comment pins `mcp==2.0.0a2`. The Context7 index for the official Python SDK says experimental tasks support was removed and the tasks extension is not implemented (`c26`). FastMCP's extra and that SDK index are different packages. Do not install one and cite the other.

The repository match is provisional (`c33`). The README links slides for the MCP Dev Summit NA 2026 and does not name this video. She says she will show a git repo in this session and does not say the URL (`c4`). `temporalio/edu-ai-workshop-mcp`, `temporal-community/durable-mcp`, and `cdavisafc/cloudnativepatterns` are not this purchase-order tracker.

No arXiv paper turned up (`c29`). No customer is named (`c30`). Her summit talk is the one she places in March (`c31`). The schedule URL did not return a page, so this guide does not assert April 2. The talk page links `gofastmcp.com/v2/clients/tasks` and prints an `InvoiceState` mapping. That URL was not opened, and the mapping is not a file in the captured repository (`c32`). It is not a snippet here.

## Setup

Prerequisites are the dates above and a Python environment that can install the FastMCP extra. The official MCP Python SDK index is not the tasks runtime (`c26`).

`sn1` and `sn2` are the server page's install and the `TasksExtension` example (`c23`). `sn3` is the client page's opt-in import (`c24`). `runnable` is true because those bodies were copied from those pages. They are not the purchase-order workflow. They are the framework she names as the place she wants the simpler implementation to land (`c8`). The docs page's "new in version 4.0.0" is the version string on that page. It is not a claim that commit `a3a30d65` is the 4.0.0 tag.

## Failure modes

Losing the task ID after `tasks/list` is removed leaves no protocol lookup (`c11`, `c6`). Treating the YouTube description's "server pushing updates" as `tasks/update` reverses the client (`c27`). Reading SEP-1686's `submitted` state as the 2025-11-25 rule contradicts that page (`c14`). Calling the official Python SDK the tasks implementation contradicts the index that says the extension is not implemented (`c26`). Hearing Agoric as a separate foundation is not what the slide caption or aaif.io says (`c28`).

## Course-platform notes

Keep three texts apart: what she says (`c3`, `c7`), the 2025-11-25 page (`c9`, `c10`), and the 2026-07-28 extension (`c11`, `c12`). A lab can install `sn1` and compare `task=True` with the recording's statement that she still wrote her own client (`c8`, `c23`). Discussion: why SHOULD persist is not MUST, and why the recording keeps task result (`c7`, `c15`).

## Market-research notes

Actors are Cornelia Davis at Temporal, Angie Jones at the Agentic AI Foundation, Prefect as FastMCP's maintainer, and the Model Context Protocol project (`c2`, `c16`, `c25`). The offers are the tasks extension, the FastMCP extra, and the community demo repository (`c12`, `c23`, `c19`). There is no named customer and no adoption count in the captured pages (`c30`). The catalog organization column is Model Context Protocol. Her employer is Temporal. Those are not the same organization.

## Open

The git URL she shows is not spoken (`c33`). The summit date beyond her word "March" is not captured (`c31`). The notifications design she sketches is not fully specified by one page (`c8`, `c12`, `c13`). The Python SDK index and FastMCP disagree on whether a tasks runtime ships (`c26`).

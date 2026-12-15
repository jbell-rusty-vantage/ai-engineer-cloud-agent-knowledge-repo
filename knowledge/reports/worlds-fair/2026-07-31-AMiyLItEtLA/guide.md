# Guide: fighting slop with slop

Video `AMiyLItEtLA`. Catalog published 2026-07-31. Status draft. This guide cites claim ids. It does not treat the August packet as evidence.

There is no earlier Boundary or Vaibhav Gupta bundle to point at. The same-day Taste Labs talk `lCBf9slCanI` is a different speaker and a different company.

## Prerequisites

- Keep catalog `published_on` 2026-07-31 apart from storage `created_at` 2026-08-16T22:59:10.984Z (c1, c2).
- The recording says Vaibhav and Bemo. The speaker page says Vaibhav Gupta, CEO, Boundary, and lists this video (c4, c5, c6). Do not teach the surname or the CEO title as words he said.
- `BoundaryML/baml` commit `7d83ec9d3a25fd4d56210e3df148bf6fe3fc174f` is 2026-12-14, after the talk (c17).
- `README.md` and `README.v0.md` describe different products (c17, c18). The install snippets below are the pages retrieved on 2026-12-15, not a reconstruction of the July demo.

## Entity

Vaibhav is the only name the recording speaks for the presenter (c5). The watch page, the talk page, and the speaker page attach Vaibhav Gupta and Boundary to this video id (c3, c4). The org page adds a 2023 founding and Aaron Villalpando as CTO (c27). The speaker biography adds earlier employers and a Winter 2023 batch (c28). Those sentences stay on those pages.

BAML, on the root README, is "Basically A Made-up Language" and "the programming language for agents" (c17). The recording uses BAML for the programs agents generate and for the language they started building, and it uses ML for the cross-language calculate example (c12, c16). Bemo is only the closing line (c6, c7).

## Industry

Boundary, on the org page, builds BAML and offers Boundary Web Services, with observability in early access (c27). The homepage says BAML is free and open source and can run locally without an account, and that traces go to Boundary Cloud or to local SQLite (c21). The root README says the company is in Seattle and is hiring Rust engineers (c17). Logo names on the homepage were not in the recording, and this guide does not turn them into customers of the talk. The partial C compiler is a sentence in the recording, not a public case study (c14, c15).

## Technical research

### Coding agents

The practice layer in the recording is three refusals: no code review, parallel work, and no standard model (c8). The stable file is `architecture.md`, not Claude.md, and it holds compiler layers (c9). Design docs are the part that must be read. The tool he describes versions Markdown, comments, and notifies Slack (c10). A dependency-graph check is how he says leaky packages become visible, and he says the architecture has held for three or four months (c11).

The detection layer is agents that write BAML programs and other agents that read Claude transcripts, counting tool calls and errors, with humans separating hallucinations from real issues (c12). That is the talk's comparison method. It is not a published benchmark. No paper was opened (c30). No repository for that harness was opened (c15).

The eight-person sentence is a counterfactual (c13). Do not teach it as the team's size.

### Platform

The current language README says there is no `any`, errors are typed, and functions can be called from TypeScript, Python, Go, C#, and Java (c17). The recording's bridge list is Python, TypeScript, Rust, Go, Ruby, and Java, and in that stretch the language name spoken is ML (c16). The quickstart target list adds Rust, C++, and Swift and does not print Ruby (c19). The org page says eight languages, including Swift (c27). Teach the list that belongs to the page you are looking at.

`README.v0.md` is the prompting language: prompts as functions, and only the prompts need to be in BAML (c18). Context7's indexed docs for `/boundaryml/baml` at version 0.218.1 follow that CLI: `cargo install baml-cli` and `baml-cli init` (c24). The changelog date 2026-10-27 is on the v0 line (c26).

### Observability

The recording's trace claim is effectively zero performance cost, on every file, so an agent can see time spent (c22). The homepage's claim is different: the runtime records the program, ships it to Boundary Cloud or SQLite, and states 32 ns and 4.6× less storage (c21, c23). Those numbers are the vendor page. They are not in the recording. The homepage's `baml check` sample is `error[E0062]` for a non-exhaustive match, `error[E0007]` for a missing member spelled `priorty`, and `error[E0001]` for string versus int (c32). The recording's demo is divide throwing division by zero, with calculate inferred to throw it, and a sentinel return that the compiler then treats as handled. That demo text is not the homepage sample.

## Setup

Use one page. Do not mix these blocks.

Get-started, retrieved 2026-12-15, says the guides use Canary (c20). Snippet sn1 installs the launcher. Snippet sn2 selects Canary. Snippet sn4 creates the project the get-started page names.

The quickstart's own sequence is sn5: `baml init`, then `baml agent install`, then `baml run main` (c19). That is not `baml new`.

The v0 Rust CLI README, at the December commit, is sn6. It says the crates.io install applies when the crate is published, and the binary name is `baml-cli`, not `baml` (c24).

## Configuration

Get-started says `baml new` writes `baml.toml` and `baml_src/main.baml` (c20). The quickstart says namespaces follow folders, so an agent can look around with `ls`, and `baml agent install` installs a skill that reads with `baml describe`, runs with `baml run`, and tests with `baml test` (c19). Editor install is optional on both pages. Get-started prints `baml ide install --code` and `baml ide install --cursor`. The root README prints `baml ide install --code` after `baml init` (c17, c20).

`baml generate add <target>` is the quickstart's bridge command. Targets it prints include `python/pydantic2`, `typescript/node`, `go`, `rust`, `java`, `csharp`, `cpp`, and `swift` (c19).

## Code

Snippet sn3 is the get-started function, copied from that page. Snippet sn4 runs it and expects 42 (c20). The homepage's displayed run, not a repository file, is `baml run apply_discount -- --total 8000 --coupon SAVE20` (c32). The recording's `add` with parameters A and B was a slide. It was not copied from a file.

## Failure modes

- Teaching `cargo install baml-cli` as the current Canary setup. That command is the v0 CLI README and the Context7 excerpt (c24). The Canary get-started page says `brew install baml` and `baml toolchain use canary` (c20).
- Treating `README.v0.md` and `README.md` as one language (c17, c18).
- Treating the v0 Rust CLI README's "MIT License" line as the repository license. The root `LICENSE` file is Apache 2.0, and the README's relative link does not land on that file (c25).
- Equating the homepage's 32 ns figure with the recording's "effectively zero" (c22, c23).
- Equating spoken Bemo, spoken ML, and printed BAML (c6, c7, c16).
- Using the August packet's eight-person team, under-two-year build, star count, or funding. The recording's eight-people sentence is the counterfactual in c13.

## Course-platform notes

A discussion can ask which command sequence is on the get-started page and which is on the quickstart, and why a December commit cannot be the July demo (c17, c19, c20). A lab can run sn1 through sn4 on a machine that already has Homebrew, then open `languages/rust/baml-cli/README.md` at commit `7d83ec9d3a25fd4d56210e3df148bf6fe3fc174f` and mark which lines are the v0 CLI (c24). The learning objective is to separate a spoken practice from a current doc, and a prompting-language README from the programming-language README (c8, c18).

## Market-research notes

The actors the pages name are Vaibhav Gupta, CEO, Boundary, and Aaron Villalpando, CTO (c4, c27). The offers the current pages name are the BAML toolchain, Boundary Cloud or local SQLite traces, and the v0 prompting language still in the same repository (c18, c21). The recording does not state a price, a customer, or a headcount (c13, c15). Seattle is the README (c17). The biography's Winter 2023 batch is the speaker page, not the talk (c28).

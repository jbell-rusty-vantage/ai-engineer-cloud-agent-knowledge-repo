# fighting slop with slop — Vaibhav Gupta, Boundary

Draft report for World's Fair video `AMiyLItEtLA`. Catalog `published_on` is 2026-07-31. Storage `created_at` for `ai-engineer-transcripts/ai-dot-engineer/AMiyLItEtLA.txt` is 2026-08-16T22:59:10.984Z. That storage time is not a publication date (c1, c2).

## What the recording says, and who the pages name

The recording says "My name is Vaibhav" and closes "I'm Vaibhav, and I work on Bemo." It does not say Gupta, Boundary, or CEO (c5, c6). The watch page title is the catalog title. Its visible upload line says 2026-07-31. The description uses Vaibhav Gupta and Boundary for this video, and it prints the talk URL (c3). The page metadata `datePublished` is 2026-07-30T18:11:30-07:00, which is the same instant as 2026-07-31 01:11:30Z. The catalog date stays 2026-07-31 (c3).

The talk page links the speaker page and the Boundary org page. The speaker page says Conference affiliation: CEO · Boundary · 2026 and lists this video (c4). The executive role is that page. The recording does not say it. The org page says Boundary was founded in 2023 and names co-founders Vaibhav Gupta, CEO, and Aaron Villalpando, CTO (c27). The speaker-page biography adds Microsoft HoloLens, Google, D. E. Shaw, Y Combinator Winter 2023, and BAML beginning in August 2023 (c28). None of that biography is in the recording. The recording's YC sentence is the audience reaction he attributes to the room, and he answers that he is a millennial (c28).

No earlier catalog row, ledger line, or `agent-research-bundles` folder is this speaker and this company. The speaker page and the org page each list one talk, this one.

Bemo stays unresolved. No opened page equates that closing word with BAML (c7).

## Practices the recording describes

He defines slop as any code you do not read. The practices he names are no code reviews, every engineer working in parallel, and no standard AI tool (c8). Some people want Claude, some want Codex, some want whatever they just found. The invariant he describes is a small `architecture.md`, used instead of Claude.md, limited to compiler layers that will not change for months or years, plus an instruction that the agent talk to at least one other person (c9).

The design rule he states is that code can be slop and writing cannot. The design-doc tool is a replacement for Notion and GitHub for that job, with versioning and comments, backed by Markdown and CLI scripts. A Slack integration notifies a channel. The last rule is that shipping a design doc requires people to read it (c10). A separate tool visualizes the dependency graph and checks invariants. He says the architecture has not changed in the last three or four months (c11).

Agents constantly create BAML programs, spin something up from scratch, and read the Claude transcript for tools and for calls that took three steps instead of one. Humans sort real issues, hallucinations, and taste. Language features are compared by fewer tool calls, fewer errors, and a correct outcome (c12). The eight-people and less-than-two-years sentence is a counterfactual about what building a programming language would have taken, followed by tens of thousands of man-hours and a still-broken system, then millions of tokens today (c13). It is not a stated headcount. Just yesterday, he says, one engineer built a partial C compiler purely in BAML (c14). No public write-up of that compiler, or of the design-doc tool, the Slack bot, or the dependency-graph checker, was opened (c15).

The talk page's slide caption says a mock Slop Tzu quote. The recording says Slop Sue. Those spellings were not merged (c29).

## Two READMEs, and install commands that do not match

`BoundaryML/baml` at commit `7d83ec9d3a25fd4d56210e3df148bf6fe3fc174f` is dated 2026-12-14, after the talk (c17). `README.md` titles the project "BAML: Basically A Made-up Language" and "the programming language for agents." It says types persist at runtime, there is no `any`, errors are typed and statically analyzed, and a BAML function can be called from TypeScript, Python, Go, C#, Java, and others. It says HQ in Seattle. It does not name Vaibhav, and it does not list Ruby (c17). The recording's cross-language stretch says ML, not BAML, and it lists Python, TypeScript, Rust, Go, Ruby, and Java (c16). The watch-page description says BAML across Python, TypeScript, or Rust (c31).

`README.v0.md` in the same commit is a different product sentence: BAML v0 is a prompting language, and you do not need to write the whole app in it, only the prompts (c18). The changelog entry 0.226.3 is dated 2026-10-27, and the 0.226.2 note calls that line a BAML v0 release (c26). Both dates are after 2026-07-31.

The current quickstart, retrieved 2026-12-15, prints `brew install baml`, `baml init`, `baml agent install`, `baml run main`, and `baml describe`. Its bridge targets include Python, TypeScript, Go, Rust, Java, C#, C++, and Swift. Ruby is not in that list (c19). The current get-started page prints different commands: `baml new my-project`, `baml toolchain use canary`, and `baml run return_number -- --value 42` (c20). Context7 library `/boundaryml/baml`, version 0.218.1, returns `cargo install baml-cli` and `baml-cli init`. The file it cites, `languages/rust/baml-cli/README.md` at the same commit, is titled "BAML v0 — Rust CLI" and says `cargo install baml-cli` when the crate is published (c24).

The root `LICENSE` file at that commit begins "Apache License Version 2.0". The Rust CLI README says "MIT License" and links to `../../LICENSE`, which from that directory is `languages/LICENSE`. That path is not in the commit (c25).

## Traces

The recording says an execution trace can be effectively zero cost, and that every file can carry a tracing system Claude can navigate (c22). The homepage retrieved the same day calls BAML hyper-observable. It says the runtime records the program and sends it to Boundary Cloud, or stores it locally in SQLite, with no SDK to install (c21). It also states 32 ns to observe a function and 4.6× less storage for agent traces (c23). The recording does not say those figures. The homepage shows `baml check` failing with `error[E0062]`, `error[E0007]`, and `error[E0001]`, including the spelling `priorty`, and it shows `baml run apply_discount` (c32). That is not the recording's division-by-zero demonstration.

No opened page gave an arXiv id (c30).

## Open questions

- The spoken word Bemo has no page.
- Slop Sue and the slide caption Slop Tzu were not settled as one person.
- The internal design-doc tool, Slack bot, dependency checker, transcript inspector, and partial C compiler have no public repository on the pages opened here.
- Ruby is in the recording and not in the quickstart target list. Swift and C# are on the current pages and not in the recording's language list.
- The December README and the December docs are not the July talk.

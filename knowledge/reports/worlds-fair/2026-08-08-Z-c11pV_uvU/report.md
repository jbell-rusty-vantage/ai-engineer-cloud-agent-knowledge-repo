# Anthropic's CCA exam as a field guide — Frank Coyle

Frank Coyle says he has taught computer science for more than 30 years and now teaches at Berkeley, and he uses Anthropic's Claude Certified Architect exam as a syllabus for agentic work [c1] [c2]. The catalog Published date is 2026-08-08. Storage `created_at` 2026-08-14T03:00:22.147Z is not a publication date. The catalog organization column is Anthropic. The subject he teaches is the exam and Claude Code. Anthropic Applied AI, the division in the later bundle `K0X9QDRkIdg`, is a different talk.

His earlier catalog talk, Why Agentic Systems Need Ontologies (`Sir59K8ZDPU`, published 2026-07-23), is the same speaker and the same university. It has no committed bundle. Parth Asawa's continual-learning talk (`iqloyWCGYQQ`) is Sky Computing Lab, a different Berkeley lab. Gagan Bhat and Isabella Kai He's agentic-surfaces bundle (`K0X9QDRkIdg`) is Anthropic Applied AI, a different division. Boris Cherny's Claude Code talks (`Lue8K2jqfKk`, `OKs6EO_klBg`) already cover the product's evolution. This guide does not repeat them. It checks the exam guide and the current Claude Code and Messages API docs against what this recording says.

## What he teaches

He says the exam was released in March, is timed and proctored, costs $99 for an individual, and can be taken once every six months. He states two domain weights: agentic architecture 27 percent and Claude Code configuration 20 percent. He also names prompt engineering, tool design with the Model Context Protocol, and context management. The recording says "contact management" once. The rest of the talk is context [c3].

The Foundations exam guide, version 1.0, effective July 2026, exam code CCAR-F, is the written policy captured on 2026-12-04. It lists a $125 USD fee, 60 items, 120 minutes, a passing scaled score of 720, and a credential valid for 12 months. Retakes wait 14 days, then 30, then 90, and a candidate may sit up to four times in a rolling twelve-month period. Pearson VUE is named in that guide. He does not say Pearson, $125, or those waiting periods. The fee and the retake interval are contested between the recording and this guide [c4] [c5].

The guide's domain weights are agentic architecture and orchestration 27 percent, tool design and MCP integration 18 percent, Claude Code configuration and workflows 20 percent, prompt engineering and structured output 20 percent, and context management and reliability 15 percent. The 27 and 20 percent figures match what he states. He does not state 18, 20, or 15 for the other three domains [c6].

The guide draws 4 scenarios at random from 6: customer-support resolution, code generation with Claude Code, a multi-agent research system, developer productivity, Claude Code in continuous integration, and structured data extraction. It says those scenarios are drawn from actual customer use cases and does not name a customer. He walks the first five and does not deliver structured data extraction before the session ends [c7] [c8] [c9].

## The loop

His engineering claim is that the model does not execute tools. A loop calls the model, reads the stop reason, runs the tool his code extracted parameters for, and continues. A stop reason can also mean the reply was cut off because tokens ran out [c10].

The Messages API doc states the same contract for client tools. The application loops while `stop_reason` is `tool_use` and exits on `end_turn`, `max_tokens`, `stop_sequence`, or `refusal`. The model emits a request. The application runs the tool [c11]. The Academy lesson shows that loop in Python with `anthropic.Anthropic()` and `client.messages.create`, using model `claude-sonnet-5`, and tells the reader not to retry a `max_tokens` stop [c12].

He frames the loop with Böhm and Jacopini in 1966: sequence, a conditional, and a loop are enough for Turing-complete computation. The ACM landing page for DOI 10.1145/355592.365646 identifies *Flow diagrams, Turing machines and languages with only two formation rules*, Corrado Böhm and Giuseppe Jacopini, Communications of the ACM, volume 9, issue 5, pages 366–371, published 1966-05-01. That page does not include the proof. No arXiv id was found. The Wikipedia page for the structured program theorem states the popular form: sequence, selection, and iteration. That page is a secondary account, not the paper [c13] [c14] [c15].

## Claude Code configuration and context

He says Anthropic recommends three levels of Claude markdown: the top of the project, the project folder, and directories. The memory doc captured the same day lists managed policy, user `~/.claude/CLAUDE.md`, project `./CLAUDE.md` or `./.claude/CLAUDE.md`, and `CLAUDE.local.md`. Ancestors load at launch. Subdirectory files load on demand. That is not a fixed three-level rule. His three-level sentence and the doc disagree [c16] [c17].

For continuous integration he says interactive permission prompts should not stay on. The headless doc says `-p` runs non-interactively and `--permission-mode dontAsk` denies calls that would otherwise prompt, which it describes as useful for locked-down CI. The best-practices page shows a script that combines `--bare -p` with `--permission-mode dontAsk` [c18] [c19].

He says a batch costs 50 percent fewer tokens and returns in at least 24 hours. The Message Batches doc says usage is charged at 50 percent of standard API prices, most batches finish in less than an hour, and results are available when the batch completes or after 24 hours, whichever comes first. The "at least 24 hours" floor is his wording. The doc's window is an upper bound [c20] [c21].

On context, he tells students to give a critic only the claim and the evidence, to keep subtask output out of the parent thread, and to compact above 150,000 tokens. He says he does not know how compaction is implemented. A non-fork subagent, in the Claude Code docs, starts in its own context and returns a summary. A conversation fork inherits the parent conversation, which is a different mechanism from the isolation he describes. The Messages API `compact_20260112` edit defaults to a trigger of 150,000 input tokens, with a minimum of 50,000. Claude Code's idle-compaction example uses 150,000 as a lowered threshold. The default it states for a 200K window is to auto-compact before 200,000 tokens. His number matches the API default, not the Claude Code default he would be changing [c22] [c23] [c24] [c25].

He mentions a handout, online page 32, by someone he calls Sam Bagwell, whose company extends a base class for custom context compression. He says he does not know Sam. Search returned other people with that name and no compression product. That identity stays unresolved [c26].

## What was not found

No page named a customer who deployed the six exam scenarios. The guide's "actual customer use cases" sentence does not identify an operator [c9]. CircleCI's case study is a different artifact: principal engineer Michael Webster says Chunk was built with the Claude Agent SDK, and Claude generates a fix that CircleCI pipelines validate. It does not document CLAUDE.md levels, `dontAsk`, or the exam [c27].

`anthropics/claude-code` at commit `9daa0338746179e23e82fb698b5a0518809759a7` is the official repository. The README says npm installation is deprecated and shows `curl -fsSL https://claude.ai/install.sh | bash` as the macOS and Linux method. It does not name a source file that implements compaction. No arXiv paper was cited by the compaction docs as the method [c28] [c29] [c30].

Agent orchestration, for this direction, splits three ways. The strategy is the CCAR-F exam guide from Anthropic's certification program. The framework is the Messages API stop-reason loop [c11]. The exam guide tells candidates to build the support, research, and developer-productivity scenarios with the Claude Agent SDK [c32]. The tools are client-executed tool calls and the Claude Code CLI [c28]. MCP is an exam domain. This recording does not teach the protocol [c7] [c31].

# Reinforcement learning without a deterministic checker

Will Brown's World's Fair talk `AQv3qRCG6Gw` is about manufacturing a training signal when a task has no exact checker. Catalog published date is 2026-07-31. The transcript object's storage time, 2026-08-16T22:58:45.017Z, is not that date. Status of this bundle stays draft.

The recording says Will Brown leads applied research at Primordial AI (c1). The talk page prints Will Brown and Prime Intellect (c2). Primordial, Primary, and Prime and Elect are speech-to-text. They are not rewritten inside recording claims.

Earlier catalog talks by this name at Prime Intellect are `PbHm2qKnu10` (2025-07-07), `_IzZWeuTx7I` (2025-12-09), and `V-EDrhIhHzQ` (2026-07-13). None of those has a bundle. Catalog row `JIsgyk0Paic` (2025-03-07) is Will Brown at Morgan Stanley. Morgan Stanley is not Prime Intellect. The later panel `FWMJQDH3iK0` (2026-08-07) is Vincent Weisser at Prime Intellect, bundle `knowledge/reports/worlds-fair/2026-08-07-FWMJQDH3iK0`. Will Brown is not Vincent Weisser. That bundle already covers the panel, Ramp, and the same two repositories. This guide does not repeat Ramp.

## Prerequisites

- Keep the recording, the talk page, and later READMEs apart (c1, c2, c4, c5).
- A policy-gradient update needs a reward and a baseline. The recording names GRPO, reinforce, and SISPO (c4). The talk page names GRPO, REINFORCE, and CISPO (c5).
- Prompt optimization in the recording is "Jeph I" (c26). The talk page says GEPA and links arXiv 2507.19457 (c5, c25).

## Setup

Prime Intellect's framework on the current README is `PrimeIntellect-ai/prime-rl`. It describes async RL with FSDP2 and vLLM and says the design scales to 1000+ GPUs (c7). Quick Setup is only the published install script (c8). The reverse-text command is validation step 5, and the README says that check needs 2 GPUs (c32).

```bash
uv run rl @ dev/examples/reverse-text/rl.toml
```

The verifiers README at `9faadc87da00e7b530b6dfa21c34f9bbd8d66839` installs the CLI and the library (c10). Context7 library `/primeintellect-ai/verifiers` quotes the same `uv tool install prime` block from main. A Context7 search did not return a library id named prime-rl (c11).

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
uv tool install prime
uv add verifiers && prime lab setup --skip-install
```

The 10 February 2026 Lab post is the strategy page: Environments Hub plus hosted training and hosted evaluations, and `prime lab setup` prepares a workspace (c12). GEPA's README install line is `pip install gepa` (c25).

## Configuration

Hosted training declares each environment as an `[[orchestrator.train.source]]` table. Verifiers v1 splits a taskset from a harness (c13). The reverse-text file at commit `8718eba82fad2d2d11928edccf046715048c089f` sets both ids (c9).

```toml
[[orchestrator.train.source]]
name = "reverse-text"
env.taskset.id = "reverse-text"
env.agent.harness.id = "null"
env.agent.runtime.type = "subprocess"
```

The scout path `examples/basic/reverse-text/rl.toml` returned 404. The path above is the one the README names (c31).

## Code

General Agent's published local eval command is on the 18 May 2026 post (c14).

```bash
prime eval run general-agent-solver-local -a '{"task": "day_spa"}' -m openai/gpt-5-mini
```

ECHO's method, in section 3.1 of the HTML, adds length-normalized cross-entropy on a subset of observation tokens to GRPO's loss on action tokens (c20). The code repository the README identifies is `microsoft/echo-rl`. That page does not print its own commit. It does print SkyRL checkout `43aab09782953cc7cfc93bda52b1635d717ce446` (c21).

## Failure modes

- Equating the recording's SISPO with the talk page's CISPO, or with MiniMax-M1's definition, without saying which page you read (c4, c5, c28).
- Quoting the talk-page caption "BFCL rose from 19 to 52" as the blog's figure. The blog says 18.9% to 52.3% and 0.6% to 12.1% (c15, c17).
- Treating the ECHO abstract's TerminalBench-2.0 pass@1 numbers as something the recording said (c19, c22).
- Using the 14 September 2026 PaW revision as the text he could have shown on a July catalog date. Submission is 1 June 2026. The captured abstract is the revised page (c24).
- Citing `examples/basic/reverse-text/rl.toml` (c31).

## Entity

Will Brown is the speaker on the recording and on the talk page (c1, c2). Prime Intellect is the company on the talk page and the catalog organization column. It is not NVIDIA, not Morgan Stanley, and not a division of either. The recording's role is applied-research lead. The pages used here do not give him a chief-executive title.

## Industry

Lab, launched in the 10 February 2026 post, is the hosted product that ties environments to training and evaluation (c12). General Agent is a synthetic tool-use environment on the Environments Hub, not a named customer (c14, c30). The recording says the team works with startups and does not name one. No shortlisted page names a customer deployment for this talk (c29). The Ramp case study stays in the later panel bundle.

## Technical research

The recording's loop is an agent in an environment, a reward, an advantage over a baseline, and a policy-gradient update (c3, c4). GRPO's name expansion is in the DeepSeekMath abstract. The recording does not say DeepSeekMath (c27).

Signal without a deterministic checker, as the recording frames it, uses grounding, judges, working backwards from a known end state, and simulators. The pages that carry a method are the ones below.

General Agent formulates task creation as a synthesizer and a solver. A tier is kept when the solver's pass rate sits in a target band (c14). The SFT experiment uses 4,417 conversations from GLM-5.1 and evaluates BFCL and a subset of MCP-Atlas (c15). A separate RL run on `Qwen/Qwen3-30B-A3B-Instruct` reports reward and turn counts (c16). The recording reports uplift and does not name those benchmarks (c18).

ECHO, submitted 23 May 2026, trains the same policy to predict environment observation tokens (c19, c20). The recording describes that idea and does not state the benchmark (c22). Prime Intellect's 10 June 2026 post says the company ran its own early world-modeling RL on `forth-lang` and `deepdive`, using a constant positive advantage on the supervised tokens (c23). PaW is a separate paper the post cites (c24).

## Course-platform notes

Use c4, c5, c14, c15, c17, c19, and c22. Have students write the recording sentence and the page sentence in two columns before they quote a percentage. Point at the three earlier Will Brown catalog talks instead of re-teaching Prime Intellect from scratch. The later panel is Vincent Weisser's session.

## Market-research notes

Actors safe to name are Will Brown and Prime Intellect (c2). Offers on the opened pages are prime-rl, verifiers, Lab, the General Agent environment, and the June world-modeling post (c7, c10, c12, c14, c23). Dates safe to publish are the catalog day, the Lab post day, the General Agent post day, the ECHO submission day, and the True Agents post day (c12, c14, c19, c23). Do not publish a customer, a funding round, or the recording's heard company name as the legal name.

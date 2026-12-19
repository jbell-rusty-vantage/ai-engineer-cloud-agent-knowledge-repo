# Guide — Ib5t2RLtxvM

Status is draft. Spoken strings and printed strings stay separate. The recording says Rustam, leading the AI platform team at Snorkel, and later Snorkel AI (`c1`). YouTube, the talk page, and the speaker page print Rustem Feyzkhanov (`c2`, `c3`, `c4`). Those strings were not equated (`c5`). Continuity found five Snorkel company matches and no person match (`c32`). Name those earlier talks; do not retell them here. The division this talk is about is the heard AI platform team at Snorkel. AWS is not Amazon.

## evaluation_testing_benchmarking

### Prerequisites

The catalog date is 2026-07-25. Storage `created_at` is 2026-08-22T20:33:08.737Z and is not a publication date (`c6`). The Snorkel event page dates the session July 1, 2026 (`c7`). A reader needs the split between a public prior and a private ship decision (`c9`, `c10`).

### Setup

Harbor installation docs print (`c17`):

```text
uv tool install harbor
```

```text
pip install harbor
```

The talk-day README at commit `ff69e554fac1c751aa608e03de027db9043a2eac` prints the same install lines (`c18`, `sn1`, `sn2`, `sn3`).

### Configuration

Current Harbor task docs list `instruction.md`, `task.toml`, `environment/Dockerfile` or `docker-compose.yaml`, `solution/solve.sh`, and `tests/test.sh` (`c15`). The recording names Harbor format, `instruction.md`, Dockerfile or Docker Compose, Oracle, verifiers, and metadata, and does not say the shell or TOML filenames (`c13`). The talk-page table matches the recording's visible and hidden split and does not add those filenames (`c14`).

Verifier docs say `tests/test.sh` writes `/logs/verifier/reward.txt` or `reward.json` (`c16`).

### Code

The talk-day README example is (`c18`, `sn4`):

```text
harbor run --dataset terminal-bench@2.0 \
   --agent claude-code \
   --model anthropic/claude-opus-4-1 \
   --n-concurrent 4
```

The current README example uses `anthropic/claude-opus-5-5` (`c19`). Those model strings were kept separate.

### Failure modes

The recording and the YouTube description both describe reward hacking, missing fixtures, and unsolvable tasks as benchmark defects (`c13`, `c37`). The talk-page CI caption says the oracle must pass and a no-op must fail (`c14`).

### Entity

Heard SweepBench, TerminalBench, and Co- Bench were not equated to SWE-bench, Terminal-Bench, or WebArena (`c9`, `c10`, `c11`, `c12`). No captured page prints a computer-use benchmark named Co-Bench (`c30`). Harbor is printed as a framework from the makers of Terminal-Bench (`c20`). The current repository owner is `harbor-framework/harbor` (`c35`).

### Industry

The Snorkel homepage heading is We build the data that pushes the frontier. The next paragraph says Snorkel helps frontier labs and AI teams develop specialized training data and environments (`c36`). The millions-of-simulations figure is on the recording and the talk page, not on the homepage capture (`c8`, `c36`). No named external customer was found (`c33`).

### Technical research

arXiv 2601.11868 supports that Terminal-Bench 2.0 exists, with 89 tasks, human-written solutions, and tests, and that frontier models and agents score less than 65 percent (`c21`). The abstract does not explain a training method. The recording names no paper (`c34`). Current tbench.ai is Terminal-Bench 4.1 (`c22`). The terminal-bench README says the benchmark is hosted by Harbor and Laude Institute and lists Snorkel Open Benchmarks as a data partner (`c23`).

## observability_reliability_llmops

### Prerequisites

The recording treats traces as evidence of production failure and simulation as the repeatable experiment (`c8`, `c37`).

### Setup

No Arize install line was copied. The Arize homepage says it is an agent observability and evaluation platform (`c25`).

### Configuration

The talk-page essay says to record experiments with a tool such as Arize (`c24`). The recording says Arize in that experiment sentence and a rise in a later observability sentence. Those hearings were kept separate (`c24`).

### Code

No runnable Arize snippet was copied.

### Failure modes

Disconnected observability and experimentation is the failure the talk-page essay names: traces without a release experiment, or experiments without production failures (`c37`).

### Entity

Arize is a tool named beside the talk, not the employer (`c24`, `c25`).

### Industry

The YouTube description says the CI pipeline connects observability traces to experiments to a benchmark that keeps up as the agent changes (`c37`).

### Technical research

The two production loops on the talk page are benchmark expansion from observability traces and a simulation release gate (`c24`, `c37`).

## agent_architecture_harnesses

### Prerequisites

The recording describes a mini-production environment: APIs, MCP tools, a database, files, a simulated-user LLM, and sidecar containers. Long-horizon tasks get intermediate steps and early stop (`c13`).

### Setup

Harbor is the public framework the talk page and docs attach to that environment (`c14`, `c15`, `c17`). Strategy, framework, and tools for the AI platform team at Snorkel are: private simulation from production traces; Harbor format as the public task contract after the parent pass; Docker or Docker Compose, MCP tools, and a simulated user. No Snorkel harness repository was opened (`c38`).

### Configuration

The talk-page essay places context-overload fixes in the harness, missing procedures in a skill, and schema issues in structured output (`c28`). The recording says hardness in those placement sentences and harness as a judge in the verifier sentence. Those strings were kept separate (`c28`).

### Code

No Snorkel harness snippet was copied. Harbor install and the talk-day Terminal-Bench-2.0 run command are the public setup (`c17`, `c18`).

### Failure modes

An agent that detects simulation can reward-hack the environment (`c13`, `c37`).

### Entity

Heard hardness was not equated to harness by the recording alone (`c28`). Heard plan model was not equated to the talk-page Qwen example by the recording alone (`c27`).

### Industry

The Snorkel event page says the talk covers executable simulation environments and contributions to Terminal-Bench (`c7`). The terminal-bench README lists Snorkel AI and Snorkel Open Benchmarks (`c23`).

### Technical research

The recording says error training and a promised website example of fine-tuning a small plan model to match a large plan model. The talk-page essay says reinforcement learning and Qwen, with no sizes or scores (`c27`). No model card was opened.

## Course-platform notes

- Separate spoken and printed names before teaching the file layout (`c5`, `c13`, `c15`).
- Install Harbor from the cited docs (`c17`).
- Keep public-benchmark names source-specific (`c9`, `c10`, `c11`).

## Market-research notes

- Actors: heard AI platform team at Snorkel; printed Rustem Feyzkhanov and Snorkel AI; Harbor Framework; Terminal-Bench hosted by Harbor and Laude Institute; Arize (`c3`, `c20`, `c23`, `c25`).
- Offers: private simulation benchmarks, Harbor CLI, Terminal-Bench public board, Snorkel data and environments (`c8`, `c17`, `c22`, `c36`).
- Dates: session 2026-07-01, catalog and YouTube 2026-07-25, paper 2026-01-17, storage 2026-08-22 (`c6`, `c7`, `c21`).

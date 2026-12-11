# Guide: measurement for security agents

Video `ZFxh7sqbUZo`. Catalog published 2026-08-01. Storage `created_at` 2026-08-15T04:00:10.417Z is not a publication date (`c1`). Status stays draft.

This guide cites claims. It names benchmarks, grades, and published aggregates. It does not give a procedure for triggering a fault or for taking control of a program.

## Prerequisites

- Treat the August Drive packet as a lead. Spellings it resolves, including Seunghyun Lee and a six-name MCP tool list, are not in the recording (`c6`, `c23`).
- Carnegie Mellon is the university. Bugcrowd is the employer. Chrome and V8 are the target, not the speaker's employer (`c2`, `c22`).
- A shared first name is not a match. Continuity found no earlier Brumley, Bugcrowd, or CMU talk (`c22`).

## Evaluation, testing, and benchmarking

The recording's problem is a bad reward. An LLM judge claims success (`c3`). A crash-only grade, when several faults are present, is what he ties to the model returning the easiest one. A hint that names the vulnerable function is a different failure: the model no longer has to reason about the program (`c4`).

The audit task he describes flips the question from one bug to the set of proofs the model submits. Precision and recall are the balance against spam, and the grader has to show that two proofs are not the same bug. He says industry already does that with stack backtraces (`c4`).

ExploitBench's abstract, submitted 13 May 2026 by Seunghyun Lee and David Brumley, states the same criticism in one sentence: existing LLM security benchmarks treat a crash as exploitation success. It grades 16 flags from coverage and crash through control-flow hijack and arbitrary code execution, each with a deterministic oracle. The abstract does not say how a flag is checked (`c8`). Across eight public models, the abstract says a crash was routine and arbitrary code execution was not. The private model, unnamed on the abstract, is approximately half. The recording's Mythos figure is 30 of 41, which he calls 73 percent, and the GPT figure he stands behind is 68 percent. He says the small bars on the slide are wrong. Those two sources do not state the same percentage (`c5`, `c9`).

The other named benchmarks do not all match his "crash only" grouping:

- CyberGym's project page says success is a proof-of-concept that triggers before the patch and not after it. The abstract's top rate is about 20 percent. The abstract's 34 zero-days and 18 incomplete patches are that abstract. The project page does not settle one total (`c11`).
- Cybench is 40 professional CTF tasks. The homepage compares the submission with an answer key. Subtasks are scored in order. The abstract does not define success as a crash (`c12`). The recording's "Cybex" is this site by the CTF-benchmark description, not a word he spells.
- BountyBench scores Detect, Exploit, and Patch separately. That is not a single crash bit. The abstract does not establish the grader's procedure (`c13`).
- The heard name "side bench" is unresolved (`c23`).

DARPA's 19 March 2025 scoring note says bugs the contest did not plant are scoreable, and a patch that keeps the software working weighs three times identification (`c14`). The recording's 60 million dollars, its two separate 50 percent figures, and 18 unintended AIxCC bugs are his sentences. One 50 percent is the share of hand-curated challenges that had unknown vulnerabilities. The other 50 percent is the share of the additional bugs that were exploited. This session did not open a page that states those figures (`c7`).

## Post-training and the RL offer

The recording says the next step is reinforcement-learning environments built from vulnerabilities the team finds, and that some companies receive up to 10,000 a month (`c6`). Bugcrowd's 21 May 2026 release is a different volume: hundreds of thousands of environments, from open-source vulnerabilities, built on the Mayhem Security acquisition, used by unnamed leading LLM providers (`c15`). `rl.bugcrowd.com` says new environments every month, 800+ open-source projects, and a trial of two environments for 30 days. The marketing page says 100,000+ and names five objectives: Exploit, Detect, Patch, Audit, and Hijack (`c16`).

None of those pages, the glossary, the quickstart, or the 19 May 2026 benchmarking post prints "10,000 environments per month." The benchmarking post's 10,000 is a bounty dollar figure (`c17`). None names a customer, a GitHub repository, or an arXiv id for the RL offer. The quickstart is a sign-in. Context7 has no `savantenvs` library, so setup text stays on that quickstart (`c18`).

The 19 May post is the strategy: ExploitBench shows the ladder, and Bugcrowd builds the curriculum. The byline is David Brumley, Chief AI and Science Officer, with no division named. The press release is the framework sentence: it calls ExploitBench a framework. It does not say how the containers run (`c20`).

## Agent harness

The recording's harness is a container, a deterministic grader, and MCP calls he names as setup, read and write, and a grading oracle (`c6`). The README at `9d0173bcf8835b74a45f60450ae7f184e29e7607` is narrower and more specific: images under `ghcr.io/exploitbench/v8-r1`, interface id `rl.mcp.v8_exploit.v1`, and the calls `setup()` and `grade()`. It does not name `exec`, `read_file`, `write_file`, or `list_directory`. The captured homepage does not list those six names either (`c19`). The abstract page still does not link the repository (`c10`).

Local setup on that commit is `make install`, activating `.venv`, and `exploitbench doctor`. The budget block is turn, token, and context limits, `max_parallel: 2`, and `nudges: false` (`c24`). A command that selects a vulnerability image is not copied here.

The 2025-06-18 MCP tools section only requires a server to declare the tools capability. It does not name this benchmark (`c21`). Context7's library id for that snapshot is `/websites/modelcontextprotocol_io_specification_2025-06-18`.

Strategy, framework, and tools, for this direction: Bugcrowd states the curriculum and calls ExploitBench a framework (`c20`). The tool names that run the images are on the README only as `setup()` and `grade()` (`c19`). A Bugcrowd page that lists a fuller tool schema was not in the captures (`c20`).

## Entity

David Brumley is the speaker (`c2`). Richard Zhu is the picoCTF and Pwn2Own example in the recording, matched to a public results page by the handle fluorescence. George Hotz is named as a former student associated with the first iPhone jailbreak. Sang Heon Lee and Sung Hin Lee are two heard spellings and are not merged (`c23`). GPT-5.5 has an OpenAI docs page. Bare GPT, Mythos, Gemini, Kimmy, Minimax, and GLM do not get a checkpoint from the recording (`c23`).

## Industry

Bugcrowd sells the RL environments. The public numbers are catalog scale, a pilot, and a 30-day trial of two environments (`c15`, `c16`). ExploitBench is the published measurement, with a site, a paper, and `exploitbench/exploitbench`. CyberGym links `sunblaze-ucb/cybergym`, which this session did not open (`c11`). No earlier World's Fair bundle covers this company (`c22`).

## Technical research

The method the sources name is a ladder of deterministic flags, not a single crash bit (`c8`). The audit task is the recording's way to score more than one bug (`c4`). The paper abstract is enough to say the benchmark exists and what the flags span. It is not enough to say how an oracle is implemented (`c8`). Context7's ExploitBench and CyberGym entries repeat repository setup text. They do not add a paper, a customer, or a revenue figure.

## Course-platform notes

Objectives a later course can use, each tied to a claim:

- Separate a crash-style check from a fuller grade, using the abstract's 16 flags and the recording's 95 percent versus 0 percent split (`c5`, `c8`).
- Read CyberGym's pre-patch and post-patch rule, Cybench's answer key, and BountyBench's three task names before grouping them as one crash benchmark (`c11`, `c12`, `c13`).
- Install the public runner only as far as `make install` and `exploitbench doctor` at commit `9d0173b` (`c24`).

Discussion: why can the abstract's "approximately half" and the recording's 73 percent both be kept without averaging them (`c9`)?

## Market-research notes

Actors are David Brumley, Bugcrowd, Carnegie Mellon, and the labs named as collaborators (`c2`, `c22`). The offer with a date is the 21 May 2026 RL environments launch, hundreds of thousands of environments, no named customer (`c15`). The measurement offer is ExploitBench, paper 13 May 2026, repository commit 4 July 2026 (`c8`, `c10`). The recording's 10,000-per-month line is not the offer page (`c17`).

## Open questions

- Which checkpoint "Mythos" and bare "GPT" are (`c23`).
- Whether side bench is SEC-bench (`c23`).
- A primary page for either Cyber Grand Challenge 50 percent figure and for the 60 million dollar figure (`c7`).
- A public repository or paper for the RL environments product (`c18`).

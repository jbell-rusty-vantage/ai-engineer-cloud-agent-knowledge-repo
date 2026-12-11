# Teaching AI to Find Real Vulnerabilities

David Brumley's World's Fair talk, catalog published 2026-08-01, is a measurement talk. The recording puts him at Carnegie Mellon as a professor and at Bugcrowd as chief AI and science officer for data partnerships (`c2`). Storage time for the transcript is 2026-08-15 and is not the publication date (`c1`). No earlier bundle matches this speaker or either employer (`c22`).

## What the recording measures

He describes two axes, target difficulty and exploitation difficulty, and he rejects an LLM-as-judge because it will claim success (`c3`). The audit task he describes asks for proofs of every vulnerability the model finds, then separates those proofs, including by stack backtrace, and scores precision and recall (`c4`). On 41 V8 cases he says a crash-style check is not a distinguisher: the models he names at the top reach 39 of 41, while Gemini and the name he pronounces Kimmy reach 0 percent on full control (`c5`).

The ExploitBench abstract, submitted 13 May 2026, agrees that existing benchmarks treat a crash as success and that this benchmark grades 16 flags with deterministic oracles (`c8`). It does not say Mythos, and its private-model figure is approximately half, not the recording's 30 of 41 (`c9`). The abstract names no code repository. The public repository is `exploitbench/exploitbench` at commit `9d0173bcf8835b74a45f60450ae7f184e29e7607` (`c10`).

## What the other benchmarks actually grade

CyberGym's page grades a proof that fires on the pre-patch build and not on the post-patch build (`c11`). Cybench grades an answer key, not a crash (`c12`). BountyBench scores Detect, Exploit, and Patch as separate tasks (`c13`). DARPA's March 2025 scoring note makes unintroduced bugs scoreable and weights a working patch at three times identification (`c14`). The recording's Cyber Grand Challenge figures stay his wording: 60 million dollars, 50 percent of the hand-curated challenges with unknown vulnerabilities, and a second 50 percent of the additional bugs that were exploited, plus an AIxCC count of 18 (`c7`).

## The product next to the benchmark

Bugcrowd's 21 May 2026 release says the RL environments product includes hundreds of thousands of environments and was built on the Mayhem Security acquisition (`c15`). The product site's volumes are 100,000+ and "new environments every month," not 10,000 a month (`c16`, `c17`). No captured page names a customer, a repository, or a paper for that offer (`c18`). The public harness names `setup()` and `grade()` and interface `rl.mcp.v8_exploit.v1` (`c19`). Bugcrowd's own pages state the curriculum and call ExploitBench a framework. They do not list the tool names (`c20`).

This bundle does not reproduce an attack. Names that the recording leaves ambiguous stay unresolved (`c23`).

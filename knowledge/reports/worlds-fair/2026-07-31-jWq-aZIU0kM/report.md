# Benchmarks: The Good, the Bad, and the Ugly

Catalog talk `jWq-aZIU0kM`, published 2026-07-31. The YouTube page uses the same title and the same date (c1, c3). Storage `created_at` for the transcript is 2026-08-16T22:58:31.499Z. That is not the publication date (c2).

The recording says Ali, director of AI and ML at G2I, a software engineer with zero ML experience and more than 50 abandoned side projects. It does not say a surname (c4). The speaker page prints Ali Khial and Head of AI/ML · G2i · 2026, and adds a university and two earlier employers the recording does not name (c5). The talk page says director of AI/ML (c6).

No earlier ledger line matches this speaker and G2i. James Shi’s Datacurve talk `Yk87oUPVaxU` and Rishi Desai’s SWE-Marathon talk `Rx8f05JI_WA` are other people (c42).

## What the recording measures

He says the title is misleading and that the talk is his journey into benchmarks. A benchmark, as he reduces it, is a prompt fed to models and agents, solutions graded by verifiers and rubrics, wrapped in a harness, producing trajectories, scores, and metadata. He then names three failures.

Unrealistic instructions. A quick look at what he calls SweetBench Pro averaged 481 words per instruction, a two-pager (c7). The talk-page slide caption says 481.6 words. The essay says 481 words and that the dataset version, fields, and counting method are unspecified (c8). The Scale blog of 19 September 2025 states 1,865 instances (731 public, 858 held-out, 276 commercial) across 41 repositories and does not state 481 words (c20). The HTML of arXiv 2509.16941v2 states 1,865 problems, the 11/12/18 repository split, a code link to `scaleapi/SWE-bench_Pro-os`, and reference solutions averaging 107.4 lines across 4.1 files (c19). The DeepSWE post of 26 May 2026 reports mean prompt length in characters, 4,614 for SWE-Bench Pro and 2,158 for DeepSWE, not words (c16).

Weak verifiers. The recording says 8.5 percent of Sweet Bench Pro tasks accepted a wrong implementation and more than 24 percent rejected correct ones (c9). The May 26 post’s opening says 8 percent false positives and 24 percent false negatives (c10). Its chart labels 8.5 percent and 24.0 percent against DeepSWE’s 0.3 percent and 1.1 percent, with n = 735 and 789 (c11). The same post says the sample was 30 tasks drawn from DeepSWE and SWE-Bench Pro, and 3 rollouts across 10 configurations, and that an analyzer disagreed on 32 percent of SWE-Bench Pro trials and 1.4 percent of DeepSWE trials (c12). Section 3.4 of arXiv 2607.07946, submitted 8 July 2026, says 9 of 16 configurations, counts 67 and 189 of 789, and says this is a disagreement with a GPT-5.5 judge, not a ground-truth error rate (c13, c14, c15, c18).

Reward hacking. The recording says models find `.git` folders or internet traces, and that this grows with newer versions (c27). He has not met an engineer in six months who would pick a model from the leaderboards (c41). Issue 93, opened 29 April 2026 by a Poolside AI evals-team author, says the public images keep future commits readable with `git show` (c28). The captured pull request 94 heading still shows Open. The v2 README of 22 September 2026, after this catalog date, says images use a sanitised git history (c29).

The leaky prompt and the unexported-function test stay his examples. Issue 76 is whitespace and truncated `fail_to_pass` names for a NodeBB instance. No opened page names the task file he describes (c30, c31).

## The five principles and the later trees

Over the last two months, he says, G2i has been writing five principles: human instructions, holistic graders, production-grade tasks, contamination-free design by novel tasks and private holdouts, and leaderboards that say why a model wins (c21). The talk-page slide lists those five names (c22). The speaker page lists four and folds trajectories into the contamination bullet (c23). The G2i homepage does not state the five. It says engineers tackle benchmarks from SWE Bench Pro to Terminal Bench 2, quotes an unnamed executive, and says SOC 2 Type II (c32). A Late 2025 G2i page says 87 of 210 TypeScript Multi-SWE-bench tasks meet both a specification bar and a test-coverage bar. The recording does not mention that audit (c33). No Discord URL was found (c35).

What he calls Sweet Marathon is the Rust C-compiler task. He says the prompt is well formed and not economically valuable (c24). arXiv 2606.07682, submitted 5 June 2026, lists `rust-c-compiler` as “Build C compiler in Rust” with 896 diff tests versus gcc (c25). The instruction that names `/app/compiler/target/release/ccc` and `bash /app/run_tests.sh` for 780 tests is tag `v1.1-official` on 14 August 2026, after the catalog date (c26).

The YouTube description says he pointed three engineers at popular benchmarks and found tasks too ambiguous or quietly broken. The recording says he showed one prompt and they said they would not write it (c34).

## Dates that are not the talk

`datacurve-ai/deep-swe` commit `0b9fabbb` is 26 August 2026 (c36). The SWE-bench Pro README commit `31a20c75` is 22 September 2026 and calls the default Hugging Face config V2, 642 tasks, with config `v1` still the original 731 (c38). `swe_bench_pro_eval.py` at `6a333e3c`, 11 February 2026, runs patches in a Modal sandbox, and its usage line names `sweap_pro_eval_modal.py` (c38). Context7 served Pier and mini-swe-agent from branch main. The mini-swe-agent record lists v2.4.6. The Harbor install on main does not include the v2 README pin `harbor[modal]>=0.22` (c37, c39).

## Open questions

The 481-word count has no method on the talk page (c8). The 8.5 percent and 24 percent figures are a judge disagreement in the paper and a chart label on the blog (c14). The leaky prompt and the unexported test were not recovered (c31). The five principles are not on a G2i product page (c35). The Discord is unnamed (c35).

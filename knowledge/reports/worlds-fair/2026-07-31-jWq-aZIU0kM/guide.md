# Benchmarks engineers stopped trusting

Catalog talk `jWq-aZIU0kM`, published 2026-07-31 (c1, c3). The recording says Ali, director of AI and ML at G2I, and does not say a surname (c4). The speaker page prints Ali Khial and Head of AI/ML (c5, c6). Storage `created_at` is 2026-08-16T22:58:31.499Z (c2).

This guide is a draft. Several repositories below were committed after 31 July 2026. They show how the public trees look now. They are not a demo from the talk.

James Shi, `Yk87oUPVaxU`, and Rishi Desai, `Rx8f05JI_WA`, are other speakers (c42). Do not copy their talks into this one.

## Prerequisites

- Keep catalog `published_on`, YouTube’s 31 July 2026 upload, storage `created_at`, the 26 May 2026 DeepSWE post, the 8 July 2026 DeepSWE submission, the 5 June 2026 SWE-Marathon submission, and the August and September repository commits as separate clocks (c2, c3, c10, c18, c25, c26, c36, c38).
- Heard names stay SweetBench Pro, Sweet Marathon, and Deep Sweet inside recording claims. Printed titles on the opened pages are SWE-Bench Pro, SWE-Marathon, and DeepSWE (c7, c9, c24).
- The chart’s 8.5 percent and 24.0 percent are not the paper’s ground-truth error rate (c14).

## Evaluation, Testing & Benchmarking

The recording’s pipeline is a prompt, agents, verifiers and rubrics, a harness, then trajectories and scores. The three failures he names are unrealistic instructions, weak verifiers, and reward hacking (c7, c9, c27).

Instruction length. He says 481 words. The talk page says 481.6 on the slide and 481 in the essay, and it says the counting method is unspecified (c7, c8). Scale’s 19 September 2025 post gives the instance split 731 / 858 / 276 and does not give a word count (c20). DeepSWE’s 26 May 2026 post gives 4,614 and 2,158 characters (c16).

Verifier rates. Use three sentences, not one. The recording says 8.5 percent accepted a wrong implementation and more than 24 percent rejected a correct one (c9). The blog opening says 8 percent and 24 percent (c10). The chart says 8.5 percent and 24.0 percent, with n = 789 on SWE-Bench Pro (c11). Section 3.4 counts 67 and 189 disagreements out of 789 and says a GPT-5.5 judge is not ground truth (c13, c14). The blog’s method paragraph says 30 tasks drawn from DeepSWE and SWE-Bench Pro, and 10 configurations (c12). The paper says 30 from each benchmark and 9 of 16 (c13, c15).

Principles. The recording and the talk-page slide name five: human instructions, holistic graders, production grade, contamination-free design, and leaderboard information (c21, c22). The speaker page publishes four (c23). G2i’s homepage does not publish the five. It names SWE Bench Pro through Terminal Bench 2, an unnamed lab executive, and SOC 2 Type II (c32). The Late 2025 TypeScript note is a different audit: 87 of 210 tasks (c33).

Trust. He says he has not met an engineer in six months who would choose a model from the leaderboards (c41). The YouTube description retells the three engineers as a survey of popular benchmarks. The recording is one prompt (c34).

## Coding agents and software engineering

SWE-Bench Pro’s HTML says 1,865 problems, reference solutions averaging 107.4 lines across 4.1 files, and the repository `scaleapi/SWE-bench_Pro-os` (c19). The February 2026 eval script runs patches in a Modal sandbox. Its usage line still says `python sweap_pro_eval_modal.py` (c38). The 22 September 2026 README treats that script as the v1 pipeline and makes Hugging Face config V2, 642 Harbor tasks, the default (c38).

Reward hacking has a public issue and no recovered slide task. Issue 93 says future commits remain in the images and can be read with `git show` (c28). Pull request 94’s captured heading is still Open. The September v2 README says the checkout has a sanitised git history (c29). Issue 76 is a NodeBB `fail_to_pass` naming bug, not the unexported-function test (c30, c31).

SWE-Marathon’s June paper lists `rust-c-compiler` with 896 diff tests versus gcc (c25). He calls that request well formed and not economically valuable (c24). The file that tells the agent to write `/app/compiler/target/release/ccc` and to run `bash /app/run_tests.sh` is tag `v1.1-official`, 14 August 2026 (c26, sn12).

DeepSWE’s May post says 113 tasks, 91 repositories, five languages, and `mini-swe-agent` on every run (c17). The paper’s code link is `datacurve-ai/deep-swe` (c18).

## Setup

These blocks were copied from the cited files. The August and September commits are after the talk (c26, c36, c38).

DeepSWE README at `0b9fabbb` (c36, sn1, sn2):

```bash
git clone https://github.com/datacurve-ai/deep-swe
uv tool install datacurve-pier
pier run -p deep-swe/tasks --agent mini-swe-agent --model anthropic/claude-opus-4-8
```

Context7, branch main, for the same package names (c37, sn3, sn4, sn5). Pier has no version list. mini-swe-agent’s record lists v2.4.6, and the served page is main.

```bash
uv tool install datacurve-pier
pip install datacurve-pier
pip install mini-swe-agent
mini
mini-extra
```

SWE-bench Pro README at `31a20c75`, 22 September 2026 (c38, sn6, sn7, sn8):

```bash
pip install -r requirements.txt
modal setup  # Follow the prompts to generate your token
```

```python
v2   = load_dataset('ScaleAI/SWE-bench_Pro', split='test')            # V2, 642 tasks (default config)
hard = load_dataset('ScaleAI/SWE-bench_Pro', 'hard', split='test')    # HARD-51
v1   = load_dataset('ScaleAI/SWE-bench_Pro', 'v1', split='test')      # original 731 tasks
```

v2 README at the same commit, next to the Harbor docs on main, which omit the version pin (c39, sn9, sn10, sn11):

```bash
uv tool install 'harbor[modal]>=0.22' && modal setup
uv tool install "harbor[modal]"
python3 -m modal setup
```

Hugging Face card for the Marathon tasks (c40, sn13, sn14):

```bash
uv tool install harbor
harbor run -p tasks/rust-c-compiler --agent claude-code --model anthropic/claude-opus-4-7
```

The compiler check inside the August instruction (c26, sn12):

```bash
bash /app/run_tests.sh
```

## Failure modes

- Treating 8.5 percent as a ground-truth false-positive rate. The paper says the judge disagreement is not ground truth (c14).
- Quoting 481 words as a Scale or DeepSWE statistic. Those pages do not state it (c8, c16, c20).
- Equating issue 76 with the unexported-function example (c30).
- Installing the September Harbor pin as if the July talk shipped it (c39).
- Reading the YouTube description as the recording’s three-engineer episode (c34).
- Merging Head of AI/ML with the spoken director title (c6).

## Course-platform notes

Learning objectives use c7, c9, c13, c14, c21, c25, and c31. Prerequisites are the date split in c2 and the heard-versus-printed names in c4. A discussion prompt: when a chart says “accepted a wrong implementation” and the paper says “disagreement with a judge,” which sentence can a lab put on a slide? A second prompt: why is a well-formed C-compiler task still a poor proxy for the work an engineer would delegate (c24, c25)?

## Market-research notes

Actors on the pages, not all of them in the recording: G2i, Scale AI, the DeepSWE authors, Abundant’s SWE-Marathon release, and Poolside’s evals team on issue 93 (c5, c10, c18, c25, c28, c32). Offers visible on G2i’s homepage are evals, RL environments, agent workflows, and training-data programs, plus SOC 2 Type II (c32). The Late 2025 TypeScript audit is the published case study from this company. It is not the five-principle framework (c33). No customer is named. No Discord URL was captured (c35). The September 2026 V2 default of 642 tasks is a later packaging change from the 731-task v1 config (c38).

# Beyond Static Intelligence: Evaluating Continual Learning

Video `iqloyWCGYQQ`. Catalog published 2026-08-12 (`c2`). Storage `created_at` 2026-08-14T02:59:38.020Z is not that date (`c3`). Parth Asawa is a computer science PhD researcher at UC Berkeley on the speaker page, and the recording says PhD student (`c1`, `c4`). The same-day neighbor is Ronak Malde's Trajectory talk `zL1kLftVTlo`. This report does not repeat that method.

## Findings

Independent benchmark items do not share a latent structure, so chaining them does not measure online learning (`c7`). Continual Learning Bench, arXiv 2606.05661, submitted 4 Jun 2026, requires headroom, shared latent structure, and a learning signal, then scores gain as the gap between a stateful run and the same system reset between instances (`c6`, `c7`, `c8`).

Table 1 ranks full-context in-context learning with Claude Sonnet 4.6 first: 22.3% ± 4.1 normalized reward, 25.4% ± 3.6 normalized gain, and $30.4 mean cost. The conclusion says naive in-context learning outperforms dedicated memory systems on most tasks (`c9`, `c16`). The public leaderboard page exposes the Pareto views and does not print those percentages (`c26`).

Appendix D shows the two failure stories the recording walks through. Sales Prediction flattens a forecast after a 0.945 score and the next score is 0.936. Cohort Studies Study 15 dismisses cohorts as a different schema while the notepad already holds the earlier variables (`c17`, `c18`). The paper's stability and plasticity terms are defined on variant boundaries, which is tighter than the recording's informal gloss (`c25`).

Section 6 does not evaluate parametric updates such as test-time training (`c10`). The bibliography points at Self-Distillation Fine-Tuning, arXiv 2601.19897, and end-to-end test-time training, arXiv 2512.23675, whose code comment names `test-time-training/e2e` (`c12`, `c14`). Those method sections were not opened (`c13`, `c15`). The recording's sunk-cost stack is the speaker's opinion and names no paper (`c23`). No captured page names a customer deployment (`c11`).

The repository at `5f8c50eb1e84b2eda2ef4faff757dfc812a0ea26` is the runnable demonstration. Its quick-test config uses `gpt-5-mini`, not the Table 1 models (`c20`, `c21`).

## Open questions

- How Self-Distillation Fine-Tuning and TTT-E2E implement the update the abstracts only summarize (`c13`, `c15`).
- Whether a later leaderboard revision reprints the Table 1 intervals (`c26`).
- A named production deployment, which this pass did not find (`c11`).

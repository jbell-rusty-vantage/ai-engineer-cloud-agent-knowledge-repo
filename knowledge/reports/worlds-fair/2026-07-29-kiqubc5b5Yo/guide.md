# Guide: Alpha Lab on the published tree

Audience notes cite claim ids. Status stays `draft`. Catalog publication date 2026-07-29 is not the transcript object's storage time.

## Prerequisites

The recording does not say the speaker's name (c3). The YouTube title prints Brendan Rappazzo and links https://www.bhogan.net (c2). That site, retrieved 2026-12-15, prints Brendan Hogan at Prime Intellect (c5). The recording does not say Prime Intellect (c6). Earlier Prime Intellect talks, including Will Brown on `AQv3qRCG6Gw`, are different people (c34). Do not teach them as this talk.

The repository text uses Morgan Stanley Machine Learning Research (c7, c8). The project page affiliation line uses the parent name Morgan Stanley (c9). The recording says Morgan Stanley and a group of about 30 PhD researchers (c1). Keep the division on the repo distinct from the parent sentence in the recording.

Python 3.11 is the README interpreter, and `pyproject.toml` requires `>=3.11` at package version 0.1.0 (c18).

## Entity

Printed forms that this session opened, without treating them as words the recording said:

- YouTube title: Brendan Rappazzo. Description links: `brendanh0gan`, LinkedIn slug `brendan-rappazzo-hogan`, and https://www.bhogan.net (c2).
- arXiv author line: Brendan R. Hogan. Submission history: Brendan Rappazzo Hogan. Submitted 31 Mar 2026. Comment: 43 pages, 12 figures (c4).
- Current site: Brendan Hogan, Prime Intellect (c5).
- Code owner on GitHub: `morganstanley/MSML`, path `projects/alpha-lab`, team name Machine Learning Research (c7, c8).

## Industry

The recording's top-line goal is more production algorithms at a sell-side firm, including the hope that credit-bond work transfers to muni bonds. The only production sentence is a handful of already decent internal models with improvements going through risk (c25). No opened page names the system, the desk, or a P&L number (c26). The MSML root README states Apache 2.0 for repository files unless a file says otherwise. The alpha-lab README's license line is the shorter Apache License 2.0 pointer (c12). There is no product price on the opened pages. The 150 to 200 dollar figure is an API-call cost the README and the project page attribute to a campaign, not a license fee (c20, c21).

## Technical research

### Phases

The recording's three phases are research (about 3 to 4 hours), eval building, and mass experimentation on a board it calls Jira or Kanban (c13). The README's four phases split adapter resolution from data exploration and time Phase 1 at 1 to 2 hours (c14). The abstract's three phases fold adaptation and exploration together (c14). The project-page demo caption uses 2 to 3 hours and about 1 hour (c21). Teach the disagreement. Do not pick one duration as the duration.

Eval construction is the shared warning. The recording uses one builder and two critics, one for conceptual errors and forward leakage and one for unit and integration tests (c13). The README and the project page name a Builder, a Critic with no shared context, and a Tester (c14).

### Strategy, framework, and tools

This is how the Machine Learning Research repository describes the harness, not a firm-wide Amazon-style parent story.

- Strategy. The recording says reliability, arbitrary design, and missing quant expertise are answered by environments, and that the middle of the system should improve itself (c35).
- Framework. The recording says the harness is custom and that Claude wrote it (c31). The README says coding agents largely built the tree and points a new config at Claude Code (c31). Roles on the project page are Explorer, Builder, Critic, Tester, Strategist, Worker, and Supervisor (c14, c17).
- Tools. The recording's three main tools are shell, web search, and Slurm, with 4 H100s as the example (c15). The README table's four named tools are `shell_exec`, `web_search`, `spawn_agent`, and `view_image` (c16). `DETAILS.md` is where `executor` is `local` or `slurm` (c17).

### Numbers

The recording does not say 4.4x, 22 percent, or 0.7578 (c22). The abstract does say 4.4x mean and up to 91x versus `torch.compile`, 22 percent lower validation loss than a single-shot baseline, and 23 to 25 percent on traffic, for GPT-5.2 and Claude Opus 4.6 (c19). The README table prints 0.7578 BPB, 0.0214 RMSE, 25 percent versus a seasonal baseline, 150 to 200 dollars, and 12 to 48 hours on 4x H100s (c20). The project page glance says 25 percent lower RMSE versus seasonal naive (c21). KernelBench's 100 plus 100 split is on the project page and not in the abstract (c32). Opus 4.5 in the recording is the December 2025 turning point, with Claude Code and Codex. It is not the abstract's Opus 4.6 (c29).

The Nvidia competition sentence, top 12 percent, about 10 iterations, and the heard name NeMo Tron stay a spoken claim (c23). No competition page was opened (c24). GRPL and GLM 5.2 stay spoken (c27). No page documented them, and GRPL was not renamed (c28).

Two citations disagree. The README BibTeX uses an organizational author and the title "AlphaLab: Autonomous Research Agent for End-to-End Machine Learning Experimentation". The project page BibTeX uses the eight people and the arXiv title (c30).

## Setup

From `projects/alpha-lab/README.md` at commit `1b349ffecec93ccc37f02dbe9813845189d0a981` (c18). `runnable` is true because the bodies were copied from that file.

```bash
git clone https://github.com/morganstanley/MSML.git
cd MSML/projects/alpha-lab

python3.11 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

PyTorch is a separate install in the same section (c18):

```bash
pip install torch  # CPU only
# pip install torch --index-url https://download.pytorch.org/whl/cu126  # CUDA 12.6
```

Context7 was not called. The direction captures named no package, and these commands are the README's own text.

## Configuration

`DETAILS.md` shows the local executor. The same file says to swap `executor` to `slurm` for a cluster (c17).

```json
{
  "pipeline": {
    "phase3": {
      "executor": "local",
      "gpu_ids": [0, 1, 2, 3],
      "max_per_gpu": 1,
      "time_limit_seconds": 21600
    }
  }
}
```

## Code

The CPU demo in the README (c18):

```bash
python data/generate_synthetic.py
python run.py --config data/demo_exchange_cpu_only.json --workspace ./workspace_demo
```

The first commit that added the directory is `17ad7d16d36358cabf90f8b39789dac8ab43ed6d` on 2026-03-31 (c11). The recording's "early April" does not name that day (c10).

## Failure modes

The README warning says the loop can delete files, overwrite files, run code, install packages, and make network calls with the user account's permissions, and that the agent is not malicious (c33). The recording's failure mode for the science is a bad eval: later work then optimizes the wrong target (c13). The recording also says some of the hardest problems failed, without naming the task (c25).

## Course-platform notes

A lab can install the CPU demo and then change only `executor` (c18, c17). Discussion should hold three durations side by side: about 3 to 4 hours in the recording, 1 to 2 hours in the README, and 2 to 3 hours on the project page (c13, c14, c21). A second discussion is why Opus 4.5 and Opus 4.6 are different sentences (c29). Claim ids for the objectives are c13, c14, c17, c18, c19, and c29.

## Market-research notes

Actors are the recording's Morgan Stanley group (c1), the Machine Learning Research name on the repository and the papers page (c7, c8), the printed names on YouTube and arXiv (c2, c4), and the later Prime Intellect line on the personal site (c5). The offer on the opened pages is Apache 2.0 code plus the technical report (c12, c4). No named buyer and no product price were opened (c26). The abstract's public results are the 4.4x, 22 percent, and 23 to 25 percent sentences (c19). The top 12 percent sentence remains uncorroborated outside the recording (c23, c24).

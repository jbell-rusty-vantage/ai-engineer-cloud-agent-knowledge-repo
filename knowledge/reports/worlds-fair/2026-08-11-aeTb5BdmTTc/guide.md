# Guide: agents, codebases, and teams

Video `aeTb5BdmTTc`. Catalog published 2026-08-11. Division: Amazon AGI Lab, not AWS and not Amazon the parent (`ah-c1`, `ah-c2`). Earlier lab talks to leave in place: Danielle Perszyk, `Dj0b_cEBHBI`, and Antje Barth, `2JX6JYyQG4Y`. This guide does not restate them.

Directions: `agent_architecture_harnesses`, `coding_agents_software_engineering`, `context_engineering_memory`. The catalog also tagged AI product and human factors. That facet does not carry its own repository, paper, or setup section. Fear and confidence stay an operational note under harnesses (`ah-c14`). The hour-long ShipIt run is a skill loop, not a durable workflow engine, so orchestration is not a separate direction.

## Prerequisites

- A skill is a directory whose required file is `SKILL.md` (`mem-c4`, `mem-sn2`).
- `CLAUDE.md` is the session instruction file Claude Code loads, with a size target under 200 lines and a 4 MiB skip (`mem-c1`).
- The speaker credit is Amazon AGI, member of technical staff (`ah-c2`). Do not attach this playbook to AWS or to Amazon Q.

## Setup

There is no public installer for ShipIt or the code gardener (`ah-c9`). The setup the essay describes is organizational: one shared convention, taken from the strongest individual practices, rather than a package install (`ah-c4`, `ah-c7`).

For the documented skill format, the specification's directory is the setup shape (`mem-c4`):

```text
skill-name/
├── SKILL.md          # Required: metadata + instructions
├── scripts/          # Optional: executable code
├── references/       # Optional: documentation
├── assets/           # Optional: templates, resources
└── ...               # Any additional files or directories
```

`anthropics/skills` shows that folder pattern at commit `e4bb5d960d87126ff3b3a8af1a104b7db67560ba` (`mem-c8`). It is not the lab's repository (`mem-c12`).

## Configuration

Official configuration and the talk's convention are different limits.

- Docs: keep `SKILL.md` under 500 lines and move detail to other files (`mem-c2`, `mem-sn1`). The overview budgets the body at under 5k tokens once the skill is triggered (`mem-c3`).
- Docs: target under 200 lines for each `CLAUDE.md`. A file over 4 MiB is skipped entirely (`mem-c1`).
- Talk: about 100 lines in `SKILL.md` is this team's convention, and the top-level `CLAUDE.md` or `AGENTS.md` is a thin index with runbook pointers in comments (`mem-c6`). The opened docs do not state that 100-line cap (`mem-c10`).
- Talk diagnostics: the essay calls a 500K, then 750K or a million, compaction example illustrative. In the Q&A, roughly 20–25K startup tokens and growth to 40–50K are his diagnostic expectations, not universal thresholds (`mem-c7`).

```markdown
Keep `SKILL.md` under 500 lines. Move detailed reference material to separate files.
```

That sentence is the Claude Code skills page (`mem-c2`). It is not the team's 100-line rule (`mem-c6`).

## Code

No runnable ShipIt or gardener file was on the opened pages (`ah-c9`, `ah-c13`). The behavior the essay does specify:

1. ShipIt starts when the code is done and stops when a pull request is ready for review. It opens the pull request, writes the description, handles comments, and loops on CI failures. It often runs for more than an hour. It does not deploy (`ah-c5`, `ah-c15`).
2. A nightly code gardener checks whether the code is organized correctly. Correct depends on that codebase (`ah-c6`).
3. Issues, boards, CI/CD, and reviews are wired into the repository so the loop can see failures (`ah-c6`).

Agent Skills load in three stages: name and description at startup, `SKILL.md` when the skill is relevant, and extra files only when read (`mem-c3`, `mem-c5`). That is the documented mechanism. It is not a transcript of this lab's skill.

## Failure modes

- A usage mandate can raise use while confidence stays flat. The essay says the goal is low fear and confident use, and that a mandate does not show that movement (`ah-c14`).
- Personal setups diverge. People shipping many more pull requests leave the slower people with the review burden (`ah-c7`, `ah-c15`).
- Agents that file issues before they are wired together inflate the tracker. The size of that spike is contested: roughly 4,500 in the YouTube description, roughly 400–500 on the essay, and "4 or 500" in the spoken transcript (`ah-c8`).
- Treating the docs' 500-line guidance as the team's 100-line cap mixes two sources (`mem-c2`, `mem-c6`, `mem-c10`).

## Entity

Aditya Khandelwal is the named speaker. The speaker page places him at Amazon AGI as a member of technical staff and technical lead (`ah-c2`). The YouTube title says Amazon AGI Lab (`ah-c1`). Parent company is Amazon. AWS is a different division and is not the subject of these pages. ShipIt and the code gardener are internal names without canonical product URLs (`ah-c9`).

## Industry

The offer is an internal operating playbook for a team of about ten, not a priced product (`ah-c7`, `ah-c12`). ShipIt is described as a skill the team built. No page gives a package name, a price, or a customer logo (`ah-c5`, `ah-c9`). The only public showcase is the conference talk and the essay (`ah-c13`). Catalog date 2026-08-11 and the YouTube upload line 2026-08-11 are publication timing. Storage time is 2026-08-14 and is not that date (`tr-c1`, `ah-c1`).

## Technical research

Strategy, for this lab, is the essay's harness engineering: put the right context in front of the model without a person injecting it, close a repair loop because some slop will land, and keep iterating (`ah-c3`). The framework is the five-step playbook on the slide caption. No separate framework specification was opened (`ah-c4`, `ah-c11`). The tools are ShipIt, the nightly gardener, CI, reviews, and the issue tracker (`ah-c5`, `ah-c6`). The strategy, the framework, and the tools are all named. The repository and the paper for those three are not (`ah-c9`, `ah-c10`).

The technical mechanism the docs do specify is progressive disclosure of a skill directory (`mem-c3`, `mem-c4`, `mem-c5`). SkillJuror measures a related organization choice on SkillsBench and reports, in the abstract, more resources touched per trajectory and a small gain in verifier-passing trials (`mem-c9`). That abstract does not implement or evaluate ShipIt (`mem-c11`).

## Course-platform notes

Learners can separate a team convention from a platform limit (`mem-c6`, `mem-c10`), name review readiness as ShipIt's stop condition (`ah-c5`), and keep the two issue figures side by side (`ah-c8`). A discussion prompt: why a 100-line `SKILL.md` cap cannot be copied out of the Claude Code skills page.

## Market-research notes

The actor is Amazon AGI Lab, with Aditya Khandelwal credited as member of technical staff (`ah-c2`). The offer is unpublished internal tooling (`ah-c9`). There is no external deployment with a measured result in the opened pages (`ah-c12`). Do not fold this into AWS coding products. Dates: catalog 2026-08-11, YouTube upload line 2026-08-11, transcript object created 2026-08-14 (`tr-c1`, `ah-c1`).

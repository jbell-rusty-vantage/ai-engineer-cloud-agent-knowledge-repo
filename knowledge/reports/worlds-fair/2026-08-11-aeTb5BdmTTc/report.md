# Agents, codebases, and teams — Aditya Khandelwal, Amazon AGI Lab

Draft report for World's Fair video `aeTb5BdmTTc`. Catalog published date 2026-08-11. Storage `created_at` 2026-08-14T02:59:45.810Z is not a publication date (`tr-c1`). Status stays draft.

The division is Amazon AGI Lab, also written Amazon AGI Labs and Amazon AGI on the pages below. It is not Amazon the parent and it is not AWS. Earlier catalog talks from the same lab are Danielle Perszyk, Useful General Intelligence (`Dj0b_cEBHBI`, 2025-08-02, Amazon AGI SF Lab) and Antje Barth, Perception Agents (`2JX6JYyQG4Y`, 2026-07-23, Amazon AGI Lab). Neither has a committed bundle. This guide does not repeat them. The AWS talk titled Ship it! (`HT4l0DeP69I`, Mike Chambers) is a different division.

## What the pages establish

The YouTube title names Aditya Khandelwal and Amazon AGI Lab, and the visible upload line says 2026-08-11 (`ah-c1`). The speaker page says he is a member of technical staff and technical lead at Amazon AGI (`ah-c2`). The essay says he led a ten-person team for several months and that a personal agent setup broke on a shared production codebase (`ah-c7`).

Harness engineering, on that essay, is three practices: smart prompt injection, a repair loop that detects and removes slop, and continuous iteration (`ah-c3`). The slide caption adds a five-step playbook: do the basics, build one high-value skill, close the loop, get people invested, and iterate (`ah-c4`). No opened page names a framework product beyond that playbook (`ah-c11`). Adoption is framed as low fear and confident use, which a usage mandate does not measure (`ah-c14`).

ShipIt takes completed code to a pull request ready for review. It opens the pull request, handles descriptions and comments, and works through CI failures, often for more than an hour. The endpoint is review readiness, not production deployment (`ah-c5`). The essay also says the team wired issues and boards into the repo, added CI/CD and agentic reviews, and ran a nightly code gardener (`ah-c6`). The speaker page names the same pull-request skill and the review-burden reason for shared conventions (`ah-c15`). None of those pages names a repository, package, or commit for ShipIt or the gardener (`ah-c9`). None is an arXiv paper of this harness (`ah-c10`). The ten-person team is internal. No external customer or measured before-and-after is on the opened pages (`ah-c12`). The public demonstration is the talk and the essay (`ah-c13`).

The issue count is contested. The YouTube description says roughly 4,500 open issues from agents filing against each other. The essay says roughly 400–500 because agents were not wired together. The spoken transcript on the watch page says "4 or 500" (`ah-c8`).

## Docs beside the talk

Claude Code's memory page says to target under 200 lines per `CLAUDE.md` and to skip a file over 4 MiB (`mem-c1`). The skills page says to keep `SKILL.md` under 500 lines (`mem-c2`). The Agent Skills overview loads metadata at startup, the body when triggered, and extra files only when read (`mem-c3`). The specification says a skill is a directory with `SKILL.md`, with name and description caps, and the same under-500-line guidance (`mem-c4`). Anthropic's 2025-10-16 article describes those three disclosure stages (`mem-c5`).

The talk's own Q&A, on the essay, sets an approximately 100-line `SKILL.md` limit as a team convention and keeps `CLAUDE.md` or `AGENTS.md` as a thin index (`mem-c6`). The essay calls the 500K, 750K, and million-token compaction example illustrative. It separately treats roughly 20–25K startup tokens, and growth toward 40–50K, as his diagnostic expectations rather than universal thresholds (`mem-c7`). The opened docs do not state the 100-line cap or those token figures (`mem-c10`). `anthropics/skills` at commit `e4bb5d960d87126ff3b3a8af1a104b7db67560ba` is Anthropic's example repository, not this lab's skill (`mem-c8`, `mem-c12`).

SkillJuror, arXiv 2606.11543, submitted 2026-06-10, studies progressive disclosure as a concise root file plus on-demand resources and links code at `zhiyuchen-ai/skill-juror` (`mem-c9`). That repository was not opened, and the abstract does not say the paper is this lab's playbook (`mem-c11`).

## Open questions

A public ShipIt or code-gardener repository, an external case study with a measured result, and a reconciliation of 400–500 versus 4,500 issues are not in the opened pages (`ah-c8`, `ah-c9`, `ah-c12`).

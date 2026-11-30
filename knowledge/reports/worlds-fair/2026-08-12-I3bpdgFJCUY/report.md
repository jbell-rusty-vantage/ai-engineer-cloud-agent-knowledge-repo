# LLM knowledge bases, from a notes folder to a morning wiki

Video `I3bpdgFJCUY`, catalog title LLM Knowledge Bases: a practical guide — Ben Holmes, Warp. Catalog Published date 2026-08-12 (`c2`). The transcript object was stored at 2026-08-14T02:59:15.565Z, which is not a publication date (`c3`). Bundle status is draft.

## Question

What do Ben Holmes's skills repo, Karpathy's llm-wiki gist, Hubble, and Warp's Oz docs establish about the knowledge-base method in this talk?

## Findings

Holmes says he is developer relations at Warp. He mentions the terminal and a cloud platform for software factories, then says today he is talking about LLM knowledge bases (`c1`, `c4`). The app he shows is Hubble. The close says hub.md (`c4`). The homepage and the repository are hubble.md, a free open-source Markdown and HTML notepad (`c10`, `c16`).

The method has three published layers. Karpathy's April 4, 2026 gist is an idea file: immutable raw sources, a model-written wiki, and a schema, with no arXiv id and no implementing repository except the optional search tool `tobi/qmd` (`c6`, `c13`, `c29`). Holmes's README turns that into `raw/`, `wikis/`, and `tags.md`, installed with `npx skills add bholmesdev/llm-knowledge-base-skills` (`c11`). enrich-note stamps `enrichedAt`, reuses a tag registry, may look up a source URL, and writes related wikilinks (`c12`). The recording names Exa as the search fallback. The skill file does not (`c5`, `c34`).

Capture is a side path. He cites about 200 words per minute and about $20 for Voice Inc as his own figures, and Handy is the open-source on-device app the README describes (`c8`, `c14`). Whisper Flow was not resolved to one product URL (`c31`).

He says the graph is HTML and Tailwind an agent built inside the notes app, not a separate install (`c9`). The skills-repo file calls `hubble.files.list` and `hubble.files.safeRead` (`c17`). His July 6, 2026 post is the public walkthrough of the same vault (`c15`).

Oz is how he runs that work off the laptop. The February 10, 2026 newsroom note launches Oz as Docker sandboxes (`c22`). The blog says an environment is a Docker container, a git repo, and startup commands, and it does not print a publication date in the captured body (`c21`). The setup skill always uses image `warpdotdev/dev-base:latest-agents`, installs Obsidian Headless, syncs a vault, and schedules nightly enrich plus a weekly wiki refresh on `kimi-k26-fireworks` (`c18`). Obsidian Headless needs Node.js 22, runs without the desktop app, and should not share a device with desktop Sync (`c19`, `c20`, `c33`). The recording calls Docker optional. The published command does not (`c7`, `c32`).

Scheduled agents on Warp's docs start from a clean session via `oz schedule create` (`c23`). The quickstart example skill is bug triage, not this vault (`c24`). Codex app Automations, introduced February 2, 2026, are the local contrast, with cloud triggers still described as work in progress (`c28`). Rectangle Health's Rex on the Oz product page is a Slack and Jira coding teammate, 35,000 lines a week, and is not this notes pipeline (`c27`). oz.dev is linked from the July 6 post. That page was not fetched (`c30`).

## Open questions

- No arXiv paper for the gist or for Oz was on the captured pages (`c29`).
- Whisper Flow has no settled product URL (`c31`).
- The bodies of oz.dev and warp.dev/os were not captured (`c30`).
- The in-talk overnight run has no public log. The blog and the setup skill document the schedules (`c15`, `c18`).

## Audiences

Course notes and market notes are in `guide.md`. They cite the claim ids above.

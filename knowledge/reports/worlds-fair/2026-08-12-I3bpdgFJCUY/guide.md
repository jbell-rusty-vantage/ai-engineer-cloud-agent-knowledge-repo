# Guide: a personal LLM knowledge base, then a scheduled Oz run

Video `I3bpdgFJCUY`. Speaker: Ben Holmes, developer relations at Warp (`c1`). Catalog Published date 2026-08-12 (`c2`). Storage time 2026-08-14T02:59:15.565Z is not that date (`c3`). This guide follows two categories. Claim ids point at `claims.jsonl`. Status of the bundle is draft.

Earlier catalog talk this guide does not restate: Ben Holmes, Warp, `y6L5RkEqQ8g`, ChatGPT is poorly designed. So I fixed it, published 2025-06-03. Same person and company. The subject is a ChatGPT design fix, not this knowledge-base pipeline. A topic neighbor with different speakers is `ZRM_TfEZcIo`, Turn 10,994 Notes Into Memory, Paul Iusztin and Louis-François Bouchard, ai-research-os, published 2026-06-26.

The August packet's primary category was AI Platforms & Developer Tooling. The recording says today he is talking about LLM knowledge bases, after mentioning Warp's terminal and its software-factory platform (`c4`). Platforms stay as the second direction because Oz is the substrate that runs the skills (`c7`, `c18`).

## Prerequisites

- Node.js 22 or later if you install Obsidian Headless (`c19`, `c33`).
- A public Docker image if you create an Oz environment the way the docs require (`c25`). Holmes's published setup uses `warpdotdev/dev-base:latest-agents` (`c18`).
- The skills repo, if you want the vault layout and the enrich skill (`c11`, `c12`). No arXiv paper implements this method (`c29`).

## Retrieval, search, and knowledge

### Entity

Ben Holmes is developer relations at Warp (`c1`). Warp is the company. Hubble is the notes app he built. The repository and the homepage call it a free open-source notepad for a person and their agents, backed by Markdown and HTML (`c10`, `c16`). The recording's close says hub.md (`c4`). That spoken host is not the app page at hubble.md (`c16`).

Andrej Karpathy is the author of the gist Holmes credits (`c6`, `c13`). The gist page does not name an employer. Handy is the open-source dictation app in the capture step (`c8`, `c14`). Whisper Flow stays an unresolved name (`c31`).

### Industry

The offer is a personal pipeline: capture messy notes, enrich them, compile a wiki, and draw HTML views (`c4`, `c15`). Holmes's July 6, 2026 post is his own walkthrough of that vault, not a third-party customer study (`c15`).

He tells the room voice dictation is about 200 words a minute by his own belief, and that he pays about $20 for Voice Inc updates (`c8`). Those figures are the recording. The Handy page documents on-device transcription and does not state a price (`c14`).

### Technical research

The gist keeps raw sources immutable, has the model write a markdown wiki, and puts the conventions in a schema file. It says it is an idea, not one implementation (`c13`). The only repository that idea text names is optional local search, `tobi/qmd`. Holmes's skills repo instantiates the split as `raw/`, `wikis/`, and `tags.md` (`c11`).

enrich-note skips a note that already has `enrichedAt`, then stamps that field. It reuses `tags.md` and tells the agent to be reluctant to add tags. It may research a source URL. The skill file does not name Exa (`c12`, `c34`). The recording does (`c5`).

The graph view is HTML and Tailwind an agent built inside the notes app, not a separate install (`c9`). `thought-constellation.html` calls `hubble.files.list` and `hubble.files.safeRead` (`c17`).

Gist log query copied from the idea file (`sn5`, `c13`):

```shell
grep "^## \[" log.md | tail -5
```

### Setup

Install the skills (`sn2`, `c11`):

```shell
npx skills add bholmesdev/llm-knowledge-base-skills
```

Vault layout from the README (`sn3`, `c11`):

```text
your-vault/
├── raw/       # raw, unfiltered notes — agents read these, never rewrite them
├── wikis/     # generated wikis — agents own this layer
└── tags.md    # the tag registry — seeded by enrich-note on first run
```

Related-section shape from the skill (`sn4`, `c12`):

```markdown
## Related

- [[raw/2026-01-05-the-secret-of-our-success-alloparenting-917xzs8m.md|Alloparenting]]
```

Hubble compiles from the repo with pnpm (`sn1`, `c10`). The homepage download is the `desktop-v0.4.0` AppImage and shows no commit SHA (`c16`).

```shell
pnpm install
pnpm bundle:desktop:mac
# or for windows:
pnpm bundle:desktop:win
# or for linux:
pnpm bundle:desktop:linux
```

### Failure modes

Agents invent tags unless the skill tells them not to (`c5`, `c12`). There is no paper and no arXiv id for the method (`c29`). The $20 Voice Inc figure and the 200-words-per-minute line are the speaker's, not a cited measurement (`c8`).

## AI platforms and developer tooling

### Entity

Oz is a Warp product (`c7`, `c15`, `c22`). The February 10, 2026 newsroom note is the dated launch (`c22`). The Oz blog says environments are Docker containers plus git repositories plus startup commands, and it does not print its own publication date in the captured body (`c21`). Codex is an OpenAI app. Its February 2, 2026 post describes scheduled Automations and says cloud triggers were still being built (`c28`). Obsidian Headless is Obsidian's no-desktop sync client, distinct from Obsidian CLI (`c19`).

### Industry

Warp's newsroom says Oz sandboxes agents with Docker and that Warp is used by over 700,000 developers (`c22`). The Oz product page's Rectangle Health example is Rex, a Slack and Jira teammate that writes 35,000 lines a week, under a heading about 54% of its own code (`c27`). That is a coding-agent deployment. It is not this notes vault.

Holmes's post links `https://oz.dev/` (`c15`, `c30`). The bodies of oz.dev and warp.dev/os were not fetched (`c30`). The recording also says warp.dev/os (`c7`).

### Technical research

Scheduled agents run in the background on Warp's infrastructure. Each run starts from a clean session. `oz schedule create` needs a name, a cron schedule, and a prompt or skill (`c23`). The quickstart's example skill is `github-bug-report-triage`, which is not the vault skill (`c24`).

The published vault setup always passes `--docker-image warpdotdev/dev-base:latest-agents` (`c18`). The recording calls Docker optional (`c7`, `c32`). The self-hosted worker README lists Docker, Direct, Kubernetes, and Command backends and marks Docker as the recommended daemon for task containers (`c26`). That worker page is the self-host surface, not the command Holmes published.

Codex Automations, on the February 2 post, still depend on the computer being open until cloud triggers exist (`c28`). That matches the contrast Holmes draws (`c7`).

### Setup

Obsidian Headless (`sn6`, `sn7`, `c19`):

```shell
npm install -g obsidian-headless
ob login
```

Do not run desktop Sync and Headless Sync on the same device (`c20`).

Oz environment from the setup skill (`sn8`, `c18`). `VAULT_NAME` is a placeholder in the skill. The token is an environment variable, not a value copied here.

```bash
oz environment create \
  --personal \
  --name "Knowledge base automation" \
  --docker-image "warpdotdev/dev-base:latest-agents" \
  --repo "bholmesdev/llm-knowledge-base-skills" \
  --setup-command 'npm install -g obsidian-headless' \
  --setup-command 'mkdir -p ~/.obsidian-headless && printf "%s" "$OBSIDIAN_AUTH_TOKEN" > ~/.obsidian-headless/auth_token' \
  --setup-command 'mkdir -p ~/vault && cd ~/vault && ob sync-setup --vault VAULT_NAME && ob sync'
```

Schedules from the same skill (`sn9`, `c18`): nightly enrich at `0 8 * * *`, weekly wiki refresh at `0 8 * * 1`, model `kimi-k26-fireworks`.

```bash
oz schedule create \
  --personal \
  --name "Enrich notes loop" \
  --cron "0 8 * * *" \
  --environment "ENV_ID" \
  --model kimi-k26-fireworks \
  --skill "bholmesdev/llm-knowledge-base-skills:enrich-notes-loop-cloud" \
  --prompt 'Run the enrich-notes-loop-cloud skill.'

oz schedule create \
  --personal \
  --name "Refresh wikis" \
  --cron "0 8 * * 1" \
  --environment "ENV_ID" \
  --model kimi-k26-fireworks \
  --skill "bholmesdev/llm-knowledge-base-skills:refresh-wiki-cloud" \
  --prompt 'Run the refresh-wiki-cloud skill.'
```

### Failure modes

Treating Docker as optional will not match the published setup command (`c32`). Treating Rectangle Health's line counts as this talk's result mixes two Warp surfaces (`c27`). A paper hunt on the gist and on the Oz pages did not find an arXiv id (`c29`).

## Course-platform notes

Prerequisites are the gist, the skills README, and the Obsidian Headless install section (`c13`, `c11`, `c19`).

Learning objectives: separate the Karpathy idea file from Holmes's `raw/` `wikis/` `tags.md` layout (`c11`, `c13`); state that enrich-note does not name Exa even though the recording does (`c5`, `c34`); state that the setup skill always sets a Docker image (`c18`, `c32`).

Discussion prompt: which sentence in `c7` is the speaker's optional Docker line, and which flag in `c18` is the published image?

Claim ids: `c11`, `c12`, `c13`, `c18`, `c19`, `c32`, `c34`.

## Market-research notes

Actors: Ben Holmes, Warp, Oz, Obsidian Headless, Hubble, OpenAI Codex (`c1`, `c16`, `c19`, `c22`, `c28`).

Offers: the skills repo and the July 6, 2026 walkthrough (`c11`, `c15`); Oz cloud schedules dated from the February 10, 2026 newsroom note (`c22`); Rectangle Health as a different Oz coding deployment (`c27`).

Dates: catalog published 2026-08-12 (`c2`); storage created_at 2026-08-14T02:59:15.565Z (`c3`); gist 2026-04-04 (`c13`); Holmes post 2026-07-06 (`c15`); Oz newsroom 2026-02-10 (`c22`); Codex app post 2026-02-02 (`c28`).

Claim ids: `c2`, `c15`, `c22`, `c27`, `c28`, `c30`.

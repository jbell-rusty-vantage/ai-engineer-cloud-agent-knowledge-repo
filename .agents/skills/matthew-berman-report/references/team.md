# Team

The parent leads one video. Cursor subagent types match the file names in `.cursor/agents/`. On a provider that does not load those types, read the file as the role brief and do the role in a separate step. Pass the video id and the run directory.

Do not delegate to World's Fair roles or mission roles. `timeline-synthesizer` is the World's Fair timeline. This corpus uses `berman-timeline`.

## Order

1. Parent: `berman-next`, transcript download, and the `summarizing` ledger line.
2. `berman-summarizer`. The summary of what he says is required and has equal weight with the later research.
3. `berman-context`. At most five Tavily searches and five Firecrawl opens.
4. Parent synthesis: `report.md` and the rest of the bundle in `knowledge/automations/matthew-berman-video.md`. The summary and the context results both appear in the report.
5. `berman-timeline` during that synthesis, after the report claims exist.
6. Parent: `reported` ledger line, commit, and pull request.
7. `berman-drive` only after the merge, into `knowledge/ledger/matthew-berman/drive.json`.

## What each role returns

| Role | File | Must return | Must not |
| --- | --- | --- | --- |
| `berman-summarizer` | `.cursor/agents/berman-summarizer.md` | `summary.md`, `entities.json`, and `claims.json` in the run directory | Search the web, write the timeline, or paste the transcript |
| `berman-context` | `.cursor/agents/berman-context.md` | `context.json` with at most five queries, at most five opened URLs, and `published_on` | Crawl the channel, exceed five searches or five opens, or write the summary |
| `berman-timeline` | `.cursor/agents/berman-timeline.md` | One new timeline line and one markdown entry, written at synthesis | Reorder the queue, rewrite an earlier summary, or search |
| `berman-drive` | `.cursor/agents/berman-drive.md` | Drive folder id under `matthew-berman-bundles` and `transmission.json` | Upload into `agent-research-bundles`, or upload the transcript |

## Checks the parent keeps

- The selected `oldest_first_index` is the next open index. A `summarizing` video is resumed first.
- `published_on` comes from the watch page. Storage `created_at` is the batch time, not a publication date.
- A claim that the video said something cites the transcript object. A claim about a model, price, or paper cites a page the context role opened.
- A snippet from search stays a lead until that page is opened.
- Course-platform and market-research notes cite claim ids.
- The timeline entry cites the bundle and the claim ids. It does not repeat the transcript.

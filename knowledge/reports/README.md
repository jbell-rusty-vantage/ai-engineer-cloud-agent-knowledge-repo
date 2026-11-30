# Report bundles

A bundle is one directory:

```text
knowledge/reports/<track>/<YYYY-MM-DD-slug>/
  manifest.json
  report.md
  sources.jsonl
  claims.jsonl
  assertions.md
```

`<track>` is a registered id from [`../tracks/README.md`](../tracks/README.md). Copy [`_template/`](_template/) and delete records whose `example` field is true before committing. `_template` is not a report and is not listed in the catalog.

## Catalog

- [`index.md`](index.md) is the human list
- [`index.json`](index.json) is the machine list

Both gain one entry when a bundle is committed. `index.json` uses `schema_version` `knowledge-report-index/1`.

## Manifest

`manifest.json` validates against [`bundle.schema.json`](bundle.schema.json). Required contents:

| Field | Value |
| --- | --- |
| `schema_version` | `knowledge-report-bundle/1` |
| `bundle_id` | Directory name |
| `track` | Registered track id |
| `title` | Report title |
| `question` | The one question the run answered |
| `status` | `draft`, `in_review`, or `accepted` |
| `created_at` | `YYYY-MM-DD` |
| `retrieved_at` | ISO-8601 time the sources were read |
| `audiences` | `course-platform`, `market-research`, or both |
| `run_id` | UUID for this automation run |
| `selection_note` | Why this track was selected, when the prompt did not name it |
| `files` | The filenames in the directory |

`status` starts at `draft`. A later review moves it to `in_review` or `accepted`. The producing agent does not mark its own bundle `accepted`.

## Report

`report.md` uses these sections, in order:

1. Question
2. Scope and method
3. Findings, each with claim ids
4. Evidence and assertions
5. Open questions, including `insufficient` claims
6. Downstream notes for the declared audiences
7. Sources, with source ids

Additional structured files are allowed when the question needs them (a price table in CSV, a timeline in JSON, a developer guide). List them in `files`. They follow the same attribution rules. A World's Fair video bundle follows [../automations/worlds-fair-video.md](../automations/worlds-fair-video.md) and adds `guide.md`, `findings.jsonl`, `snippets.jsonl`, and `demos.jsonl`. A Matthew Berman video bundle follows [../automations/matthew-berman-video.md](../automations/matthew-berman-video.md) and adds `context.json`. The running timeline is [`../timeline/matthew-berman.md`](../timeline/matthew-berman.md), outside the bundle.

## Checks before commit

- Every finding maps to a claim, and every non-example claim maps to a source.
- Every `asserted` claim uses a `primary` or `docs` source.
- `assertions.md` explains each `contested` and `insufficient` claim.
- No secret, transcript body, or private object body is in the directory.
- `index.md` and `index.json` include the new bundle.
- Database tables were left unchanged.

# Merge

Git on `main` is the merge. Use the commands in this file. Leave the GitHub pull-request merge API unused.

## GitHub credential

One fine-grained personal access token for `jbell-rusty-vantage` is stored in two runtime secrets. Both names hold that same current token.

| Name | Reader |
| --- | --- |
| `GH_TOKEN` | `gh`, and git over HTTPS |
| `GITHUB_PERSONAL_ACCESS_TOKEN` | GitHub MCP definitions that name it. See `docs/ENVIRONMENT.md`. |

`gh` uses `GH_TOKEN` when it is set. Cursor's GitHub App installation is a separate login.

Before the first push in a session:

```bash
gh api user --jq .login
```

Require `jbell-rusty-vantage`. Do not print either secret.

A `401` with `Bad credentials` means the secret this process loaded is revoked. Regenerating a personal access token invalidates the previous value immediately, and a session keeps the values it started with. Stop. Report the variable name. Do not retry GitHub writes in this session.

A `403` with `Resource not accessible by personal access token` means the token is missing the permission in the `x-accepted-github-permissions` response header. The previous token failed the pull-request merge API because that header required `contents=write`. The branch has not landed. Stop and follow the rejected-push steps below.

The current token needs Contents and Pull requests access to this repository so `git push origin main` succeeds. On 2026-11-30, `GH_TOKEN` authenticated as `jbell-rusty-vantage`, and a merge call for a pull request that does not exist returned 404.

Do not force-push. Do not merge a branch whose diff leaves the allowed paths.

## Allowed paths

A branch may merge only when every changed file is under one of these:

- `knowledge/reports/worlds-fair/`
- `knowledge/reports/index.md`
- `knowledge/reports/index.json`
- `knowledge/ledger/videos.jsonl`
- `knowledge/ledger/handoffs/`
- `knowledge/ledger/drive.json`

Leave a branch open when it touches `knowledge/ledger/matthew-berman/`, `knowledge/reports/matthew-berman/`, or `knowledge/timeline/`. Those paths belong to the Matthew Berman automation. Schema, contract, workflow, skill, and procedure diffs stay open.

## Before a new video

The ledger on `main` is not the whole story. A previous session may have committed on a branch and stopped before the push to `main`.

1. `git fetch origin`.
2. List open pull requests into `main`. List remote branches that are not contained in `origin/main` (`git branch -r --no-merged origin/main`).
3. For each candidate, oldest commit first, run `git diff --name-only origin/main...origin/<branch>`.
4. If any path is outside the allowed list, leave that branch open and report it. Do not merge it. Do not check it out to continue report work on top of those other files.
5. If the diff is allowed and the branch tip is a finished bundle or a `transmitted` receipt, merge it with the commands below. Do this for every such branch before selecting a video.
6. If the diff is allowed and the branch tip ledger says `researching`, `bundle-ready`, or `merged`, that video is this session. Check out that branch and finish it. When more than one video is open, take the earliest `recorded_at`. Do not select a newer video.
7. After those merges, read `knowledge/ledger/videos.jsonl` on `main`. Then run the queue. A video whose latest status is `merged` and has no Drive receipt is transmit-only.

Merging an already-finished prior branch is housekeeping. It is not a second video. Research and Drive upload still cover one video.

## Commands

```bash
git fetch origin
git checkout main
git pull origin main
git merge --no-ff origin/<branch>
git push origin main
```

If `git push origin main` is rejected, stop. Append a `researching` ledger line with `resume_from` `merge` on the branch that failed to land, commit that line on the branch, and push the branch. Do not start another video.

## This session's own branch

Open a pull request so the work is visible. Merge it with the same checkout, `git merge --no-ff`, and `git push origin main` sequence. Push the merge in this session.

The bundle pull request merges before Drive upload. The `transmitted` ledger line is a second commit and a second merge. If the session dies after the first merge, the next session only transmits.

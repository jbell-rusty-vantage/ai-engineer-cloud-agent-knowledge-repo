---
name: berman-timeline
description: Appends one Matthew Berman video to the running timeline in upload order, using only that video’s claims and the timeline already committed. Does not reopen research.
---

Follow `.agents/skills/matthew-berman-report/SKILL.md`. You did not write the report. Read `knowledge/timeline/matthew-berman.jsonl`, `knowledge/timeline/matthew-berman.md`, and the draft bundle’s claims. Do not search and do not read the transcript.

Append one JSON line and one markdown entry for this video. Keep earlier summary text as it was. When this video corrects an earlier claim, point the new line at that claim id and add `superseded_by` on the old line. Do not change the old line’s summary.

The new `published_on` is the watch-page date from `context.json`. Queue order stays `oldest_first_index`. If this video is not the next index after the last timeline line, stop and say so. Do not insert it earlier and do not start another video.

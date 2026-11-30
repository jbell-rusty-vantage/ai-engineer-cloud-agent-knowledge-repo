# Track: matthew-berman

Research on one video from Matthew Berman's YouTube channel, in upload order, added to a running timeline.

The session lead is [`.agents/skills/matthew-berman-report/SKILL.md`](../../.agents/skills/matthew-berman-report/SKILL.md). The procedure is [../automations/matthew-berman-video.md](../automations/matthew-berman-video.md). This track does not use the World's Fair queue, Drive catalog, or mission commands.

## A usable question

What does this video add to the channel timeline, and which concrete claim does a primary page support?

One video per bundle. The timeline across videos lives in [`../timeline/matthew-berman.md`](../timeline/matthew-berman.md).

## Corpus

Read on 2026-11-30 from Supabase project **supabase-blue-ocean**. Counts describe that read. Re-query with `npm run storage:context -- berman-next` before treating them as current.

| | |
| --- | --- |
| Bucket | `matthew-berman-transcripts` (private) |
| Object | `matthew-berman/<video-id>.txt` |
| Objects | 1,095 `.txt` files, 18,308,402 bytes |
| Size range | 107 bytes to 162,358 bytes |
| Shape | Plain UTF-8 caption lines. Not WebVTT. No timestamps in the file |

That read downloaded every object. Each byte length matched storage metadata. Every file decoded as UTF-8. None were empty. The bodies were not committed.

`npm run storage:context -- get` is the session's read. It writes the bytes under `artifacts/` and rejects an empty or non-UTF-8 object. World's Fair `queue` does not read this bucket.

Storage `created_at` for these objects is a batch on 2026-09-02. That is not a publication date.

## Order

The queue is the public uploads playlist for [Matthew Berman](https://www.youtube.com/@matthew_berman) (`UCawZsQWqfGSbCI5yjkdVkTA`, playlist `UUawZsQWqfGSbCI5yjkdVkTA`), reversed so the oldest upload is first. The playlist header on 2026-11-30 said 1,223 videos. All 1,095 transcript ids were in that playlist. The order file is [`../ledger/matthew-berman/publication-order.jsonl`](../ledger/matthew-berman/publication-order.jsonl).

The first queued transcript is `NH_dgSraJ2Y`. A watch-page read the same day showed the publish date Feb 5, 2023. The last queued transcript is `epogfA_0R4E`, with a watch-page date of Sep 1, 2026. Uploads newer than the stored transcripts wait until an object exists. Relative "ago" labels from the playlist were not stored as dates.

The watch page for the video in the session is the source for `published_on`. The order file is the source for which video comes next.

## Source preference

Prefer the stored transcript for what the video says. That summary has equal weight with the research that follows it. Prefer the watch page for the title and publish date. Prefer the lab, vendor, paper, or official repository for a concrete claim about a model, product, or price. A search snippet does not settle a claim. One video gets five Tavily searches and five Firecrawl opens. One open is the watch page.

## Boundaries

One video per session. Do not skip a short transcript. Do not write a person-level biography here; that question belongs on the `people` track. Leave database tables unchanged. Do not copy transcript bytes into git.

# Research tracks

A run selects exactly one track from this table. The track id is the directory name under [`../reports/`](../reports/).

| Id | Question the track can carry | Brief |
| --- | --- | --- |
| `worlds-fair` | What a World's Fair talk, speaker, tool, or transcript supports | [worlds-fair.md](worlds-fair.md) |
| `frontier-models` | What is true about a frontier model, lab, release, price, or access change | [frontier-models.md](frontier-models.md) |
| `developer-tooling` | What is true about a developer tool, SDK, framework, or workflow around those models | [developer-tooling.md](developer-tooling.md) |
| `people` | What primary sources establish about one named person | [people.md](people.md) |
| `matthew-berman` | What one Matthew Berman video adds to the channel timeline | [matthew-berman.md](matthew-berman.md) |

## Adding a track

1. Add `knowledge/tracks/<id>.md` with the question shape, source preferences, and boundaries.
2. Add a row to the table above.
3. Use `<id>` as the `track` value in new manifests.

An automation does not invent a track id inside a report directory. Course-platform and market-research are audiences on the manifest, recorded in [`../README.md`](../README.md).

## Selection

The automation prompt names the track. When the prompt names a question and no track, choose the single registered track whose question shape fits, and record that choice in the manifest `selection_note`. When two tracks fit, stop and ask for a track. When the prompt names `worlds-fair` and also asks for mission seed, claim, or intent execution, follow [`../../docs/OPERATING-GUIDE.md`](../../docs/OPERATING-GUIDE.md) for that mission work and still file any narrative under `knowledge/reports/worlds-fair/`. When the prompt names `matthew-berman`, follow [`../automations/matthew-berman-video.md`](../automations/matthew-berman-video.md) and do not use the World's Fair queue.

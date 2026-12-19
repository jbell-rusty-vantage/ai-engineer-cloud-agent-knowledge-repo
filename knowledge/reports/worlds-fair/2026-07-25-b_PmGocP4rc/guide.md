# Guide — b_PmGocP4rc

Status is draft. Spoken strings and printed strings stay separate. The recording says Mayur, with Character for a bit over 2 years, and the close says Mayor (`c1`). YouTube, the talk page, and the speaker page print Maor Bril (`c2`, `c3`, `c4`). Those strings were not equated (`c5`). Continuity found no earlier Character.ai talk (`c36`). The talk names no division. Character.ai is not a mega-company. AWS is not Amazon.

## evaluation_testing_benchmarking

### Prerequisites

The catalog date is 2026-07-25. Storage `created_at` is 2026-08-22T20:33:22.095Z and is not a publication date (`c6`). A reader needs the split between frame checks and story checks (`c11`, `c12`).

### Setup

JudgeJudy README at commit `73cd87e150af7a8577f2732b5337814cfc8d2f7f` prints (`c30`, `sn1`, `sn2`, `sn3`):

```text
make build
```

```text
make install
```

```text
pip install -r python/requirements.txt
```

LPIPS README prints (`c33`, `sn6`):

```text
pip install lpips
```

### Configuration

`examples/video_eval.yaml` at that commit uses WaveSpeed Seedance and five evaluators, including `temporal_consistency` and `clip_temporal` (`c32`). The recording does not name that YAML.

### Code

The README video example is (`c30`, `sn4`):

```text
judgejudy run examples/video_eval.yaml --report report.html
```

### Failure modes

V1 scored 9.2 on camera work for a 4-second still (`c19`, `c20`). Pairwise comparison is the recording's replacement for 1-to-10 scores (`c15`).

### Entity

Heard Mayur and Mayor are not printed Maor Bril (`c5`). Heard Character is not printed Character.ai except where the recording says Character AI (`c7`).

### Industry

The about page describes Character.AI as interactive entertainment operated by Character Technologies Inc. (`c8`). The YouTube description says every AgentX release clears an eval wall (`c24`). The recording does not say AgentX.

### Technical research

CLIPScore arXiv 2104.08718 measures image-text compatibility for captioning (`c13`). LPIPS arXiv 1801.03924 measures perceptual image similarity (`c14`). Neither abstract is a video-story method. The distilled judge has no opened paper (`c38`).

### Course-platform notes

Keep heard metric names off printed paper names unless the cited page uses both (`c11`, `c12`, `c13`). Ask why a 9.2 camera score can sit on a still frame (`c19`).

### Market-research notes

Actors are the heard Character speaker and the printed Character.ai organization (`c1`, `c2`, `c8`). The public offer on the opened pages is the JudgeJudy harness (`c30`). No price is on those pages.

## multimodal_realtime_systems

### Prerequisites

Story, pacing, and sound are axes the recording says exist across time (`c11`, `c23`).

### Setup

The public video example scores audio-visual sync with `audio-stt-judge` (`c32`). That YAML is not named in the recording.

### Failure modes

Lip sync is unsolved in the recording and on the talk page (`c25`, `c26`). Heard Atmos was not equated to Dolby (`c25`).

### Technical research

The recording says Atmos plus a sound spike at a key-frame timestamp, and that the model does not identify the sound itself (`c25`).

## ai_data_engineering

### Technical research

The recording says badness was manufactured by corrupting good videos or generating slop, then real footage was paired with AI footage under consistent encoding and the same annotation (`c21`). The talk page says pairs came from misordered shots or corrupted frames, with a pinch of generated content (`c22`).

### Course-platform notes

Ask why pairing real and AI footage can train an AI detector (`c21`, `c22`).

## post_training_continual_learning

### Technical research

The recording says the small VLM was chosen after earlier post-training experience with Quan (`c17`). The YouTube description prints Qwen3-VL and Bradley-Terry (`c16`). The talk-page slide prints Qwen3-VL-8B; the essay says the exact variant is not identified (`c18`). Heard Fable stays separate from Claude Fable (`c37`). No training repository was opened (`c38`).

### Setup

OpenTelemetry docs print the gRPC default `http://localhost:4317` (`c34`). The JudgeJudy README prints the same endpoint for metrics export (`c31`, `sn5`). Heard hotel telemetry was not equated to that printed name (`c28`).

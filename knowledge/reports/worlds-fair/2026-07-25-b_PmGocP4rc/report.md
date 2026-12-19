# Evaling Video Slop — b_PmGocP4rc

## Question

What do the storage transcript, the YouTube page, the talk page, JudgeJudy, CLIPScore, and LPIPS establish about b_PmGocP4rc, keeping spoken names separate from printed names?

## Scope and method

Track `worlds-fair`. Catalog `published_on` is 2026-07-25. Storage `created_at` is 2026-08-22T20:33:22.095Z and is not a publication date (`c6`).

Tavily MCP and HTTPS returned HTTP 432. Direction scouts returned empty shortlists (`c35`). The parent pass opened the YouTube page, the talk page, the speaker page, the Character.AI about page, `character-ai/judgejudy`, CLIPScore, LPIPS, and OpenTelemetry docs with Firecrawl, GitHub reads, and Context7 HTTPS. The August packet was a lead, not evidence. Transcript text is not copied.

Continuity found no earlier Character.ai talk and no person match (`c36`).

## Findings

- The recording says Mayur, with Character for a bit over 2 years, and the close says Mayor. It does not say a surname (`c1`). YouTube, the talk page, and the speaker page print Maor Bril (`c2`, `c3`, `c4`). Those strings were not equated (`c5`).
- The recording says Character, and a later question says Character AI. The catalog cell prints Character.ai (`c7`). The about page prints Character.AI and Character Technologies Inc. (`c8`).
- Heard generation models are Kling, SeaDance, VEO, and Sora (`c9`). The talk-page essay prints Kling, Seedance, Veo, and Sora (`c10`).
- Heard clip score and LP IPS stay separate from printed CLIPScore, CLIP score, and LPIPS (`c11`, `c12`). CLIPScore arXiv 2104.08718 is an image-captioning metric (`c13`). LPIPS arXiv 1801.03924 is a perceptual image metric (`c14`).
- The recording argues pairwise comparison over 1-to-10 scores (`c15`). The YouTube description prints Qwen3-VL and Bradley-Terry (`c16`). The recording says Quan and does not say those printed names (`c17`). The talk-page slide names Qwen3-VL-8B; the essay says the exact Qwen variant is not identified (`c18`).
- V1 9.2 on a 4-second still is in the recording and on the talk page (`c19`, `c20`). Dataset repair is in both (`c21`, `c22`).
- The recording says put eval in the generation loop (`c23`). The YouTube description says CI and AgentX; the recording does not (`c24`).
- Atmos and unsolved lip sync are in the recording (`c25`). The talk page also says lip sync remains unresolved (`c26`).
- Judge Judy 10 to 15 minute annotation is in the recording; the essay prints 10–15 minutes (`c27`).
- Heard hotel telemetry and Judge Judy stay separate from printed OpenTelemetry and JudgeJudy (`c28`, `c29`). The README at `73cd87e1` documents OpenTelemetry metrics, not judge traces (`c30`, `c31`).
- No training repository or paper for the distilled judge was found (`c38`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1` | asserted | `s1` |
| `c2` | asserted | `s3` |
| `c3` | asserted | `s4` |
| `c4` | asserted | `s5` |
| `c5` | asserted | `s1`, `s3`, `s4`, `s5` |
| `c6` | asserted | `s2` |
| `c7` | asserted | `s1`, `s2` |
| `c8` | asserted | `s6` |
| `c9` | asserted | `s1` |
| `c10` | asserted | `s1`, `s4` |
| `c11` | asserted | `s1` |
| `c12` | asserted | `s1`, `s3`, `s4` |
| `c13` | asserted | `s4`, `s9` |
| `c14` | asserted | `s10` |
| `c15` | asserted | `s1` |
| `c16` | asserted | `s1`, `s3` |
| `c17` | asserted | `s1` |
| `c18` | contested | `s4` |
| `c19` | asserted | `s1` |
| `c20` | asserted | `s4` |
| `c21` | asserted | `s1` |
| `c22` | asserted | `s4` |
| `c23` | asserted | `s1` |
| `c24` | asserted | `s1`, `s3` |
| `c25` | asserted | `s1` |
| `c26` | asserted | `s4` |
| `c27` | asserted | `s1`, `s4` |
| `c28` | asserted | `s1` |
| `c29` | asserted | `s4` |
| `c30` | asserted | `s7` |
| `c31` | asserted | `s7` |
| `c32` | asserted | `s8` |
| `c33` | asserted | `s11` |
| `c34` | asserted | `s13` |
| `c35` | asserted | `s14` |
| `c36` | asserted | `s2` |
| `c37` | asserted | `s1` |
| `c38` | insufficient | `s4`, `s7`, `s14` |

## Open questions

- Whether heard Quan is the printed Qwen3-VL-8B checkpoint remains unsettled by the recording (`c17`, `c18`).
- Whether heard hotel telemetry is the OpenTelemetry request printed on the talk page remains unsettled by the recording (`c28`, `c29`).
- The distilled judge has no opened paper and no opened training repository (`c38`).

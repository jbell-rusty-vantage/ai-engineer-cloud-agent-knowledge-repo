# Wearing the Agent: From Group Chats to Glasses

> Draft. Status stays `draft`.

## Question

What do the recording, the conference pages, the papers those pages name, and the public repositories establish about World's Fair talk `s67bE2Ur3bY`?

## Scope and method

Track `worlds-fair`. Catalog `published_on` is 2026-07-29. Storage `created_at` is 2026-08-16T23:00:16.529Z. `date_basis` is `catalog_published`. Tavily MCP and the HTTPS search API returned HTTP 432, so discovery used the conference URL pattern and URLs the talk page printed. Firecrawl opened those pages. GitHub read the jataayu README at commit `c1e092bd8255bc45d8ef6d37eb806fa5774e5278` and the LRE README commit `1aa51d672d772b27a272cab1393cd9968c13d158`. Context7 had no library id for jataayu, Judith, or LRE (`c22`).

## Findings

The recording describes a personal agent, Judith, in a group and on glasses, and splits the harness into a guard, memory, and routing (`c3`, `c5`). The speaker page prints Sai Krishna Rallabandi and Fidelity Investments. The Fidelity homepage does not describe this system (`c4`, `c6`). Continuity `match_count` is 0.

The public security package is `saikrishnarallabandi/jataayu`. The README that contains the install block is dated 2026-12-12, after the talk (`c14`). The talk page's InjecAgent slide says 50 percent and 66 percent. The InjecAgent abstract says ReAct-prompted GPT-4 was vulnerable 24 percent of the time (`c9`, `c10`). The spoken "around 90 percent of the attacks" is not Runtime Skill Audit's 90.0 percent accuracy and is not When Safe Skills Collide's 18.2 percent validity (`c13`).

The memory title on the talk page matches arXiv 2606.20954. The method section that was read is the 2026-09-03 revision (`c16`, `c17`). The User as Engram draft linked from the talk page proposes a hash-slot insert instead of a per-user LoRA (`c19`). No KV-cache injection repository and no finished when-to-speak repository were found (`c20`, `c21`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1` | asserted | `s2` |
| `c3` | asserted | `s1` |
| `c4` | asserted | `s4` |
| `c5` | asserted | `s3` |
| `c9` | asserted | `s1`, `s3` |
| `c10` | asserted | `s13` |
| `c13` | contested | `s1`, `s11`, `s12` |
| `c14` | asserted | `s7` |
| `c16` | asserted | `s14`, `s3` |
| `c17` | asserted | `s14` |
| `c19` | asserted | `s16`, `s3` |
| `c20` | insufficient | `s3` |
| `c25` | asserted | `s3`, `s5`, `s6`, `s7`, `s10` |

## Open questions

- No Smriti repository was opened (`c25`).
- The companion page's 57 days and 77,919 steps are not the recording's eight months (`c8`).
- ColluSkill postdates the talk and is not the citation (`c24`).

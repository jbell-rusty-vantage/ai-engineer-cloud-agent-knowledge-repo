# Assertions

| Claim | Assertion | Locator |
| --- | --- | --- |
| c1 | asserted | Storage introduction and scale section: Ar Borutki, 3 million, 14 million, 20,000 |
| c2 | asserted | YouTube title, Uploaded at 2026-07-28, Length 21:39, description and speaker links |
| c3 | contested | Title 2 Million versus storage and description 3 million |
| c4 | asserted | YouTube description: Lucene, Atlas metadata, S3, $search, CastAI, HPA, KEDA |
| c5 | asserted | Storage heard forms, plus the close that uses the word HPA and does not say KEDA |
| c6 | asserted | arekborucki.cloud H1, Data Engineer role, profile.json models 3000000 |
| c7 | asserted | Champions H1 Arek Borucki, STACKIT sentence, Connect with Arkadiusz |
| c8 | asserted | Hub index: over 3M models, 1M datasets, 2M AI apps, Xet, no MongoDB |
| c9 | asserted | Xet page: pointer files and remote storage like Amazon S3; commit 612e0ffb on 2026-10-06 |
| c10 | insufficient | hub-docs code search total_count 0; no Hub server repo; no arXiv id |
| c11 | asserted | $search definition, Atlas and 8.2 compatibility, syntax prototype |
| c12 | asserted | autocomplete index type, bm25 default, analyzer lucene.keyword |
| c13 | asserted | Lucene Core is a Java library; lucene.keyword is an analyzer name, not a wrapper sentence |
| c14 | asserted | Hidden member: priority 0, direct connection, reporting, no mongos path |
| c15 | asserted | Storage: primary writes, hidden node, sharding next, 10 to 500 |
| c16 | asserted | Commit da7c5863: CPU utilization, average memory utilization, averageUtilization 60; storage close says HPA |
| c17 | asserted | KEDA README 8e9247db feeds HPA; deploy page Helm block links v2.21.0 |
| c18 | contested | Storage future keta/KDA versus description present KEDA; docs omit event loop utilization |
| c19 | asserted | Cast AI page adds nodes for unschedulable pods; description says CastAI; page does not name the hub |
| c20 | insufficient | No named customer and no arXiv id; Tavily HTTP 432 |
| c21 | asserted | Ledger J4_jCrTxMkk is Merve Noyan, Hugging Face, division null |
| c22 | asserted | git xet install at hub-docs 4e294e46, lines 135-137, dated 2026-12-18 |

Search snippets were not used as evidence. Tavily MCP and the HTTPS API returned HTTP 432. Context7 MCP was over quota. The HTTPS API returned library ids with no version for Hub docs, MongoDB Atlas, Kubernetes, and Cast AI, and version 2.22 for KEDA, which the deploy page's v2.21.0 links do not use. Status of this bundle stays `draft`.

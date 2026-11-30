# Assertions

`retrieved_at` for this run is 2026-11-30T03:13:00Z. Asserted claims use a primary page or a primary index record that was opened. Google Patents pages print an assignee-accuracy disclaimer; assignee sentences below mean the page displayed that assignee.

## Asserted

- `c1` asserted from `s1`, biography paragraph.
- `c2` asserted from `s2`, author lines.
- `c3` asserted from `s25` and `s39`.
- `c5` asserted from `s8`.
- `c8` asserted from `s1`.
- `c9` asserted from `s5`, Leadership.
- `c11` asserted from `s22`.
- `c13` asserted from `s7`.
- `c15` asserted from `s6` and `s39`.
- `c17` asserted from `s4` and `s1`.
- `c18` asserted from `s1`.
- `c19` asserted from `s26`.
- `c21` asserted from `s1`, `s2`, and `s4`.
- `c25` asserted from `s1`.
- `c26` asserted from `s3`.
- `c28` asserted from `s16`, result US11737701B2.
- `c30` asserted from `s19`.
- `c31` asserted from `s20`.
- `c32` asserted from `s17` and `s18`.
- `c36` asserted from `s31`.
- `c37` asserted from `s32`, `s33`, and `s30`.
- `c38` asserted from `s28`.
- `c39` asserted from `s23`. The sentence is his. The CODATA comparison is not separately asserted.
- `c40` asserted from `s27`.
- `c43` asserted from `s24`. The sentence is a prediction he wrote, not a reported measurement.
- `c45` asserted from `s22`, `s1`, and `s2`.
- `c49` asserted from `s34`.
- `c50` asserted from `s36`.
- `c51` asserted from `s35`.
- `c52` asserted from `s37`.
- `c53` asserted from `s14`.
- `c54` asserted from `s5`.
- `c55` asserted from `s22`.
- `c56` asserted from `s38`, Harvard Physics affiliation under his name.

## Provisional

- `c14` is provisional because the CV states Founder and Managing Partner of Reified for 2019–Present, and the company page confirms the founder role and the link to alexwg.org, while the company page does not use Managing Partner and the CV PDF has no printed date.
- `c16` is provisional for the 2011–Present span. The CV states Founder, President, and Chief Scientist of Gemedy. The 2019 AIPR PDF prints Gemedy, Inc. under his name. gemedy.com and www.gemedy.com returned HTTP 404, so a current employer page was not read.
- `c42` is provisional because the Chain Theory post and the 23 October 2026 manuscript state a distance from CODATA 2022, and the cited CODATA paper was not opened.

## Contested

- `c6` is contested because the OpenAlex author record A5025858054 reports `works_count` 24 and the works query for that same author id returned `meta.count` 21.
- `c10` is contested because his homepage says Founder and Chief Scientist of Physical Superintelligence, and the PSI leadership page says Chief Scientist and Chief of Strategy and does not use Founder.
- `c20` is contested because his homepage says he co-hosts Moonshots, and the XPRIZE page of 26 September 2026 lists him among the Moonshot Mates with Peter Diamandis. The two pages name the same program and do not use the same role word.
- `c22` is contested because the homepage, the publications page, and the CV agree on a list of 24 works, while the indexes that were opened do not reproduce that list: OpenAlex returned 21 works, arXiv returned one preprint, DBLP returned five records, Semantic Scholar split the name across two author ids (12 and 7 papers), ORCID listed no works, and INSPIRE returned no literature.
- `c23` is contested because his publications page cites Journal of Cellular Automata volume 4, pages 27–36 (2008), DBLP cites volume 3, issue 1, pages 27–36 (2008), and the PDF he hosts is an author copy labeled volume 0, pages 1–9.
- `c24` is contested because OpenAlex records DOI 10.1109/icalt.2006.1652568 and Semantic Scholar records DOI 10.1109/ICALT.2006.267 for the same 2006 ICALT title. The hosted PDF states the Harvard Physics affiliation and does not print a DOI on the page that was read.
- `c27` is contested because the homepage says he has been granted 26 patents, the patents page labels 7 rows as U.S. Patent, 10 as U.S. Patent Application, and 9 as U.S. Provisional Patent Application, and the CV counts 26 issued, pending, and provisional patents.
- `c29` is contested because the CV calls the lead-placement title U.S. Patent Application 17/240,809 (2021), and the patents page plus Google Patents US11737701B2 treat it as a patent granted 29 August 2023. The hosted grant PDF is an image scan and was not read as text.
- `c41` is contested because the 24 October 2026 post prints the inverse 137.035999189566… and the 23 October 2026 manuscript prints 1/137.035999190… for the same algebraic expression.
- `c44` is contested because the homepage says a daily newsletter reaching more than 100,000 readers, the Chain Theory page says over 18,000 subscribers, and the about page says tens of thousands of subscribers. The pages use readers and subscribers as different words.

## Insufficient

- `c4` is insufficient for the hearing Alexander Wang Gross. An exact-phrase search on 2026-11-30 returned pages about the designer Alexander Wang, a retailer of that name, and Alexandr Wang of Scale AI. None of those pages identify the person at alexwg.org. Alexandr Wang of Scale AI stays a separate person.
- `c7` is insufficient as an identity merge. OpenAlex A5027056834 is Zachary Daniel Wissner-Gross, a different author record from A5025858054. A commenter named Zach Wissner-Gross on the Chain Theory post was not treated as the subject.
- `c12` is insufficient for a founding date of Physical Superintelligence. The homepage, the PSI leadership page, and the 15 February 2026 post were read and none states a date.
- `c33` is insufficient for legal status of nine provisional serials on his patents page (62/617,772; 62/243,193; 62/003,241; 61/775,822; 61/738,573; 61/705,657; 61/361,144; 61/053,737; 60/918,736) and of application 14/289,412. The query `inventor=Wissner-Gross` on Google Patents returned 22 results and none of those serials. His page remains the record that he lists them.
- `c34` is insufficient for inventorship. The same Google Patents search displayed Andrew Lynn on US8318902B2 and HK1125581A, and John J. Lee on US20140098142A1 and US20140149496A1. Those four documents were left out of the census.
- `c35` is insufficient for inventorship of US12536425B1. The loose search displayed inventor Viktor Toth and assignee Eon Systems PBC. The exact-name query `inventor="Alexander David Wissner-Gross"` returned seven results and did not include that grant. Reified lists Eon Systems among portfolio companies, which is not an inventor line.
- `c46` is insufficient for sentence-level claims from 257 Innermost Loop posts. The sitemap lists 260 post URLs. Full text was read for Physical Superintelligence, Chain Theory, and How to Compress AI Timelines. Titles of the unread posts in `posts.jsonl` are reconstructed from the URL slug, and their dates are sitemap `lastmod` values.
- `c47` is insufficient as a Google Scholar census. The citations page `user=2zhO1FoAAAAJ` returned HTTP 403 and was not read.
- `c48` is insufficient as a publication census. The Firecrawl research-index author filter `Wissner-Gross` returned other people named Gross. The one matching paper that was inspected is Causal entropic forces, pmid 23679649, already on his publications page.

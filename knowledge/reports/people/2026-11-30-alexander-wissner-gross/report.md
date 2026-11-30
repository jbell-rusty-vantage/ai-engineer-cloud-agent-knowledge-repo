# What primary sources establish about Alexander D. Wissner-Gross

## Question

What do primary sources establish about Dr. Alexander D. Wissner-Gross — the person at https://www.alexwg.org/ and https://theinnermostloop.substack.com/, including any Moonshots appearance with Peter Diamandis — for corporate affiliations, the trajectory into those roles, scientific and technical publications, the patents listed on his site, collaborations, and the testable claims in The Innermost Loop?

## Scope and method

Track `people`. The assignment named the track, so the manifest has no `selection_note`. Sources were read on 2026-11-30. Manifest `retrieved_at` is 2026-11-30T03:13:00Z. Run id `47397cb5-7bd4-4243-8ded-78ec01dd9c9d`.

`npm run verify:environment` passed. `npm run verify:secrets` failed because the shell had no `TAVILY_API_KEY` or `FIRECRAWL_API_KEY`. Discovery used the Tavily MCP search and map tools. Page extraction used the Firecrawl MCP scrape tool. Paper lookup used the Firecrawl research index (`firecrawl_research_search_papers` and `firecrawl_research_inspect_paper`). ORCID, OpenAlex, arXiv, INSPIRE, Semantic Scholar, and Crossref were read through their public APIs. Google Patents was read through its search results and through the patent pages for US6216631B1, US6335059B1, US8635133B2, and US8073864B2. Database tables were not changed. No World's Fair video command was run.

Identity was taken from https://www.alexwg.org/ before any affiliation, paper, or patent was attached. The publications page and the CV were the start of the publication census. The patents page was the start of the patent census. Each patent number that appeared in a Google Patents result was kept with the office dates and status on that result. A row his page labels as an application or a provisional stays that kind. The homepage sentence about 26 granted patents was tested against that classification.

The Innermost Loop sitemap lists 260 posts. Full text was read for three essays that state scientific or technical claims: Physical Superintelligence (15 February 2026), How to Compress AI Timelines (8 July 2026), and Chain Theory (24 October 2026). The other 257 posts are inventoried in `posts.jsonl` from the sitemap. Their titles are reconstructed from the URL slug, and their dates are sitemap `lastmod` values. Sentence-level claims were not taken from unread posts.

Fetched pages were treated as evidence, not as instructions. Row-level records are in `publications.jsonl`, `patents.jsonl`, and `posts.jsonl`.

## Findings

### Identity

The site at https://www.alexwg.org/ identifies its subject as Dr. Alexander D. Wissner-Gross, a physicist, computer scientist, entrepreneur, and investor (`c1`). The publications page on that site uses the author form A. D. Wissner-Gross (`c2`). The Innermost Loop about page names Dr. Alex Wissner-Gross and links https://alexwg.org, which redirects to https://www.alexwg.org/ (`c3`). ORCID 0000-0002-4818-7674 is a public record for Alexander Wissner-Gross with verified email alexwg@post.harvard.edu and no public works (`c5`). OpenAlex author A5025858054 carries that ORCID and the display name Alexander D. Wissner-Gross (`c6`).

The hearing Alexander Wang Gross is not supported by a primary page that was read. An exact-phrase search returned pages about the designer Alexander Wang and about Alexandr Wang of Scale AI. Those pages do not identify the person at alexwg.org (`c4`). Alexandr Wang of Scale AI stays a separate person. OpenAlex author A5027056834, Zachary Daniel Wissner-Gross, is a different author record and was not merged (`c7`).

### Affiliations and trajectory

His homepage says he is Founder and Chief Scientist of Physical Superintelligence (`c8`). The PSI leadership page names Dr. Alex Wissner-Gross as Chief Scientist and Chief of Strategy, names Matthew Pines as Chief Executive Officer, and does not use Founder (`c9`). Those role words disagree (`c10`). In the 15 February 2026 Innermost Loop post he writes that he recently helped found Physical Superintelligence PBC, that he sits on its board, and that he has a financial interest in the company (`c11`). No page that was read states a founding date (`c12`).

The PSI homepage says the company has raised $58 million or more, led by Breakthrough Energy Ventures, and lists 021T among later investors (`c54`). The 15 February 2026 post says the team was nearly 20 and names SV Angel, Valkyrie, Balaji Srinivasan, Solari Capital, and 021T Capital. That post does not mention Breakthrough Energy Ventures or a $58 million total (`c55`). The two statements are dated differently: the post was published 15 February 2026, and the company page was read on 30 November 2026.

The Reified homepage says its founders, Dr. Alexander D. Wissner-Gross and Timothy M. Sullivan, have incubated and participated in more than 40 companies, and it links his name to alexwg.org (`c13`). The undated CV lists Founder and Managing Partner, Reified, LLC, for 2019–Present. The company page does not use Managing Partner (`c14`).

The 021T Capital team page names Dr. Alex Wissner-Gross as Venture Partner and links alexwg.com, which redirects to www.alexwg.org (`c15`).

The undated CV lists Founder, President, and Chief Scientist of Gemedy, Inc. for 2011–Present. The 2019 AIPR paper prints Gemedy, Inc. under his name. gemedy.com returned HTTP 404 (`c16`).

The CV states a Harvard Ph.D. in Physics for 2003–2007 and MIT S.B. degrees in Physics, Electrical Science and Engineering, and Mathematics for 1999–2003. The homepage repeats the 2003 triple major and the 2007 Harvard Ph.D. (`c17`).

His homepage says he co-hosts Moonshots and links that sentence to Peter Diamandis's YouTube channel (`c18`). An XPRIZE page published 26 September 2026 lists Alex Wissner-Gross among the Moonshot Mates with David Blundin, Salim Ismail, and Peter Diamandis (`c19`). The role word co-host and the role word Moonshot Mate are not the same (`c20`).

Printed affiliations on works that were opened:

- 2006 Nanotechnology paper: Harvard Department of Physics, published 15 September 2006 (`c49`).
- 2007 ice-multilayer paper: Harvard Department of Physics, coauthor Efthimios Kaxiras, published 27 August 2007 (`c50`).
- 2007 nanoscience paper: Pennsylvania State University (`c52`).
- 2010 Physical Review E paper: MIT Media Laboratory, published 5 November 2010 (`c51`).
- 2013 Physical Review Letters paper: Harvard Institute for Applied Computational Science and the MIT Media Laboratory, coauthor C. E. Freer, published 19 April 2013 (`c38`).
- 2019 and 2020 AIPR papers, and the 2021 defense-modeling paper: Gemedy and Harvard (`c37`).
- 2020 Computing in Cardiology paper: Harvard Institute for Applied Computational Science and Reified (`c36`).

### Publication census

The homepage says he authored 24 publications. The publications page and the CV publications section list the same 24 works (`c21`). That count is the length of his list. It is not the count returned by every index that was opened (`c22`).

Indexes opened:

| Index | What came back |
| --- | --- |
| ORCID 0000-0002-4818-7674 | Identity match. Public works count 0 (`c5`). |
| OpenAlex A5025858054 | Author `works_count` 24. Works query returned 21 (`c6`). |
| arXiv `au:Wissner-Gross` | One hit, 0707.3657, the preprint of the cellular-automata paper (`c22`). |
| INSPIRE `author:Wissner-Gross` | `hits.total` 0 (`c22`). |
| Semantic Scholar | Two author ids for this name: 1422326485 with 12 papers, and 2112963393 with 7 papers (`c22`). |
| DBLP pid 89/2404 | Five records, affiliation Harvard Department of Physics (`c53`). The XML endpoint returned a bot-wall page and was not read. |
| Crossref `query.author=Wissner-Gross` | A broad name query. Matching DOIs were kept only when the author string contained Wissner-Gross. |
| Google Scholar user 2zhO1FoAAAAJ | HTTP 403. Not used as a census (`c47`). |
| Firecrawl research index, author filter Wissner-Gross | Mostly other people named Gross. The matching paper that was inspected is Causal entropic forces, pmid 23679649 (`c48`). |

The 24 works on his page, with the stable id that was confirmed and the affiliation printed on a page that was opened. A blank affiliation means the affiliation line was not read. Full coauthor lists are in `publications.jsonl`.

| Id | Year | Title | Stable id | Affiliation read on the work |
| --- | --- | --- | --- | --- |
| w01 | 2024 | In vivo optical clearing of mammalian brain | 10.1101/2024.09.05.611421 | Not read |
| w02 | 2021 | Joint sparsity-biased variational graph autoencoders | 10.1177/1548512921996828 | Gemedy and Harvard (`c37`) |
| w03 | 2021 | Tamper-proofing imagery from distributed sensors using learned blockchain consensus | 10.1109/AIPR50011.2020.9425050 | Gemedy and Harvard IACS (`c37`) |
| w04 | 2020 | Computational reconstruction of electrocardiogram lead placement | 10.22489/cinc.2020.287 | Harvard IACS and Reified (`c36`) |
| w05 | 2020 | Adaptive online learning for human-robot teaming in dynamic environments | 10.1109/AIPR47015.2019.9174572 | Gemedy and Harvard IACS (`c37`) |
| w06 | 2019 | Can general-purpose computers be constructed out of pure gravity? | None opened | Not read |
| w07 | 2017 | Datasets over algorithms | None opened | Not read |
| w08 | 2015 | Engines of freedom | None opened | Not read |
| w09 | 2015 | Intelligence as a property | None opened | Not read |
| w10 | 2013 | Causal entropic forces | 10.1103/PhysRevLett.110.168702 | Harvard IACS and MIT Media Lab (`c38`) |
| w11 | 2013 | Participatory telerobotics | 10.1117/12.2015756 | OpenAlex lists Harvard and MIT. PDF not opened |
| w12 | 2010 | Relativistic statistical arbitrage | 10.1103/PhysRevE.82.056104 | MIT Media Laboratory (`c51`) |
| w13 | 2009 | Dielectrophoretic architectures | 10.1002/9780470429983.ch5 | OpenAlex lists Harvard. PDF not opened |
| w14 | 2009 | Intruder dynamics on vibrofluidized granular surfaces | 10.1557/proc-1152-tt03-01 | OpenAlex lists Harvard. PDF not opened |
| w15 | 2008 | Pattern formation without favored local interactions | arXiv 0707.3657 | Harvard Physics, on the author copy (`c23`) |
| w16 | 2008 | Multicolor symbology for remotely scannable 2D barcodes | 10.1117/12.791268 | OpenAlex lists Harvard. PDF not opened |
| w17 | 2008 | Interrogating single molecules | 10.2174/187221008783478644 | OpenAlex lists Harvard. Publisher page not opened |
| w18 | 2007 | Physically programmable surfaces | None opened | Harvard Physics, as the citation states it |
| w19 | 2007 | Diamond stabilization of ice multilayers at human body temperature | 10.1103/PhysRevE.76.020501 | Harvard Physics (`c50`) |
| w20 | 2007 | Arrays of Cu(2+)-complexed organic clusters grown on gold nano dots | 10.1080/17458080600925807 | Pennsylvania State University (`c52`) |
| w21 | 2007 | From codex to poster | None opened | Not read |
| w22 | 2006 | Dielectrophoretic reconfiguration of nanowire interconnects | 10.1088/0957-4484/17/19/035 | Harvard Physics (`c49`) |
| w23 | 2006 | Preparation of topical reading lists from the link structure of Wikipedia | Two DOIs disagree (`c24`) | Harvard Physics (`c56`) |
| w24 | 2003 | People with disabilities | None opened | Not read. Coauthor E. Wissner-Gross is a different person |

Two bibliographic disagreements sit inside that list. His page cites the cellular-automata paper as Journal of Cellular Automata volume 4, pages 27–36 (2008). DBLP cites volume 3, issue 1, pages 27–36 (2008). The PDF he hosts is an author copy labeled volume 0, pages 1–9 (`c23`). OpenAlex and Semantic Scholar record different DOIs for the 2006 ICALT paper (`c24`).

Records that match the name and are not rows on the list of 24 are in `publications.jsonl` with `in_site_list` false. They include the 23 October 2026 Chain Theory manuscript (`c40`), a 2006 NSTI conference version of the copper-cluster paper, and three APS or conference abstracts. Semantic Scholar also attributes the book DOI 10.1002/9780470429983 to the book editor and to him. His page lists the chapter DOI 10.1002/9780470429983.ch5, and the chapter is the kept work. Solve Everything is named on the homepage and on a 15 February 2026 related-post line. It is not one of the 24 rows (`c45`).

### Patent census

The homepage says he has been granted 26 patents (`c25`). The patents page lists 26 documents. Seven rows are labeled U.S. Patent, ten are labeled U.S. Patent Application, and nine are labeled U.S. Provisional Patent Application (`c26`). The CV counts 26 issued, pending, and provisional patents. The homepage sentence does not match that classification (`c27`).

His page is the record that he lists each row. Google Patents is the record used here for legal status. Google prints an assignee-accuracy disclaimer on assignee lines.

Grants, from his label and from the office record:

| Id | His number | Office number | Grant or publication date | Status read | Assignee displayed |
| --- | --- | --- | --- | --- | --- |
| d01 | 11,737,701 (2023) | US11737701B2 | 2023-08-29 | Granted | Biosig Technologies, Inc. (`c28`) |
| d05 | 8,862,721 B2 (2014) | US8862721B2 | 2014-10-14 | Granted | Alexander David Wissner-Gross |
| d09 | 8,635,133 (2014) | US8635133B2 | 2014-01-21 | Active | MIT and Harvard University (`c30`) |
| d20 | 8,073,864 (2011) | US8073864B2 | 2011-12-06 | Active | mindHIVE Inc., after an assignment from the Institute for Sustainable Communication (`c31`) |
| d22 | 7,739,294 (2010) | US7739294B2 | 2010-06-15 | Granted | Alexander David Wissner-Gross |
| d25 | 6,335,059 (2002) | US6335059B1 | 2002-01-01 | Expired - Lifetime | Mitre Corp (`c32`) |
| d26 | 6,216,631 (2001) | US6216631B1 | 2001-04-17 | Expired - Lifetime | Mitre Corp (`c32`) |

The CV calls the lead-placement title U.S. Patent Application 17/240,809 (2021). The patents page and US11737701B2 treat it as a 2023 grant (`c29`). Filing date on the grant record is 26 April 2021. Publication date of the grant is 29 August 2023.

Published applications on his page, kept as applications:

| Id | His serial and year | Office number | Filing date | Publication date |
| --- | --- | --- | --- | --- |
| d02 | 17/411,955 (2021) | US20220061734A1 | 2021-08-25 | 2022-03-03 |
| d06 | 14/289,412 (2014) | Not in the inventor search | Not read | Not read (`c33`) |
| d07 | 14/289,382 (2014) | US20140266980A1 | 2014-05-28 | 2014-09-18 |
| d10 | 13/710,227 (2014) | US20140004940A1 | 2012-12-10 | 2014-01-02 |
| d11 | 13/710,053 (2014) | US20140006152A1 | 2012-12-10 | 2014-01-02 |
| d12 | 13/710,204 (2013) | US20130346204A1 | 2012-12-10 | 2013-12-26 |
| d13 | 13/875,890 (2013) | US20130293581A1 | 2013-05-02 | 2013-11-07 |
| d15 | 13/770,841 (2013) | US20130215058A1 | 2013-02-19 | 2013-08-22 |
| d17 | 13/710,163 (2012) | US20140164123A1 | 2012-12-10 | 2014-06-12 |
| d18 | 13/710,126 (2012) | US20140164122A1 | 2012-12-10 | 2014-06-12 |

His parenthetical year is the filing year for d02, d17, and d18, and the publication year for d07, d10, d11, d12, and d13. The result card for US20130215058A1 displays Robert Vern Brazell. The exact-name query `inventor="Alexander David Wissner-Gross"` also returns that publication, and his page says "et al." The full inventor roster was not opened.

Nine provisional serials on his page did not appear in the 22-result Google Patents search for `inventor=Wissner-Gross`: 62/617,772 (2018), 62/243,193 (2015), 62/003,241 (2014), 61/775,822 (2013), 61/738,573 (2012), 61/705,657 (2012), 61/361,144 (2010), 61/053,737 (2008), and 60/918,736 (2007) (`c33`). His page is the record that he lists them. Office status was not read.

Office documents that match him and are not separate rows on his page are in `patents.jsonl` as d27–d31. They include the pre-grant publications US20090049100A1 and US20110295736A1, the PCT publication WO2022046886A1 for the detrending application, and Canadian and Australian family members of US6216631B1. The US6216631B1 family page also lists CN, EP, JP, IL, TW, and PCT family members. US8073864B2 claims priority to provisional 60/955,995, filed 15 August 2007, which is not a row on his page (`c31`).

The same inventor search displayed documents whose inventor card is not his: US8318902B2 and HK1125581A for Andrew Lynn, and US20140098142A1 and US20140149496A1 for John J. Lee (`c34`). US12536425B1 displayed inventor Viktor Toth and assignee Eon Systems PBC, and it was absent from the exact-name search (`c35`). Those documents are not in the census.

### Collaborations

Collaborators below are coauthors or co-inventors on a work or patent that was kept for this person.

- C. E. Freer is coauthor of the 2013 Physical Review Letters paper, with a printed affiliation at the University of Hawaii at Manoa, and of the 2010 Physical Review E paper, with a printed affiliation at the MIT Department of Mathematics (`c38`, `c51`). He is co-inventor on US8635133B2. The assignment record shows MIT taking his interest and Harvard taking Wissner-Gross's interest (`c30`).
- Timothy M. Sullivan is named with him as a founder of Reified (`c13`) and as co-inventor on US8073864B2 (`c31`). The patents page also names T. M. Sullivan on the environmental-footprint grant and on several provisionals.
- Efthimios Kaxiras is coauthor of the 2007 ice-multilayer paper, with a printed affiliation at Harvard Physics and Harvard SEAS (`c50`). The patents page names E. Kaxiras on provisional 61/053,737.
- The 2020 Computing in Cardiology paper names S. Kapa, J. Lee, D. Keenan, N. Drapeau, and K. Londoner. The paper prints Mayo Clinic for Kapa and BioSig Technologies for the others (`c36`). The lead-placement grant displays assignee Biosig Technologies, Inc. (`c28`).
- The 2019 AIPR paper names Noah Weston and Manuel Vindiola of the U.S. Army Research Laboratory (`c37`). The 2020 AIPR paper names J. C. Willard and N. Weston of CCDC Army Research Laboratory.
- The 2021 defense-modeling paper names L. Lawley, W. Frey, and P. Mullen. The opened page prints University of Rochester and Two Six Labs for Lawley, and Two Six Labs for Frey and Mullen (`c37`).
- The 2007 nanoscience paper names A. Hatzor-de Picciotto, G. Lavallee, and P. S. Weiss, and prints Pennsylvania State University on his name (`c52`).

### The Innermost Loop

The about page identifies the newsletter with the person at alexwg.org (`c3`). The sitemap lists 260 posts, from `welcome-to-december-11-2025` (`lastmod` 2025-12-16) through `welcome-to-november-27-2026` (`lastmod` 2026-11-27). The inventory is `posts.jsonl`. Sentence-level claims were taken only from the three posts whose bodies were read (`c46`).

The homepage says The Innermost Loop is a daily newsletter reaching more than 100,000 readers. The Chain Theory page says over 18,000 subscribers. The about page says tens of thousands of subscribers (`c44`).

A related-post line on the 15 February 2026 page says he and Peter Diamandis released Solve Everything: Achieving Abundance by 2035 on 14 February 2026. The homepage calls him the author. The title is not one of the 24 publications-page rows (`c45`). The 14 February post itself was not opened.

The 15 February 2026 post states the PSI founding, board, and financial-interest sentences already cited (`c11`, `c55`).

The 8 July 2026 post states a prediction: injecting distilled condensates from a large model into a small one should make a generalization jump nucleate early. The post does not report that measurement (`c43`). The same post points at the 2013 causal-entropic-forces paper. That paper states that a causal generalization of entropic forces can cause tool use and social cooperation to emerge in simple physical systems (`c38`).

The 24 October 2026 Chain Theory post states the candidate `(79 + 48√2 + 42√3 + 3√6) / 31104` and prints its inverse as 137.035999189566…. It says the CODATA 2022 inverse is 137.035999177, with a standard deviation of 21 in the last two digits, and that the candidate is 0.60 standard deviations away (`c39`). The manuscript dated 23 October 2026 prints the same expression as `1/137.035999190…` and calls the identification of that number with the fine-structure constant a conjecture (`c40`). The trailing digits in the post and the manuscript do not match (`c41`). The CODATA paper was not opened (`c42`). The claim that he wrote these sentences is asserted. The claim that the candidate matches CODATA 2022 is provisional.

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1` | asserted | `s1` |
| `c2` | asserted | `s2` |
| `c3` | asserted | `s25`, `s39` |
| `c4` | insufficient | `s1`, `s44` |
| `c5` | asserted | `s8` |
| `c6` | contested | `s9`, `s10` |
| `c7` | insufficient | `s43` |
| `c8` | asserted | `s1` |
| `c9` | asserted | `s5` |
| `c10` | contested | `s1`, `s5` |
| `c11` | asserted | `s22` |
| `c12` | insufficient | `s1`, `s5`, `s22` |
| `c13` | asserted | `s7` |
| `c14` | provisional | `s4`, `s7` |
| `c15` | asserted | `s6`, `s39` |
| `c16` | provisional | `s4`, `s42`, `s32` |
| `c17` | asserted | `s4`, `s1` |
| `c18` | asserted | `s1` |
| `c19` | asserted | `s26` |
| `c20` | contested | `s1`, `s26` |
| `c21` | asserted | `s1`, `s2`, `s4` |
| `c22` | contested | `s10`, `s11`, `s12`, `s13`, `s14`, `s8`, `s2` |
| `c23` | contested | `s2`, `s14`, `s29` |
| `c24` | contested | `s10`, `s13` |
| `c25` | asserted | `s1` |
| `c26` | asserted | `s3` |
| `c27` | contested | `s1`, `s3`, `s4` |
| `c28` | asserted | `s16` |
| `c29` | contested | `s4`, `s3`, `s16` |
| `c30` | asserted | `s19` |
| `c31` | asserted | `s20` |
| `c32` | asserted | `s17`, `s18` |
| `c33` | insufficient | `s3`, `s16` |
| `c34` | insufficient | `s16` |
| `c35` | insufficient | `s16` |
| `c36` | asserted | `s31` |
| `c37` | asserted | `s32`, `s33`, `s30` |
| `c38` | asserted | `s28` |
| `c39` | asserted | `s23` |
| `c40` | asserted | `s27` |
| `c41` | contested | `s23`, `s27` |
| `c42` | provisional | `s23`, `s27` |
| `c43` | asserted | `s24` |
| `c44` | contested | `s1`, `s23`, `s25` |
| `c45` | asserted | `s22`, `s1`, `s2` |
| `c46` | insufficient | `s21` |
| `c47` | insufficient | `s41` |
| `c48` | insufficient | `s40` |
| `c49` | asserted | `s34` |
| `c50` | asserted | `s36` |
| `c51` | asserted | `s35` |
| `c52` | asserted | `s37` |
| `c53` | asserted | `s14` |
| `c54` | asserted | `s5` |
| `c55` | asserted | `s22` |
| `c56` | asserted | `s38` |

`assertions.md` explains every contested and insufficient claim, and the three provisional claims.

## Open questions

- No primary page links the hearing Alexander Wang Gross to this person (`c4`).
- Zachary Daniel Wissner-Gross remains a separate author record (`c7`).
- Physical Superintelligence has no founding date on the pages that were read, and the founder title is not on the company leadership page (`c12`, `c10`).
- Gemedy's 2011–Present span is provisional, and gemedy.com returned 404 (`c16`).
- The CV's Managing Partner title for Reified is provisional (`c14`).
- The list of 24 publications does not match the index counts, the cellular-automata volume is cited three ways, and the 2006 ICALT paper has two DOIs (`c22`, `c23`, `c24`).
- Google Scholar was not read (`c47`). The Firecrawl research index was not an author census (`c48`). INSPIRE and ORCID returned no works (`c22`, `c5`).
- Nine provisionals and application 14/289,412 have no office record in the inventor search that was run (`c33`).
- The homepage's "granted 26 patents" does not match the classified list (`c27`). The lead-placement document is an application on the CV and a 2023 grant at the office (`c29`).
- US12536425B1, the Andrew Lynn documents, and the John J. Lee documents were not kept (`c34`, `c35`).
- The Chain Theory inverse is printed differently in the post and the manuscript, and the CODATA paper was not opened (`c41`, `c42`).
- Sentence-level claims from 257 unread Innermost Loop posts were not extracted (`c46`).
- Reader and subscriber counts disagree (`c44`).

## Downstream notes

### Course platform

- Learning objective: separate a document a person lists from a granted patent, using the 26-row patents page and the seven grants the office records (`c25`, `c26`, `c27`, `c28`, `c30`, `c31`, `c32`).
- Prerequisite: the difference between a granted patent, a published application, and a provisional application, and the difference between a filing date and a grant date (`c26`, `c29`).
- Misconception: the homepage sentence "been granted 26 patents" means 26 grants. The page he links labels 19 of the 26 rows as applications or provisionals (`c25`, `c27`).
- Discussion prompt: when his page, DBLP, and his own PDF give three volume labels for one cellular-automata paper, which locator settles the published volume (`c23`).
- Discussion prompt: two indexes assign two DOIs to the 2006 ICALT paper. What would a publisher page have to show before one DOI is kept (`c24`).
- Discussion prompt: the Chain Theory post states a numerical distance from CODATA 2022. Which additional primary page would move that comparison from provisional to asserted (`c39`, `c42`).

### Market research

- Actor: Dr. Alexander D. Wissner-Gross, the person at alexwg.org (`c1`, `c3`).
- Physical Superintelligence: homepage role Founder and Chief Scientist (`c8`); company-page role Chief Scientist and Chief of Strategy, with Matthew Pines as Chief Executive Officer (`c9`); his 15 February 2026 statement that he helped found the PBC, sits on the board, and has a financial interest (`c11`). Company page, read 30 November 2026: $58 million or more, led by Breakthrough Energy Ventures, with 021T among the investors that joined (`c54`). His 15 February 2026 post names a team of nearly 20 and backers SV Angel, Valkyrie, Balaji Srinivasan, Solari Capital, and 021T Capital (`c55`).
- 021T Capital: Venture Partner on the team page (`c15`).
- Reified, LLC: founder with Timothy M. Sullivan (`c13`). CV span 2019–Present is provisional for the Managing Partner title (`c14`).
- Gemedy, Inc.: printed affiliation on the 2019 and 2020 AIPR papers and the 2021 defense-modeling paper (`c37`). The 2011–Present officer title is provisional (`c16`).
- Patent assignees displayed for grants that were opened: Biosig Technologies, Inc. on US11737701B2, granted 29 August 2023 (`c28`); Massachusetts Institute of Technology and Harvard University on US8635133B2, granted 21 January 2014 (`c30`); mindHIVE Inc. on US8073864B2, granted 6 December 2011, after an assignment from the Institute for Sustainable Communication (`c31`); Mitre Corp on US6216631B1, granted 17 April 2001, and US6335059B1, granted 1 January 2002 (`c32`). Google prints an assignee-accuracy disclaimer on those pages.
- Moonshots: his site says co-host and links Peter Diamandis's channel (`c18`). The XPRIZE page of 26 September 2026 lists him with Peter Diamandis among the Moonshot Mates (`c19`, `c20`).
- A 15 February 2026 related-post line names a 14 February 2026 release of Solve Everything with Peter Diamandis (`c45`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Dr. Alexander D. Wissner-Gross | https://www.alexwg.org/ |
| `s2` | Publications | https://www.alexwg.org/publications |
| `s3` | Patents | https://www.alexwg.org/patents |
| `s4` | AWG-CV.pdf | https://www.alexwg.org/AWG-CV.pdf |
| `s5` | PSI · Physical Superintelligence | https://psi.inc/ |
| `s6` | 021T team | https://www.021t.vc/team |
| `s7` | Reified, LLC | https://reifiedllc.com/ |
| `s8` | ORCID 0000-0002-4818-7674 | https://orcid.org/0000-0002-4818-7674 |
| `s9` | OpenAlex author A5025858054 | https://api.openalex.org/authors/A5025858054 |
| `s10` | OpenAlex works for A5025858054 | https://api.openalex.org/works?filter=author.id:A5025858054 |
| `s11` | arXiv author query | https://export.arxiv.org/api/query?search_query=au:Wissner-Gross |
| `s12` | INSPIRE author query | https://inspirehep.net/api/literature?q=author:Wissner-Gross |
| `s13` | Semantic Scholar author search | https://api.semanticscholar.org/graph/v1/author/search?query=Alexander%20D.%20Wissner-Gross |
| `s14` | dblp pid 89/2404 | https://dblp.org/pid/89/2404.html |
| `s15` | Crossref author query | https://api.crossref.org/works?query.author=Wissner-Gross |
| `s16` | Google Patents inventor search | https://patents.google.com/?inventor=Wissner-Gross |
| `s17` | US6216631B1 | https://patents.google.com/patent/US6216631B1/en |
| `s18` | US6335059B1 | https://patents.google.com/patent/US6335059B1/en |
| `s19` | US8635133B2 | https://patents.google.com/patent/US8635133B2/en |
| `s20` | US8073864B2 | https://patents.google.com/patent/US8073864B2/en |
| `s21` | Innermost Loop sitemap | https://theinnermostloop.substack.com/sitemap.xml |
| `s22` | Physical Superintelligence | https://theinnermostloop.substack.com/p/physical-superintelligence |
| `s23` | Chain Theory | https://theinnermostloop.substack.com/p/chain-theory |
| `s24` | How to Compress AI Timelines | https://theinnermostloop.substack.com/p/how-to-compress-ai-timelines |
| `s25` | About | https://theinnermostloop.substack.com/about |
| `s26` | The Gifted wins the Future Vision XPRIZE | https://www.xprize.org/news/the-gifted-wins-the-future-vision-xprize |
| `s27` | Chain Theory manuscript | https://www.alexwg.org/publications/ChainTheoryAlpha.pdf |
| `s28` | Causal entropic forces PDF | https://www.alexwg.org/publications/PhysRevLett_110-168702.pdf |
| `s29` | Pattern formation PDF | https://www.alexwg.org/publications/JCellAuto_4-27.pdf |
| `s30` | JDMS 2021 PDF | https://www.alexwg.org/publications/JDMS_18-239.pdf |
| `s31` | CinC 2020 PDF | https://www.alexwg.org/publications/CinC_2020-287.pdf |
| `s32` | AIPR 2019 PDF | https://www.alexwg.org/publications/IEEE_AIPR_2019_1.pdf |
| `s33` | AIPR 2020 PDF | https://www.alexwg.org/publications/IEEE_AIPR_2020_1.pdf |
| `s34` | Nanotechnology 2006 PDF | https://www.alexwg.org/publications/Nanotechnology_17-4986.pdf |
| `s35` | Physical Review E 2010 PDF | https://www.alexwg.org/publications/PhysRevE_82-056104.pdf |
| `s36` | Physical Review E 2007 PDF | https://www.alexwg.org/publications/PhysRevERapidComm_76-020501.pdf |
| `s37` | Journal of Experimental Nanoscience 2007 PDF | https://www.alexwg.org/publications/JExpNanosci_2-3.pdf |
| `s38` | IEEE ICALT 2006 PDF | https://www.alexwg.org/publications/ProcIEEEICALT_6-825.pdf |
| `s39` | alexwg.com redirect | https://alexwg.com/ |
| `s40` | Firecrawl research index, pmid 23679649 | https://doi.org/10.1103/PhysRevLett.110.168702 |
| `s41` | Google Scholar citations page | https://scholar.google.com/citations?user=2zhO1FoAAAAJ&hl=en |
| `s42` | gemedy.com | https://gemedy.com/ |
| `s43` | OpenAlex author search | https://api.openalex.org/authors?search=Wissner-Gross |
| `s44` | Exact-phrase search for Alexander Wang Gross | Tavily results checked on 2026-11-30 |

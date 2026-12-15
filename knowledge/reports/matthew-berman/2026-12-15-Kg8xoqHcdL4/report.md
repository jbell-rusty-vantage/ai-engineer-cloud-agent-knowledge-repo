# What the fifty-seventh Matthew Berman upload adds to the channel timeline

## Question

What does video Kg8xoqHcdL4 add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 57, `Kg8xoqHcdL4`, with no summarizing video open. The transcript object is `matthew-berman/Kg8xoqHcdL4.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. The object is 10,839 bytes. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. One Tavily search was sent and returned HTTP 432, a plan usage limit, with no snippets. No further search was sent (c160). Three Firecrawl opens followed: the watch page, the arXiv PDF linked from the description, and the arXiv abstract page for the same identifier. A fourth and a fifth open were not taken. The PDF and the abstract page do not print a DarkBERT model card, a DUTA or CoDA homepage, or a RoBERTa paper URL. Search snippets were not used as facts. `published_on` is the `datePublished` calendar date.

`npm run verify:environment` reported Node v22.24.0 where the repository asks for Node 24. `storage:context` still read the object.

## Findings

This is the fifty-seventh timeline entry. `published_on` is 2023-05-21, the day after index 56's 2023-05-20 (c111, c180). `datePublished` and `uploadDate` are both 2023-05-21T07:06:46-07:00. That instant is 2023-05-21T14:06:46Z, so the UTC calendar date is also 2023-05-21. The visible Uploaded at line is 2023-05-21 and the visible Published at line is empty. `published_on` follows `datePublished`. Storage `created_at` was not used (c111). The watch-page title is The ONLY Model Trained on the DARK WEB (Dark Bert) and the channel is Matthew Berman (c110). The title matches the order file, including ONLY, DARK WEB, and Dark Bert (c116). The length field is 10:16 and the metadata duration is PT10M17S. Those strings do not state the same duration (c112). The category is Science & Technology. On the watch page retrieved 2026-12-15 the visible counts are 26785 views and 612 likes. Those are retrieval counts (c113).

Index 56 was the sponsored Cohesive review. A search of the committed timeline through entry 56 found no dark web, DarkBERT, RoBERTa, onion, or Tor Browser (c180). This caption file does not contain cohesive, Google Docs, product hunt, or a sponsorship (c87). What this upload adds is the first dark-web language-model paper on the timeline. He calls the model darkbird, dark bird, and later dark Bert, says it was trained for cybersecurity, and walks a crawl, a Roberta initialization, two datasets he calls Coda and Duda, classification results, leak-site detection, noteworthy-thread detection, a drug-word example, masking, and an English-only limit (c7, c9, c10, c30, c36, c45, c50, c59, c66, c69, c180).

The concrete page claim is the paper title on the PDF the description links. The title is DarkBERT: A Language Model for the Dark Side of the Internet. The authors are Youngjin Jin, Eugene Jang, Jian Cui, Jin-Woo Chung, Yongjae Lee, and Seungwon Shin, affiliated with KAIST and S2W Inc. (c115, c117, c120). The abstract page says the paper was submitted 15 May 2023 and last revised 18 May 2023, three days before `published_on`, and the v2 comments say it is to appear at the ACL 2023 Main Conference. No anthology page was opened. v1 was not opened (c150, c153, c200).

### What he says

He opens by saying there are two internets. The surface web is Google, Yelp, Wikipedia, and anything reached in a standard browser. Below that is the dark web, where he places drug sales, weapon sales, hacking-information sales, and other activity that does not appear on the surface. Access, he says, typically needs a Tor Browser (c1, c2, c3, c4). Almost all large language models, he says, are trained only on surface-web data, so they fail on dark-web language and its code words. The video looks at a paper about training a model on that language. He says a model trained on dark-web language can be used there much more effectively, that the authors did that for cybersecurity, and that they are the good guys (c5, c6, c7, c8, c9).

The title as captioned is darkbird a language model for the dark side of the internet. He then restates the model as dark bird, a language model pre-trained on dark web data (c10, c11, c13, c14). The definition he reads calls the dark web a subset that Google does not index and that a standard browser cannot reach. He says you need a Tor Browser or any overlay network, and that many activities there are immoral or illegal, from data-leak hosting to drug sales (c15, c16, c17). Traditional models cannot identify those activities. He says the evaluation shows a dark bird classification model outperforms known pre-trained language models, and he reads that standard NLP tools suggested considerable domain adaptation (c18, c19, c20, c21, c22).

On collection, he says they start from Amia and public lists of onion domains. He treats onion as a top-level domain. The captions render the comparison as like.com or dotnet.gov, except the form is dot onion. They crawl from the seeds, expand the list, and save each page's HTML title and body as text. He says around 6.1 million pages were collected, and he compares the crawl to the way Google scrapes the surface web (c23, c24, c25, c26, c27, c28, c29).

For training, the captions call the existing architecture Roberta. He says they chose it because it opts out of next-sentence prediction, which may help where sentence-like structures are less common. Surface text, he says, is more formal. Dark-web text can be highly unformatted and highly coded (c30, c31, c32, c33, c34). The page topics he lists are pornography, drugs, gambling, hacking, arms, violence, and Electronics. The two datasets are captioned Coda and Duda. He says they removed low-volume categories such as human trafficking (c35, c36, c37, c38, c39).

On the results he says dark bird outperformed Roberta and Bert in many cases, that some scores are very similar, and that bold marks the best result. Some categories performed about the same as surface-web models because those categories also exist on the surface web. The example is Drugs, Electronics, and gambling, similar across all four models because the pages are highly similar. The captions name three models while saying four (c40, c41, c42, c43, c44).

The first use is ransomware leak-site detection while crawling. The figure he describes has raw data and pre-processed data. Pre-processing, as he describes it, removes low-volume categories, empty categories, empty pages, and private data. He says personal information is bought and sold and was removed. After pre-processing, dark bird far outperformed Roberta and Bert (c45, c46, c47, c48, c49).

The second use is noteworthy-thread detection. Forums exchange illicit information, and experts watch noteworthy threads. He glosses noteworthy as something bad that will happen, is happening, or is being discussed. Daily posts make manual review expensive, so a model can pre-review and a person can verify. The activity list he reads covers confidential company assets, private information of individuals, and critical malware or vulnerabilities, with emphasis on large companies, public institutions, and industries. He says dark bird wins on precision, recall, and F1 for both inputs. The captions do not name those inputs (c50, c51, c52, c53, c54, c55, c56, c57, c58).

The drug example contrasts Bert and dark bird. Bert's related words, as he reads them, are man, Champion, singer, writer, driver, sculptor, producer, and manufacturer, which he says are not related to MDMA. Dark bird's words are pills, import, MD, dot, translation, speed up, oxy, script, and champagne. He says Bert suggests professions because the preceding word, spelled dutch, is usually followed by a vocational word on the surface web (c59, c60, c61, c62, c63).

He says sensitive data must stay out of pre-training, that they mask it, and that they plan to release only the pre-processed version so the public model is not misused (c64, c65, c66). The limitation is non-English text. In that passage the captions spell the model dark Bert. He says the vast majority of dark-web text is English, around 90, and that a multilingual model would be harder. The file has no percent sign (c67, c68, c69, c70). He closes by saying the model applies to any dark-web language task and beats surface-web models for that use, credits unnamed authors, and asks for a like and a subscribe (c71, c72).

The caption file does not contain DarkBERT, RoBERTa, DUTA, CoDA, ONLY, a URL, a dollar amount, an author name, a publication date, or the name Matthew Berman. It does contain Tor, inside Tor Browser, and the lowercase word only (c73, c74, c75, c76, c77, c78, c79, c80, c81, c82, c83, c84). The order-file title is not a caption sentence (c85).

### What the opened pages say

The description says this video looks at DarkBERT, the first and only large language model trained exclusively on the Dark Web, and it quotes the paper title DarkBERT: A Language Model for the Dark Side of the Internet (c114, c115). The Links line is the PDF `https://arxiv.org/pdf/2305.08596.pdf`. Other links are the newsletter, the channel, Twitter, Discord, Patreon, and a media-sponsorship short link (c117). The description spells DarkBERT. The title spells Dark Bert. The description does not say the video is sponsored (c118, c119).

The requested PDF URL resolved to `https://arxiv.org/pdf/2305.08596` and returned HTTP 200 (c120). The title and authors are the sentence above, with KAIST and S2W Inc. printed as the affiliations (c120). The introduction's definition matches the subset he reads: not indexed by search engines such as Google, and inaccessible in a standard web browser. Access, on the page, is specialized overlay network applications such as Tor (The Onion Router), which hosts hidden services, also called onion services (c121, c122). The immoral/illegal sentence runs from content hosting such as data leaks to drug sales (c123).

Section 3.1 collects seed addresses from Ahmia and public onion-domain lists, then crawls, expands the list, and saves HTML title and body as text. It says a total of around 6.1 million pages was collected. Table 8 repeats 6.1 M. Character-count filtering later leaves 5.43 million of those pages. Table 9 lists 1,732,529 pretraining pages (c124, c144). Footnote 2 prints `https://ahmia.fi/`. That page was not opened (c191).

Section 3.3 chooses RoBERTa as the base initialization model because it opts out of next-sentence prediction, which may help a Dark Web corpus where sentence-like structures are less prevalent than on the Surface Web. The corpus is fed to `roberta-base` in the Hugging Face library (c125, c126). The Liu et al. 2019 reference title is spelled Roberta: A robustly optimized bert pretraining approach. That paper was not opened (c143, c203).

Section 2 says analyses with standard NLP tools suggested that Dark Web text would require considerable domain adaptation (c145). Section 4.1 names DUTA, also DUTA-10K, and CoDA. Low-count DUTA categories are removed, with the example that Human Trafficking has only 3 pages, along with anything under 1% of the total page count, and the Empty category is removed. CoDA is not modified (c127). Table 2's CoDA categories are Others, Pornography, Drugs, Financial, Gambling, Crypto, Hacking, Arms, Violence, and Electronics, total 8855. Table 9's crawl categories include Arms / Weapons and Cryptocurrency (c128, c204).

Section 4.2 evaluates two DarkBERT versions, raw and preprocessed, BERT cased, BERT uncased, and RoBERTa (c129). Table 3 says boldface indicates best performance (c130). Section 4.3 says Drugs, Electronics, and Gambling show very similar performances across all four models because the pages are highly similar, even with the language differences (c131).

Section 5.1 makes leak-site detection a binary classification of whether a page is a leak site (c132). Table 4's inputs are Raw and Preprocessed. The preprocessed DarkBERT row is precision 85.16, recall 84.57, and F1 84.11 (c133). The section says preprocessed input does better because lengthy words and cryptocurrency addresses were replaced with mask tokens (c134).

Section 5.2's noteworthy definition is the three activities he reads: confidential company assets, private information of individuals, and critical malware or vulnerabilities, with the same emphasis on large private companies, public institutions, and industries (c135). The results sentence says DarkBERT outperforms other models on precision, recall, and F1 for both inputs (c136). Table 5 names those inputs Raw and Preprocessed (c137).

Section 5.3 masks MDMA in 25 X XTC 230 MG DUTCH MDMA PHILIPP PLEIN. Table 6 gives DarkBERT the words pills, import, md, dot, translation, speed, up, oxy, script, champagne, and gives BERTReddit ##man, champion, singer, rider, driver, sculptor, producer, manufacturer, ##er, citizen (c138). The prose says BERT_Reddit suggests professions such as singer, sculptor, and driver because the preceding word Dutch is usually followed by a vocational word on the Surface Web (c139).

The ethical section says they mask data before it enters the model and plan to release only the preprocessed version of DarkBERT, to avoid malpractices once it is public (c140). Footnote 8 says sharing details for the datasets and the model will be released during the conference. They do not plan to release the pretraining corpus (c141). No model card was opened, so a later public file is not established. The limitations section says the model is pretrained on English Dark Web text because the vast majority (around 90%) of that text is primarily in English, citing Jin et al. 2022, and that a multilingual model would pose additional challenges (c142).

The abstract page, opened because the PDF extract has no submission stamp, says submitted 15 May 2023 (v1) and last revised 18 May 2023 (v2). The comments say 9 pages for the main paper, 17 pages including the bibliography and appendix, to appear at the ACL 2023 Main Conference. The authors match the PDF. This retrieval lists no revision after v2. The og:url is the v2 abstract (c150, c151). The abstract says DarkBERT outperforms current language models (c152). v1 was not opened (c153).

### Where the sentences do not match

Caption spellings darkbird, dark bird, and dark Bert, the title's Dark Bert, and the description and paper spelling DarkBERT do not state one spelling (c10, c13, c68, c110, c118, c120, c190). Amia and Ahmia do not state one seed source (c23, c124, c191). Coda and Duda do not match CoDA and DUTA (c36, c127, c192).

He says four models and names dark bird, Roberta, and Bert. Section 4.2 names five variants: two DarkBERT versions, two BERT versions, and RoBERTa. Section 4.3 still says all four models for the similar scores. Those texts do not state one count (c43, c44, c129, c131, c193). His pre-processed list, low-volume categories through private data, is not how Section 5.1 defines that leak-site input. The Human Trafficking example is in the DUTA classification setup (c47, c127, c134, c194).

The drug list he gives Bert includes writer and the item speed up. Table 6's comparison model is BERTReddit, the list has rider rather than writer, and speed and up are separate tokens (c60, c61, c138, c195). around 90 in the captions and around 90% on the page, cited to an earlier paper, do not state one printed figure (c69, c70, c142, c196).

The description's first-and-only sentence is not in the captions and is not in the opened PDF. The PDF does not contain first and only or exclusively (c85, c114, c146, c197). His gloss that noteworthy means something bad is going to happen is not Section 5.2's three-activity definition, though the activity list itself matches (c52, c55, c135, c198). His reason that similar scores come from categories that also exist on the surface web is not the paper's page-similarity reason (c42, c131, c199).

Tor Browser in the captions and Tor (The Onion Router) on the page do not state one product name. The PDF does not contain Tor Browser (c4, c122, c146, c201). The good-guys line is not in the PDF (c9, c146, c202). Roberta, RoBERTa, and the reference title Roberta do not state one spelling (c31, c125, c143, c203). The caption category list is a subset of Table 2 and does not match Table 9's Arms / Weapons and Cryptocurrency labels (c35, c128, c204).

`published_on` stays 2023-05-21. The paper dates are 15 May 2023 and 18 May 2023. The ACL line says to appear. No proceedings page was opened. Those are not one date (c83, c111, c150, c200).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c43`, `c45`–`c57`, `c59`–`c69`, `c71`–`c74` | asserted | `s1` |
| `c44`, `c58`, `c70`, `c75`–`c87` | insufficient | `s1` |
| `c110`–`c119` | asserted | `s2`, and `s6` for `c116` |
| `c120`–`c146` | asserted | `s3` |
| `c150`–`c152` | asserted | `s4` |
| `c153` | insufficient | `s4` |
| `c160` | asserted | `s7` |
| `c180` | asserted | `s5` |
| `c190` | contested | `s1`, `s2`, `s3` |
| `c191`, `c192`, `c193`, `c194`, `c195`, `c196`, `c198`, `c199`, `c201`, `c202`, `c203`, `c204` | contested | `s1`, `s3` |
| `c197` | contested | `s1`, `s2`, `s3` |
| `c200` | contested | `s2`, `s4` |

## Open questions

- No DarkBERT model card was opened. Footnote 8 says sharing details will be released during the conference. Whether a later public file is the preprocessed version only is not settled (c66, c140, c141).
- https://ahmia.fi/, the RoBERTa paper, and the DUTA and CoDA dataset pages were not opened (c191, c203).
- v1 of arXiv:2305.08596 was not opened. The PDF extract is the current unversioned file, which the abstract page identifies as v2 (c150, c153).
- No ACL anthology page was opened. The comments line says to appear at the ACL 2023 Main Conference. That is not a proceedings date (c150, c200).
- The visible length 10:16 and the duration PT10M17S do not state one duration (c112).

## Downstream notes

### Course platform

- Teach this upload as the first timeline entry on a dark-web language model, the day after the Cohesive review, with `published_on` 2023-05-21 from `datePublished` (c111, c180, c87). It is not another product demo.
- Pair the caption title darkbird a language model for the dark side of the internet with the PDF title DarkBERT: A Language Model for the Dark Side of the Internet, and keep the spellings apart (c10, c120, c190).
- Use the RoBERTa sentence in Section 3.3 as the page that settles the base-model choice, and keep the caption spelling Roberta next to the body spelling RoBERTa and the reference title Roberta (c32, c125, c143, c203).
- Keep the leak-site preprocessing story and the DUTA category cleanup as two different passages. Human Trafficking's 3 pages are in Section 4.1. The mask-token account is in Section 5.1 (c47, c127, c134, c194).

### Market research

- The description calls DarkBERT the first and only large language model trained exclusively on the Dark Web. The opened PDF does not contain that sentence. Treat the exclusivity line as a description claim, not a paper claim (c114, c146, c197).
- The release sentence that was opened is a plan: only the preprocessed model, with sharing details deferred to the conference, and no public release of the pretraining corpus. No model card was opened, so there is no retrieved file name or price (c66, c140, c141).
- Table 4's preprocessed DarkBERT F1 is 84.11, beside precision 85.16 and recall 84.57. Those figures are on the v2 PDF identified by the 18 May 2023 abstract page, not a measurement dated to the upload (c133, c150). The watch page retrieved 2026-12-15 shows 26785 views and 612 likes. Those counts are not a 2023-05-21 measurement (c113).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for Kg8xoqHcdL4 | `matthew-berman/Kg8xoqHcdL4.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=Kg8xoqHcdL4` |
| `s3` | DarkBERT PDF | `https://arxiv.org/pdf/2305.08596` |
| `s4` | arXiv abstract 2305.08596v2 | `https://arxiv.org/abs/2305.08596v2` |
| `s5` | Matthew Berman timeline | `knowledge/timeline/matthew-berman.md` through entry 56 |
| `s6` | Publication order | `knowledge/ledger/matthew-berman/publication-order.jsonl` |
| `s7` | Tavily search error | `captures/tavily-1.json` |

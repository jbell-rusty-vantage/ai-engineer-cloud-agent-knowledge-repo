# What the thirty-first Matthew Berman upload adds to the channel timeline

## Question

What does video guk_Y87gQjo add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 31, `guk_Y87gQjo`. The order-file title is NEW BloombergGPT 🤑 - The World's Most Valuable Model?. `published_on` is 2023-04-06, taken from the watch-page `datePublished` and `uploadDate` `2023-04-06T09:14:49-07:00`. That timestamp is `2023-04-06T16:14:49Z`. The visible Uploaded at line is the same calendar day. The visible Published at line is empty. Storage `created_at` `2026-09-02T01:14:47.295Z` is the batch time, not a publication date.

The transcript object is `matthew-berman/guk_Y87gQjo.txt` in bucket `matthew-berman-transcripts`, 5,904 bytes, 158 caption lines. The summary of what he says is `c1` through `c54`. The context pass used five Tavily searches and three Firecrawl opens. One open is the watch page. The other opens are the arXiv abstract page for `2303.17564` and the version-1 PDF at `https://arxiv.org/pdf/2303.17564v1`. The PDF capture is pages 1–45 of 65. Section 8.2 is in that capture. Appendix A.2, listed on page 61, is not. Status stays `draft`.

## Findings

Index 30, published_on 2023-04-05, was the Alpaca Turbo local chat UI. Index 29 was the HuggingGPT paper. This caption file does not name Alpaca, LLaMA, Vicuna, HuggingGPT, Lang chain, VS Code, Copilot, Genie, Firefly, Bard, Dolly, or GPT4All, and it does not say it continues an earlier video (`c52`). No earlier timeline entry names Bloomberg GPT, FinPile, BLOOM, OPT, or GPT-Neo. What this upload adds is the paper walkthrough, one day after the local UI, of a finance model the authors say they are not releasing.

He says the video is about another new large language model and that specific fine-tuned models keep arriving with new training approaches (`c1`, `c2`). Today's subject is Bloomberg GPT (`c3`). He calls Bloomberg the Behemoth in the financial sector and says it provides a ton of data and news (`c4`, `c5`). He says they released their own GPT and that the unique step is mixing proprietary data with generalized data anybody can get (`c6`, `c7`). He says Bloomberg GPT is a 50 billion parameter language trained on a wide range of financial data, with a 363 billion token financial set and 345 billion tokens of general purpose data (`c8`, `c9`, `c10`). He reads the mixed-approach sentence and adds that it is a little bit of both (`c11`). He reads the finpile construction sentence, news through social media from the Bloomberg archives, then public data used to train llms (`c12`, `c13`). He names pile, CC, GitHub, books three, free law, stack exchange, Wikipedia, USPTO, YouTube subtitles, Hacker News, and Enron emails, and he says Enron emails might be a joke (`c15`, `c17`). He says the financial sets are about 54.2 percent of training, the web is 42 of the training, news is five percent, and filings are two percent (`c18`, `c19`, `c20`). He says the pile is used by GPT Neo (`c21`). He expands C4 as colossal clean crawled Corpus and says it is about 19 and a half percent of their public data (`c22`, `c23`).

He says Bloomberg can be applied to sequences longer than 2048 at inference time because of Alibi positional encoding (`c25`, `c27`). Hardware is Amazon sagemaker, an AWS product, and each instance had eight Nvidia 40 gigabyte a100 gpus, which he calls top tier (`c28`, `c29`, `c30`). He says he saw those a100s on eBay for a few thousand dollars apiece (`c31`). Evaluation is finance tasks and general tasks, compared with Neo X, opt, and bloom, on a bits per byte graph where lower is better (`c33`, `c34`, `c35`, `c36`). He says filings absolutely crushed, and he reads that Bloomberg consistently outperforms other models, that this is expected and a sanity check, and that the filings gap is because those public documents are typically PDFs and not in any existing data set (`c38`, `c39`, `c40`). He says the model will be incredibly valuable, that the Bloomberg terminal already costs millions of dollars a year, and that this model will probably be no different (`c42`, `c43`, `c44`). He says they discuss openness and do not actually say whether they will share the model (`c45`, `c47`). His strong feeling is that they will not share it and will charge a lot (`c48`). He prefers open source (`c50`). He does not say he has run the model (`c54`). The caption file has no calendar date, no URL, and no license name (`c53`).

The watch page confirms the title, the channel Matthew Berman, the length 06:24, the duration PT6M25S, and the category Science & Technology (`c55`, `c56`, `c60`, `c61`, `c62`). On retrieval the visible counts are 12218 views and 362 likes (`c63`). `published_on` is 2023-04-06 (`c57`, `c58`, `c59`). The description calls it Bloomberg GPT, says the terminal is already one of the most expensive pieces of software, and links `https://arxiv.org/abs/2303.17564v1` (`c65`, `c66`). That description and the caption's millions-of-dollars sentence do not state one price sentence (`c110`). The caption's Bloomberg GPT and the title's BloombergGPT do not state one product-name sentence (`c114`).

The concrete page claim is the version-1 openness sentence. Section 8.2 says that without strong privacy guarantees, providing access to model weights entails giving access to FinPile, and that for this reason they err on the side of caution and follow the practice of other LLM developers in not releasing the model (`c97`). He says they do not actually say whether they will share it (`c47`). That caption sentence and section 8.2 do not state one release sentence (`c109`). His feeling that they will not share it is the direction section 8.2 takes, and the page states the non-release as their decision rather than as a feeling (`c48`, `c97`).

The same PDF states the sentences he is reading. The abstract calls BloombergGPT a 50 billion parameter language model trained on a wide range of financial data, with a 363 billion token dataset augmented with 345 billion tokens from general purpose datasets (`c70`, `c71`). Section 1.1 says that rather than building a general-purpose LLM, or a small LLM exclusively on domain-specific data, they take a mixed approach (`c74`). Section 2 constructs FinPile from English financial documents including news, filings, press releases, web-scraped financial documents, and social media drawn from the Bloomberg archives, then augments it with public data (`c75`, `c76`). Section 3.3 says that because they are using ALiBi positional encoding, BloombergGPT can be applied to sequences longer than 2,048 at inference time (`c89`). Figure 3 says lower is better, and the prose says BloombergGPT consistently outperforms other models, that this is expected and mainly a sanity check, and that the gap is most significant in Filings, likely because these documents, while public, are typically in PDF format and thus not included in any existing datasets (`c93`, `c94`, `c95`). The hardware paragraph says Amazon SageMaker, 64 `p4d.24xlarge` instances, and 8 NVIDIA 40GB A100 GPUs on each, 512 GPUs in total (`c91`).

Those page sentences and the caption do not collapse. His "50 billion parameter language" drops the word model, and Table 4 prints Total Parameters 50.6B (`c70`, `c92`, `c101`). The section heading says 363B tokens and 54.2% of training. Table 1 prints FINPILE at 51.27% (`c77`, `c102`). The web heading says 42.01% of training. He says the web is 42 of the training (`c78`, `c103`). News is 5.31% and filings are 2.04% on the page. He says five percent and two percent (`c79`, `c80`, `c104`). C4 is 138B tokens and 19.48% of training, meaning the overall-token column. He says about 19 and a half percent of their public data (`c83`, `c105`). The comparison cohort is GPT-NeoX, OPT 66B, and BLOOM 176B. He says Neo X, opt, and bloom (`c96`, `c108`). The Pile line names GPT-Neo, GPT-J, and GPT-NeoX (20B). He names only GPT Neo in that sentence (`c84`). Enron Emails is a table row at 0.02%. The page does not call it a joke (`c86`, `c113`). His eBay price is not on an opened page (`c31`, `c111`). The terminal's millions of dollars a year is not on an opened page (`c43`, `c110`).

Version 1 was submitted Thu, 30 Mar 2023. Version 2 is Tue, 9 May 2023. Version 3 is Thu, 21 Dec 2023 (`c98`). Only version 1 predates `published_on`. The description links that version (`c66`). The version-1 abstract says that as a next step they plan to release training logs (Chronicles). The current abstract page, which is version 3, says they release Training Chronicles (`c73`, `c99`). Those December and May dates are not `published_on`. The version-1 PDF also says they cannot release FinPile (`c87`). https://forwardfuture.ai/, https://bit.ly/44TC45V, and the workstation links were named and were not opened (`c115`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c54` | asserted | `s1` |
| `c55`–`c68` | asserted | `s2` |
| `c69`–`c97` | asserted | `s3` |
| `c98`, `c99` | asserted | `s4` |
| `c100` | asserted | `s3` |
| `c101`–`c108` | asserted | `s1`, `s3` |
| `c109` | contested | `s1`, `s3` |
| `c110` | insufficient | `s1`, `s2` |
| `c111` | insufficient | `s1` |
| `c112`, `c113` | asserted | `s1`, `s3` |
| `c114` | asserted | `s1`, `s2` |
| `c115` | asserted | `s2` |

## Open questions

- The millions-of-dollars terminal price is not on an opened page (`c110`).
- The eBay A100 price is not on an opened page (`c111`).
- The heading's 54.2% and Table 1's 51.27% are both printed in version 1, and the page does not say which share he should read (`c102`).
- Appendix A.2, the ALiBi diagram on page 61, was outside the 45-page capture (`c100`).
- https://forwardfuture.ai/, https://bit.ly/44TC45V, and the Bloomberg press page from search snippets were not opened (`c115`).

## Downstream notes

### Course platform

- Index 30, the day before, is a local chat UI. This caption is a closed finance model, and section 8.2 says they are not releasing it because weights could expose FinPile (`c52`, `c97`).
- The sentences to put next to the caption are the version-1 FinPile construction sentence, the mixed-approach sentence, and the ALiBi sentence about sequences longer than 2,048 (`c74`, `c75`, `c89`).
- The 54.2% heading and the 51.27% table cell are both on the page. C4's 19.48% is a share of all training tokens, not of the public half (`c77`, `c83`, `c102`, `c105`).
- Caption spellings Alibi, Neo X, opt, bloom, finpile, and "50 billion parameter language" are not the strings in version 1 (`c101`, `c106`, `c108`).

### Market research

- The release decision on the page that existed on 2023-04-06 is section 8.2: they do not release the model (`c97`, `c98`). His line that they do not say whether they will share it does not state that sentence (`c109`).
- The hardware sentence is 64 instances of 8 NVIDIA 40GB A100s on Amazon SageMaker, 512 GPUs. He names the per-instance count only (`c91`, `c107`).
- No opened page states a dollar price for the terminal or for the model (`c110`). The description says the terminal is one of the most expensive pieces of software and does not print millions (`c65`).
- Version 2 and version 3 are after this upload. The current abstract's "We release Training Chronicles" is not the version-1 sentence (`c73`, `c99`).

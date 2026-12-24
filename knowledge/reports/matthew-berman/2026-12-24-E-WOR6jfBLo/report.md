# What the ninety-ninth Matthew Berman upload adds to the channel timeline

## Question

What does video `E-WOR6jfBLo` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 99, `E-WOR6jfBLo`, on 2026-12-24. The order-file title is Free, Open-Source, and Beats ChatGPT - LLaMA 2 🦙 Is Finally HERE! The stored caption object is `matthew-berman/E-WOR6jfBLo.txt` in bucket `matthew-berman-transcripts` (8635 bytes, 228 lines). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date (`c70`, `c216`).

`published_on` is 2023-07-19. `datePublished` and `uploadDate` are both 2023-07-19T06:29:09-07:00, which is 2023-07-19T13:29:09Z, so the UTC calendar date is also 2023-07-19. The visible Uploaded at line is 2023-07-19 and the visible Published at line is empty. HTML tooltip text is 41,248 views • Jul 19, 2023. A scrape timezone field reads America/New_York and is not the -07:00 offset. `published_on` follows `datePublished`. Storage `created_at` was not used (`c101`).

Five Tavily searches returned HTTP 432. No snippet was used (`c190`). Five Firecrawl opens followed: the watch page, the Meta publication page linked as Research Paper, the Hugging Face llama-2 listing linked as Download Models, `https://www.llama2.ai/` linked as Test It Yourself, and the paper PDF linked from the publication page (`c104`, `c105`, `c120`, `c130`, `c140`, `c150`). The Microsoft post, the license page, the announcement blog, individual model cards, the GitHub repository, and the arXiv abs page were not opened (`c220`).

The concrete page claim is the Llama 2 paper: Meta releases Llama 2 and Llama 2-Chat at 7B, 13B, and 70B for research and commercial use, and reports unreleased 34B variants delayed for red teaming (`c151`, `c152`). That page supports the release sizes, the commercial-use sentence, and the 34B delay. It does not support the spoken 700 million user rule (`c166`, `c210`).

## What he says

He opens by saying Llama 2 was just released that morning. He calls it a large step for open source language models and says it brings those models closer to GPT-4. He first says Llama 2 is completely open source for research and commercial use, then qualifies that it is almost completely open source and that he will explain the caveat. He says he read the full 76-page white paper and the news coverage, and that the video will cover what he found, then how to start using Llama 2 the same day (`c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`).

He attributes to Meta AI the claim that Llama 2 is a suitable substitute for closed models, heard as Chachi PT. He says Meta AI's continued open source contributions still surprise him, and he points at a graph of large tech companies' contributions to the Hugging Face community. He ties that surprise to the people, compute, and data cost of a model like this, and says some estimates put the datasets alone at 25 million dollars. He says the white paper spells out the recipe: model details, training stages, hardware, the data pipeline, and annotation (`c8`, `c9`, `c10`, `c11`, `c12`, `c13`).

He says Llama 2 comes in two flavors and three sizes: a base model and a chat model for dialogue, each at 7 billion, 13 billion, and 70 billion parameters. He says Meta also trained a 34 billion parameter model, which many treat as a sweet-spot size, but did not release it. Training used a cluster of NVIDIA A100 GPUs. He says Meta trained on a "40 larger" dataset and doubled context from 2,000 to 4,000 tokens. He calls 4,000 still modest and expects later fine-tunes to grow the window, as happened with Llama 1. He names grouped query attention as a way to improve inference scalability on the larger models. He notes that the paper and announcement discuss carbon emissions from training electricity, and he treats that disclosure as a good thing (`c14`, `c15`, `c16`, `c17`, `c18`, `c19`, `c20`, `c21`, `c22`, `c23`, `c24`).

He says he was surprised that Meta partnered with Microsoft, given Microsoft's large investment in OpenAI and ChatGPT. He reads an announcement that Microsoft supports open and frontier models and is Meta's preferred partner as Llama 2 is released to commercial customers for the first time. He glosses frontier as the most cutting-edge models, equated with GPT-4, and says the announcement separates open models from the better GPT-4. He frames the partnership as a balance between Microsoft's open source culture under Satya Nadella and protection of a multi-billion dollar OpenAI investment (`c25`, `c26`, `c27`, `c28`, `c29`, `c30`, `c31`).

He calls commercial viability the most important Llama 2 point. He says Llama 1 was powerful, leaked from Meta, and started a wave of fine-tunes, but could be used for research and not for products. He says Llama 2 is now commercially viable, except that a product with more than 700 million users needs Meta's permission. He treats that threshold as a defense against Google, Microsoft, and Amazon building huge products on the model. He says the license works for 99.9 percent of cases, that he would not call the release completely open source, and that he would still risk building a company on it and deal with the user threshold later (`c32`, `c33`, `c34`, `c35`, `c36`, `c37`, `c38`, `c39`, `c40`).

He says coding ability is largely missing from the paper and announcement, that Llama 2 does not seem strong at coding, and that he has seen GPT-4's coding described as far ahead. He says safety is the main focus of much of the work, and that almost half the white paper covers safety guardrails, red teaming, and evaluations. He returns to the unreleased 34 billion model: he says it was significantly less safe than the smaller and larger released sizes, that Meta delayed it for more red teaming, and that a violation-rate graph shows the 7, 13, and 70 billion models close together while the 34 billion model is about double. He is still eager for that size because he thinks it can fit on a high-end consumer GPU. He says Llama 2 is censored and expects later fine-tunes to remove that censorship if the Llama 1 pattern repeats (`c41`, `c42`, `c43`, `c44`, `c45`, `c46`, `c47`, `c48`, `c49`, `c50`, `c51`, `c52`, `c53`, `c54`).

He describes a usual trade-off between safety and helpfulness, then says Meta appears to have addressed it with two reward models, one for helpfulness and one heard as saving. He says those reward models have not been released. He says Meta still reports a significant gap between Llama 2 and frontier models, naming GPT-4 from OpenAI and PaLM 2 from Google (`c55`, `c56`, `c57`, `c58`, `c59`).

To start, he says viewers can download the models, weights, and code from Meta's Hugging Face repository, and that hosted 7B and 13B versions already exist. He will put links in the description. He plans to test the base sizes and later fine-tunes on his llm rubric and report the results. He asks for a like and subscribe (`c60`, `c61`, `c62`, `c63`, `c64`, `c65`).

The caption file does not speak the order-file title. It contains no URL, no license identifier, and no publication date. Heard forms include llama 2, llama2, Lama 2, gpt4, Chachi PT, chat GPT, chat gbt, meta AI, hugging faces, Nvidia a100, llama one, palm 2, and llm rubric. The order-file title says Llama 2 beats ChatGPT. The caption does not say that (`c66`, `c67`, `c68`, `c69`, `c72`).

## What this upload adds

Index 98, `8jEGVaRKmFc`, `published_on` 2023-07-18, was the Petals decentralized-inference video. `published_on` here is 2023-07-19, the next calendar day (`c200`). This caption names none of that Petals, swarm, BLOOM, or Colab thread (`c201`).

Index 97 was the Orca Mini V2 versus Open Orca rubric. Index 96 was the companion-app install. This caption names none of those subjects (`c202`). Index 20 recorded original LLaMA sizes 7B, 13B, 33B, and 65B, and a noncommercial case-by-case license. This caption says Llama 1 was leaked and research-only, then says Llama 2 is commercially viable with a 700 million user caveat. Released sizes here are 7, 13, and 70 billion, plus an unreleased 34 billion size (`c203`). Index 72 later opened a Llama 2 card during a Nous Hermes session. That was a later retrieval, not a release video (`c204`). Index 85 was a censorship opinion upload. This caption says Llama 2 is censored (`c205`). Later local-model tests already recorded TextGen, RunPod, GPTQ, and GGML. This caption does not name those tools (`c206`).

What this upload adds is the first Llama 2 release reading: two flavors, three released sizes, a withheld 34B size, grouped-query attention, a 4,000-token context, a Microsoft partnership reading, a commercial-use claim with a 700 million user rule, a coding-gap reading, two reward models, and a Hugging Face plus hosted-demo start path (`c207`). No claim in this bundle corrects an earlier claim id (`c208`).

## Context result

The watch-page title matches the order file. The channel is Matthew Berman. Visible length is 08:49, which matches duration PT8M49S and JSON-LD PT529S. Seek-slider aria-valuemax is 528. The player aria-valuetext says 8 Minutes 48 Seconds (`c102`, `c104`). Chapters are auto-generated, from Introduction to Llama 2 at 0:00 through How to Use Llama 2 at 8:09 (`c106`). On the watch page retrieved 2026-12-24 the visible counts are 41248 views and 1921 likes (`c103`). The description links the Meta publication page, llama2.ai, and the Hugging Face llama-2 listing. It does not link Microsoft, a license page, arXiv, or GitHub (`c105`). The saved watch markdown omitted the watch-page transcript (`c108`).

The publication page title is Llama 2: Open Foundation and Fine-Tuned Chat Models. The visible date is July 18, 2023, one calendar day before `published_on`. The abstract says the models range from 7 billion to 70 billion parameters, names Llama 2-Chat, and says they may be a suitable substitute for closedsource models. The page body does not state 34B, GQA, context length, carbon, or a 700 million user rule (`c120`, `c121`, `c122`, `c123`, `c169`).

The Hugging Face listing currently shows 1,743 models under the llama-2 filter and lists meta-llama 7B, 13B, and 70B base and chat cards. It does not list a 34B card. Later community cards are also present. This is not a 2023-07-19 snapshot (`c130`, `c131`, `c132`, `c198`).

`https://www.llama2.ai/` returned HTTP 451 and the body This deployment is unavailable. No hosted 7B or 13B demo text was recovered (`c140`, `c141`).

The paper PDF is 77 pages. It releases Llama 2 and Llama 2-Chat at 7B, 13B, and 70B for research and commercial use, reports unreleased 34B variants, and delays 34B for lack of time to sufficiently red team (`c150`, `c151`, `c152`). It states a 40% larger corpus, context doubled from 2048 to 4096, GQA on 34B and 70B, A100 training, 539 tCO2eq with 100% offset, two reward models, HumanEval 29.9 versus GPT-4 67.0, and a remaining gap versus GPT-4 and PaLM-2-L (`c153`, `c154`, `c155`, `c156`, `c157`, `c158`, `c159`, `c161`). Figure 3 and Figure 17 put the 34B violation rate about double the released sizes (`c160`). Figure 1 lists Llama-2-70b-chat versus ChatGPT-0301 win 35.9, tie 31.5, loss 32.5 (`c162`). The paper does not print 700 million users or Microsoft (`c166`).

He says 76 pages. The PDF is 77 pages (`c5`, `c181`). He says coding is missing from the paper. The paper reports coding benchmarks (`c41`, `c182`). He says almost half the paper is safety. Section 4 plus Appendix A.4 is a large safety block, not a settled half-page count (`c45`, `c183`). He says weights and code are on Hugging Face. The listing shows weight cards. The paper places code on GitHub (`c60`, `c184`). The title says beats ChatGPT. The caption and Figure 1 do not (`c72`, `c185`). The suitable-substitute wording matches the abstracts (`c8`, `c189`). The heard saving reward model matches Safety RM (`c56`, `c188`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c74` | asserted | `s1` |
| `c80`–`c100` | insufficient as caption-only questions | `s1` |
| `c101`–`c110`, `c193`, `c194` | asserted | `s2` and comparisons |
| `c120`–`c124` | asserted | `s3` |
| `c130`–`c133` | asserted | `s4` |
| `c140`–`c141` | asserted | `s5` |
| `c150`–`c169` | asserted | `s6` |
| `c190` | asserted | `s7` |
| `c180`, `c186`–`c189`, `c191`–`c199`, `c200`–`c208`, `c216` | asserted | caption, pages, or timeline |
| `c181`–`c185` | contested | caption against opened pages |
| `c210`–`c215`, `c217`–`c222` | insufficient | opened pages do not settle those questions |

## Open questions

- Whether a 700 million user permission rule exists is not settled. No opened page states that rule. The license page was not opened (`c36`, `c166`, `c210`).
- Whether Microsoft used the quoted preferred-partner language is not settled. No Microsoft page was opened (`c28`, `c211`).
- Whether Llama 1 was leaked and research-only is not settled by an opened Llama 1 license page (`c33`, `c34`, `c212`).
- Whether dataset cost estimates are 25 million dollars is not settled (`c12`, `c213`).
- Whether the Hugging Face contribution graph appeared in the announcement is not settled. The announcement page was not opened (`c10`, `c214`).
- Whether hosted 7B and 13B demos existed on the upload day is not settled. llama2.ai returned HTTP 451 (`c61`, `c215`).
- Whether Llama 2 is censored is not settled by an opened page. No opened page uses that word (`c53`, `c217`).
- Whether Meta withheld the two reward models is not settled. The paper describes them and does not say they were released (`c57`, `c218`).
- The 2026 retrievals are not established as the pages on screen on 2023-07-19 (`c219`).
- The Microsoft post, license page, announcement blog, individual model cards, GitHub repository, and arXiv abs page were not opened (`c220`).
- Whether he later ran Llama 2 through his llm rubric is not settled by this upload (`c63`, `c221`).
- Whether the 34 billion size can fit on a high-end consumer GPU is not settled (`c52`, `c222`).
- `published_on` is not in the caption file. The watch page supplies 2023-07-19 (`c100`, `c194`).

## Downstream notes

### Course platform

- Heard names and printed names stay separate until a page is opened. llama 2, Lama 2, Chachi PT, and saving are caption forms. The opened pages print Llama 2, ChatGPT, and Safety RM (`c68`, `c180`, `c188`).
- A suitable-substitute sentence and a beats-ChatGPT title are not one claim. The paper abstract uses the substitute wording. Figure 1 is a win-tie-loss table, not a beats sentence (`c8`, `c72`, `c162`, `c185`).
- Released sizes, a withheld 34B size, and GQA only on the larger models are paper facts a lesson can cite. The caption's three released sizes match the paper. The caption does not say GQA is limited to 34B and 70B (`c16`, `c17`, `c22`, `c151`, `c155`).
- A 76-page reading and a 77-page PDF are not one page count (`c5`, `c150`, `c181`).
- Safety tuning, red teaming, and a censored label are not one opened-page sentence. The paper discusses safety. No opened page uses the word censored (`c44`, `c53`, `c217`).

### Market research

- The description positions this upload as the Llama 2 drop and lists size, flavors, partnerships, censorship, commercial use, quality, safety, and performance (`c105`).
- The paper releases Llama 2 for research and commercial use under a custom commercial license and an Acceptable Use Policy. The license text was not opened, so a 700 million user clause is not a page finding here (`c151`, `c163`, `c210`).
- The paper says there is still a large gap versus GPT-4 and PaLM-2-L, and a significant coding gap. Those are the paper's comparison sentences, not the title's beats-ChatGPT line (`c158`, `c159`, `c185`).
- The current Hugging Face listing is a download path for Meta Llama 2 cards. It is a 2026 retrieval, not a watch-page price and not proof of the upload-morning catalog (`c131`, `c198`).
- The description Test It Yourself URL is unavailable on this retrieval. No opened page states a hosted-demo price (`c140`, `c215`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for E-WOR6jfBLo | `matthew-berman-transcripts` / `matthew-berman/E-WOR6jfBLo.txt` |
| `s2` | Free, Open-Source, and Beats ChatGPT - LLaMA 2 🦙 Is Finally HERE! | https://www.youtube.com/watch?v=E-WOR6jfBLo |
| `s3` | Llama 2: Open Foundation and Fine-Tuned Chat Models | https://ai.meta.com/research/publications/llama-2-open-foundation-and-fine-tuned-chat-models/ |
| `s4` | Hugging Face models filtered by llama-2 | https://huggingface.co/models?other=llama-2 |
| `s5` | llama2.ai hosted demo | https://www.llama2.ai/ |
| `s6` | Llama 2 paper PDF | Meta CDN PDF linked from the publication page |
| `s7` | Tavily HTTP 432 captures | five context queries |

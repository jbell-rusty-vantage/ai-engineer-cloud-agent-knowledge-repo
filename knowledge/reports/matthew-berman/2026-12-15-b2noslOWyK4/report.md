# What the forty-eighth Matthew Berman upload adds to the channel timeline

## Question

What does video b2noslOWyK4 add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 48, `b2noslOWyK4`, with no summarizing video open. The transcript object is `matthew-berman/b2noslOWyK4.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. Five Tavily searches were sent and each returned HTTP 432, a plan usage limit, with no snippets. The watch page was opened. Its description supplied the SemiAnalysis document and the GPT4All repository. The document links the Vicuna post for the $100 and 13B sentence and links the Berkeley Koala post from the April 3 line. Those were the remaining opens. Search snippets were not used as facts. `published_on` is the watch-page date.

## Findings

This is the forty-eighth timeline entry. `published_on` is 2023-05-08, three days after index 47's 2023-05-05 (c186, c264), from `datePublished` and `uploadDate` `2023-05-08T06:45:57-07:00`. That timestamp is `2023-05-08T13:45:57Z`, so the UTC calendar date is also 2023-05-08 (c187). The visible Uploaded at line is 2023-05-08 and the visible Published at line is empty (c188). The scrape metadata includes timezone `America/New_York`, and `published_on` follows the `datePublished` offset (c189). Storage `created_at` was not used. The watch-page title is Leaked Internal Google AI Memo About “Google and OpenAI” and the channel is Matthew Berman (c190, c191). The title matches the order file (c192). The length field is 14:29 and the metadata duration is PT14M30S. Those strings do not state the same duration (c193, c194, c195). The category is Science & Technology (c196). On the watch page retrieved 2026-12-15 the visible counts are 72818 views and 2511 likes. Those are retrieval counts (c197).

Index 47 was the Osaka fMRI paper (c264). This caption file does not contain `fMRI` or `Osaka`. It uses stable diffusion as the image-generation analogy for language models (c69, c178). Index 46 was the Stability chatbot (c265). This file does not contain `Stable Vicuna`. It names `vicuna 13B` as 92 percent of Chachi PT (c50, c179). Index 20 was the local LLaMA and Alpaca install, index 25 was the GPT4All install, and index 30 was the Alpaca Turbo chat UI (c266). This file gives no install commands (c184). Index 43 was the HuggingChat test of an Open Assistant model (c267). This file's April 15 line is a date in the leaked document, not that product test (c168).

What this upload adds is a read-along of a document he says leaked from inside Google. He opens with Google has no mode, and neither does open AI (c1, c2). The concrete page claim is the document's own cost comparison. The SemiAnalysis page says open-source models are doing things with $100 and 13B params that the writer struggles with at $10M and 540B (c212, c247). The same page says people are running foundation models on a Pixel 6 at 5 tokens / sec, and that LoRA reduces update matrices by a factor of up to several thousand (c211, c214).

### What he says

He says this is a leaked document from inside Google, that open-source large language models have completely changed the game, and that they have put Google and open AI on their heels (c2, c3, c4). The gist is that open-source models are proliferating and iterating so fast that the existing mode Google and open AI have cannot be kept (c5, c6). The passage he reads looks over their shoulders at open AI, then says they are not positioned to win this arms race and neither is open AI. A third faction has quietly been eating their lunch (c7, c8, c9). He says that faction is open-source models and names GPT for all, alpaca, llama, Mosaic, and stable LM (c10, c11, c12, c13).

On size, he says these llms fit on any device, have gotten down to four gigabytes, run on a CPU without a GPU, and can be fine-tuned and personalized while the cost falls (c14, c15, c16, c17, c18). He reads that people are running foundation models on a pixel 6 at 5 tokens per second. He calls that slow, and he calls a pixel 6 a phone anybody can get. The next line is a personalized AI fine-tuned on a laptop in an evening (c19, c20, c21).

He reads that responsible release for generative art is obviated, that websites are full of unrestricted art models, and that text is not far behind. The multimodal science QA Sota, he reads, was trained in an hour (c22, c23, c24, c25). He says the closed models still have a slight quality edge that will not last, and that a graphic shows open-source models catching the closed models Google and openai have. He says the open models are faster, more customizable, more private, and pound for pound more capable. They do things with a hundred dollars and 13 billion params that "we" struggle with at 10 million dollars and 540 billion parameters, in weeks not months, without public-company red tape. He pictures engineers in a room shipping data sets and models as fast as they can build them (c26, c27, c28, c29, c30, c31, c32, c33).

The passage says it is truly incredible, that they have no secret sauce, and that the best hope is to learn from and collaborate outside Google. They should prioritize 3p integrations. People will not pay for a restricted model when free unrestricted alternatives are comparable. Giant models are slowing them down. The best models are the ones that can be iterated quickly. Small variants should be more than an afterthought, now that the sub 20 billion parameter regime is possible (c34, c35, c36, c37, c38, c39, c40, c41, c42, c43).

He then reads a chart and says whether it is true or not, fine. Chat EPT is 100. Barred is 93. Lama 13B was 68 of the quality of Chachi BT. Two weeks later alpaca 13B, an instruction-tuned llama, was 76 of Chachi PT. One week later vicuna 13B was 92 percent of Chachi PT and essentially equivalent to Bard (c44, c45, c46, c47, c48, c49, c50, c51).

The history he reads places the first really capable foundation model at the beginning of March, when meta's llama was leaked. Meta did not release it. It had no instruction or conversation tuning and no rlhf, which he glosses as reinforcement learning through human feedback. Innovation followed within days. Barely a month later there is instruction tuning, quantization for CPU, human evals, multimodality, and rlhf (c52, c53, c54, c55, c56, c57, c58, c59, c60). GPT for all's recent releases have a beautiful interface, and an opt-in for conversation history that he calls rlhf (c61, c62). The line he loves says they have solved the scaling problem. Many new ideas are from ordinary people. The barrier is now one person, an evening, and a beefy laptop (c63, c64, c65).

He says the author, this person whoever it is, then asks how they could have seen it coming. The open-source llm renaissance follows an image-generation renaissance. He says they are talking about stable diffusion, and that many call this the stable diffusion moment for llms (c66, c67, c68, c69, c70). Stable diffusion from stability.ai was dropped open source, and other companies built products on it, like mid-journey. In both cases the cheap mechanism is low rank adaptation, or Laura, plus a scale breakthrough, latent diffusion or chinchilla. A high-quality model kicked off a flurry of what the file spells `ideals`, and those contributors outpaced the larger players (c71, c72, c73, c74, c75, c76).

He compares stable diffusion with dolly, a generative-art model from open Ai. He says stable diffusion is the open-source version and that it is better than Dolly. The passage says the cultural impact was rapid domination, while the open AI solution became irrelevant. Whether that happens for llms remains to be seen. The structural elements are the same (c77, c78, c79, c80, c81, c82, c83).

On Laura, he says training and fine-tuning cost a fraction of what they did. Updates are low-rank factorizations, which shrink the update matrices by a factor of up to several thousand. He repeats that factor. A language model can be personalized in a few hours on consumer hardware, which he glosses as memory instead of stuffing the full context into a prompt (c84, c85, c86, c87, c88, c89, c90, c91, c92). Enormous models take a ton of time and resources to retrain. Smaller models plus Laura can be iterated for thousands or even hundreds of dollars on consumer hardware, instead of millions. New data sets can update the model without a full run. Training giants from scratch throws away the pre-training and the later improvements. A full retrain becomes extremely costly once those improvements dominate (c93, c94, c95, c96, c97, c98, c99).

The key statement: large models are not more capable in the long run if small models can be iterated faster. More ideas on small models reach the best solution sooner, even if the large models are better today (c100, c101, c102). He says the founder of GPT for all told him the next line, and that the document says it again: data quality scales better than data size. High-quality data sets are open and free. A lot of the data sets behind open Ai and Bard are free and open right now (c103, c104, c105, c106). He then speaks for himself. He thinks that will change. He has seen reports that Reddit will charge tens of millions of dollars for its data set. He bets `core` and Twitter will do the same (c107, c108, c109, c110, c111).

Back in the document: competing with open source is a losing proposition. Who would pay for a restricted Google product if a free alternative has no restrictions? They should not be able to catch up. The modern internet runs on open source. Open source has advantages they cannot replicate (c112, c113, c114, c115, c116). The brain-drain passage says we need them more than they need us, that secrecy was always tenuous, and that Google researchers leave on a regular cadence, so the outside world already knows what Google knows. They cannot take paperwork. The understanding is in their mind (c117, c118, c119, c120, c121, c122, c123). Individuals are less constrained by licenses than corporations. Much of the innovation sits on leaked meta weights. He says a company cannot use those weights because the leak would be illegal (c124, c125, c126, c127, c128, c129).

The winner he reads is meta. The leaked model was theirs, so they got a planet's worth of free labor. Most open-source innovation is on their architecture, and they can fold it into products without blinking. Owning the ecosystem cannot be overstated (c130, c131, c132, c133, c134, c135, c136, c137, c138). He says the document mentions Chrome and Android. Engineers built on Android. Browsers sit on chromium, which Google owns, and Google steers the ship (c139, c140, c141, c142, c143). The close asks why Google would open up if open AI stays closed. The answer he reads is that Google is already sharing, through poached senior engineers, and that secrecy is a moot point until that flow stops (c144, c145, c146, c147, c148, c149, c150).

The timeline he reads: February 24th 2023, llama launches. About a week later it leaks. March 12th, language models on a toaster, which he glosses as every device. A day later, Stanford alpaca, fine-tuned on a laptop. Less than a week later, 4-bit quantization, and it runs on a MacBook CPU without a GPU. March 19th, a cross-university vicuna achieves parody with Bard. March 25th, GPT for all, choose your own model. March 28, cerebrus, and the same day a puffed parameter-efficient fine-tuning technique. April 3rd, Berkeley koala, trained on freely available data, and most people cannot tell it from chat GPT. April 15th, open Assistant, trained on rlhf (c151, c152, c153, c154, c155, c156, c157, c158, c159, c160, c161, c162, c163, c164, c165, c166, c167, c168).

He closes in his own voice. Google and open Ai took their eye off the ball. Quality is not all the way to gpt4. At this rate it is only a matter of time. He asks for a like and subscribe (c169, c170, c171, c172, c173).

The file spells `no mode`, `Laura`, `dolly`, `barred`, `cerebrus`, `puffed`, and `parody`. It does not contain `moat`, `ChatGPT`, `LoRA`, `Cerebras`, `PEFT`, `parity`, a dollar sign, or a percent sign. It names no person and contains no URL (c174, c175, c176, c177, c178, c181, c182).

### What the opened pages say

The description spells ChatGPT and says ChatGPT and Bard take months and millions of dollars to train. It does not contain the hundred-dollar or 540-billion sentence. It links the SemiAnalysis document and the GPT4All repository. The watch-page keywords include `we have no moat` (c198, c199, c200, c201, c202, c203, c274).

The SemiAnalysis page is titled Google "We Have No Moat, And Neither Does OpenAI". The byline is Dylan Patel and Afzal Ahmad, May 04, 2023, four days before `published_on`. The note says an anonymous person shared the document from a public Discord, that it comes from a researcher within Google, that SemiAnalysis verified it, that the only edits are formatting and removed internal links, and that it is one employee's opinion. `article:modified_time` is 2025-10-08. The retrieved markdown includes the document and the timeline, then a paid-subscriber sign-in block (c204, c205, c206, c207, c208, c268).

The document heading is We Have No Moat, and neither does OpenAI. It names open source as the third faction, states the Pixel 6 rate, states the $100 and 13B versus $10M and 540B comparison, states the secret-sauce and 3P-integration lines, and states the LoRA factor of up to several thousand (c209, c210, c211, c212, c213, c214). His `no mode` and that heading do not state one spelling (c245, c263). His Mosaic and stable LM list is not in the retrieved memo text (c226, c246). His hundred-dollar sentence and the memo's dollar sentence state the same comparison (c247). The chart values 100, 93, 68, 76, and 92 are not in the memo text. The chart is an image (c227, c248).

The timeline on that page is more specific than the one he reads. February 24, 2023 is the same launch date, and the page adds that Meta open-sourced the code and not the weights, at 7B, 13B, 33B, and 65B (c215, c272). March 3, 2023 says the leak was within a week. His "mere week or so later" does not state March 3 (c216, c273). March 12 is Artem Andreenko on a Raspberry Pi, too slow to be practical. His toaster gloss is not that device (c217, c251). March 13 is Stanford Alpaca plus Eric Wang's alpaca-lora repo, within hours on one RTX 4090. His laptop sentence is not that machine (c218, c252). March 18 is Georgi Gerganov's 4 bit quantization on a MacBook CPU. Both name the MacBook CPU. His "less than a week later" does not state March 18 (c219, c253). The March 19 heading says a 13B model achieves "parity" with Bard, the body says the eval is suspect and the training cost is $300, and the link is the March 30 Vicuna post. His `parody` and that quoted `parity` do not state one spelling (c220, c254). March 25 says Nomic's GPT4All is a model and an ecosystem, training cost $100 (c221). March 28 is Cerebras training a GPT-3 architecture, not his `cerebrus` as a generic open model, and the same day is PEFT and LLaMA-Adapter, 1.2M parameters, one hour, a ScienceQA SOTA, not his `puffed` spelling (c222, c223, c255, c256). The April 3 heading says real humans can't tell the difference. The body says ChatGPT still holds a slight edge and that users prefer Koala or have no preference more than 50% of the time (c224). April 15 says Open Assistant is close, 48.3% versus 51.7%, to ChatGPT, and that the dataset also applies to Pythia-12B. His rlhf sentence does not state those percents (c225, c258). The epilogue says poached senior researchers. He says senior engineers (c228, c259). The image section spells Dall-E and does not say Stable Diffusion is better than Dall-E. His `dolly` sentence does not match (c260). No opened page states his mid-journey product claim (c261).

The Vicuna post, March 30, 2023, introduces Vicuna-13B, fine-tuned from LLaMA on ShareGPT, at a training cost around $300. The title and introduction say more than 90%* of ChatGPT and Bard quality. Table 2 says Vicuna's total score is 92% of ChatGPT's, with pairs LLaMA-13B 513.0 versus Vicuna 694.0, Alpaca-13B 583.0 versus 704.0, Bard 664.0 versus Vicuna 655.5, and ChatGPT 693.0 versus Vicuna 638.0. Figure 1 is an SVG. Its bar values are not in the text. The text says 90%* capability of Bard/ChatGPT, and that GPT-4 rated Vicuna better or equal to ChatGPT on 45% of questions. The post says the method is not yet rigorous (c229, c230, c231, c232, c233, c234). His 92 percent line and Table 2's 92% of ChatGPT's state the same ratio (c249). His essentially-equivalent-to-Bard line and those Bard figures do not state one sentence (c250). The blog date March 30 is not the memo's March 19 heading (c235).

The Koala post, urldate 2023-04-03, introduces Koala-13B, fine-tuned from Meta's LLaMA on dialogue data from the web. Responses were often preferred over Alpaca and at least tied with ChatGPT in over half of the cases. A training run typically costs less than $100. The data section includes ShareGPT dialogues. The page does not say the model was trained entirely on freely available data, and it does not say most people can't tell the difference. It says Koala is a research prototype and should not be used outside research (c236, c237, c238, c239, c240, c257).

The retrieved GPT4All README says the project runs local LLMs on any device, is open source and available for commercial use, runs privately on desktops and laptops, and needs no API call or GPU. It also says it now supports DeepSeek R1 Distillations. It does not say choose your own model, does not name Vicuna, and does not state a $100 training cost. The citation names Yuvanesh Anand, Zach Nussbaum, Brandon Duderstadt, Benjamin Schmidt, and Andriy Mulyar, year 2023, and does not name a founder (c241, c242, c243, c244). That README is not dated to March 25, 2023 or to `published_on` (c269).

The description's millions sentence and the caption's hundred-dollar sentence do not state one cost (c262). No opened page states the Reddit charge, the `core` bet, the Twitter bet, or a conversation with a GPT4All founder (c270). The LoRA paper, the Pixel 6 post, the Raspberry Pi issue, Meta's launch post, and the chart SVG were linked and not opened (c271).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c185` | asserted | `s1` |
| `c186`–`c191`, `c193`–`c200`, `c203`, `c274` | asserted | `s2` |
| `c192` | asserted | `s2`, `s8` |
| `c204`–`c228`, `c268` | asserted | `s3` |
| `c229`–`c234` | asserted | `s4` |
| `c236`–`c240` | asserted | `s5` |
| `c241`–`c244` | asserted | `s6` |
| `c247`, `c272` | asserted | `s1`, `s3` |
| `c249` | asserted | `s1`, `s4` |
| `c264`–`c267` | asserted | `s1`, `s7` |
| `c201`, `c202`, `c262` | contested | `s1`, `s2` |
| `c235` | contested | `s3`, `s4` |
| `c245`, `c246`, `c251`–`c256`, `c258`–`c260`, `c273` | contested | `s1`, `s3` |
| `c250` | contested | `s1`, `s4` |
| `c257` | contested | `s1`, `s3`, `s5` |
| `c263` | contested | `s1`, `s2`, `s3` |
| `c248` | insufficient | `s1`, `s3`, `s4` |
| `c261` | insufficient | `s1`, `s3` |
| `c269` | insufficient | `s3`, `s6` |
| `c270` | insufficient | `s1`, `s3`, `s6` |
| `c271` | insufficient | `s3`, `s4` |

## Open questions

- The chart image was not read, so the bars he calls 100, 93, 68, and 76 are not in opened text. Claim `c248` is `insufficient`.
- The Reddit price, the name he spells `core`, the Twitter bet, and the unnamed GPT4All founder are his asides. Claim `c270` is `insufficient`.
- The LoRA paper, the Pixel 6 post, the Raspberry Pi issue, and Meta's launch post were linked and not opened. Claim `c271` is `insufficient`.
- The memo body was modified on 2025-10-08. Claim `c269` is `insufficient` for treating every retrieved sentence as the May 4, 2023 text.
- His `no mode` and the heading `We Have No Moat` do not state one spelling. Claim `c245` is `contested`.

## Downstream notes

### Course platform

- A discussion can separate a caption spelling from the document heading. `no mode` is the caption. `We Have No Moat` is the page. Claim `c245`.
- A lab can recompute one ratio the page actually states. Table 2 says Vicuna's total score is 92% of ChatGPT's, and it also says the GPT-4 judge is not a rigorous eval. Claims `c232` and `c234`.
- The iteration argument is the document's, not a measured benchmark. Small models plus LoRA are claimed to beat a slower giant-model loop. Claims `c100` and `c214`.

### Market research

- The price comparison a primary page states is $100 and 13B params versus $10M and 540B. Claim `c212`.
- The same document prints later training costs of $300 for the March 19 model and $100 for GPT4All and for Koala. The Koala post says a training run typically costs less than $100. Claims `c220`, `c221`, and `c238`.
- The retrieved GPT4All README says the project is available for commercial use and mentions DeepSeek R1. That README is not a March 2023 price page. Claim `c241`.

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for b2noslOWyK4 | `matthew-berman/b2noslOWyK4.txt` |
| `s2` | Leaked Internal Google AI Memo About “Google and OpenAI” | `https://www.youtube.com/watch?v=b2noslOWyK4` |
| `s3` | Google "We Have No Moat, And Neither Does OpenAI" | `https://www.semianalysis.com/p/google-we-have-no-moat-and-neither` |
| `s4` | Vicuna: An Open-Source Chatbot Impressing GPT-4 with 90%* ChatGPT Quality | `https://lmsys.org/blog/2023-03-30-vicuna/` |
| `s5` | Koala: A Dialogue Model for Academic Research | `https://bair.berkeley.edu/blog/2023/04/03/koala/` |
| `s6` | nomic-ai/gpt4all | `https://github.com/nomic-ai/gpt4all` |
| `s7` | Matthew Berman timeline, indexes 20, 25, 30, 43, 46, and 47 | `knowledge/timeline/matthew-berman.md` |
| `s8` | Matthew Berman publication order, index 48 | `knowledge/ledger/matthew-berman/publication-order.jsonl` |

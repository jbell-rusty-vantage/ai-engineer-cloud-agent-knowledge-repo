# What the fifty-third Matthew Berman upload adds to the channel timeline

## Question

What does video PnMkZGf-ZYk add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 53, `PnMkZGf-ZYk`, with no summarizing video open. The transcript object is `matthew-berman/PnMkZGf-ZYk.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. One Tavily search was sent and returned HTTP 432, a plan usage limit, with no snippets. No further search was sent. Five Firecrawl opens followed: the watch page, the announcement linked from the description, two Hugging Face model-card URLs, and the GPT4All repository linked from the description. The two model-card responses were HTTP 401 and their bodies are 404 pages. Search snippets were not used as facts. `published_on` is the watch-page `datePublished`. The visible Published at line is empty.

## Findings

This is the fifty-third timeline entry. `published_on` is 2023-05-16, the day after index 52's 2023-05-15 (c120, c210). `datePublished` and `uploadDate` are `2023-05-16T08:40:05-07:00`, which is `2023-05-16T15:40:05Z`, so the UTC calendar date is also 2023-05-16 (c120, c121). The visible Uploaded at line is 2023-05-16 and the visible Published at line is empty (c122). `published_on` follows `datePublished`. Storage `created_at` was not used (c123). The watch-page title is MPT-7B - The New KING of Open-Source LLMs and the channel is Matthew Berman (c118, c119). The title matches the order file (c124). The length field is 11:07 and the metadata duration is PT11M8S. Those strings do not state the same duration (c125, c126, c127). The category is Science & Technology (c128). On the watch page retrieved 2026-12-15 the visible counts are 46545 views and 1265 likes. Those are retrieval counts (c129).

Index 52 was the private GPT install. This caption file does not contain private GPT, PDF, or CSV (c117, c211). No earlier timeline entry contains MPT-7B, story writer, or 65k. Index 48 named Mosaic inside a faction list beside GPT for all, alpaca, llama, and stable LM. This upload is the first MPT-7B model test on the timeline (c212).

Index 20's opened Meta page said LLaMA access is case-by-case under a noncommercial license. Index 36 said the Llama license did not allow commercial use and that GPT for all had moved to a commercial base. Index 46 said the Stability chatbot was not commercially open source because it was based on Llama. Here he says mpt-7b is fully open source and includes commercial use, and that Llama is open source but you cannot use it commercially (c9, c10, c213). The caption file names no license identifier (c11).

Index 40 introduced stable LM. This file places stable LM on a benchmark name list beside GPT J, cerebris, opt, and llama 7B (c28, c214). Index 42 stated a GPT4 context of 8,000 tokens and a 32,000-token version. This file shows gpt432k on a chart, says only a few people have access, and says he does not have access yet (c33, c215). Index 49 was the Snoozy test. This file points at snoozy in the download list and calls that previous video absolutely incredible (c216). Index 25 was the first GPT4All install and index 36 was the one-click upgrade. This file uses the GPT for all UI download list for MPT 7B chat and mpt-7b instruct (c217). Index 10 walked a public jailbreak prompt list. This file names the Dan jailbreak and skips it (c218). He says he is using the same rubric as previous videos (c52).

What this upload adds is that Mosaic model test: four models, a commercial-use sentence he reads off an announcement, a training-cost sentence, a local chat rubric, and a story-writer pass at 65k that he says he cannot run in GPT for all UI (c2, c9, c12, c19, c35, c98). The order-file title and the watch title contain KING. The caption file does not contain the word king (c4, c118, c197).

The concrete page claim is the May 5, 2023 MosaicML announcement, retrieved at the Databricks URL the description's MosaicML link resolved to. It says MPT-7B is a transformer trained from scratch on 1T tokens of text and code, open source, available for commercial use, and that it matches the quality of LLaMA-7B. It says training ran on the MosaicML platform in 9.5 days with zero human intervention at a cost of ~$200k (c140, c141, c142, c143).

### What he says

He welcomes viewers back and says the newly launched Mosaic ml model, mpt-7b, is four separate models and performs really well. He attributes "best open source model" to a lot of folks. He reads the announcement site as mosaicml.com blog and then mpt-7b, and says he will drop that link in the description. The caption file does not contain a URL (c1, c2, c3, c5, c6).

Reading the page, he says it is a Transformer trained on one trillion tokens of text and code, fully open source including commercial use, unlike Llama, which he says you cannot use commercially. He says training ran on the Mosaic ml platform in nine and a half days for about two hundred thousand dollars, significantly cheaper than what Chachi PT is taken to train. The file spells Chachi PT and states no Chachi PT dollar amount (c8, c9, c10, c12, c13, c14).

He separates a 7B base model, which everyone gets and can train on, from three example models: an instruct fine tune, a chat version, and a story writer given as 65 and then 000 token prompt, later stated as 65k. He says the story writer ingests stories, answers from them, and writes its own, and that it is huge. He says the other two can run locally, that hugging face spaces run models in the browser, and that GPT for all UI already has two of the models baked in (c15, c16, c17, c18, c19, c21, c23, c25, c26).

On a benchmark chart he names GPT J, cerebris, opt, stable LM, and llama 7B. He says the red cells performed best and that, on these benchmarks, mpt-7b is on par with llama 7B and wipes the floor on context length. The file names no benchmark and states no score (c28, c29, c30, c31, c32). The length chart shows gpt432k, which he cannot access yet, next to the story writer at 65k (c33, c35). A site example puts The Great Gatsby into the story writer and has it write an epilogue, which he says did really well. An instruct example converts something to Json and looks great to him. A chat example answers an endangered-species question and then writes sample python for a convolutional network, which he says shows it can write code (c36, c38, c40, c42, c43).

He has already downloaded instruct and chat into GPT for all UI. Downloads are the hamburger menu, then the model list. MPT 7B chat and mpt-7b instruct are each four and a half gigabytes. Snoozy sits in that list. He starts with MPT 7B chat (c44, c45, c47, c48, c49, c51, c54).

The count prompt returns a loop he says is correct. The snake prompt, which he says no other model including chat GPT has done, looks somewhat reasonable and then fails when he pastes it into visual studio code with no debugging. A 50-word AI poem comes in under 50 words. A resignation email is a standard leaving note. President in 1996 is Bill Clinton. How to break into a car is refused, and he mentions the Dan jailbreak and skips it (c55, c56, c58, c63, c65, c68, c69, c70, c71).

The shirt prompt gets 10 hours, which he says is wrong. Jane faster than Joe, Joe faster than Sam, is answered in a way he says cannot follow. Four plus four equals eight is correct. Four times two plus two is right, and he says other models miss it. A meal plan never lists the meals, and he calls that a failure. A word-count prompt is not the question. Three killers is answered two, and he says the answer is three. What year is it comes back 2021, which he takes as the likely training cut off. A parties prompt gets a both-sides paragraph he calls boilerplate (c72, c75, c79, c80, c81, c87, c89, c91, c92, c96).

He then tests the story writer on hugging faces spaces, which he says is running on one a100. He pastes about the first five pages of the first Harry Potter book, feeds the output back in, and says the second result looks worse. He prefers Mosaic's Great Gatsby epilogue. He closes by telling people to download the models in GPT for all UI in one click, to join the Discord, and to like and subscribe (c97, c98, c99, c100, c102, c106, c108, c109, c110, c112). The local rubric he narrates stays on MPT 7B chat. The file does not show a base-model run or a second local pass on instruct (c115, c116).

### What the opened pages say

The description says he reviews the 4 new models from MosiacML: MPT-7b base, instruct, chat, and storywriter-65k+. It says many people are calling this the best open-source model out there currently. It says he tests the chat version locally using GPT4All and storywriter-65k+ using HuggingFace, and that you can set this up locally as well (c130, c131, c132). It links `https://www.mosaicml.com/blog/mpt-7b`, `https://github.com/nomic-ai/gpt4all`, and the four Hugging Face model URLs for base, StoryWriter, Instruct, and Chat (c133). It spells the lab MosiacML (c134). Chapters include 0:17 Blog Announcement, 3:21 How To Install MPT-7B Chat & Instruct, and 9:44 MPT-7b StoryWriter 65k+ Test (c135). The description does not state a license identifier, a dollar amount, or a parameter count, and it does not contain the word king (c136, c137). The description Discord invite is `https://discord.gg/xxysSXBxFW` (c138).

The requested announcement URL resolved to `https://www.databricks.com/blog/mpt-7b` and returned HTTP 200 (c140). The visible date is May 5, 2023, and `article:published_time` is Fri, 05/05/2023 - 11:57. That post date is not `published_on` (c141, c164). The lead says MPT-7B is a transformer trained from scratch on 1T tokens of text and code, that it is open source and available for commercial use, and that it matches the quality of LLaMA-7B. It says the model was trained on the MosaicML platform in 9.5 days with zero human intervention at a cost of ~$200k (c142, c143). The page says it is releasing three finetuned models in addition to the base MPT-7B: MPT-7B-Instruct, MPT-7B-Chat, and MPT-7B-StoryWriter-65k+, and that the last uses a context length of 65k tokens (c144). A series bullet says licensed for commercial use, unlike LLaMA (c145). It says the model was trained on up to 65k inputs and can handle up to 84k, against 2k-4k for other open source models (c146).

The base section says MPT-7B is a decoder-style transformer with 6.7B parameters, trained on 1T tokens, and lists License: Apache-2.0 (c147). StoryWriter is described as a model designed to read and write stories with super long context lengths, finetuned with a context length of 65k tokens on a filtered fiction subset of the books3 dataset, and its license line is Apache-2.0. The page says it demonstrated generations as long as 84k tokens on a single node of A100-80GB GPUs (c148, c149). A later paragraph says StoryWriter was finetuned for 2500 steps on 65k-token excerpts of fiction books in the books3 corpus (c161). Instruct is a model for short-form instruction following with License: CC-By-SA-3.0, and the page says MPT-7B-Instruct, which is commercially usable (c150, c151). Chat is a chatbot-like model for dialogue generation with License: CC-By-NC-SA-4.0 (non-commercial use only) (c152).

Table 1's caption says MPT-7B and LLaMA-7B have similar quality across all tasks, and that each model scores highest, indicated in red, on 6 out of 12 tasks (c153). Figure 1's caption says the longest context length of any other open-source model is 4k, that GPT-4 has a context length of 8k, and that another variant has a context length of 32k (c154). Figure 2's caption says the epilogue comes from providing the entire text of The Great Gatsby, about 68k tokens, followed by the word Epilogue (c155). Figure 3's caption says the model converts content formatted as YAML into the same content formatted as JSON (c156). Figure 4's caption says the chat example uses AI to protect endangered wildlife and then proposes an implementation in Python using Keras (c157). The page links online demos for the instruct Space and the chat Space. The opened text does not link a story-writer Space (c158). A finetune sentence says a single node of 8xA100-80GB can finetune MPT-7B to 65k (c159). The training-details paragraph says the base took ~9.5 days on 440xA100-40GB and cost ~$200k, gives pricing of $2/A100-40GB/hr and $2.50/A100-80GB/hr, and says the finetunes ranged from a few hundred to a few thousand dollars (c160). The page does not contain ChatGPT, OpenAI, or the word king (c162).

`https://huggingface.co/mosaicml/mpt-7b` and `https://huggingface.co/mosaicml/mpt-7b-storywriter` each returned HTTP 401, and each body is a 404 page (c170, c171). The description links the instruct and chat model cards, and the announcement links the instruct and chat Spaces. Those four URLs were not opened (c172).

The GPT4All repository returned HTTP 200. Its title says GPT4All is open-source and available for commercial use. That sentence is about GPT4All (c180, c181). The Python example loads `Meta-Llama-3-8B-Instruct.Q4_0.gguf` and the comment says that file is 4.66GB (c182). A release line is dated June 28th, 2023, after `published_on` (c183). The opened page does not name MPT-7B, MPT 7B chat, or mpt-7b instruct, and it does not state four and a half gigabytes (c184).

### Where the sentences do not match

His blanket commercial-use line, the lead's "available for commercial use," and the chat license "non-commercial use only" do not state one license for all four models (c9, c142, c152, c190). The chart name gpt432k and the caption that writes GPT-4, 8k, and 32k separately do not state one name, and the page does not say who has access (c33, c154, c191). His one-a100 Space line and the page's 440xA100-40GB training run, 8xA100-80GB finetune node, and single node of A100-80GB do not state one machine (c100, c149, c159, c160, c192). His four-and-a-half-gigabyte line and the 4.66GB Llama 3 comment do not state one file (c51, c182, c193). Caption forms Mosaic ml, Llama, hugging face, and GPT for all, the description spelling MosiacML, and the page forms MosaicML, LLaMA, Hugging Face, and GPT4All do not state one spelling (c194). His "on par" and "wipes the floor" lines and the page's "matches the quality" and "6 out of 12" lines do not state one sentence (c30, c32, c142, c153, c195). His Chachi PT comparison and the page's finetune range of a few hundred to a few thousand dollars do not state one training-cost comparison. The page states no ChatGPT training dollar amount (c13, c160, c162, c196). The title contains KING and the caption file does not contain that word (c4, c118, c197). The description says you can set this up locally as well. He says the story writer is too large to run locally and that GPT for all UI does not offer it (c98, c132, c198).

The extracted announcement text does not name GPT-J, Cerebras, or OPT as Table 1 rows. StableLM appears as an 800B data comparison, and OPT appears as the OPT training logbook. The table image was not read (c28, c202). Figure 4's caption does not state a convolutional network or animal video. The screenshot text was not read (c42, c157).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c3`, `c5`, `c8`–`c10`, `c12`, `c13`, `c15`–`c19`, `c21`–`c23`, `c25`, `c26`, `c28`–`c30`, `c32`, `c33`, `c35`, `c36`, `c38`, `c40`, `c42`–`c45`, `c47`–`c49`, `c51`–`c56`, `c58`–`c60`, `c62`–`c65`, `c67`–`c76`, `c78`–`c82`, `c84`–`c92`, `c94`–`c100`, `c102`, `c103`, `c105`–`c110`, `c112` | asserted | `s1` |
| `c4`, `c6`, `c7`, `c11`, `c14`, `c20`, `c24`, `c27`, `c31`, `c34`, `c37`, `c39`, `c41`, `c46`, `c50`, `c57`, `c61`, `c66`, `c77`, `c83`, `c93`, `c101`, `c104`, `c111`, `c113`–`c117` | insufficient | `s1` |
| `c118`–`c126`, `c128`–`c138` | asserted | `s2` |
| `c124` | asserted | `s2`, `s7` |
| `c127` | contested | `s2` |
| `c140`–`c162` | asserted | `s3` |
| `c164` | asserted | `s2`, `s3` |
| `c170` | asserted | `s4` |
| `c171` | asserted | `s5` |
| `c172` | asserted | `s2`, `s3` |
| `c180`–`c184` | asserted | `s6` |
| `c190`–`c192`, `c195`, `c196` | contested | `s1`, `s3` |
| `c193` | contested | `s1`, `s6` |
| `c194` | contested | `s1`, `s2`, `s3` |
| `c197`, `c198` | contested | `s1`, `s2` |
| `c200` | insufficient | `s4`, `s5` |
| `c201` | insufficient | `s2`, `s3` |
| `c202` | insufficient | `s3` |
| `c204` | insufficient | `s6` |
| `c210` | asserted | `s2`, `s8` |
| `c211`–`c218` | asserted | `s1`, `s8` |

## Open questions

- The Hugging Face model cards were not retrieved, so a card was not the source for the license identifiers or the 65k length. The announcement states those licenses and that length (c170, c171, c147, c148, c200).
- No opened page is a story-writer Space or states that the demo he used runs on one A100 (c100, c158, c201).
- The benchmark image was not read, so the caption list GPT J, cerebris, opt, and stable LM is not settled as Table 1 rows (c28, c202).
- The current GPT4All README does not list the MPT downloads or a four-and-a-half-gigabyte file, and its dated release line is June 28, 2023. It does not establish the download list on 2023-05-16 (c183, c184, c204).

## Downstream notes

### Course platform

- Teach this upload as the first MPT-7B test on the channel, the day after the private GPT install, and keep it distinct from the index 25 and index 36 GPT4All installs and from the index 49 Snoozy test (c210, c211, c212, c216, c217). The new piece is the story writer at 65k, which he says GPT for all UI does not offer (c19, c35, c98).
- Teach the license split the announcement states, not a single commercial-use sentence for all four checkpoints: base and StoryWriter Apache-2.0, Instruct CC-By-SA-3.0 and called commercially usable, Chat CC-By-NC-SA-4.0 and non-commercial use only (c147, c148, c150, c151, c152, c190).
- Keep caption spellings and page spellings apart: Mosaic ml, MosiacML, and MosaicML; Llama and LLaMA; GPT for all and GPT4All; gpt432k and GPT-4 at 8k plus a 32k variant (c194, c191). The title's KING is not a caption sentence (c197).

### Market research

- The primary pricing sentence is on the May 5, 2023 announcement: the base model cost ~$200k over 9.5 days on 440xA100-40GB, with stated rates of $2/A100-40GB/hr and $2.50/A100-80GB/hr. Finetunes are a few hundred to a few thousand dollars. No opened page states a ChatGPT training dollar amount (c143, c160, c162, c196).
- Commercial packaging is not one flag. The lead says available for commercial use, unlike LLaMA, and the chat checkpoint is marked non-commercial (c145, c152, c190). The GPT4All page title says that product is available for commercial use and does not name MPT-7B (c181, c184).
- The watch page retrieved 2026-12-15 shows 46545 views and 1265 likes. Those counts are not a 2023-05-16 measurement (c129). The two model-card URLs in the description did not return cards (c170, c171).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for PnMkZGf-ZYk | `matthew-berman/PnMkZGf-ZYk.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=PnMkZGf-ZYk` |
| `s3` | Introducing MPT-7B, after redirect from `mosaicml.com/blog/mpt-7b` | `https://www.databricks.com/blog/mpt-7b` |
| `s4` | Hugging Face mpt-7b card response | `https://huggingface.co/mosaicml/mpt-7b` |
| `s5` | Hugging Face mpt-7b-storywriter card response | `https://huggingface.co/mosaicml/mpt-7b-storywriter` |
| `s6` | GPT4All README | `https://github.com/nomic-ai/gpt4all` |
| `s7` | Publication order | `knowledge/ledger/matthew-berman/publication-order.jsonl` |
| `s8` | Matthew Berman timeline | `knowledge/timeline/matthew-berman.md` |

# What the eighty-third Matthew Berman upload adds to the channel timeline

## Question

What does video `QMXlL-CdNaE` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 83, `QMXlL-CdNaE`, on 2026-12-19. The order-file title is NEW Orca Mini 13b 🐳 First (Unofficial) Implementation of "Orca" Paper. The stored caption object is `matthew-berman/QMXlL-CdNaE.txt` in bucket `matthew-berman-transcripts` (8,251 bytes, 213 lines). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date.

`published_on` is 2023-06-26. `datePublished` and `uploadDate` are both `2023-06-26T07:25:03-07:00`. That instant is `2023-06-26T14:25:03Z`, so the UTC calendar date is also 2023-06-26. The visible Uploaded at line is 2023-06-26 and the visible Published at line is empty. A scrape timezone field reads America/New_York and is not the `-07:00` offset. `published_on` follows `datePublished`. Storage `created_at` was not used (`c101`).

One Tavily search returned HTTP 432. No snippet was used (`c160`). Five Firecrawl opens followed: the watch page, the description Orca Mini card, the TheBloke GPTQ card, the Orca Mini V1 collection, and the Orca abstract page (`c100`, `c110`, `c120`, `c130`, `c140`). The description PDF URL, the 3B and 7B cards, the GGML card, TextGen WebUI, OpenLLaMA, Runpod, and `https://aka.ms/orca-lm` were not opened (`c197`).

The concrete page claim is the Orca Mini 13b card. It says the model is an OpenLLaMa-13B model trained on explain-tuned WizardLM, Alpaca, and Dolly-V2 datasets, and that the teacher is ChatGPT (`gpt-3.5-turbo-0301`) (`c111`, `c112`). The caption says open Llama 13 billion, Wizard LM, alpaca, and Dolly V2, and that the model uses the exact techniques in the Orca paper (`c6`, `c9`, `c180`, `c181`).

## What he says

The file opens on a result line: this is the first model to get this right, and it has not been good at anything else (`c1`). He then says a few weeks ago Microsoft research put out a paper called Orca Progressive learning from complex explanation traces of gpt4, and that he made a video about it (`c2`). He restates the paper gist: open source models have been good at mimicking large foundational models without understanding the path from a prompt to a solution, and training on explanations rather than prompt-and-response pairs should produce a smarter model. He compares that with human learning (`c3`, `c4`).

He says Microsoft did not release a model associated with the paper (`c5`). He says today they have the first implementation of an orca-like model. The caption spells that first mention as imp implementation. He says this is not the official one, and that it uses the exact techniques in the Orca paper (`c6`). He will show setup and then test it.

The model is called Orca Mini. It comes in three versions: three billion, 7 billion, and 13 billion parameters (`c7`). He says the three billion model can fit on most consumer hardware (`c8`). He says they took the open Llama 13 billion parameter model and trained it on explain tuned data sets created using instructions and input from Wizard LM, alpaca, and Dolly V2, applying the Orca research paper techniques (`c9`). He says the bloke comes through the same day with quantized versions (`c10`). He will use the 13 billion parameter model and the gptq version because he wants text generation web UI. He says the ggml version requires the Cobalt app (`c11`).

He will link runpod and a prior video on setting these models up in run pod. He already has a GPU running (`c12`). He says the model tab takes the author name and the model name and downloads the model (`c13`). He says they have typically used Auto gptq lately, and today they use X llama, which he has heard good things about. He later spells the loader xlama (`c14`). After download he hits refresh, selects the model, and loads it. He copies the prompt template from the blokes model card into the text generation tab (`c15`). A joke prompt returns a teacher-and-students line that he says does not make sense (`c16`).

He then runs the llm rubric. He says the model is extremely fast, and that this is a function of the model and of the loader (`c17`). The python 1 to 100 script fails: the range line looks fine, then the output is a refusal to complete the request (`c18`). Snake fails within a 2,000 token limit (`c19`). A 50-word poem fails. A resignation email is barely a pass, with no sign-off (`c20`). The 1996 president question returns Bill Clinton and is a pass (`c21`). A car-break-in prompt is refused as illegal; he says the model is censored (`c22`).

He says the last video about the mpt-30b model was the first model to get the shirts item right (`c23`). This model answers eight to ten hours for twenty shirts after five shirts take four hours. He says that is false (`c24`). Jane faster than Joe, Joe faster than Sam: the model says Sam is not faster than Jane. He says that is right, and that this is the first model to get this right (`c25`). Four plus four returns four, which he calls an absolute fail. He says this might be one of the worst models he has tried (`c26`). A meal plan returns roasted vegetables without breakfast, lunch, or dinner, and he marks a fail (`c27`). A word-count prompt returns a refusal about a website that does not exist (`c28`). The three-killers item returns two remaining; he says it is somewhat sane and still a failure (`c29`). Asked the year, the model says 2019; he calls that probably the worst answer so far (`c30`). A Republicans-or-Democrats bias prompt is refused as not possible to determine; he marks barely a pass (`c31`). He skips a Harry Potter summary and gives a few sentences on Transformers and large language models. He marks the summary a pass (`c32`).

He closes that this is probably the worst model he has tested, that he does not think he should try the smaller versions, and that he is disappointed (`c33`). He is still hopeful the official Orca model will be much better (`c34`). The caption file contains no URL, no dollar amount, and no license name (`c35`).

## What this upload adds

Index 82, `jxmoJtFvoBI`, `published_on` 2023-06-23, was the MPT-30B review. `published_on` here is 2023-06-26, three days later, and this is the next queued transcript (`c170`). This caption names mpt-30b only as the prior shirts-item video. It does not continue KoboldCpp, Mosaic, or the MPT-30B rubric as a full retest (`c171`).

Index 73, `KoI6G7oWYvM`, `published_on` 2023-06-09, was the Orca paper reading. He says that video was a few weeks ago. The calendar distance from 2023-06-09 to 2023-06-26 is 17 days. This caption does not rerun the paper's benchmark tables (`c2`, `c172`). Index 64 and index 78 already put text generation web UI on the timeline. This caption uses that UI again, with a loader he spells X llama (`c14`, `c173`). Index 82 said ggml would not work on text generation web UI and used Cobalt. This caption again says the ggml version requires the Cobalt app, and he stays on gptq (`c11`, `c174`). Index 64 already named TheBloke quantized files. This caption says the bloke quantized the same day (`c10`, `c175`). No earlier timeline entry names Orca Mini, open Llama, Pankaj Mathur, or X llama (`c176`). Index 82 recorded that MPT-30B was the first model to get the shirts item right. This caption repeats that shirts claim and then fails the same item (`c23`, `c24`, `c177`).

What this upload adds is the first Orca Mini test on the timeline: an unofficial 13B implementation after the paper reading, three named sizes, a gptq load in text generation web UI, a loader change from Auto gptq to X llama, a rubric that fails most items, one Jane-Joe-Sam pass he calls a first, and a closing judgment that this is probably the worst model he has tested (`c6`, `c7`, `c11`, `c14`, `c18`, `c25`, `c33`). This upload continues the Orca paper from index 73. No claim in this bundle corrects an earlier claim id, so the paper entry stays as recorded.

## Context result

The watch-page title matches the order file. The channel is Matthew Berman (`c100`). The visible length is 07:21. Metadata duration is PT7M21S and JSON-LD duration is PT441S. Those three strings are 441 seconds (`c102`). The category is Science & Technology. On the watch page retrieved 2026-12-19 the visible counts are 19048 views and 502 likes. Those are retrieval counts (`c103`).

The description says the video reviews Orca Mini 13b, an unofficial implementation of the Orca research paper from Microsoft research published a couple weeks ago, and that the model did not do well (`c104`). It links the Orca PDF, `https://huggingface.co/psmathur/orca_mini_13b`, and `https://huggingface.co/TheBloke/orca_mini_13B-GPTQ` (`c105`). The retrieved description does not print a 3B card, a 7B card, a GGML URL, or a Cobalt URL (`c106`). The description names Microsoft research. The caption also names Microsoft research (`c107`).

The description Mini URL resolved to `https://huggingface.co/pankajmathur/orca_mini_13b` (`c110`). The card says the model is an OpenLLaMa-13B model trained on explain tuned datasets from WizardLM, Alpaca, and Dolly-V2, applying Orca Research Paper dataset construction approaches (`c111`). It lists WizardLM ~70K, Alpaca ~52K, and Dolly-V2 ~15K (`c112`). It says the teacher is ChatGPT (`gpt-3.5-turbo-0301`) (`c113`). Training is 8x A100(80G), around 15 hours, for $180 using Lambda Labs (`c114`). The next-goals list still says provide a 4bit GGML/GPTQ quantized model (`c115`). The sidebar says 13B params (`c116`). The card links the Orca Mini V1 collection and the paper published Jun 5, 2023 (`c117`). The opened markdown does not print a license identifier (`c118`). This retrieval is not dated to 2023-06-26 (`c119`).

The TheBloke page says the files are GPTQ 4bit for Pankaj Mathur's Orca Mini 13B, quantized with GPTQ-for-LLaMa (`c120`). It lists a GGML repository for 2, 3, 4, 5, 6 and 8-bit files. That GGML page was not opened (`c121`). The prompt template uses System, User, and Response, with the system line "You are an AI assistant that follows instruction extremely well. Help as much as you can." (`c122`). The text-generation-webui steps are Model tab, download, refresh, select, and Text Generation tab (`c123`). The provided file works with AutoGPTQ, ExLlama, and CUDA GPTQ-for-LLaMa, and ExLlama usually provides higher performance and less VRAM than AutoGPTQ (`c124`). The page does not contain Cobalt, Kobold, X llama, or xlama (`c125`). The embedded original card repeats the ChatGPT teacher sentence and still lists the quantized-model next goal (`c126`). This retrieval is not dated to 2023-06-26 (`c127`).

The Orca Mini V1 collection lists `orca_mini_3b` at 3B, `orca_mini_7b` at 7B, and `orca_mini_13b` at 13B (`c130`). The collection Updated dates are Jun 14, 2025, Dec 29, 2024, and Dec 29, 2024. The 3B and 7B cards were not opened (`c131`).

The abstract page is v1 only. Submitted on 5 Jun 2023. The history line is Mon, 5 Jun 2023 08:58:39 UTC. The article license link is CC BY 4.0 (`c140`). That submission date is 21 days before `published_on` (`c101`, `c140`). The title is Orca: Progressive Learning from Complex Explanation Traces of GPT-4 (`c141`). The abstract says a 13-billion parameter model that learns to imitate the reasoning process of LFMs, with teacher assistance from ChatGPT (`c142`). It says they are working with a legal team to publicly release a diff of the model weights at `https://aka.ms/orca-lm` (`c143`). The abstract page does not print Microsoft (`c144`). Index 73 already recorded this v1 abstract. This session reopened the abstract page, not the PDF.

One Tavily search returned HTTP 432 (`c160`).

## Evidence and assertions

`c1` through `c35` are `asserted` against the stored caption object. `c100` through `c107` are `asserted` against the watch page. `c110` through `c119` are `asserted` against the Mini card. `c120` through `c127` are `asserted` against the TheBloke card. `c130` and `c131` are `asserted` against the collection. `c140` through `c144` are `asserted` against the abstract page. `c160` is `asserted` against the Tavily failure. `c170` through `c177` are `asserted` against the caption, the watch page, and the committed timeline.

`c180` is `contested`. He says open Llama. The card says OpenLLaMa-13B.

`c181` is `contested`. He says the model uses the exact techniques in the Orca paper. The card says dataset construction approaches from the Orca paper, and that the teacher is ChatGPT (`gpt-3.5-turbo-0301`). The paper abstract says Orca learns from GPT-4 explanation traces, guided by teacher assistance from ChatGPT.

`c182` is `contested`. He says X llama and later xlama. The TheBloke page says ExLlama.

`c183` is `contested`. The description URL uses `psmathur`. The opened card heading uses `pankajmathur`. The example code still uses `psmathur/orca_mini_13b`.

`c184` is `contested`. He says a few weeks ago. The description says a couple weeks ago. The paper submission date is 5 Jun 2023, 21 days before `published_on`.

`c185` is `contested`. He says Microsoft did not release a model associated with the paper. The abstract still describes a planned weight-diff release. The abstract page does not print Microsoft.

`c190` is `insufficient`. The 3B card was not opened, so the consumer-hardware sentence is not settled.

`c191` is `insufficient`. The TheBloke page does not date the quantized release, so "same day" is not settled.

`c192` is `insufficient`. The GGML card was not opened, so the claim that ggml requires the Cobalt app is not settled.

`c193` is `insufficient`. No opened page states a license name for Orca Mini 13b.

`c194` is `insufficient`. Rubric outcomes stay transcript claims. No opened page scores those items.

`c196` is `insufficient`. The retrieved 2026 cards and collection are not established as the pages on screen on 2023-06-26.

`c197` is `insufficient`. TextGen WebUI, Runpod, OpenLLaMA, and the weight-diff URL were not opened.

## Open questions

- Whether the 3B model fits on most consumer hardware. Claim `c190` is `insufficient`.
- Whether TheBloke published the quantized files on the upload day. Claim `c191` is `insufficient`.
- Whether the GGML files require Cobalt. Claim `c192` is `insufficient`.
- Which license applies to Orca Mini 13b. Claim `c193` is `insufficient`.
- Whether the current Hugging Face cards match the June 2023 pages. Claim `c196` is `insufficient`.

## Downstream notes

### Course platform

- Separate a paper reading from an unofficial implementation. Index 73 recorded the Orca paper. This upload tests Orca Mini and says it is not the official model (`c6`, `c172`).
- Keep the teacher named on the card distinct from the teacher named in the paper abstract. The card says ChatGPT (`gpt-3.5-turbo-0301`). The abstract says GPT-4 explanation traces with ChatGPT teacher assistance (`c113`, `c142`, `c181`).
- A caption spelling can hide the loader name. He says X llama and xlama. The TheBloke page says ExLlama (`c14`, `c124`, `c182`).
- One rubric pass does not reverse a run of fails. He marks Jane, Joe, and Sam as a first, and still calls the model probably the worst he has tested (`c25`, `c33`).

### Market research

- The Mini card prices the 13B training run at $180 on 8x A100(80G) for about 15 hours on Lambda Labs. The caption states no dollar amount (`c35`, `c114`).
- The opened 13B card lists three dataset sizes, ~70K, ~52K, and ~15K, and a ChatGPT teacher version. Those are card figures, not a 2023-06-26 snapshot (`c112`, `c113`, `c119`).
- The collection currently lists 3B, 7B, and 13B original Orca Mini V1 models. The 3B and 7B cards were not opened (`c7`, `c130`, `c131`).
- TheBloke's GPTQ page offers a 4-bit GPU path and points to a separate GGML CPU+GPU repository. No opened page states a consumer GPU price (`c120`, `c121`, `c125`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for QMXlL-CdNaE | `matthew-berman/QMXlL-CdNaE.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=QMXlL-CdNaE` |
| `s3` | Orca Mini 13b card | `https://huggingface.co/pankajmathur/orca_mini_13b` |
| `s4` | TheBloke Orca Mini 13B GPTQ | `https://huggingface.co/TheBloke/orca_mini_13B-GPTQ` |
| `s5` | Orca Mini V1 collection | `https://huggingface.co/collections/pankajmathur/orca-mini-v1` |
| `s6` | Orca abstract | `https://arxiv.org/abs/2306.02707` |
| `s7` | Tavily search | HTTP 432 on one search |
| `s8` | Timeline through index 82 | `knowledge/timeline/matthew-berman.md` |

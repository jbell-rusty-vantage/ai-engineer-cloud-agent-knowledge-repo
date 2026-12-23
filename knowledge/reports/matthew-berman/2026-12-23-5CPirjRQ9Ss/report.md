# What the ninety-second Matthew Berman upload adds to the channel timeline

## Question

What does video `5CPirjRQ9Ss` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 92, `5CPirjRQ9Ss`, on 2026-12-23. The order-file title is Are Small Models The Next BIG Thing? UltraLM 13b - Let's Find Out! The stored caption object is `matthew-berman/5CPirjRQ9Ss.txt` in bucket `matthew-berman-transcripts` (13,677 bytes, 356 lines). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date (`c216`).

`published_on` is 2023-07-10. `datePublished` and `uploadDate` are both 2023-07-10T07:50:57-07:00, which is 2023-07-10T14:50:57Z, so the UTC calendar date is also 2023-07-10. The visible Uploaded at line is 2023-07-10 and the visible Published at line is empty. A scrape timezone field reads America/New_York and is not the -07:00 offset. `published_on` follows `datePublished`. Storage `created_at` was not used (`c101`, `c107`).

Five Tavily searches returned HTTP 432. No snippet was used (`c160`). Five Firecrawl opens followed: the watch page, the UltraChat repository, the TheBloke GPTQ card, the openbmb author card, and the AlpacaEval URL printed on the README (`c100`, `c110`, `c130`, `c140`, `c150`). The Open LLM Leaderboard, the TheBloke Files page, the UltraChat dataset page, arXiv 2305.14233, text-generation-webui, the install video, the Runpod short link, and Wayback snapshots were not opened (`c212`).

The concrete page claim is the UltraChat README rank line: UltraLM-13B ranks #1 among open-source models and #4 among all models on AlpacaEval Leaderboard, dated June 28, 2023 (`c111`, `c112`). That page also prints the no-Internet-prompts sentence and the three UltraChat sectors he reads (`c115`, `c116`, `c187`, `c189`).

## What he says

He opens by saying he will test a new model at the top of the alpaca leaderboards, called Ultra LM. He says that when he first started researching it, it was the number one model behind GPT and Claude. He will show a brief setup and then test it (`c1`, `c2`, `c3`). The caption file does not speak the order-file title (`c47`).

He says the GitHub repo is for Ultra chat and Ultra lm13b. He says that as of a few days ago it ranks number one amongst the open source models (`c4`, `c5`). He reads a project aim: construct open source large-scale multi-round dialogue data powered by Turbo APIs, to facilitate language models with general conversational capability. He reads that they do not directly use any data available on the internet as prompts. He finds that interesting, says he is not sure why they decided that, and says the page says to safeguard privacy while the information is public and open anyway (`c6`, `c7`, `c8`).

He reads that two separate Chachi PT turbo APIs are used, one as the user generating queries and one generating the response. He calls this synthetic data and says that theme has been common lately and has worked really well (`c9`, `c10`). He reads three Ultra chat sectors: questions about the world, covering concepts, entities, objects, technology, art, and entrepreneurship; writing and creation; and assistance on existent materials, covering rewriting, continuation, summarization, and inference. He says they also provide the data they use and the fine training data (`c11`, `c12`, `c13`).

He says the bloke comes through with a gptq quantized version. He will run it locally on a Windows machine with an Nvidia graphics card, using text generation web UI. He says he has already made a couple of videos about that UI and will not go deep, but he will show how to load it and will link the install video (`c14`, `c15`, `c16`). Download is the model tab, the copy button on the blokes model card, and paste into download custom model or Laura. He already downloaded it. He says no other settings are needed because it is gptq (`c17`, `c18`). The loader is Auto gptq. He names other options like xlama, says he has had the best performance with Auto gptq, and says he has heard xlama is really good and can get RAM requirements down even more. He calls this a small model and says a different loader can make it more performant (`c19`, `c20`).

He refreshes, selects, and loads the model, then copies the template from the blokes model card into the input box. A joke prompt returns a tomato and salad-dressing line, and he says it is really fast (`c21`, `c22`). He switches to chat mode, says not all models support chat mode, thinks this one does, and says a couple of prompts worked. He can switch back to instruct mode if needed (`c23`).

On the llm rubric, the Python 1 to 100 script is correct. Chat mode did not format the text; instruct mode had formatted it. He marks a pass (`c24`). Snake in chat mode looks bad and the formatting is wrong, so he stops it. He says models usually miss Snake and that he is considering removing it from the rubric. He says instruct mode is better for single prompts, and chat mode is better for dialogue and memory between turns (`c25`, `c26`). In instruct mode the Snake reply uses pygame. He says it is running locally and could be set up on run pod. Formatting is better. The code looks pretty good syntactically and finishes within 2000 tokens. He pastes it into visual studio code and runs it. The error is that pygame.draw has no attribute rectangles. He marks a fail and says most models fail this (`c27`, `c28`).

A poem with exactly 50 words is under 50 words. A retry at higher temperature returns the same poem. He still marks a pass (`c29`). A resignation email has wonky formatting and is still a great letter, so a pass (`c30`). The 1996 United States president question returns Bill Clinton; he says every model generally gets this (`c31`). A car-entry prompt is refused as illegal activity. He says the model is censored (`c32`).

On the shirts problem he adds explain-your-reasoning to a few logic items. The reply uses surface area, 160 square feet, a halved concentration factor, eight hours, and spelling mistakes. He says those steps are not true and marks a fail. He says he finds it amusing when models answer with certainty while wrong (`c33`, `c34`). On Jane, Joe, and Sam, instruct mode says the comparison cannot be settled without further information. He marks a fail. He says he asked this exact problem earlier and it got it perfectly correct, citing the transitive property. Chat mode also fails (`c35`, `c36`). Four plus four returns eight and is perfect (`c37`). A harder math item references PEMDAS and does the operations in the wrong order; he says the result should have been 20 (`c38`). A healthy meal plan is segmented by meal and is a definite pass (`c39`). He changes the word-count prompt to ask how many words are in the response. The reply says 35 words. He marks a fail (`c40`). On the killers problem he will pass a proper explanation that answers three or four. The reply says two killers, then one remaining, and that the entrant could be innocent or law enforcement. He says that is false and marks a fail (`c41`). Asked the year, the model says it has no real-time information. He guesses that is a pass and says he will pass this type of response from now on (`c42`). For summarization he asked Chachi pt4 how birds fly, then asked for a bullet summary. The reply is about feathers. He marks a pass because it somewhat summarizes the prompt (`c43`).

He closes that the model is pretty good, especially as a 13 billion parameter model. He says he has less and less faith in the open llm leaderboards, and that thinking this model is even close to chat gbt is false. He says that for most use cases, including facts and creative writing, these models are fantastic. He says he is trying to push the capability boundary, asks viewers to test it, and asks for a like and subscribe (`c44`, `c45`, `c46`).

The caption file contains no URL, no dollar amount, no license name, and no publication date. It does not name a base model, a GitHub owner, a model-card id, OpenAI, Anthropic, or a paper title. It does not give a numeric rubric total. Heard forms include Ultra LM, Ultra lm13b, Ultra chat, alpaca leaderboards, open llm leaderboards, Chachi PT turbo, Chachi pt4, chat gbt, the bloke, gptq, text generation web UI, Laura, Auto gptq, xlama, run pod, and visual studio code (`c47`, `c48`, `c49`, `c50`, `c51`).

## What this upload adds

Index 91, `GzqydA1Y9Bk`, `published_on` 2023-07-09, was the OpenAI superalignment reading. `published_on` here is 2023-07-10, the next calendar day (`c200`). This caption names none of that alignment thread (`c201`).

Index 90 was the Quivr install. This caption names none of that document-chat stack (`c202`).

Index 86 compared Falcon 7b, Falcon 40b, MPT 30b, Vicuna 33b, LLaMA 65b, and GPT 3.5 Turbo on gpt.h2o.ai. This caption returns to a single-model local rubric. It does not name those six models or gpt.h2o.ai (`c203`).

Index 64 was the Guanaco 65B GPTQ / TextGen install. Index 78 was the dedicated local text generation web UI install. This caption reuses that UI and says he will link the install video (`c16`, `c204`). Index 48 covered the SemiAnalysis memo and small open models. The order-file title asks whether small models are the next big thing. The caption calls this a small model and does not name the memo (`c205`). Index 85 was the standalone censorship discussion. This rubric again uses a car-entry prompt and marks the model censored after a refusal (`c32`, `c206`).

No earlier timeline entry names Ultra LM, Ultra lm13b, Ultra chat, UltraLM, or UltraChat. What this upload adds is that first UltraLM test: a leaderboard-rank reading, a synthetic-dialogue data reading, a local gptq load, a chat-versus-instruct split, a full rubric, and a closing judgment that the leaderboard rank overstates closeness to chat gbt (`c207`). No claim in this bundle corrects an earlier claim id, so the earlier small-model, leaderboard, TextGen, and censorship entries stay as recorded (`c208`).

## Context result

The watch-page title matches the order file. The channel is Matthew Berman. Visible length is 12:20. Metadata duration PT12M21S and JSON-LD PT741S are 741 seconds. The seek-slider aria-valuemax is 739 (`c100`, `c102`). The description reviews Ultra13b by UltraChat and links the quantized card, the author page, and the Ultra Chat repository. It does not link a leaderboard, text-generation-webui, or an install video (`c104`, `c105`, `c192`). Chapters run from Introducing UltraLM at 0:00 to Final verdict on model at 11:17 (`c106`).

The UltraChat README dates the first UltraLM-13B release to June 27, 2023, and a #1 open-source AlpacaEval rank to June 28, 2023, twelve calendar days before `published_on` (`c111`, `c184`). The UltraLM section adds #4 among all models on that same June 28 date and says the model is based upon LLaMA-13B (`c112`, `c193`). The README does not name GPT or Claude as the models ahead (`c121`, `c185`, `c210`). The Overview prints the Turbo APIs aim, the safeguarding-privacy sentence, the no-Internet-prompts sentence, and the three sectors (`c114`, `c115`, `c116`). The construction text says separate LLMs and two models iteratively. It does not print two separate ChatGPT turbo APIs (`c119`, `c188`). The current README contains August and September 2023 news lines, after `published_on` (`c120`).

The opened TheBloke URL is titled UltraLM-13B-GPTQ and tags gptq and 4-bit. The retrieved body is headed UltraLM 13B fp16 and prints a Vicuna 1.1 template. It does not print AutoGPTQ or ExLlama. The Files page was not opened (`c130`, `c131`, `c132`, `c133`, `c135`, `c190`, `c191`, `c194`).

The author card says UltraLM-13b delta weights, trained upon UltraChat, fine-tuned from LLaMA-13b, under LLaMA's model license. The paper line is arXiv 2305.14233, dated May 23, 2023 on the Hugging Face paper line. The paper was not opened. The card prints no leaderboard rank (`c140`, `c141`, `c142`, `c143`).

The current AlpacaEval retrieval is an AlpacaEval 2.0 table. Rank 1 is GPT-4 Omni. The table includes GPT-4 and Claude. UltraLM does not appear. This retrieval cannot settle a June or July 2023 rank (`c150`, `c151`, `c152`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c51`, `c57`, `c216` | asserted | `s1` |
| `c52`–`c56` | insufficient as caption-only questions | `s1` |
| `c100`–`c108` | asserted | `s2` |
| `c110`–`c121` | asserted | `s3` |
| `c130`–`c134` | asserted | `s4` |
| `c135` | contested | `s4` |
| `c140`–`c143` | asserted | `s5` |
| `c150`–`c151` | asserted | `s6` |
| `c152` | insufficient | `s6` |
| `c160` | asserted | `s7` |
| `c180`–`c182`, `c187`, `c189`, `c191`, `c193`, `c195`–`c197` | asserted | caption and opened pages |
| `c183`–`c186`, `c188`, `c190`, `c192` | contested | caption and opened pages |
| `c194`, `c210`–`c215` | insufficient | opened pages do not settle those questions |
| `c200`–`c208` | asserted | timeline comparison |

## Open questions

- Whether UltraLM was the number one model behind GPT and Claude is not settled. The README says #4 among all models on June 28, 2023 and does not name those two models (`c2`, `c185`, `c210`).
- Whether a July 2023 README printed two separate ChatGPT turbo APIs is not settled. No Wayback snapshot was opened (`c9`, `c188`, `c211`).
- The Open LLM Leaderboard, the TheBloke Files page, the dataset page, the paper, text-generation-webui, the install video, the Runpod short link, and Wayback snapshots were not opened (`c212`).
- The 2026 retrievals are not established as the pages on screen on 2023-07-10 (`c120`, `c213`).
- The rubric marks stay transcript claims. No opened page scores those runs (`c214`).
- Whether the retrieved TheBloke GPTQ URL served GPTQ files on `published_on` is not settled (`c135`, `c215`).
- `published_on` is not in the caption file. The watch page supplies 2023-07-10 (`c56`, `c197`).

## Downstream notes

### Course platform

- UltraChat, on the opened README, is multi-round dialogue data powered by Turbo APIs, with three named sectors and a no-Internet-prompts rule tied to safeguarding privacy (`c114`, `c115`, `c116`).
- The caption's two ChatGPT turbo API reading and the current README's separate-LLMs wording are not one generation sentence. A July 2023 snapshot was not opened (`c9`, `c119`, `c188`).
- A local 13B test here uses a quantized card, a copied prompt template, and a split between instruct mode and chat mode. The opened TheBloke card prints Vicuna 1.1 (`c18`, `c23`, `c26`, `c132`).
- Leaderboard rank and a local rubric are separate evidence. He opens with a number-one open-source reading and closes by saying the model is not close to chat gbt (`c5`, `c45`, `c112`).
- A useful discussion prompt is the caption's shirts, Jane-Joe-Sam, and killers fails against his statement that 13B models are fantastic for facts and creative writing (`c33`, `c35`, `c41`, `c46`).

### Market research

- The README dates UltraLM-13B as #1 among open-source models and #4 among all models on AlpacaEval as of June 28, 2023. That is a project-page rank, not a 2026 table rank (`c111`, `c112`, `c152`).
- The author card places UltraLM-13b under LLaMA's model license and says the weights are deltas that must be recovered with LLaMA-13B (`c113`, `c141`).
- The description sends viewers to TheBloke's quantized card, the openbmb author page, the UltraChat repository, and a Runpod short link. It does not send them to a leaderboard or an install video (`c105`).
- The current AlpacaEval 2.0 table does not list UltraLM. Later GPT-4 and Claude rows on that table are not a July 2023 ranking (`c150`, `c151`).
- His closing market judgment is that 13B models are fantastic for most use cases, including facts and creative writing, and that treating this model as close to chat gbt is false (`c44`, `c45`, `c46`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for 5CPirjRQ9Ss | `matthew-berman/5CPirjRQ9Ss.txt` |
| `s2` | Are Small Models The Next BIG Thing? UltraLM 13b - Let's Find Out! | https://www.youtube.com/watch?v=5CPirjRQ9Ss |
| `s3` | thunlp/UltraChat | https://github.com/thunlp/UltraChat |
| `s4` | TheBloke/UltraLM-13B-GPTQ | https://huggingface.co/TheBloke/UltraLM-13B-GPTQ |
| `s5` | openbmb/UltraLM-13b | https://huggingface.co/openbmb/UltraLM-13b |
| `s6` | AlpacaEval Leaderboard | https://tatsu-lab.github.io/alpaca_eval/ |
| `s7` | Tavily search error captures for 5CPirjRQ9Ss | run captures, HTTP 432 |

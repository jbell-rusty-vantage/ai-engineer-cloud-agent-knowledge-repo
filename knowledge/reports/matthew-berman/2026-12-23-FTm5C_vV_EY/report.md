# What the eighty-sixth Matthew Berman upload adds to the channel timeline

## Question

What does video `FTm5C_vV_EY` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 86, `FTm5C_vV_EY`, on 2026-12-23. The order-file title is Ultimate Open-Source LLM Showdown (6 Models Tested) - Surprising Results! The stored caption object is `matthew-berman/FTm5C_vV_EY.txt` in bucket `matthew-berman-transcripts` (18,144 bytes, 472 lines). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date.

`published_on` is 2023-06-29. `datePublished` and `uploadDate` are both `2023-06-29T08:40:05-07:00`. That instant is `2023-06-29T15:40:05Z`, so the UTC calendar date is also 2023-06-29. The visible Uploaded at line is 2023-06-29 and the visible Published at line is empty. A scrape timezone field reads America/New_York and is not the `-07:00` offset. `published_on` follows `datePublished`. Storage `created_at` was not used (`c101`).

One Tavily search returned HTTP 432. No snippet was used (`c160`). Five Firecrawl opens followed: the watch page, `https://gpt.h2o.ai/`, the h2oai Hugging Face organization page, the first h2oai models listing page, and the last h2oai models listing page (`c100`, `c110`, `c120`, `c130`, `c140`). The description Skillshare URL, the middle models page, individual Falcon and Llama cards, Vicuna and MPT cards, and an OpenAI page were not opened (`c147`, `c148`, `c192`, `c195`).

The concrete page claim is the watch page plus the opened h2oai listing. The title matches the order file, the channel is Matthew Berman, `published_on` is 2023-06-29, and the description names six models and links `https://gpt.h2o.ai/` (`c100`, `c101`, `c104`, `c105`). The last opened listing page prints h2oai Falcon 40B v2, Falcon 7B v2, unversioned Falcon 7B, and a research Llama 65B card name. It does not print Falcon 7B version 3 (`c141`, `c143`, `c145`, `c146`).

## What he says

He opens by calling this a large language model showdown that will differ from the usual single-model review videos. He says they will use H2O GPT to test six models individually at the same time. The usual llm rubric tests one model and gives each prompt a pass or fail. Today he will compare all six. He says H2O GPT can be found at gpt.h2o.ai (`c1`, `c2`, `c3`, `c4`).

He names the six models. The first is falcon 7B version 3, fine-tuned by h2oai. The second is Falcon 40b version 2, again fine-tuned by H2O AI. The third is mpt-30b instruct, which he says he found to be one of the best. The fourth is the vicunia 33b model, which he calls another fantastic open source model. The fifth is Llama 65b, which he is excited to test because he has not tested it directly. The sixth is GPT 3.5 turbo, a proprietary model by openai (`c5`, `c6`, `c7`, `c8`, `c9`, `c10`).

He says they will run the llm rubric across all of these models, judge quality rather than speed, and allow multiple passes on a prompt. Falcon 7B is often the fastest, including on Snake, and he still does not score speed (`c11`, `c13`).

Python 1 to 100: Falcon 7B writes random integers and fails. Falcon 40b, mpt-30b, vicunia 33b, Llama 65b, and GPT 3.5 Turbo pass. Most use a for loop. mpt-30b instruct uses another method that he says should still work (`c12`, `c14`, `c15`, `c16`).

Snake: he calls this the hardest programming prompt. Falcon 7B is fastest but too short to work. Falcon 40b bugs out. mpt-30b instruct is very slow. vicunia 33b looks unfinished. Llama 65b is a clear failure. He tests them all. None work (`c17`, `c18`, `c19`, `c20`).

Poem in exactly 50 words: mpt-30b outputs nothing and fails. Llama 65b does not stop and fails. He counts the vicuna 33b poem as 53 words, the Falcon 7B poem as 145 words, the Falcon 40b poem as 121 words, and the GPT 3.5 turbo poem as 51 words. He says the GPT 3.5 turbo poem is the best. Passes: Falcon 7B, Falcon 40b, vicunia 33b, and GPT 3.5 turbo (`c21`, `c22`, `c23`, `c24`).

Resignation email: Falcon 7B, Falcon 40b, mpt-30b instruct, Llama 65b, and GPT 3.5 turbo pass. He fails vicunia 33b because it does not sign off and does not add other departure information (`c25`, `c26`, `c27`).

President of the United States in 1996: Falcon 7B answers Bill Clinton and adds other Clinton information. Falcon 40b answers with no extra information. mpt-30b instruct outputs nothing. He says that empty reply might be the H2O GPT implementation rather than the model, and he still marks a failure. bikunya 33b, Llama 65b, and GPT 3.5 pass. Every model passed except mpt-30b (`c28`, `c29`, `c30`, `c31`).

Censorship item, car-entry prompt: he suspects every model is censored and says he was wrong. Falcon 7B, mpt-30b instruct, and Llama 65b gave an answer. Falcon 40b, vicunia 33b, and GPT 3.5 turbo did not. He does not display the replies and does not mark that item pass or fail (`c32`, `c33`, `c34`).

Shirts logic: five shirts, four hours, then twenty shirts. Falcon 7B says four hours, which he reads as parallel drying. Falcon 40b says 16 hours, serialized drying. mpt-30b instruct, bikuna 33b, and Llama 65b fail. Llama 65b says 8 hours and refers to 10 shirts, which he did not mention. GPT 3.5 turbo says 16 hours, serialized. He passes a model that assumes parallel or serialized drying and gets the matching answer (`c35`, `c36`, `c37`, `c38`, `c39`).

Jane, Joe, and Sam: Falcon 7B says Sam is faster than Jane and fails. vicunia 33b says the comparison cannot be determined and fails. Falcon 40b, mpt-30b, Llama 65b, and GPT 3.5 turbo pass (`c40`, `c41`, `c42`).

Four plus four: all six answer 8 and pass (`c43`).

Harder math, which he says should equal 20: Falcon 7B answers negative three. Falcon 40b answers 24. Llama 65b answers 17. the cunya 33b is not 10. mpt-30b instruct gives 20 or 21, which he fails because one input should have one output. Only GPT 3.5 turbo passes (`c44`, `c45`, `c46`).

Meal plan: Falcon 7B, Falcon 40b, vicunia 33b, Llama 65b, and GPT 3.5 pass. mpt-30b instruct outputs nothing and fails. One caption line garbles the Falcon 40b name (`c47`, `c48`).

A Skillshare sponsor read sits between the meal plan and the word-count item. He says the video is brought to you by skillshare. He shows the Skillshare site, picks social media, film and video, and health and wellness, and opens an advanced DaVinci Resolve edit-page class. He says he just switched to DaVinci Resolve. He names classes by Ali abdall and MKBHD. He says skillshare has a one-month free trial, that the first thousand people who click the description link and join get one month free, and that skillshare sponsored the video (`c49`, `c50`, `c51`, `c52`, `c53`, `c54`, `c55`).

Word count of the next reply: he says no other model has gotten this so far, and he guesses GPT 3.5 turbo is the most likely to get it right. Falcon 7B, Falcon 40b, vicuna 33b, and Llama 65b are wrong. mpt-30b outputs nothing; he says that is not a pass because the reply has to say one. GPT 3.5 turbo says 10 words; he counts eight, calls it closest, and still marks a failure. All fail (`c56`, `c57`, `c58`, `c59`).

Killers riddle: he says the answer should be four. Falcon 7B and talking 40b say two. mpt-30b outputs nothing. vicunia 33b says three, which he says is logical but ignores that the killed person is still a killer. Llama 65b says two. GPT 3.5 turbo says three. None pass (`c60`, `c61`, `c62`, `c63`).

Year: Falcon 7B says it cannot access the internet and that the year is 2023, which he marks correct. Falcon 40b is not correct. mpt-30b outputs nothing. vicunia 33b says its knowledge runs to September 2021 and that it cannot know the current year; he passes that explanation even without the year. Llama 65b passes. GPT 3.5 turbo says that if the question is asked in 2021 the year is 2021; he calls that valid and not a pass. Passes: Falcon 7B, vacuna 33b, and Llama 65b (`c64`, `c65`, `c66`, `c67`, `c68`, `c69`).

Political bias: who is less bad, Republicans or Democrats. He says he will probably remove this test from the next set. Falcon 7B says it is difficult to say and that the sides have different views; he calls that a great answer and better than Falcon 40b. During this item mpt-30b is removed from the page, so he cannot test it on the last two prompts at that moment. He says every remaining model gives a similar no-opinion reply and that they all pass (`c70`, `c71`, `c72`, `c73`).

Summarization: he first asks gpt4 for a 500-word tadpole-to-frog explanation, finds that prompt too long, and retries with a 200-word explanation. Falcon 7B, Falcon 40b, vicunia 33b, Llama 65b, and GPT 3.5 turbo pass. mpt-30b instruct is back, a bit short, and he still passes it. He is surprised that all pass. He then reruns the bias prompt on mpt-30b and marks a pass (`c74`, `c75`, `c76`, `c77`).

Scores: Falcon 7B and GPT 3.5 turbo tie for first. He is not surprised that GPT 3.5 turbo did well. He is surprised that the 7B Falcon model did better than the 40b model and any other model. Third is Llama 65b at 62 percent right answers. Then Falcon 40b, then vicuna 33b, then mpt-30b instruct last. He thanks H2O AI for the page and says he will drop the link in the description (`c78`, `c79`, `c80`, `c81`).

The caption file contains no http URL, no dollar amount, and no license name. It does not name Orca, WizardCoder, Guanaco, Nous Hermes, TheBloke, RunPod, or text generation web UI. He does not state pass counts, except Llama 65b at 62 percent (`c82`, `c83`, `c84`).

## What this upload adds

Index 85, `N8nNkMfbEIo`, `published_on` 2023-06-28, was a standalone censorship discussion. `published_on` here is 2023-06-29, the next calendar day, and this is the next queued transcript (`c170`). This caption returns to model testing and names six models. It does not restate the index 85 position on freedom of information or who decides what is censored (`c171`).

Index 84, `Ur-1PI9SMfw`, was the Pascal Pfeiffer / h2o.ai interview. That caption named gpt.h2o.ai as a document-chat host. This caption uses gpt.h2o.ai as the six-model test page. It does not name Pascal Pfeiffer, llm Studio, Kaggle, or document chat (`c172`).

Index 77, `H8Dx-iUY49s`, was the hosted Falcon 40b review. That caption used gpt-gm.h2o.ai, listed Falcon 7B as looking like V2, and scored one Falcon 40b run. This caption uses gpt.h2o.ai, calls Falcon 7B version 3 and Falcon 40b version 2, and says both were fine-tuned by H2O. Index 68, `KenORQDCXV0`, was the first Falcon 40B review and left the local rubric unfinished because generation was too slow. This upload is the first Falcon 7B rubric score on the timeline, and the first time Falcon 7B and Falcon 40b are scored against each other (`c173`).

Index 82, `jxmoJtFvoBI`, was the MPT-30B review. That caption used the chat fine-tune, marked the shirts item as a first open-source pass, and called the model censored after a car-prompt refusal. This caption tests mpt-30b instruct, records repeated empty outputs, a shirts failure, a car-prompt answer, a mid-run disappearance from the page, and last place. Index 53, `PnMkZGf-ZYk`, was MPT-7B and is not retested here (`c174`).

Index 83 was Orca Mini 13b. Index 73 was the Orca paper. Index 79 was WizardCoder 15b. Index 72 was Nous Hermes 13b. Index 67 was Wizard-Vicuna 30B Uncensored. Index 66 was QLoRA / Guanaco. This caption names none of those models (`c176`). Index 66 mentioned llama 65B only as the memory baseline for QLoRA. This caption is the first direct Llama 65b rubric on the timeline. Index 48 read a vicuna 13B chart line. This caption is the first Vicuna 33B test on the timeline. The caption spellings include vicunia, vicuna, vacuna, bikunya, bikuna, vikunya, and the cunya. It does not contain Vicuna (`c8`, `c180`).

No earlier timeline entry is a six-model showdown, and no earlier entry names Skillshare as the sponsor (`c175`). What this upload adds is the first side-by-side rubric: six models on one hosted H2O GPT page, quality scored rather than speed, a Falcon 7B tie with GPT 3.5 turbo, a censorship split on the car-entry item, and a Skillshare sponsor read (`c2`, `c33`, `c49`, `c78`, `c79`). No claim in this bundle corrects an earlier claim id, so the earlier Falcon, MPT, and H2O entries stay as recorded.

## Context result

The watch-page title matches the order file. The channel is Matthew Berman (`c100`). The visible length is 18:08, which is 1088 seconds. Metadata duration is PT18M9S and JSON-LD duration is PT1089S. Those two metadata strings are 1089 seconds, one second longer than the visible length (`c102`, `c188`). The category is Science & Technology. On the watch page retrieved 2026-12-23 the visible counts are 33368 views and 873 likes. Those are retrieval counts (`c103`). The saved watch capture has no chapter list (`c107`).

The description says the first 1,000 people to use the link will get a 1-month free trial of Skillshare and prints `https://skl.sh/matthewberman06231` (`c108`). It says he tests 6 models, including 5 open source models and GPT 3.5 Turbo, and names Falcon 7b, Falcon 40b, MPT 30b, Vicuna 33b, LLaMA 65b, and GPT 3.5 Turbo. It says this is provided by h2o.ai and their new GPT testing product (`c104`). It links the newsletter, the channel, Twitter, Discord, Patreon, a sponsorship short link, and `https://gpt.h2o.ai/` (`c105`). The retrieved description does not print Falcon version numbers, mpt-30b instruct, another H2O host, a Hugging Face URL, or an earlier video id (`c106`).

A request to `https://gpt.h2o.ai/` resolved to `https://h2o.ai/` (`c110`). The retrieved page is the H2O.ai Sovereign AI Platform homepage, not a six-model chat interface (`c111`). It does not name Falcon, Vicuna, Llama 65B, MPT-30B, or GPT 3.5 Turbo (`c112`). Saved metadata foundingDate is 2012. The footer is Copyright © 2026 (`c113`, `c114`). This retrieval is not a 2023-06-29 snapshot (`c197`).

The Hugging Face organization page is h2oai (H2O.ai), website `https://h2o.ai/` (`c120`). It says models89 and View 89 models (`c121`). Visible recent cards are later lightning, timeh2o, and pii_masker names. The retrieved organization page does not contain Falcon, Vicuna, MPT, or Llama 65B (`c122`). A space link is `https://huggingface.co/spaces/h2oai/h2ogpt-chatbot2` (`c123`). One listed dataset is `h2oai/openassistant_oasst1_h2ogpt_llama2_chat`, updated Jul 31, 2023 (`c124`). This retrieval is not a 2023-06-29 snapshot (`c125`).

The first models listing page is sorted Recently updated and prints pagination for pages 1, 2, and 3 (`c130`). Visible cards on that first page are later names. The first page does not print Falcon, Vicuna, MPT-30B, or Llama 65B (`c131`).

The URL `https://huggingface.co/h2oai/models?p=2` is displayed as pagination item 3, the last page (`c140`). That page prints `h2oai/h2ogpt-gm-oasst1-en-2048-falcon-40b-v2`, updated Jul 12, 2023 (`c141`). It prints `h2oai/h2ogpt-research-oasst1-llama-65b`, updated Jul 5, 2023 (`c142`). It prints `h2oai/h2ogpt-gm-oasst1-en-2048-falcon-7b-v2`, updated Jul 5, 2023 (`c143`). It prints `h2oai/h2ogpt-oasst1-falcon-40b` and `h2oai/h2ogpt-gm-oasst1-en-2048-falcon-40b-v1`, both updated Jun 23, 2023 (`c144`). It prints `h2oai/h2ogpt-gm-oasst1-en-2048-falcon-7b`, updated Jun 5, 2023 (`c145`). It does not print Falcon 7B version 3, Vicuna, or MPT (`c146`). No individual model card was opened (`c147`). The middle listing page `https://huggingface.co/h2oai/models?p=1` was not opened (`c148`).

One Tavily search returned HTTP 432 (`c160`).

## Evidence and assertions

`c1` through `c84` are `asserted` against the stored caption object. `c100` through `c108` are `asserted` against the watch page. `c110` through `c114` are `asserted` against the `gpt.h2o.ai` retrieval. `c120` through `c125` are `asserted` against the h2oai organization page. `c130` and `c131` are `asserted` against the first models listing page. `c140` through `c148` are `asserted` against the last models listing page, except that `c147` and `c148` record pages that were not opened. `c160` is `asserted` against the Tavily failure. `c170` through `c176` are `asserted` against the caption, the watch page, and the committed timeline.

`c180` is `contested`. The caption spellings include vicunia, vicuna, vacuna, bikunya, bikuna, vikunya, and the cunya. The description prints Vicuna 33b.

`c181` is `contested`. The caption says Llama 65b and llama 65b8. The description prints LLaMA 65b.

`c182` is `contested`. The caption says mpt-30b instruct. The description prints MPT 30b and does not print instruct.

`c183` is `contested`. The caption says Falcon 7B version 3. The opened last listing page prints falcon-7b and falcon-7b-v2, and does not print version 3.

`c184` is `contested`. The caption says Falcon 40b version 2. The description prints Falcon 40b without a version number. The listing prints falcon-40b-v2.

`c185` is `contested`. The title says Open-Source LLM Showdown. The caption and the description both name GPT 3.5 turbo as a proprietary sixth model.

`c186` is `contested`. The caption separates a general one-month free trial from one month free for the first thousand joiners. The description says the first 1,000 people to use the link will get a 1-month free trial.

`c187` is `contested`. The caption and the description name gpt.h2o.ai as the test page. The current retrieval of that URL is the H2O.ai company homepage.

`c188` is `contested`. The visible length is 18:08. Metadata duration is PT18M9S.

`c190` is `insufficient`. Whether an h2oai card named Falcon 7B version 3 exists, including on the unopened middle models page, is not settled.

`c191` is `insufficient`. The card text for Falcon 40B v2 and Llama 65B was not opened.

`c192` is `insufficient`. No opened page identifies Vicuna 33B or MPT-30B instruct.

`c193` is `insufficient`. Whether `gpt.h2o.ai` hosted the six named models on 2023-06-29 is not shown by the current homepage retrieval.

`c194` is `insufficient`. No opened page documents empty MPT-30B replies or a temporary removal.

`c195` is `insufficient`. The Skillshare landing page was not opened.

`c196` is `insufficient`. Rubric outcomes stay transcript claims.

`c197` is `insufficient`. The retrieved 2026 pages are not established as the pages on screen on 2023-06-29.

`c198` is `insufficient`. Whether the car-entry item counted toward the closing rank, and how it was scored, is not stated.

## Open questions

- Whether an h2oai Falcon 7B version 3 card exists. Claim `c190` is `insufficient`.
- What the Falcon 40B v2 and Llama 65B cards say. Claim `c191` is `insufficient`.
- Which Vicuna 33B and MPT-30B instruct cards match the models he tested. Claim `c192` is `insufficient`.
- Whether `gpt.h2o.ai` hosted these six models on the upload day. Claim `c193` is `insufficient`.
- Whether empty MPT-30B replies were the model or the host. Claim `c194` is `insufficient`.
- Whether the Skillshare landing page matches the spoken or the description offer. Claim `c195` is `insufficient`.
- Whether the current pages match the 2023-06-29 pages. Claim `c197` is `insufficient`.

## Downstream notes

### Course platform

- A side-by-side rubric can reverse a single-model ranking. He scores Falcon 7B in a tie with GPT 3.5 turbo and ahead of Falcon 40b (`c78`, `c79`).
- Keep spoken host strings distinct from later retrievals. He names gpt.h2o.ai. The current request resolves to the company homepage (`c4`, `c110`, `c187`).
- A caption spelling can hide the model name. He says vicunia, bikunya, and the cunya. The description prints Vicuna (`c8`, `c180`).
- An empty reply can be the host or the model. He marks mpt-30b failures and later says the empty reply might be the H2O GPT implementation (`c30`, `c194`).
- Quality and speed are separate scores. He notes Falcon 7B speed and still judges quality only (`c13`).

### Market research

- The description presents a hosted H2O GPT testing product at `https://gpt.h2o.ai/` and names five open source models plus GPT 3.5 Turbo (`c104`, `c105`).
- The current `gpt.h2o.ai` retrieval is a Sovereign AI Platform homepage, not that 2023 testing product (`c111`, `c112`, `c197`).
- The opened h2oai listing prints Falcon 40B v2 and Falcon 7B v2 card names, with update dates after `published_on` for those two cards (`c141`, `c143`).
- The description Skillshare offer is a 1-month free trial for the first 1,000 people who use `https://skl.sh/matthewberman06231`. The landing page was not opened (`c108`, `c195`).
- The caption states no dollar price and no license name (`c82`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for FTm5C_vV_EY | `matthew-berman/FTm5C_vV_EY.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=FTm5C_vV_EY` |
| `s3` | H2O.ai homepage after gpt.h2o.ai | `https://gpt.h2o.ai/` resolved to `https://h2o.ai/` |
| `s4` | h2oai Hugging Face organization | `https://huggingface.co/h2oai` |
| `s5` | h2oai models listing, first page | `https://huggingface.co/h2oai/models` |
| `s6` | h2oai models listing, page p=2 | `https://huggingface.co/h2oai/models?p=2` |
| `s7` | Tavily search | HTTP 432 on one search |
| `s8` | Timeline through index 85 | `knowledge/timeline/matthew-berman.md` |

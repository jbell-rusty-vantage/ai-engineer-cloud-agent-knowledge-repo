# What the seventy-ninth Matthew Berman upload adds to the channel timeline

## Question

What does video `An1Gnh6rlgE` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 79, `An1Gnh6rlgE`, on 2026-12-19. The order-file title is NEW WizardCoder 15b - The Best Open-Source Coding Model? The stored caption object is `matthew-berman/An1Gnh6rlgE.txt` in bucket `matthew-berman-transcripts` (5,104 bytes, 134 lines). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date.

`published_on` is 2023-06-20. The visible Uploaded at line is 2023-06-20 and the visible Published at line is empty. `datePublished`, `uploadDate`, and duration metadata are absent from the saved HTML. `published_on` follows the Uploaded at date. Storage `created_at` was not used (`c101`).

One Tavily search returned HTTP 432. No snippet was used. Further searches were not sent (`c160`). Five Firecrawl opens followed: the watch page, `https://huggingface.co/WizardLM/WizardCoder-15B-V1.0`, `https://huggingface.co/TheBloke/WizardCoder-15B-1.0-GPTQ`, and two opens of `https://pythonprinciples.com/challenges/` (`c100`, `c120`, `c140`, `c150`). Both pythonprinciples opens failed with `ERR_TUNNEL_CONNECTION_FAILED`. The arXiv page, the TextGen repository, index 78, the WizardLM GitHub repo, and the StarCoder card were not opened (`c191`, `c196`).

The concrete page claim is the WizardCoder model card. The opened card prints the Evol-Instruct paragraph he reads, including the StarCoder fine-tune (`c6`, `c7`, `c8`, `c121`).

## What he says

He calls this a coding assistant that can run locally. He will show how to use wizard coder, a local model trained specifically to be good at coding, including download, install, and a local test (`c1`, `c2`, `c3`).

He says this is a new model by wizard LM. Wizard LM released a pretty good model in the past and has now specifically fine-tuned it for coding problems (`c4`, `c5`). He reads a page: they develop the wizard coder model by adapting the Evol instruct method specifically for coding tasks, tailor the prompt to code-related instructions, then fine-tune the code llm star coder on the newly created instruction-following training set (`c6`, `c7`, `c8`).

He says it performs better than any other open source coding model, but not quite as well as GPT 3.5 and of course not as well as gpt4 (`c9`, `c10`). It is a 15 billion parameter model, which he calls an odd number because the usual size is 13. That size, he says, means it will run on many local machines. The bloke has a gptq version to download (`c11`, `c12`, `c13`).

The tutorial is quick if text gen web UI is already installed. If not, the viewer should check a specific tutorial he points at (`c14`). In the Condit environment, he runs python space server dot pi to spin up the text gen web UI server. In the dropdown, the bloke wizard coder 15b model is present. He clicks it and it loads (`c15`, `c16`).

He found a website, python principles, with Python programming challenges, difficulty, and status. He has already solved some of them (`c17`). For Capital indexes he copies the challenge, pastes it as the instruction, sets maximum new tokens to 2000, and generates (`c18`). The model is very very fast (`c19`). Sometimes the output starts with a line that one way to implement this solution is, then a token he spells I am underscore SCP. He does not know why. Removing the example and re-running has solved that for him (`c20`, `c21`).

A divisible-by-three problem asks for a function named div 3 that returns true if its single integer parameter is divisible by three and false otherwise. He shows the model output, hits run code, and the site says correct (`c22`, `c23`). A harder item asks for param count, which takes a variable number of parameters and returns how many arguments it was called with. He calls that code very simple (`c24`).

He calls thousands separator the hardest challenge on the site: format number takes a non-negative number, converts it to a string, and adds commas. He copy-pastes the challenge, removes the example, gets a very simple method, pastes it back, runs the code, and the site says the solution was correct (`c25`, `c26`). With the example included, the output looks a lot different and much more complex, and there is an error. His advice is to remove the example and keep the prompt simple, because these are computer models and the example is not needed (`c27`, `c28`).

He then tries a python version of Snake. He does not think the model will be able to do it (`c29`). A drawback of these models through textgen web UI is a 2000 token limit. A continue button exists and only works sometimes (`c30`). He uses continue, says it seems to have worked, pastes the result into vs code, saves the file, and the game does not work. He does not want to debug, so it just did not work (`c31`, `c32`).

He says the model is good for methods that are somewhat small, even if they are really complex. It is definitely not near the level of GPT 3.5 or gpt4, but it is really good for something that can run locally, and local models continue to get better (`c33`, `c34`). Setup issues go to Discord. He asks for a like and a subscribe (`c35`).

The caption file contains no `http` URL, no dollar sign, and no license name (`c36`). It spells wizard coder, wizard LM, Evol instruct, star coder, GPT 3.5, gpt4, gptq, text gen web UI, textgen web UI, Condit, server dot pi, the bloke, python principles, Capital indexes, I am underscore SCP, div 3, param count, format number, and vs code (`c37`). The tutorial URL and any model-card URL are pointed at and not read (`c38`).

## What this upload adds

Index 78, `VPW6mVTTtTc`, `published_on` 2023-06-19, was the dedicated local TextGen WebUI install. `published_on` here is 2023-06-20, the next calendar day, and this is the next queued transcript (`c170`). This caption assumes that install is already done and points at a specific tutorial. It does not walk through conda, llama-cpp-python, bitsandbytes, or peft (`c171`). The description labels the index 78 watch URL as How to Install TextGen (`c106`).

Index 67, `BntGOaMrB90`, `published_on` 2023-06-01, was Wizard-Vicuna 30B Uncensored. That caption used Wizard LM as a family name for an uncensored chat model. This caption uses wizard LM for a coding fine-tune of StarCoder (`c172`).

Index 76 recorded a GPT engineer Snake first-pass claim. Index 77 asked Falcon to write Snake and marked that item failed. This caption tries a Python Snake game, says it does not work, and stops without debugging (`c173`). No earlier timeline entry names WizardCoder, StarCoder, Evol-Instruct, or python principles (`c174`).

What this upload adds is a local WizardCoder 15B walkthrough: a page reading on Evol-Instruct and StarCoder, a TheBloke GPTQ load in an already-installed text gen web UI, several python principles challenges, an example-removal workaround, a 2000-token limit, and a Snake attempt that fails (`c8`, `c16`, `c17`, `c21`, `c30`, `c32`).

## Context result

The watch-page title matches the order file. The channel is Matthew Berman (`c100`). The visible length is 04:36. The scrape has no duration metadata (`c102`). The category is Science & Technology. On the watch page retrieved 2026-12-19 the visible counts are 34544 views and 896 likes. Those are retrieval counts (`c103`).

The description says the video reviews WizardLM's WizardCoder, a new model specifically trained to be a coding assistant, completely open-source, and installable locally (`c104`). The labeled model links are TheBloke's Model `https://huggingface.co/TheBloke/WizardCoder-15B-1.0-GPTQ` and WizardCoder HF `https://huggingface.co/WizardLM/WizardCoder-15B-V1.0` (`c105`). It also links TextGen WebUI and How to Install TextGen as index 78 (`c106`). The description does not link pythonprinciples.com, an arXiv page, or a StarCoder card (`c107`). It does not contain Capital indexes, Snake, 2000, Condit, or python principles (`c108`).

The WizardCoder HF URL resolved to `https://huggingface.co/WizardLMTeam/WizardCoder-15B-V1.0` (`c120`). The card prints the Evol-Instruct paragraph, including the StarCoder fine-tune (`c121`). News says WizardCoder-15B-v1.0 achieves 57.3 pass@1 on HumanEval, 22.3 points higher than the SOTA open-source Code LLMs, trained with 78k evolved code instructions (`c122`). The open-source table lists WizardCoder-15B 1.0 at 57.3 and 51.8, and StarCoder-15B at 33.6 and 43.6 (`c123`). A note says OpenAI GPT4 and GPT3.5 scores are 67.0 and 48.1, maybe early versions (`c124`). The closed-source section says third position, surpassing Claude-Plus 59.8 vs 53.0 and Bard 59.8 vs 44.5 (`c125`). A later table lists WizardCoder-15B-V1.0 at 59.8 and 52.4, license OpenRAIL-M, GPT-3.5-Turbo (Nov 2023) at 72.6, and GPT-4 (May 2023) at 88.4 (`c126`). Fine-tuning is StarCoder-15B, max length 2048, command `bigcode/starcoder` (`c127`). The disclaimer says the model follows the same license as StarCoder (`c128`). The papers list dates the WizardCoder paper Jun 14, 2023 (`c129`). A 2024/01/04 news line is after `published_on` (`c130`). The opened card does not print python principles, Capital indexes, Snake, Condit, or a 2000-token web UI limit (`c131`).

The GPTQ card says these are GPTQ 4bit files for WizardLM's WizardCoder 15B 1.0, quantised with AutoGPTQ (`c140`). The prompt template is the instruction and response format (`c141`). The web UI steps use `TheBloke/WizardCoder-15B-1.0-GPTQ` and dropdown name `WizardCoder-15B-1.0-GPTQ`. GPTQ parameters come from `quantize_config.json` (`c142`). The provided file is `gptq_model-4bit--1g.safetensors`. The sidebar says 16B params (`c143`). The embedded original card says Paper: Is coming (`c144`). That embed's disclaimer says academic research only and cannot be used for commercial purposes (`c145`). The GPTQ card repeats the Evol-Instruct paragraph and the 57.3 news line (`c146`). It does not print python principles, Capital indexes, Snake, Condit, or a 2000-token web UI limit (`c147`).

Both pythonprinciples opens failed. No challenge list was read (`c150`).

## Course-platform notes

- The caption says wizard coder and wizard LM. The description says WizardLM's WizardCoder. The opened cards print WizardCoder and WizardLM. A student should keep those strings separate (`c4`, `c104`, `c120`, `c180`).
- The caption Evol instruct and star coder reading matches the opened card paragraph, with hyphen and capital differences (`c6`, `c8`, `c121`).
- He says the model is behind GPT 3.5. The card note prints GPT3.5 at 48.1, below 57.3. A later table prints GPT-3.5-Turbo (Nov 2023) at 72.6. Those are not one comparison (`c10`, `c124`, `c126`, `c182`).
- He says 15 billion parameters. The fine-tuning section says StarCoder-15B. The GPTQ sidebar says 16B params (`c11`, `c127`, `c143`, `c183`).
- He loads the bloke wizard coder 15b. The card steps print `TheBloke/WizardCoder-15B-1.0-GPTQ` (`c16`, `c142`, `c185`).
- The caption says Condit. Index 78 used conda. No page opened in this session prints either string (`c15`, `c187`).

## Market-research notes

- The description says completely open-source. The WizardLM disclaimer follows the StarCoder license. The embedded GPTQ original-card disclaimer says academic research only and no commercial use (`c104`, `c128`, `c145`, `c184`).
- The caption and the opened cards state no dollar price and no VRAM amount (`c36`, `c197`).
- The packaged local offer the description names is TheBloke's GPTQ file (`c13`, `c105`, `c140`).
- The papers list dates the WizardCoder paper Jun 14, 2023, six days before `published_on`. The embedded GPTQ card still says the paper is coming. The arXiv page was not opened (`c129`, `c144`, `c186`, `c191`).
- The current WizardLM card includes 2024 news and a Nov 2023 GPT-3.5-Turbo row. That page is not established as the page on screen on 2023-06-20 (`c126`, `c130`, `c192`).

## Open questions

- Whether pythonprinciples.com lists the named challenges is not settled (`c194`).
- Whether the challenge runs he reports as correct actually passed is not settled (`c195`).
- Whether the watch-page HTML on 2023-06-20 carried datePublished or duration is not settled (`c190`).
- Whether the current model cards are the pages on screen on 2023-06-20 is not settled (`c192`, `c193`).
- The StarCoder card and the WizardLM GitHub repository were not opened (`c196`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c38` | asserted | `s1` |
| `c100`–`c108` | asserted | `s2` |
| `c120`–`c131` | asserted | `s3` |
| `c140`–`c147` | asserted | `s4` |
| `c150` | asserted | `s5` |
| `c160` | asserted | `s6` |
| `c170`–`c174` | asserted | `s1`, `s2`, `s7` |
| `c180`–`c187` | contested | caption, watch page, cards, timeline |
| `c190`–`c197` | insufficient | pages checked or not opened |

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for An1Gnh6rlgE | `matthew-berman/An1Gnh6rlgE.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=An1Gnh6rlgE` |
| `s3` | WizardLMTeam/WizardCoder-15B-V1.0 | `https://huggingface.co/WizardLM/WizardCoder-15B-V1.0` |
| `s4` | TheBloke/WizardCoder-15B-1.0-GPTQ | `https://huggingface.co/TheBloke/WizardCoder-15B-1.0-GPTQ` |
| `s5` | Python Principles challenges | `https://pythonprinciples.com/challenges/` |
| `s6` | Tavily search | HTTP 432 |
| `s7` | Timeline through index 78 | `knowledge/timeline/matthew-berman.md` |

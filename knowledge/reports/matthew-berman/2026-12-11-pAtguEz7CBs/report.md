# What the thirty-third Matthew Berman upload adds to the channel timeline

## Question

What does video pAtguEz7CBs add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 33, `pAtguEz7CBs`. The order-file title is NEW BabyAGI 👶 - The Birth of Fully Autonomous AI (Tutorial). `published_on` is 2023-04-09, taken from the watch-page `datePublished` and `uploadDate` `2023-04-09T08:00:38-07:00`. That timestamp is `2023-04-09T15:00:38Z`. The visible Uploaded at line is the same calendar day. The visible Published at line is empty. This scrape did not include a separate timezone field. Storage `created_at` `2026-09-02T01:14:50.973Z` is the batch time, not a publication date.

The transcript object is `matthew-berman/pAtguEz7CBs.txt` in bucket `matthew-berman-transcripts`, 5,913 bytes. The summary of what he says is `c1` through `c74`. The context pass used five Tavily searches and five Firecrawl opens. One open is the watch page. The other opens are the `.env.example` commit history through 2023-04-20, the README at commit `7135fde`, the `.env.example` at that commit, and `babyagi.py` at that commit. The history page dates `7135fde` Apr 8, 2023, with no clock, so it is the previous calendar day before `published_on`. The same page lists `b46a0f5` above it, also Apr 8, 2023, with no clock. That commit was not opened. Status stays `draft`.

## Findings

Index 32, published_on 2023-04-08, was the AutoGPT local install. This caption file names Auto GPT only as the likely source of already-installed Python requirements. It does not say it continues that video (`c24`, `c72`). It does not name Bloomberg, Alpaca, LLaMA, Vicuna, HuggingGPT, LangChain, Copilot, Genie, Firefly, Bard, Dolly, or GPT4All (`c73`). No earlier timeline entry names baby AGI. What this upload adds, one day later, is a second autonomous-agent install whose object is a task list. He sets one goal, then an infinite loop pulls a task, sends it to an execution agent on OpenAI's API, stores the result in Pinecone, and creates and re-prioritizes tasks.

He welcomes the viewer back and says this video is about baby AGI, an AI powered task management system (`c1`, `c2`). You set a goal and it creates, prioritizes, and executes tasks to accomplish that goal, almost fully autonomously (`c3`, `c4`). He says he tweeted the author and asked the purpose. The cheeky response he reports is that the purpose is it's finding its purpose, very similar to humans (`c5`, `c6`). He does not name the author (`c68`). He will talk about it, install it, and then play with it (`c7`).

From a how it works section, the script runs an infinite loop (`c8`). It pulls the first task from the task list, sends that task to an execution agent, and the agent uses OpenAI's API to complete the task based on the context (`c9`, `c10`, `c11`). It enriches the result and stores it in Pine Cone (`c12`). He says Pinecone seems to be the storage place of preference for a lot of these projects (`c13`). It then creates new tasks and re-prioritizes the existing task list based on the overall goal (`c14`).

The install starts by cloning. He clicks the green code button at the top of the GitHub page, copies the link, and runs git clone with the pasted link. He does not read the URL (`c15`, `c16`, `c17`, `c69`). The clone lands on his desktop (`c18`). He says CD Baby AGI and is then in the baby AGI folder (`c19`, `c20`). He installs the Python requirements. If Python is missing, he says a Google search will do (`c21`, `c22`). The command he speaks is pip install Dash R requirements.txt (`c23`). Most of those packages looked already installed, probably from Auto GPT (`c24`). He opens the project in Visual Studio code, or whatever editor you prefer (`c25`).

He renames dot m.example to Dot N (`c26`). The file needs an open API key and an open API model (`c27`). It defaults to Chachi PT 3.5 turbo, and gpt4 can be used (`c28`). It also needs pine cone information (`c29`). On the OpenAI API Keys page he creates a new key and pastes it on line two (`c30`, `c31`). He has access to gpt4. If you do not, he says use GPT 3.5. He types gpt4 and saves (`c32`, `c33`). At pinecone.io he says signup is completely free and you can have one index, which is really like one project (`c34`, `c35`, `c36`). He pastes the Pinecone key on line four (`c37`, `c38`). The environment comes pre-populated with a value that is not his. His is us west4 gcp (`c39`, `c40`, `c41`). He says he will change these API keys before publishing the video (`c42`).

He sets the table name to test table, the objective to grow my Twitter following, and the first task to put together a list of interesting content for Twitter (`c43`, `c44`, `c45`). He says the objective can instead be passed on the command line. He prefers the Visual Studio play button (`c46`, `c47`). The file is babyagi dot pi (`c48`). The first run waits while Pinecone initializes a new database (`c49`). The output says using gpt4. He says that is potentially expensive and to monitor your costs (`c50`, `c51`). The printed objective is grow my Twitter following (`c52`). He thinks the wait is Pinecone setup, and the Pinecone page still says initializing (`c53`, `c54`). The task list then shows the content task, and the new task is the same thing (`c56`). Pinecone then shows ready (`c57`). He thinks the next wait is GPT 4's API endpoint (`c58`). The task result he reads is inspirational quotes, engaging questions, memes and Gifts, behind the scenes content, and polls (`c59`). He says that list can grow the Twitter following, and that the run will keep creating tasks (`c60`, `c61`). The later list is curate a collection of memes and Gifts, schedule daily inspirational quotes, and plan a weekly engaging questions series (`c62`). He says the list was reprioritized and the next task is curate a collection of memes and gifs (`c63`). It runs continuously (`c64`). He is excited about projects that are essentially fully autonomous AI working on your behalf (`c65`, `c66`). He asks for a like and subscribe (`c67`). He does not say a tweet was posted or that the following grew (`c71`). The caption file has no calendar date, no Python version, no dollar amount, and it ends with the tokens foreign and [Music] (`c70`, `c74`).

The watch page confirms the title, the channel Matthew Berman, the length 06:10, the duration PT6M10S, and the category Science & Technology (`c75`, `c76`, `c77`, `c78`, `c79`). On retrieval the visible counts are 40216 views and 1194 likes (`c80`). `published_on` is 2023-04-09 (`c81`, `c82`, `c83`, `c84`). The title matches the order file (`c85`). The description says BabyAGI is a fully autonomous task-tracking, prioritizing, and executing artificial intelligence, and that one goal produces a continuous create, prioritize, and execute loop (`c86`, `c87`). It says this is much like AutoGPT but simplified and fully continuous, and that the video uses OpenAI for ChatGPT and Pinecone for storage (`c88`, `c89`). His almost fully autonomously line and that fully autonomous sentence do not state one sentence (`c148`). His already-installed-from-Auto-GPT line and the description's AutoGPT comparison do not state one sentence (`c145`). The description links `https://github.com/yoheinakajima/babyagi`, pinecone.io, and `https://platform.openai.com/account/api-keys` (`c90`). The description does not contain the purpose sentence, and its prose does not spell Yohei Nakajima (`c91`, `c92`).

The concrete page claim is the README at commit `7135fde`. It says this Python script is an example of an AI-powered task management system, and that the system uses OpenAI and Pinecone APIs to create, prioritize, and execute tasks (`c93`, `c94`). It calls that a pared-down version of the original Task-Driven Autonomous Agent (Mar 28, 2023) (`c95`). His system sentence and the example-of sentence do not state one sentence (`c129`). The how-it-works steps he is reading are on that page. Steps 1 through 3 pull the first task, send it to the execution agent, which uses OpenAI's API to complete the task based on the context, and enrich the result and store it in Pinecone (`c96`). Step 4 creates new tasks and reprioritizes the task list based on the objective and the result of the previous task (`c97`). His overall-goal line leaves out that result (`c130`). His Pine Cone spelling and the page's Pinecone spelling do not state one store sentence (`c131`). `execution_agent()` takes the objective and the task (`c98`). The README says the Pinecone index uses `YOUR_TABLE_NAME` (`c99`).

The how-to-use list begins with `pip install -r requirements.txt` and does not contain git clone (`c100`). His pip install Dash R line and that command do not state one command (`c132`). Step 2 is `cp .env.example .env` (`c101`). His rename of dot m.example to Dot N and that copy command do not state one filename sentence (`c133`). Step 3 names `OPENAI_API_KEY`, `OPENAPI_API_MODEL`, and `PINECONE_API_KEY` (`c102`). The later steps set `PINECONE_ENVIRONMENT` and `TABLE_NAME`, optionally set `OBJECTIVE` and `INITIAL_TASK`, and then say Run the script (`c103`). His babyagi dot pi line and Run the script do not state one command. The opened script path ends in `babyagi.py` (`c134`). The README says all optional values can also be specified on the command line (`c104`). The warning says running continuously can result in high API usage (`c105`). The backstory says this version is 140 lines: 13 comments, 22 blanks, and 105 code, and that the author does not mean to imply that this is AGI (`c106`, `c107`). It says made with love by `@yoheinakajima` (`c108`). That handle and his unnamed author do not state one name (`c144`). The contribution note is Quick Update (4/5) and says the writer runs a VC firm by day (`c109`). The README does not contain the purpose sentence and does not state a free-account limit of one index (`c110`, `c140`, `c141`).

The env example at the same commit sets `OPENAI_API_MODEL=gpt-3.5-turbo`, with a comment that names `gpt-4` (`c111`). His Chachi PT 3.5 turbo line and `gpt-3.5-turbo` do not state one model string (`c149`). `PINECONE_ENVIRONMENT=us-east1-gcp` (`c112`). His us west4 gcp value and that example do not state one region (`c137`). `TABLE_NAME=test-table` (`c113`). His test table and `test-table` do not state one table string (`c138`). The defaults he replaces are `OBJECTIVE=Solve world hunger` and `INITIAL_TASK=Develop a task list` (`c114`, `c115`). `ENABLE_COMMAND_LINE_ARGS=false` (`c116`). `OPENAI_API_KEY` is line 8 and `PINECONE_API_KEY` is line 10 (`c117`). His line two and line four do not state those line numbers (`c135`).

The script reads `OPENAI_API_MODEL` and defaults it to `gpt-3.5-turbo` (`c118`). If the lowercased model contains `gpt-4`, it prints USING GPT-4. POTENTIALLY EXPENSIVE. MONITOR YOUR COSTS (`c119`). He says he types gpt4, and he says the output is using gpt4, potentially expensive, monitor your costs (`c33`, `c50`, `c51`). The caption token gpt4 and the print's gpt-4 do not state one model string (`c136`). The script prints the objective and an Initial task line (`c120`). It loops with `while True` and prints TASK LIST, NEXT TASK, and TASK RESULT (`c121`). It calls `create_index` when the table name is missing (`c122`). It assigns `YOUR_TABLE_NAME` from `TABLE_NAME`, and it defaults the environment to `us-east1-gcp` (`c124`, `c125`). It imports the argument parser only when `ENABLE_COMMAND_LINE_ARGS` is true (`c123`). The README's command-line sentence and that default false do not state one enabled path (`c139`). The README step names `OPENAPI_API_MODEL`. The env example and the script name `OPENAI_API_MODEL` (`c150`). The opened script does not contain initializing or ready (`c126`, `c142`). No opened page states the task-result list he reads (`c143`).

The history page lists `b46a0f5` above `7135fde`, both dated Apr 8, 2023, with no clock. The opened files are `7135fde`. `b46a0f5` was not opened (`c127`, `c128`). The Apr 12, 2023 commit `38e17b9` is titled pinecone table name and is after `published_on` (`c127`). The description link `https://github.com/yoheinakajima/babyagi` was not opened as its own page. The opened files are under `yoheinakajima/babyagi_archive` (`c146`). pinecone.io, the OpenAI keys URL, https://forwardfuture.ai/, and https://bit.ly/44TC45V were named and were not opened (`c147`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c74` | asserted | `s1` |
| `c75`–`c92` | asserted | `s2` |
| `c93`–`c110` | asserted | `s3` |
| `c111`–`c117` | asserted | `s4` |
| `c118`–`c126` | asserted | `s5` |
| `c127` | asserted | `s6` |
| `c128` | asserted | `s3`, `s4`, `s5`, `s6` |
| `c129`–`c133` | asserted | `s1`, `s3` |
| `c134` | asserted | `s1`, `s3`, `s5` |
| `c135`, `c138` | asserted | `s1`, `s4` |
| `c136` | asserted | `s1`, `s5` |
| `c137` | asserted | `s1`, `s4`, `s5` |
| `c139` | asserted | `s3`, `s4`, `s5` |
| `c140` | insufficient | `s1`, `s2`, `s3` |
| `c141` | insufficient | `s1`, `s3` |
| `c142` | insufficient | `s1`, `s5` |
| `c143` | insufficient | `s1`, `s5` |
| `c144` | contested | `s1`, `s3` |
| `c145`, `c148` | asserted | `s1`, `s2` |
| `c146` | asserted | `s2`, `s3` |
| `c147` | asserted | `s2` |
| `c149` | asserted | `s1`, `s4` |
| `c150` | asserted | `s3`, `s4`, `s5` |

## Open questions

- The purpose sentence is not on an opened page (`c140`).
- The free-account limit of one index, and the words completely free, are not on an opened page (`c141`).
- The Pinecone page words initializing and ready are not on an opened page (`c142`).
- The task-result list he reads is not on an opened page (`c143`).
- Commit `b46a0f5` is listed above `7135fde`, both dated Apr 8, 2023, with no clock, and `b46a0f5` was not opened (`c127`, `c128`).
- The description repository URL was not opened as its own page (`c146`).
- pinecone.io and the OpenAI keys URL were named and were not opened (`c147`).

## Downstream notes

### Course platform

- Index 32, one day earlier, is the AutoGPT install. This caption is the task-list install. The only Auto GPT line in the file is that the requirements were probably already installed (`c24`, `c72`). The description, not the caption, says it is much like AutoGPT but simplified and fully continuous (`c88`, `c145`).
- The sentences to put next to the caption are the README objective, how-it-works steps 1 through 3, and step 4 (`c93`, `c96`, `c97`).
- His overall-goal wording leaves out the result of the previous task (`c130`). His dot m.example, Dot N, line two, line four, gpt4, us west4 gcp, and test table are not the strings on the opened example (`c133`, `c135`, `c136`, `c137`, `c138`).
- The command-line alternative is in the README, and the opened example turns that flag off (`c104`, `c116`, `c139`).

### Market research

- The page opened for the loop text is the README at `7135fde`, the calendar day before `published_on`. A later Apr 8 commit, `b46a0f5`, was not opened (`c127`, `c128`).
- The cost sentences on the opened pages are the README's high API usage warning and the script print USING GPT-4. POTENTIALLY EXPENSIVE. MONITOR YOUR COSTS. Neither states a dollar amount (`c105`, `c119`, `c70`).
- The pre-populated environment is `us-east1-gcp`. No opened page states his `us west4 gcp` value as the project default, or a free-account limit of one index (`c112`, `c137`, `c141`).
- The README names `@yoheinakajima` and says the author does not mean to imply that this is AGI. The caption does not name the author, and no opened page states the purpose reply (`c107`, `c108`, `c144`, `c140`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for pAtguEz7CBs | `matthew-berman-transcripts/matthew-berman/pAtguEz7CBs.txt` |
| `s2` | NEW BabyAGI 👶 - The Birth of Fully Autonomous AI (Tutorial) | `https://www.youtube.com/watch?v=pAtguEz7CBs` |
| `s3` | BabyAGI README at commit 7135fde | `https://raw.githubusercontent.com/yoheinakajima/babyagi_archive/7135fde32f40d6085d3b2943f824fd4f06c7104d/README.md` |
| `s4` | BabyAGI .env.example at commit 7135fde | `https://raw.githubusercontent.com/yoheinakajima/babyagi_archive/7135fde32f40d6085d3b2943f824fd4f06c7104d/.env.example` |
| `s5` | babyagi.py at commit 7135fde | `https://raw.githubusercontent.com/yoheinakajima/babyagi_archive/7135fde32f40d6085d3b2943f824fd4f06c7104d/babyagi.py` |
| `s6` | .env.example commit history through 2023-04-20 | `https://github.com/yoheinakajima/babyagi_archive/commits/main/.env.example?until=2023-04-20T00:00:00Z` |

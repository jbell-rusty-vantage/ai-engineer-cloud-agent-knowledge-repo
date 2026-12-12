# What the forty-first Matthew Berman upload adds to the channel timeline

## Question

What does video QVmQBU6_m6o add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 41, `QVmQBU6_m6o`, with no summarizing video open. The transcript object is `matthew-berman/QVmQBU6_m6o.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. Five Tavily searches were sent and each returned HTTP 432, a plan usage limit, with no snippets. The watch page was opened. Four further Firecrawl opens were the OpenAI GPT-4 post, the OpenAI post that introduces the gpt-3.5-turbo API, the ChatGPT release notes, and the GitHub Copilot X announcement. Search snippets were not used as facts. `published_on` is the watch-page date.

## Findings

This is the forty-first timeline entry. `published_on` is 2023-04-24, four days after index 40's 2023-04-20 (c156), from `datePublished` and `uploadDate` `2023-04-24T11:00:43-07:00`. That timestamp is `2023-04-24T18:00:43Z`, so the UTC calendar date is also 2023-04-24 (c132, c133). The visible Uploaded at line is 2023-04-24 and the visible Published at line is empty (c134). The scrape metadata includes timezone `America/New_York`, and `published_on` follows the `datePublished` offset (c135). Storage `created_at` was not used. The watch-page title is How to Use ChatGPT to Write 10X Code - My Workflow (Tutorial) and the channel is Matthew Berman (c136, c137). The title matches the order file (c138). The length field is 20:48 and the metadata duration is PT20M49S. Those two strings do not state one duration (c139, c140, c141). The category is Science & Technology (c142). On the watch page retrieved 2026-12-12 the visible counts are 24756 views and 1063 likes. Those are retrieval counts (c143).

Index 40 was the StableLM setup (c156). This caption file does not name StableLM, llama, or Microsoft, and it does not contain a previous-video sentence (c130). Index 39 recorded a couple dozen messages every three hours and stated no integer (c157). What this upload adds is a workflow for using the chat product to write a local command-line program: a conductor framing, a stated cap of 25 messages for every three hours, a token budget he states as about 4 000 for GPT 3.5 and up to 32 000 for gpt4, a visual studio code loop whose code comes from the chat, and a forward look at GitHub copilot X, which he says is not launched yet (c1, c9, c24, c27, c28, c40, c126, c128).

The concrete page claim is the split between an unnumbered Plus cap and a later numbered one. The March 14, 2023 GPT-4 post says Plus subscribers will get GPT-4 with a usage cap that will be adjusted, and it states no message integer (c162, c163, c164). The March 14, 2023 release note says the same dynamic cap and states no integer (c185). The July 19, 2023 release note, after this video, says the new GPT-4 message limit will be 40 every 3 hours (c186). His 25 messages for every three hours is not on those pages (c198).

### What he says

He opens on two types of developers. Those who learn to leverage AI will be hyper productive, and those who do not will be out of jobs, sooner than you think (c1, c2, c3, c4). The bar to become a 10x engineer has dropped tremendously. Anyone can achieve it, but only if they know how to use AI (c5, c6). He has done a ton of coding using copilot, and Chachi PT has brought his productivity to another level (c7, c8). The mindset change is from builder to conductor. He will show how to leverage chat GPT to code in any language regardless of skill set (c9, c10). The file spells chat GPT, chatgpt, and Chachi PT, and it does not contain the joined spelling ChatGPT (c11).

He says you need a basic understanding of how coding works, and that you do not really need to know that much (c12, c13). Start with python, whose syntax is very much like reading English. Previously a very deep level was required to build something really meaningful full. Now you can learn as we go using chat GPT (c14, c15, c16). You also need the file structure of each language, where the things go. This tutorial uses python. You can skip that step, but it will be more difficult. chatgpt can explain where things should go (c17, c18, c19, c20).

He is using gpt4. If you do not have access to gbt4, sign up, and GPT 3.5 will be fine for now. 4 is definitely better for coding, and 3.5 can be sufficient (c21, c22, c23). Even with gpt4, the limit right now is 25 messages for every three hours, which is nothing. He will show how to be efficient with prompts (c24, c25). Tokens are essentially portions of words. GPT 3.5 has about 4 000 tokens as the limit, between the prompt and the response. gpt4 has up to 32 000, so you can provide a lot more code for context (c26, c27, c28). As the Azure code base grows, providing all the context becomes harder. The file spells Azure code base and does not contain the words as your (c29, c30). Name files and methods really well so chatgpt can infer functionality. He calls that a way to compress the context (c31, c32). The file states no dollar amount and no calendar year, and it does not contain GPT-4, GPT-3.5, gpt-3.5-turbo, 4096, 8192, or 32768 (c33, c34).

The build is a chat CPT integration that recreates the chat GPT interface on the command line and is locally enabled. He starts with the high-level plan (c35, c36). The prompt he speaks asks for a chat GP enter creation, questions from the command line, GPT 3.5 Turbo because it is extremely cheap and very very fast, python, the file structure, and an outline. Asking for more in each prompt saves the 25 messages per three hours. After that limit the chat switches to GPT 3.5. gpt4 is much better (c37, c38, c39). He uses visual studio code with nothing loaded (c40). He reads that you use the openai API with the open AI package and install it if needed. He uses copy code, opens the terminal, types LS, changes into the desktop, and creates chat GPT CLI, saying underscore CLI. Tab completes the name. He already has the module installed (c41, c42, c43, c44, c45).

The outline asks for a directory, an M file, requirements.txt, and chatgpt.pi. He says dot Pi makes it a python file. The file does not contain .py. He types the dot m file as D dot EnV. The file does not contain .env. He will ask Chachi bz to fill it. One line says requirements that txt (c46, c47, c48, c49, c50). The openai API key goes in the dot m file. He creates a new secret key, does not name it, and says he will rotate this key before publishing. The caption file contains no URL and no secret-key string (c51, c52, c53, c54).

The chat creates the skeleton for chatgpt.pi, with comments. Yellow underlines mean it cannot resolve the module, usually a python version issue. He selects 3.11.2. The empty method is okay for now (c55, c56, c57, c58). The next paste is a command-line interface for GPT 3.5 turbo that calls the open AI API. It explains along the way, and the function is a replacement (c59, c60). He says that even when they ask for chat GPT 3.5 turbo, it usually defaults to DaVinci 002, the older version, and he does not know why. A comment says to replace this with the 3.5 turbo model when it is available. He says it is available (c61, c62). His first debugging prompt says the chat gpg 3.5 turbo API endpoint is available and asks for the chat sheet GPT method with 3.5 Turbo. The reply uses model engine GPT 3.5 turbo. He says that is still the old architecture (c63, c64). He opens the GPT 3.5 turbo API Docs and pastes the format. The file contains no documentation URL. He says that is not correct, here is the correct usage. It apologizes every time, which he finds annoying (c65, c66, c67). The rewrite is chat completion, the new version, and it maintains conversation history. The method has the role of system, you're a helpful assistant, and the message which is the prompt. The main function loads the dot m file, loads the API key, gets open AI ready, and has the two functions (c68, c69, c70, c71).

He runs it with the play button. The program says welcome to chat GPT CLI, type exit to quit (c72, c73). A 10 word poem about Ai comes back as artificial intelligence Endless Possibilities Limitless potential. He says that is less than 10 words and still fine (c74, c75, c76). A prompt to write code in Python to count to 100 comes back as for I in range 1 to 101 print I. He says perfect, and that it outputs with the formatting if they had something to format it (c77, c78, c79).

He says the chat might get things wrong, so you look and test. As you get better you notice issues before the test. It might not know it is wrong. Guidance is weighed heavily, including a wrong method, so be confident before suggesting it to chat gbt (c80, c81, c82, c83). You can tell it not to follow blindly: Don't just follow what I'm going to tell you to do, tell me what you think is the best method, here's what I'm thinking (c84, c85). Context holds through the conversation. 3.5 does this a little bit worse, and 4.0 does it pretty well, so later prompts do not need a reminder. At a certain point it loses context. With GPT 4.0 that takes a long time. With 3.5 you might have to paste the original code more often. There is no hard and fast rule. Repeated bad suggestions are the signal to provide the code again. You do not paste all the code every time while the earlier context holds (c86, c87, c88, c89, c90, c91, c92).

He causes a bug by changing the model to 3.0 turbo, which is not right, quits with control C, and runs again. The welcome line comes out as chat gpcli. A 10-word poem prompt errors. He pastes the error and says the last line spells out what is wrong. The reply apologizes for the confusion in the model name and says the correct model name should be GPT 3.5 turbo. He says it found the bug immediately. The workflow is create some Code, test it, and bring the error back. After the fix, a 10-word poem prompt works (c93, c94, c95, c96, c97, c98, c99, c100, c101, c102).

He asks what features to add without deciding himself. He names conversational context management, saving history in a file, multi-user support, rich media support, personalization, timed responses, sentiment analysis, language translation, a voice interface, and an external API. He says that is 10 suggestions, and the file does not number each one. Number five is timed responses (c103, c104, c105, c106, c107). The reply uses time.sleep to delay before displaying the response, includes main again, and does not include the chat GPT method. He adds import and time, the simulate typing method, and a main method, and he says that took a matter of seconds (c108, c109, c110, c111). He clears the console with command K. A 50 word poem about AI produces the line Chachi BT is typing. He misunderstood: he wanted it to type the way chat GPT does, each word. The next reply types each character with a delay. He calls that the iteration loop. They already have import time and import random. He leaves the earlier simulate typing method in place, adds display response, and replaces main. The run types each character. He says chat GPT does it by chunks, and viewers can ask for that (c112, c113, c114, c115, c116, c117, c118, c119, c120, c121, c122).

As the Azure code base becomes bigger, providing all the context to chat gbt gets harder, and that is okay. Paste back only the necessary parts. Using Chachi PT as a coding partner shows its limits, and it will get better over time (c123, c124, c125). He is excited for GitHub copilot X, which is essentially GitHub copilot plus chat gptn1. He thinks it will solve a lot of these context issues when it is launched. The file says when it is launched and does not say it has already launched (c126, c127, c128). He invites comments, may make a follow-up video, and asks for a like and subscribe. The file ends with [Music] (c129, c131).

### What the opened pages say

The description says he walks through how to use ChatGPT to code, that ChatGPT has allowed him to write 10x the code in the same amount of time, and that he will show the workflow, the prompts, the debugging, and how he refactors (c144, c145, c146). The example is building a ChatGPT locally using the ChatGPT API, and even beginners can write amazing code in any language (c147, c148). The chapters run from Intro through Outro and include Refactoring (c149). The description contains ChatGPT. The captions do not (c11, c150). The description's 10x-the-code sentence and his 10x-engineer sentence do not state one sentence (c5, c145, c151). The description says refactor and beginners. The caption file contains neither word (c152, c153). The description does not contain `qXtJjoEfTnA`, and it does not link an OpenAI docs URL or a Copilot X URL (c154, c155). The newsletter, social, and workstation links were not opened (c201).

The GPT-4 post is dated March 14, 2023, which is not `published_on` (c158). It says gpt-4 has a context length of 8,192 tokens, and that limited access is available to gpt-4-32k at 32,768 tokens, about 50 pages (c159, c160). It prices gpt-4 at $0.03 per 1k prompt tokens and $0.06 per 1k completion tokens, and gpt-4-32k at $0.06 and $0.12 (c161). The captions state no dollar amount (c33). Plus subscribers will get GPT-4 with a usage cap that will be adjusted depending on demand and system performance. That paragraph states no message integer, and the post does not contain 25 messages (c162, c163, c164). Developers can prescribe style and task in the system message. The post does not contain the words helpful assistant (c165, c202). His system-role sentence and that paragraph do not state one string (c70, c203). The GPT-4 API uses the same ChatCompletions API as gpt-3.5-turbo (c166). His up to 32 000 for gpt4 and the post's 8,192 plus 32,768 do not state one context length (c28, c167). The post does not state his about 4 000 token limit for GPT 3.5 (c27, c168).

The API post's visible update line is April 24, 2024, a year after `published_on`. The update says the ChatGPT API name has been discontinued and that those mentions refer to the GPT-3.5 Turbo API. The retrieved page does not contain a 2023 date (c169, c170, c171). It says `gpt-3.5-turbo` is priced at $0.002 per 1k tokens, 10x cheaper than existing GPT-3.5 models, and that it is the same model used in the ChatGPT product (c172, c173, c174). Early testers migrate from `text-davinci-003` (c175). His DaVinci 002 and that name do not state one model (c61, c183). ChatGPT models consume a sequence of messages. The sample calls `https://api.openai.com/v1/chat/completions` with model `gpt-3.5-turbo` and role user, content "What is the OpenAI mission?" (c176, c177). His role of system, you're a helpful assistant, and that sample do not state one message (c70, c178). He calls the rewrite chat completion. The path is `/v1/chat/completions` (c68, c184). The much faster sentence on the page is about Whisper large-v2, not about GPT 3.5 Turbo (c179, c182). The page also says a 90% cost reduction for ChatGPT since December, passed through to API users (c180). His extremely cheap sentence and the $0.002 sentence do not state one wording (c37, c181).

The March 14, 2023 release note says GPT-4 is coming to Plus subscribers, that the cap will be adjusted dynamically based on demand, and that free accounts are not updated. It states no integer (c185, c189). The July 19, 2023 note says the new GPT-4 message limit will be 40 every 3 hours. That date is not `published_on` (c186). The retrieved notes do not contain 25 messages (c187). His 25 and that 40 do not state one cap (c24, c188).

The Copilot X post is by Thomas Dohmke, dated March 22, 2023, and the same line says Updated May 21, 2024. `article:published_time` is `2023-03-22T13:58:21.000Z`, which is not `published_on` (c190, c191). The dek says Copilot is evolving to bring chat and voice, support pull requests, answer questions on docs, and adopt OpenAI's GPT-4 (c192). The body says they are adopting GPT-4, introducing chat and voice, and bringing Copilot to pull requests, the command line, and docs (c193). The post offers a technical-preview signup and does not say Copilot X has launched or is generally available (c194). His when-it-is-launched sentence and that signup do not state that a finished product had shipped (c127, c128, c195). His chat gptn1 phrase and the post's GPT-4-and-chat sentences do not state one sentence (c126, c196). The May 21, 2024 update is after this video. A March 22, 2023 snapshot was not opened (c197).

No opened page states the 25-message cap, the about 4 000 token GPT 3.5 limit, his poem lines, the 3.0 turbo bug, or that the chat found that bug immediately (c198, c199, c200).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c131` | asserted | `s1` |
| `c132`–`c149`, `c154`, `c155`, `c201` | asserted | `s2` |
| `c150`–`c153` | contested | `s1`, `s2` |
| `c156`, `c157` | asserted | `s7` |
| `c158`–`c166`, `c168`, `c202` | asserted | `s3` |
| `c167`, `c203` | contested | `s1`, `s3` |
| `c169`–`c177`, `c179`, `c180` | asserted | `s4` |
| `c178`, `c181`–`c183` | contested | `s1`, `s4` |
| `c184` | asserted | `s1`, `s4` |
| `c185`–`c187` | asserted | `s5` |
| `c188`, `c189` | contested | `s1`, `s5` |
| `c190`–`c194`, `c197` | asserted | `s6` |
| `c195`, `c196` | contested | `s1`, `s6` |
| `c198` | insufficient | `s3`, `s5` |
| `c199` | insufficient | `s3`, `s4` |
| `c200` | insufficient | `s3`, `s4`, `s5`, `s6` |

## Open questions

- Tavily returned HTTP 432 for all five searches, so this session has no Tavily snippets. Forum threads that mention a 25-message cap were not opened (c198).
- The API post retrieved on 2026-12-12 shows an April 24, 2024 update and no 2023 date. A March 2023 snapshot was not opened (c169, c171).
- The Copilot X post was updated May 21, 2024. A March 22, 2023 snapshot was not opened (c197).
- The visible length is 20:48 and the metadata duration is PT20M49S (c141).
- The chat guide linked from the API post was not opened. The description's newsletter, social, and workstation links were not opened (c155, c201).

## Downstream notes

### Course platform

- Keep the chat product and the API model apart. He is using gpt4 in the chat, with a cap he states as 25 messages for every three hours, and he asks that chat to build a command-line program on GPT 3.5 Turbo because it is extremely cheap and very very fast (c21, c24, c37, c39).
- The opened pages do not state that 25. They state an unnumbered cap on March 14, 2023, and a later cap of 40 every 3 hours on July 19, 2023 (c163, c185, c186, c198).
- Caption spellings stay caption spellings until a page is opened. DaVinci 002 and text-davinci-003, about 4 000 and the missing GPT 3.5 figure, and up to 32 000 against 8,192 and 32,768 are three pairs (c27, c28, c61, c159, c160, c167, c175, c183, c199).
- The iteration he narrates is ask, run, paste the error, and ask again. No opened page states the 3.0 turbo bug or the poem lines (c93, c101, c117, c200).

### Market research

- The dated price on the retrieved API post is $0.002 per 1k tokens for gpt-3.5-turbo, called 10x cheaper than existing GPT-3.5 models. The visible update line is April 24, 2024, not this video's date. The captions state no dollar amount (c33, c169, c172, c173, c181).
- The March 14, 2023 GPT-4 post prices the API at $0.03 and $0.06 per 1k tokens for gpt-4, and $0.06 and $0.12 for gpt-4-32k, and it gives Plus subscribers an unnumbered usage cap (c158, c161, c162, c163).
- The March 22, 2023 Copilot X post, updated May 21, 2024, says GitHub is adopting GPT-4 and introducing chat, and it offers a technical preview rather than a launch date equal to `published_on` (c190, c193, c194, c195).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for QVmQBU6_m6o | `matthew-berman/QVmQBU6_m6o.txt` |
| `s2` | How to Use ChatGPT to Write 10X Code - My Workflow (Tutorial) | `https://www.youtube.com/watch?v=QVmQBU6_m6o` |
| `s3` | GPT-4 | `https://openai.com/index/gpt-4-research/` |
| `s4` | Introducing ChatGPT and Whisper APIs | `https://openai.com/index/introducing-chatgpt-and-whisper-apis/` |
| `s5` | ChatGPT release notes | `https://help.openai.com/en/articles/6825453-chatgpt-release-notes` |
| `s6` | GitHub Copilot X: The AI-powered developer experience | `https://github.blog/engineering/github-copilot-x-the-ai-powered-developer-experience/` |
| `s7` | Matthew Berman timeline, index 40 and index 39 | `knowledge/timeline/matthew-berman.md` |

# What the forty-fifth Matthew Berman upload adds to the channel timeline

## Question

What does video f6_Egt-ijlo add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 45, `f6_Egt-ijlo`, with no summarizing video open. The transcript object is `matthew-berman/f6_Egt-ijlo.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. Five Tavily searches were sent and each returned HTTP 432, a plan usage limit, with no snippets. The watch page was opened. Its description supplied the tweet, the Vercel app URL, and the GitHub repository. One Firecrawl search then located the OpenAI post. That search was not counted as an open. The other opens were the repository page, the linked announcement post, and the repository owner's GitHub profile. Search snippets were not used as facts. `published_on` is the watch-page date.

## Findings

This is the forty-fifth timeline entry. `published_on` is 2023-05-03, four days after index 44's 2023-04-29 (c159, c160), from `datePublished` and `uploadDate` `2023-05-03T05:58:06-07:00`. That timestamp is `2023-05-03T12:58:06Z`, so the UTC calendar date is also 2023-05-03 (c91, c92). The visible Uploaded at line is 2023-05-03 and the visible Published at line is empty (c93). The scrape metadata includes timezone `America/New_York`, and `published_on` follows the `datePublished` offset (c94). Storage `created_at` was not used. The watch-page title is BabyAGI Gets A NEW UI, More Models, and Easier to Install and the channel is Matthew Berman (c95). The title matches the order file (c96). The length field is 06:03 and the metadata duration is PT6M4S. Those strings do not state the same duration (c97). The category is Science & Technology (c98). On the watch page retrieved 2026-12-12 the visible counts are 18640 views and 547 likes. Those are retrieval counts (c99).

Index 44 was the news roundup (c159). This caption file does not contain Drake, Hugging, Replit, or a dollar sign (c88). Index 33 was the BabyAGI command-line tutorial on 2023-04-09, and that entry says the caption does not name the author (c161). This file says they are talking about baby AGI again and names the Creator yoshiki Mira (c3, c16). It does not contain that video id, Twitter, or pip (c90, c88). Index 32 was the AutoGPT install (c162). This file says baby AGI is very similar to Auto GPT (c8).

What this upload adds is a local browser UI for that task loop. He names a new interface, a Node install, a model menu, and a solve-world-hunger run that he stops (c4, c32, c50, c64, c80).

The concrete page claims are the linked post and the repository's getting-started list. The description links `https://github.com/miurla/babyagi-ui` and the post `https://twitter.com/miiura/status/1653026609606320130` (c102). That post's retrieved name is Yoshiki Miura, its `created_at` is `2023-05-01T13:20:30.000Z`, and the text begins Introducing BabyAGI UI (c106, c107, c108). The GitHub profile heading is Yoshiki Miura, login miurla (c113). The retrieved README getting-started list states `git clone https://github.com/miurla/babyagi-ui`, `npm install`, and `npm run dev` (c122). The OpenAI page states that `gpt-3.5-turbo` is priced at $0.002 per 1k tokens and is 10x cheaper than existing GPT-3.5 models (c133). His 90 percent sentence is not that sentence (c146, c147).

### What he says

He opens with welcome back and a new background. He is on vacation but wanted to bring a video. They are talking about baby AGI again. It has a brand new interface that is really easy to use, Easy to install, and that makes using baby AGI super easy (c1, c2, c3, c4, c5, c6).

For those who don't remember, baby AGI is an autonomous task management system, very similar to Auto GPT. You give it an overall goal and it iterates, setting up tasks, reprioritizing them, and executing them until you tell it to stop. He says it is really cool, still very basic, and cannot do a whole lot in terms of execution. The premise and the framework are there. It could be interesting as the code base evolves. It is one of the most popular repos on GitHub, and people will Fork it and extend it (c7, c8, c9, c10, c11, c12, c13, c14, c15).

He looks at a Tweet by the Creator yoshiki Mira that says introducing baby AGI UI, with a little video. It looks identical to chat GPT but it is baby AGI. They use next JS, Tailwind CSS, pine cone for the vector DB, and Lang chain. Pine and cone are on successive lines. The Lang chain line starts with and, and the previous line ends with and. There are two ways. You can launch it with versel. They will do it locally. He will link the GitHub repo below (c16, c17, c18, c19, c20, c21, c22, c23, c24, c25, c26, c27).

The install is a terminal on the desktop, CD change directory desktop, git clone from a copy-text button, then change directory into baby AGI UI. npm install is a node command, so node has to be installed, and he says to Google node install. Next, copy the dot m dot example file to dot m and fill it out. The tweet, he says, says to fill the API key in the interface. He has not seen a need to use Pinecone. It asks for two things, with two and things on successive lines. He pastes a command that copies the dot m file, opens visual studio code, and does not fill the file, because the open API key can be set in the user interface. Pinecone is not really necessary right now (c28, c29, c30, c31, c32, c33, c34, c35, c36, c37, c38, c39, c40, c41, c42, c43, c44).

The last command is npm run Dev, split across lines, which sets up the server. He also says copy npm run Dev on one line. The URL he reads is HTTP colon slash localhost colon 3001. The file contains HTTP and does not contain http. The page is very similar to chat GPT. On the top left the models are DaVinci 003, 3.5 turbo, which he says is 90 percent less expensive and very fast, and gpt4 if you have access. He will use GPD 3.5 turbo. GPD and 3.5 turbo are on successive lines. Iterations can be a set number or infinite. Keep an eye on API usage if it runs infinite (c45, c46, c47, c48, c49, c50, c51, c52, c53, c54, c55, c56, c89).

He goes to open AI, creates an openai key named baby AGI, and says he will rotate it before publishing. Settings are at the bottom left. He pastes the key and hits save. He leaves the first task as develop a task list and uses the example goal solve world hunger. Hitting enter is not enough. You have to click enter. The objective is solve world hunger. The task list is to develop a task list, and the next task is the same. The first result includes conduct research on the root causes of World Hunger, including economic, political, and social factors, and he says Etc et cetera all the way down. It prioritizes. The top task he reads is analyze the impact of climate change on food production and distribution systems and develop strategies to mitigate its efforts. It executes that task and talks about how climate change affects world hunger. It creates and prioritizes tasks again. The next top task is develop a database of successful sustainable agriculture and food security policies and programs from around the world. It does that research. He says it creates the test list again. He stops it, and it would continue. Keep an eye on API rate limits. Baby AGI is very cool, the interface could not be easier, play around with it, and like And subscribe (c57, c58, c59, c60, c61, c62, c63, c64, c65, c66, c67, c68, c69, c70, c71, c72, c73, c74, c75, c76, c77, c78, c79, c80, c81, c82, c83, c84, c85).

The file spells baby AGI eight times and does not contain BabyAGI. It spells chat GPT twice and does not contain ChatGPT. It does not contain yohei, Nakajima, a percent sign, or a calendar year (c86, c87, c88).

### What the opened pages say

The description says the video reviews the brand-new BabyAGI UI, that BabyAGI is like AutoGPT, and that it creates tasks, prioritizes them, and executes them in order or priority. It says AGI stands for Artificial General Intelligence, but this is for from that (c100, c101). It links the tweet, `https://babyagi-ui.vercel.app`, and `https://github.com/miurla/babyagi-ui` (c102). The chapters are Intro, Announcement Review, Installation Guide, Testing, and Outro (c103). It does not contain yoshiki, 90, 3001, DaVinci, or world hunger (c104). The metadata description field does not include the three links. The visible description block does (c105).

The opened post is id 1653026609606320130, username miiura, name Yoshiki Miura, `created_at` `2023-05-01T13:20:30.000Z` (c106). That calendar date is 2023-05-01, before `published_on` (c107). The text begins Introducing BabyAGI UI and calls it an open-source user interface for @babyAGI_ that can be easily developed and deployed (c108). It lists Framework @nextjs, Styling/UI @tailwindcss / @radix_ui, Vector DB @pinecone, and LLMs develop @langchain (c109). The retrieved profile line on that post says Founder of Morphic (c110). The retrieved counts are 1084 likes, 177 reposts, and 35 replies (c111). The post text does not contain API, versel, 90, DaVinci, or 3001 (c112).

The GitHub profile heading is Yoshiki Miura, login miurla. The page title is miurla (Yoshiki Miura) · GitHub. It lists Tokyo, https://morphic.sh/, and X https://twitter.com/miiura (c113, c114, c115). The displayed surname is Miura (c116).

The repository page says the owner archived it on Oct 24, 2024 (c117). The latest README commit shown is 46cca51, dated Oct 24, 2024 (c118). The caution says the project started in May 2023 and has already been archived (c119). The README says BabyAGI UI makes it easier to run babyagi in a web app, like a ChatGPT, and it links https://github.com/yoheinakajima/babyagi (c120). The stack list is Next.js, Pinecone, LangChain.js, Tailwind CSS, and Radix UI (c121). Getting started is `git clone https://github.com/miurla/babyagi-ui`, `cd babyagi-ui`, `npm install`, `cp .env.example .env`, and `npm run dev` (c122). It says you need to create a Pinecone index in advance, and that a SerpAPI key is for BabyBeeAGI search (c123). The deploy section says to host a live version with Vercel (c124). The warning says continuous running can result in high API usage and that the script requires the OpenAI API (c125). The retrieved star and fork labels are 1.3k and 265 (c126). The README does not contain 3001, DaVinci, 90, or yoshiki (c127). The roadmap names gpt-3.5-turbo-0613, gpt-3.5-turbo-16k-0613, and gpt-4-0613 (c128). That README commit is after `published_on`. A README as of 2023-05-03 was not opened (c129, c166).

The OpenAI page title is Introducing ChatGPT and Whisper APIs. The visible line is Updated: April 24, 2024, and the note says the ChatGPT API name has been discontinued and that those mentions refer to the GPT-3.5 Turbo API (c130, c131). It says a 90% cost reduction for ChatGPT since December (c132). It says `gpt-3.5-turbo` is priced at $0.002 per 1k tokens, which is 10x cheaper than existing GPT-3.5 models (c133). It says early testers migrate from `text-davinci-003` to `gpt-3.5-turbo` (c134). The extract does not show a first-publication date, and the page does not contain the word percent, DaVinci, or GPD (c135). April 24, 2024 is after `published_on` (c136).

His yoshiki Mira sentence and the profile's Yoshiki Miura sentence do not state one name (c137). His introducing baby AGI UI sentence and the post's Introducing BabyAGI UI sentence do not state one spelling (c138). His stack sentence and the post's list do not state one stack sentence, because the post names radix and the caption file does not contain Radix (c139). His stack sentence and the README stack do not state one sentence (c140). His versel sentence and the README's Vercel section do not state one spelling (c141). His dot m copy and `cp .env.example .env` do not state one command (c142). His npm run Dev and `npm run dev` do not state one spelling (c143). His baby AGI UI directory and `cd babyagi-ui` do not state one directory string (c144). His Pinecone-is-not-necessary sentence and the README's create-an-index-in-advance sentence do not state one requirement (c145). His 90 percent sentence and the page's 90% reduction for ChatGPT since December do not state one comparison (c146). His 90 percent sentence and the 10x cheaper sentence do not state one sentence (c147). His DaVinci 003 sentence and `text-davinci-003` do not state one model id (c148). His GPD 3.5 turbo sentence and `gpt-3.5-turbo` do not state one model id (c149). The caption file spells baby AGI. The description, the post, and the README spell BabyAGI (c150). The caption file does not contain ChatGPT. The README says like a ChatGPT, and the OpenAI title contains ChatGPT (c151). His sentence that the tweet says to fill the API key in the interface is not in the opened post (c152). His Auto GPT sentence and the description's AutoGPT sentence do not state one spelling (c157). His very-basic sentence and the description's for-from-that sentence do not state one limitation sentence (c158).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c90` | asserted | `s1` |
| `c91`–`c95`, `c97`–`c105` | asserted | `s2` |
| `c96` | asserted | `s2`, `s8` |
| `c106`–`c112` | asserted | `s3` |
| `c107` | asserted | `s2`, `s3` |
| `c113`–`c116` | asserted | `s4` |
| `c117`–`c127` | asserted | `s5` |
| `c128` | asserted | `s1`, `s5` |
| `c129` | asserted | `s2`, `s5` |
| `c130`–`c135` | asserted | `s6` |
| `c136` | asserted | `s2`, `s6` |
| `c137` | contested | `s1`, `s4` |
| `c138`, `c139`, `c152` | contested | `s1`, `s3` |
| `c140`–`c145` | contested | `s1`, `s5` |
| `c146`–`c149` | contested | `s1`, `s6` |
| `c150` | contested | `s1`, `s2`, `s3`, `s5` |
| `c151` | contested | `s1`, `s5`, `s6` |
| `c153` | insufficient | `s1`, `s2`, `s5` |
| `c154` | insufficient | `s1`, `s5`, `s6` |
| `c155` | insufficient | `s1` |
| `c156` | insufficient | `s1`, `s5` |
| `c157`, `c158` | contested | `s1`, `s2` |
| `c159`–`c162` | asserted | `s7` |
| `c160` | asserted | `s2`, `s7` |
| `c163` | asserted | `s1` |
| `c164`, `c166` | insufficient | `s5` |
| `c165` | insufficient | `s2` |

`c96` is asserted. The watch-page title is the order-file title for index 45.

`c97` is asserted. The visible length is 06:03 and the metadata duration is PT6M4S.

`c145` is contested. He says Pinecone is not really necessary. The retrieved README says to create a Pinecone index in advance.

`c152` is contested. He says the tweet tells you to fill the API key in the interface. The opened post does not contain that instruction.

## Open questions

No opened page states localhost port 3001 (c153). No opened page lists DaVinci 003, 3.5 turbo, and gpt4 together as the selector (c154). No opened page states the world-hunger task sentences (c155). No opened page states that the repository was one of the most popular on 2023-05-03 (c156). The README's link to https://github.com/yoheinakajima/babyagi was not opened (c164). The Vercel app URL was not opened (c165). A README blob as of 2023-05-03 was not opened, so the getting-started list is the list on the page retrieved in 2026 (c129, c166). The OpenAI extract does not show a first-publication date (c135).

## Downstream notes

### Course platform

A caption name is not the profile name. The file says yoshiki Mira. The profile and the post say Yoshiki Miura (c16, c106, c113, c137). The file says baby AGI, next JS, versel, Lang chain, and npm run Dev. The post says BabyAGI UI, @nextjs, and @langchain, and also names @radix_ui. The retrieved README says BabyAGI UI, Next.js, LangChain.js, Vercel, and `npm run dev` (c20, c23, c25, c45, c108, c109, c121, c122, c138, c141, c143).

The 90 percent sentence is a caption sentence. The opened OpenAI page has a 90% line about ChatGPT since December, and a separate line that `gpt-3.5-turbo` is $0.002 per 1k tokens and 10x cheaper than existing GPT-3.5 models. Those are not his sentence, and the page shows Updated April 24, 2024 (c52, c132, c133, c146, c147, c136).

Index 33 was a Python CLI whose caption did not name an author. This upload is a Node UI, and the pages name Yoshiki Miura for the UI while the README still points at yoheinakajima/babyagi for the original script (c161, c120, c164).

### Market research

The price figure an opened page states is $0.002 per 1k tokens for `gpt-3.5-turbo`, called 10x cheaper than existing GPT-3.5 models, with early testers moving from `text-davinci-003`. The same retrieved page shows Updated April 24, 2024, which is after this upload, and it does not show a first-publication date (c133, c134, c135, c136).

The retrieved repository page says the owner archived it on Oct 24, 2024. The visible star and fork labels are 1.3k and 265. Those counts are from the retrieval, not from 2023-05-03 (c117, c126, c156). Getting started on that page requires a Pinecone index before `npm run dev`, and the deploy section is a Vercel host-your-own path. The warning says continuous running can result in high API usage (c122, c123, c124, c125). His caption says Pinecone is not really necessary and that he will watch API rate limits (c44, c81, c145).

The announcement post's `created_at` is 2023-05-01, two calendar days before `published_on`. That date is the post's time, not the video's publish date (c107).

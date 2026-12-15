# What the sixtieth Matthew Berman upload adds to the channel timeline

## Question

What does video DzRoYc2UGKI add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 60, `DzRoYc2UGKI`, with no summarizing video open. The transcript object is `matthew-berman/DzRoYc2UGKI.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. The object is 7,751 bytes. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. One Tavily search was sent and returned HTTP 432, a plan usage limit, with no snippets. No further search was sent (c160). Five Firecrawl opens followed: the watch page, the GitHub repository linked from the description, the Modal homepage linked from the description, the `v0` directory on that repository, and `.example.env`. Search snippets were not used as facts. `published_on` is `datePublished`.

`npm run verify:environment` reported Node v22.24.0 where the repository asks for Node 24. `storage:context` still read the object.

## Findings

This is the sixtieth timeline entry. `published_on` is 2023-05-25, one day after index 59's 2023-05-24 (c111, c180). `datePublished` and `uploadDate` are both 2023-05-25T07:20:56-07:00, which is 2023-05-25T14:20:56Z, so the UTC calendar date is also 2023-05-25. The visible Uploaded at line is 2023-05-25 and the visible Published at line is empty. `published_on` follows `datePublished`. Storage `created_at` was not used (c111). The watch-page title is New 🧑‍💻 Smol AI Developer - Build ENTIRE Codebases With A Single Prompt (ChatGPT) and the channel is Matthew Berman (c110). The title matches the order file, including the emoji, Smol, ENTIRE, and ChatGPT (c116). The visible length is 07:37 and the duration metadata is PT7M37S. Those strings state the same duration (c112). The category is Science & Technology. On the watch page retrieved 2026-12-15 the visible counts are 46924 views and 1694 likes. Those are retrieval counts (c113).

Index 59 was the Photoshop generative fill session. This caption file does not contain photoshop, Firefly, dark web, DarkBERT, tree of thought, cohesive, or a sponsorship (c94). A search of the committed timeline through entry 59 found no smol, modal.com, or whole program synthesis (c180). What this upload adds is the first walkthrough of a repository that, on his account, writes a whole project from one prompt.

Earlier coding entries are a different job. Index 27 puts ChatGPT in the editor. Index 32 and index 33 install AutoGPT and BabyAGI. Index 41 is his ChatGPT coding workflow, including a stated message cap and GitHub Copilot X. Index 45 is a BabyAGI browser UI. This caption file does not contain AutoGPT, BabyAGI, Copilot, GPT-4, or VS Code (c93, c180). He says this goes beyond putting a prompt into jat gbt and having it help you code, because it creates an entire project (c3, c4).

The concrete page claim is the README sentence that this scaffolds an entire codebase once you give it a product spec, under the tagline Human-centric & Coherent Whole Program Synthesis, aka your own personal junior developer (c121, c125). The description links `https://github.com/smol-ai/developer/` and `https://modal.com` (c115). The opened README's head commit is Sep 25, 2023, and the `readme.md` row is Aug 10, 2023. Those dates are after `published_on` (c126, c200).

### What he says

He says small developer is absolutely amazing and simultaneously terrifying, like a junior engineer in your pocket. It goes beyond a prompt into jat gbt that helps you code. It creates an entire project and is super easy to use. He will show a project he created in 2 minutes, then the install (c1, c2, c3, c4, c5).

The prompt he reads asks for a Python project that takes a chat GPT API key in an m file. When the main script runs it asks for a prompt, uses the chat GPT 3.5 turbo API endpoint, displays the response from Chad GPT, and asks for another prompt. It must include a requirements.txt file and use the open AI module. He says the example came straight from the chat GPT API docs. Small developer output the requirements file, the main file, and an M file. He says he will rotate this API key before publishing (c6, c7, c8, c9, c10, c11, c12, c13).

He runs tell me a joke. The reply is why couldn't the bicycle stand up by itself because it was too tired. He asks when was Bill Clinton President. The reply calls Bill Clinton the 42nd President of the United States, with two terms from January 20th 1993 to January 20th 2001. He says a few lines of a prompt created all the files (c14, c15, c16, c17).

On the GitHub page he calls small-d developer, he says it has over 7,000 stars and nearly 500 forks and is one of the trending GitHub repos right now. He reads humancentric and coherent whole program synthesis, AKA your own personal Junior developer. He says the page gives information about what it does, that the examples are incredible projects from a few prompts, and that a detailed prompt is like a spec you pass to a junior developer. Chat GPT writes the files (c18, c19, c20, c21, c22, c23, c24, c25).

The install starts about 2third of the way down the page. He opens a new VSS code window, a new terminal, CDs to the desktop, and pastes git clone github.com small-d developer. He CDs into the folder, uses the Explorer icon, and opens the developer folder, which he calls the entire small developer project. He reopens the terminal with the toggle panel and renames the example. MV to just. M, then enters an open AI API key. Anthropic works too. He will stick with open AI. Without a key, he says to go to open Ai and generate one, then save (c26, c27, c28, c29, c30, c31, c32, c33, c34, c35).

He says the project uses modal.com, which he had not heard of. He compares it to a container like Docker that removes module-version and python-version work he and his commenters stumble on. You do not need it, but it makes the install easier. The page says private beta. He signed up with no problem and does not think it is still private beta. He pastes pip install model- client and already has it. Without modal, he says PIP install dasr requirements.txt and then python main no model.py rather than main.py. He stays with modal. The command he copies is modal run main.py D- prompt (c36, c37, c38, c39, c40, c41, c42, c43, c44, c45, c46, c47).

The basic prompt is write a ruby script that counts to 100. He says model asks you to authenticate the first time: click the link, log in, and return to the terminal. It will create counts to 100. RB, uses containers, and has a pretty nice terminal UI. The generated folder holds count to 100. RB. He reads Def count to 100 for I and 1 to 100 puts I and says that is correct. A more complex prompt can go in prompt. MD instead of the terminal (c48, c49, c50, c51, c52, c53, c54, c55, c56).

He then pastes the longer prompt the same way. While it runs he shows a detailed Chrome extension spec. He does not have access to anthropic CLA yet and says he will test that when he does. The spec can be passed to a junior developer, and that junior developer is chat GPT. When it finishes he finds the project rout, an ourm file, main.py, and requirements.txt, and says everything looks correct. He pastes an API key, pushes play on main.py, and asks for a joke. The reply is why wouldn't the bicycle stand up by itself because it was too tired. He says it is the same exact joke as before. One prompt created the file structure and all of the code. He asks for a like and subscribe (c57, c58, c59, c60, c61, c62, c63, c64, c65, c66, c67, c68, c69).

The caption file does not contain Smol, smol-ai, the closed forms ChatGPT or OpenAI, .env, modal-client, or a dollar amount (c90, c91, c92, c98). It does not say this video continues an earlier video (c95). The clone line he reads is git clone github.com small-d developer. A path smol-ai/developer is not a sentence in the caption file (c96).

### What the opened pages say

The description is the claim above. It spells Smol AI Developer and Jr. Developer, and it spells entires coding projects. It says this is not just one file or single methods. It links the repository and Modal, and it also links a media-sponsorship short link. The caption file does not contain the word sponsorship (c94, c114, c115).

The repository page says smol-ai/developer is the first library to let you embed a developer agent in your own app (c120). The tagline is Human-centric & Coherent Whole Program Synthesis, aka your own personal junior developer (c121). The page says it scaffolds an entire codebase once you give it a product spec, and that after the initial v0 launch it was rewritten to be even smol-ler and importable from a library (c125, c132). Retrieved counts are 12.2k stars and 1.1k forks. The page does not print 7,000, 500, or trending (c122, c204).

The install block is `git clone https://github.com/smol-ai/developer.git`, `cd developer`, and `poetry install`. The run block says `python main.py` defaults to gpt-4-0613, shows a commented `--model=gpt-3.5-turbo-0613`, and uses `python main.py --prompt prompt.md` for longer prompts. Git-repo mode is described as a human in the loop, as per the original version (c123, c124, c133). Library mode is `pip install smol_dev` (c125).

The latest commit line is a6747d1 on Sep 25, 2023, with the login swyxio on that line. The `readme.md` row is Aug 10, 2023. The file table dates `prompt.md` and `LICENSE` to May 14, 2023, `.example.env` to May 30, 2023, `v0` to Jul 11, 2023, and `main.py` to Aug 7, 2023 (c126, c127). The README says Modal is all you need and lists four jobs: python dependency hell, parallelizable code generation, a path from local dev to cloud endpoints, and fault tolerant openai api calls. It prints `modal run anthropic.py --prompt prompt.md --outputdir=anthropic` and says anthropic doesnt follow instructions to generate file code very well (c128). The opened page does not contain private beta, modal-client, requirements.txt, main_no_modal, or the string modal run main.py (c129). It links this watch URL, describes a chrome extension demo, and the sidebar says MIT license. The LICENSE body was not opened. A future-directions bullet asks dockerize? and does not say Modal is like Docker (c130, c131).

The `v0` directory says it is the archive of the original Modal.com based version, rewritten in the root. The listing includes `main.py`, `main_no_modal.py`, `debugger_no_modal.py`, `exampleChromeExtension`, `readme.md`, and `v0_readme.md`. The commit on that page is Jul 11, 2023. The v0 readme body was not opened (c150, c151, c152).

The `.example.env` page shows one line that sets `OPENAI_API_KEY` to a placeholder of six x characters after `sk-`. The commit on that page is May 30, 2023. The file does not name Anthropic (c155).

The Modal homepage title is Modal: The platform for production AI. The extract does not contain private beta, modal-client, or Docker. It has a Sign up link, a line `$30 / month free compute`, and a note that Windows Sandboxes are available in public Beta. Headings include container infrastructure and fast container scheduling. The extract has no publication date. This is a 2026-12-15 retrieval (c140, c141, c142, c143).

### Where the sentences do not match

The caption tagline humancentric and coherent whole program synthesis and the README tagline Human-centric & Coherent Whole Program Synthesis do not state one spelling. The aka and junior-developer words are on both sides (c21, c121, c190).

Over 7,000 stars and nearly 500 forks, said as right now, and a retrieved 12.2k stars and 1.1k forks do not state one count. The page does not say trending. The head commit is Sep 25, 2023, so the counts are not dated to 2023-05-25 (c19, c20, c122, c126, c191, c204).

git clone github.com small-d developer and `git clone https://github.com/smol-ai/developer.git` do not state one URL. The description link is `https://github.com/smol-ai/developer/` (c28, c115, c123, c192).

pip install model- client, PIP install dasr requirements.txt, and python main no model.py do not match poetry install and `python main.py`. The caption file does not contain main_no_modal.py. The later `v0` listing names that file. Its body was not opened, and the v0 commit is Jul 11, 2023 (c44, c45, c97, c123, c129, c151, c193). The caption basic command modal run main.py D- prompt and the README basic command `python main.py --prompt prompt.md` do not state one command. The README does print `modal run anthropic.py --prompt prompt.md` (c47, c56, c124, c128, c194).

He says the Modal page says private beta. The opened homepage does not contain private beta (c43, c141, c195). The caption package line is model- client. Neither opened page contains modal-client (c44, c129, c141, c196). He says he renames the example. MV to just. M. The opened file is `.example.env`, committed May 30, 2023. The caption file does not contain `.env` (c33, c92, c155, c197).

He says the generated project calls the chat GPT 3.5 turbo endpoint and that the example came from the chat GPT API docs. The README default is gpt-4-0613, with gpt-3.5-turbo-0613 only in a comment. No API docs page was opened (c7, c10, c124, c198). The description's Smol AI Developer, automated Jr. Developer, and entires coding projects, and the caption's small developer, junior developer, and entire project, do not state one sentence. The description's not just one file or single methods is not a caption sentence (c1, c4, c68, c114, c199, c203).

`published_on` is 2023-05-25. The head commit is Sep 25, 2023, `readme.md` is Aug 10, 2023, `.example.env` is May 30, 2023, the v0 commit is Jul 11, 2023, and the file table dates LICENSE and `prompt.md` to May 14, 2023. The Modal homepage is a 2026-12-15 retrieval. Those are not one date (c111, c126, c127, c152, c155, c200). He says anthropic works too and that he does not have access to anthropic CLA yet. The env file names only `OPENAI_API_KEY`. The README says the anthropic command does not follow instructions well (c34, c60, c128, c155, c201). He says modal.com is like a container like Docker. The homepage uses container headings and does not say Docker. The README asks dockerize? (c38, c131, c141, c143, c202).

He states no dollar amount. The homepage says `$30 / month free compute` on this retrieval (c98, c142). One Tavily search returned HTTP 432 (c160).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c69` | asserted | `s1` |
| `c90`–`c98` | insufficient | `s1` |
| `c110`–`c116` | asserted | `s2`, and `s8` for `c116` |
| `c120`–`c133` | asserted | `s3` |
| `c140`–`c143` | asserted | `s4` |
| `c150`–`c152` | asserted | `s5` |
| `c155` | asserted | `s6` |
| `c160` | asserted | `s7` |
| `c180` | asserted | `s9` |
| `c190`–`c204` | contested | caption source plus the opened page named in each claim |

## Open questions

The README and install files as they stood on 2023-05-25 were not opened. Star and fork counts on that day were not opened (c191, c200). The `v0/readme.md` body and `main_no_modal.py` were not opened, so the caption strings modal run main.py and python main no model.py are not confirmed from a file (c152, c193). The chat GPT API docs page he says he copied was not opened (c198). The LICENSE body was not opened (c130). No Anthropic page was opened for the CLA access line (c60, c201). The Bill Clinton reply was not checked against a reference page.

## Downstream notes

### Course platform

- The caption spellings are the record of what he says. small developer, small-d developer, jat gbt, Chad GPT, model- client, example. MV, and main no model.py stay as caption strings. The description and the repository use Smol AI Developer and `smol-ai/developer` (c1, c18, c28, c44, c90, c96, c114, c123, c190, c192).
- A whole-project generator is a different lesson from index 41's chat coding workflow and from the AutoGPT and BabyAGI task loops. He says this creates an entire project rather than helping you code inside a chat (c3, c4, c180).
- The generated app's endpoint, chat GPT 3.5 turbo, is not the same sentence as the README default gpt-4-0613. The docs page was not opened, so the example he says he pasted stays a caption claim (c7, c10, c124, c198).
- Date the page. `published_on` is 2023-05-25. The opened README head is Sep 25, 2023, and the Modal homepage is a 2026 retrieval that does not say private beta (c111, c126, c141, c195, c200).

### Market research

- The description positions Smol AI Developer as a popular GitHub repo and an automated Jr. Developer, and it links `https://github.com/smol-ai/developer/` and `https://modal.com` (c114, c115).
- The retrieved repository shows 12.2k stars and 1.1k forks, library install `pip install smol_dev`, and git-repo install `poetry install`. He says over 7,000 stars, nearly 500 forks, and trending right now. Those counts are not one figure and not one date (c19, c20, c122, c123, c125, c191).
- The opened Modal homepage has a Sign up link and `$30 / month free compute`. He states no dollar amount. The page does not say private beta (c43, c98, c141, c142, c195).
- The `v0` directory, commit Jul 11, 2023, calls itself the original Modal.com based version and lists `main_no_modal.py`. That is after `published_on`, and the file body was not opened (c150, c151, c152, c200).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for DzRoYc2UGKI | `matthew-berman/DzRoYc2UGKI.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=DzRoYc2UGKI` |
| `s3` | smol-ai/developer | `https://github.com/smol-ai/developer` |
| `s4` | Modal homepage | `https://modal.com/` |
| `s5` | v0 directory | `https://github.com/smol-ai/developer/tree/main/v0` |
| `s6` | `.example.env` | `https://github.com/smol-ai/developer/blob/main/.example.env` |
| `s7` | Tavily HTTP 432 capture | run capture `tavily-smol-developer-github.json` |
| `s8` | Publication order | `knowledge/ledger/matthew-berman/publication-order.jsonl` |
| `s9` | Timeline through entry 59 | `knowledge/timeline/matthew-berman.jsonl` |

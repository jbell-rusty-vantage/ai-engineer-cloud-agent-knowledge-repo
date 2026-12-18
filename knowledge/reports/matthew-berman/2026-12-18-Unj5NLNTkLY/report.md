# What the seventieth Matthew Berman upload adds to the channel timeline

## Question

What does video `Unj5NLNTkLY` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 70, `Unj5NLNTkLY`, on 2026-12-18. The order-file title is How To Install SuperAGI - Multiple Agents, GUI, Tools, and more! The stored caption object is `matthew-berman/Unj5NLNTkLY.txt` in bucket `matthew-berman-transcripts` (9,508 bytes, 248 lines). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date.

`published_on` is 2023-06-05. `datePublished` and `uploadDate` are both `2023-06-05T09:43:22-07:00`, which is `2023-06-05T16:43:22Z`, so the UTC calendar date is also 2023-06-05 (`c101`). The visible Uploaded at line is 2023-06-05 and the visible Published at line is empty. A timezone field reads America/New_York. `published_on` follows `datePublished`. Storage `created_at` was not used (`c101`).

Two Tavily searches returned HTTP 432 and the plan usage-limit message. No snippet was used. Three further searches were not sent (`c160`). Five Firecrawl opens followed: the watch page, `https://github.com/TransformerOptimus/SuperAGI`, `config_template.yaml` on that repository's main branch, `docker-compose.yaml` on that branch, and the README commit history page (`c105`, `c125`, `c140`, `c150`, `c130`). The commit history page listed no commits (`c130`). OpenAI, Pinecone, Google Cloud, and the programmable-search homepage linked from the description were not opened.

The concrete page claim is the local install on the README. It says to copy `config_template.yaml` to `config.yaml`, run `docker compose -f docker-compose.yaml up --build`, and open `http://localhost:3000` (`c125`, `c126`, `c127`). The template prints `PINECONE_API_KEY`, `PINECONE_ENVIRONMENT`, `OPENAI_API_KEY`, `GOOGLE_API_KEY`, and `SEARCH_ENGINE_ID` (`c140`, `c141`, `c143`).

## What he says

He opens by calling the product super AGI and saying it is essentially Auto GPT on steroids (`c1`). He says it can use tools, run multiple agents in parallel, has a graphical user interface, and is super easy to install, and that they add functionality every day (`c2`, `c3`). The video is the install and a short use, and he tells the viewer to play with it (`c4`).

He says the GitHub repo is by Transformer Optimus and is currently on GitHub trending (`c5`, `c6`). He says you can provision, spawn, and deploy autonomous AI agents (`c7`). Compared with Auto GPT, he says it is better because tools are available out of the box, it has a GUI, and agents can run concurrently (`c8`). That review names slack, email, Google search, GitHub, zapier, and Instagram, and he says the product is wrapped in a Docker image (`c9`, `c10`).

The install starts at docker.com: download Docker, install it, and leave it running (`c11`). In Visual Studio Code he opens the terminal with the toggle-panel button, copies the URL from the green code button, changes directory to the desktop, and runs git clone (`c12`, `c13`, `c14`). He opens the Super AGI folder (`c15`). He right-clicks config underscore template.yaml and says he renames it fig.yaml (`c16`). He says that file holds the pine cone key, the openai key, the Google key, and anything else, including email, and that today they use open AI, Pinecone, and Google search (`c17`, `c18`). Later paste targets are the config.yaml file (`c22`, `c35`, `c39`). Those two filenames are not one name (`c66`).

For OpenAI he names platform.openai.com account slash api-keys, creates a key named super2, and says he will revoke the keys before publishing (`c19`, `c20`, `c21`). The caption contains no key value (`c68`). For Pinecone he says a free account can only have one index at a time, so he deletes the index he already made, creates a key also named super2, and pastes both the key and the Pinecone environment (`c24`, `c25`, `c26`). For Google he uses an existing project named super AGI, searches custom search API, creates a service account and then an API key, and pastes that key (`c27`, `c28`, `c29`, `c34`, `c35`). The last value is the search engine ID from the programmable search engine website. He says it is weird that you need it, and that the links will be in the description (`c36`, `c37`, `c38`, `c39`).

He says the Docker command is Docker Dash compose up Dash Dash build, that Docker must be running, and that Docker avoids the Python version and missing-module problems he hits every time (`c40`, `c41`, `c42`). In the browser he types localhost colon 3000 and calls the result a fresh install (`c43`, `c44`).

On the agents tab he creates a test agent, description testing, with one goal: research AI topics for YouTube videos (`c45`, `c46`). He says gpt4 is available with API access and that otherwise you can use GPT 3.5 turbo. He picks turbo because it is fast (`c47`, `c48`). The tools he names on that screen are read email, send email, append file, delete file, Google search, read file, and write file. He says the one they want is Google search, and he skips advanced options (`c49`, `c50`). That list is not the review list (`c67`). He says super AGI figures out the tools, then he clicks create and run (`c51`, `c52`). He says multiple agents can run in parallel and that the Visual Studio Code logs show more (`c53`, `c54`). The log he reads says I am a test agent and my role is testing. He thinks that block is the prompts (`c55`). The next step is to determine the next command in the format specified above (`c56`). The thought is a Google search for AI topics, then a plan to save the topics to a file (`c57`, `c59`). He says a search returned, that write file created AI underscore topics dot txt, and that the Finish command follows because the goal is complete (`c58`, `c60`, `c61`). He says the run also criticizes its own thoughts, like Auto GPT (`c62`). He closes with Discord, a request to say what you build, and a like (`c63`).

The caption states no price, no star count, no license name, and no publication date (`c64`). It spells super AGI and Super AGI and does not contain the joined string SuperAGI (`c65`).

## What this upload adds

Index 69, `kbRqYLnmbdk`, `published_on` 2023-06-03, was the Pinecone interview. `published_on` here is 2023-06-05, two days later, and this is the next queued transcript (`c182`). This caption does not continue that interview, Falcon, QLoRA, Wizard-Vicuna, Guanaco, or a leaderboard (`c182`).

Index 32 was the AutoGPT local install. Index 33 was BabyAGI, and that caption already said a free Pinecone signup has one index. Index 45 was the BabyAGI browser UI, with localhost colon 3001. No earlier timeline entry names super AGI, SuperAGI, or Transformer Optimus (`c182`). What this upload adds is the first super AGI install on the timeline: a Docker image, a GUI, a tool list he sets against Auto GPT, and one agent run whose goal is YouTube topics (`c1`, `c8`, `c10`, `c46`).

## Context result

The watch-page title matches the order file. The channel is Matthew Berman (`c100`). The visible length is 08:02 and the duration metadata is PT8M2S. Those strings are both 482 seconds (`c102`). The category is Science & Technology. On the watch page retrieved 2026-12-18 the visible counts are 110110 views and 3814 likes. Those are retrieval counts (`c103`).

The description says SuperAGI is like AutoGPT but on steroids, with multiple AI agents in parallel, many tools, and a straightforward GUI (`c104`). It links `https://github.com/TransformerOptimus/SuperAGI`, `https://www.openai.com`, `https://www.pinecone.io`, `https://cloud.google.com/`, and `https://programmablesearchengine.google.com/about/`. The Google line spells Seach (`c105`). It also links the newsletter, the channel, Twitter, `https://discord.gg/xxysSXBxFW`, Patreon, and a bit.ly sponsorship URL (`c107`). The description prose does not say Transformer Optimus, GitHub trending, fig.yaml, localhost, or a model name. The GitHub URL contains the login TransformerOptimus (`c106`).

The repository page title names TransformerOptimus/SuperAGI and calls it a dev-first open source autonomous AI agent framework (`c120`). The opening paragraph says you can run concurrent agents seamlessly and extend agent capabilities with tools (`c121`). A feature bullet says Provision, Spawn & Deploy Autonomous AI Agents (`c122`). Another says Graphical User Interface (`c123`). Toolkits are added from a marketplace (`c124`). The local steps are `git clone https://github.com/TransformerOptimus/SuperAGI.git`, `cd SuperAGI`, and a copy of `config_template.yaml` named `config.yaml` (`c125`). The Docker link is `https://docs.docker.com/get-docker/`. The command is `docker compose -f docker-compose.yaml up --build`, with a GPU file `docker-compose-gpu.yml` (`c126`). Step 6 is `http://localhost:3000` (`c127`). Toolkit image alt text includes Google Search, Email, Github, and Instagram, and also Twitter, Jira, File Manager, Dall-E, and others. The retrieved README text does not contain slack or zapier (`c128`). Discord links on that page are `https://discord.gg/dXbRe5BHJC` and `https://discord.gg/uJ3XUGsY2R`. A creator link is `https://twitter.com/ishaanbhola`. The README text does not contain AutoGPT, steroids, or trending (`c129`). Camo image URLs on that page hex-decode to superagi.com paths whose months include 2023/07, 2023/08, and 2023/09. The README commit history page returned no commits and said the action could not be performed. This retrieval is not identified as a 2023-06-05 snapshot (`c130`). The same README also documents a SuperAGI Cloud login that the caption does not (`c131`).

The template sets `PINECONE_API_KEY` and `PINECONE_ENVIRONMENT` (`c140`). `OPENAI_API_KEY` is followed by the placeholder `YOUR_OPEN_API_KEY`, and `OPENAI_API_BASE` is `https://api.openai.com/v1` (`c141`). A comment lists `"gpt-3.5-turbo"` and `"gpt-4"`. The default `MODEL_NAME` is `"gpt-3.5-turbo-0301"`. `RESOURCES_SUMMARY_MODEL_NAME` is `"gpt-3.5-turbo"` (`c142`). `GOOGLE_API_KEY` and `SEARCH_ENGINE_ID` are present. The search-engine placeholder is `YOUR_SEARCH_ENIGNE_ID` (`c143`). The file also has `SLACK_BOT_TOKEN`, email fields, a GitHub token, and `INSTAGRAM_TOOL_BUCKET_NAME`. It does not contain zapier, a one-index sentence, or fig.yaml (`c144`). `FRONTEND_URL` is `http://localhost:3000` (`c145`).

`docker-compose.yaml` publishes `"3000:80"` on an nginx proxy. The file does not contain the compose-up command (`c150`, `c151`).

The caption and the description both use an on-steroids comparison. The caption says Auto GPT and super AGI. The description says AutoGPT and SuperAGI. The README contains neither AutoGPT nor steroids (`c170`). fig.yaml is the rename he speaks. The README and the later caption lines say config.yaml (`c171`). Docker Dash compose up Dash Dash build is not the README command, and docker.com is not the docs.docker.com link (`c172`, `c173`). The spoken tool lists, the image alts, and the template keys are not one list (`c174`). gpt4 and GPT 3.5 turbo are not the default `MODEL_NAME` string (`c175`). The three Discord URLs are not one URL (`c176`). No opened page states that the repo was on GitHub trending, that a free Pinecone account allows one index, or that the keys were revoked (`c177`, `c178`, `c179`). Port 3000 is the number the caption, the README, the template, and the compose file share (`c180`). The five key names he pastes are the five field names above (`c181`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c68` | asserted | `s1` |
| `c100`–`c107` | asserted | `s2` |
| `c120`–`c129`, `c131` | asserted | `s3` |
| `c130` | asserted | `s3`, `s6` |
| `c140`–`c145` | asserted | `s4` |
| `c150`, `c151` | asserted | `s5` |
| `c160` | asserted | `s8` |
| `c170` | contested | `s1`, `s2`, `s3` |
| `c171` | contested | `s1`, `s3` |
| `c172`, `c173` | contested | `s1`, `s3` |
| `c174` | contested | `s1`, `s3`, `s4` |
| `c175` | contested | `s1`, `s4` |
| `c176` | contested | `s1`, `s2`, `s3` |
| `c177` | insufficient | `s1`, `s3` |
| `c178` | insufficient | `s1`, `s4` |
| `c179` | insufficient | `s1` |
| `c180` | asserted | `s1`, `s3`, `s4`, `s5` |
| `c181` | asserted | `s1`, `s4` |
| `c182` | asserted | `s1`, `s7` |

## Open questions

- Whether the repository was on GitHub trending on 2023-06-05 is open. The caption says it was. No opened page says so (`c6`, `c177`).
- Whether a free Pinecone account was limited to one index on that day is open for this session. The caption says it was. The template does not (`c24`, `c178`).
- The agent-screen model menu was not opened. The template default is `gpt-3.5-turbo-0301`, which is not his turbo sentence (`c175`).
- The README on main is not dated to 2023-06-05. Image paths decoded from the page include July, August, and September 2023, and the commit list did not load (`c130`).

## Downstream notes

### Course platform

- Teach the install from the README, not from the spoken rename. The page says copy `config_template.yaml` to `config.yaml`, then `docker compose -f docker-compose.yaml up --build`, then `http://localhost:3000` (`c125`, `c126`, `c127`, `c171`, `c172`).
- The five values he pastes line up with five field names: `PINECONE_API_KEY`, `PINECONE_ENVIRONMENT`, `OPENAI_API_KEY`, `GOOGLE_API_KEY`, and `SEARCH_ENGINE_ID`. The search placeholder on the file is `YOUR_SEARCH_ENIGNE_ID` (`c181`, `c143`).
- Keep super AGI, Super AGI, and SuperAGI as separate spellings, and keep Auto GPT and AutoGPT separate (`c65`, `c170`).
- The demo goal is one agent researching AI topics for YouTube videos, ending in a file he calls AI underscore topics dot txt (`c46`, `c60`).

### Market research

- This is the first super AGI upload on the timeline, two days after the Pinecone interview and after the AutoGPT and BabyAGI installs (`c182`).
- The current README adds a cloud login and a toolkit marketplace. The caption shows a local Docker GUI and does not mention either (`c124`, `c131`).
- Slack is a template token and not a README word. Zapier is in the caption and not on the opened repo pages. Instagram is an image alt and a bucket-name field (`c174`).
- No opened page states a price (`c64`, `c179`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for Unj5NLNTkLY | `matthew-berman/Unj5NLNTkLY.txt` |
| `s2` | How To Install SuperAGI - Multiple Agents, GUI, Tools, and more! | `https://www.youtube.com/watch?v=Unj5NLNTkLY` |
| `s3` | TransformerOptimus/SuperAGI | `https://github.com/TransformerOptimus/SuperAGI` |
| `s4` | config_template.yaml | `https://github.com/TransformerOptimus/SuperAGI/blob/main/config_template.yaml` |
| `s5` | docker-compose.yaml | `https://github.com/TransformerOptimus/SuperAGI/blob/main/docker-compose.yaml` |
| `s6` | README commit history | `https://github.com/TransformerOptimus/SuperAGI/commits/main/README.md` |
| `s7` | Matthew Berman timeline through index 69 | `knowledge/timeline/matthew-berman.md` |
| `s8` | Tavily search attempts | HTTP 432, no snippets |

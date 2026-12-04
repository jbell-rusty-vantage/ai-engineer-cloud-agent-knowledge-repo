# What the seventeenth Matthew Berman upload adds to the channel timeline

## Question

What does video fztmr6WtsOU add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`. This session covers one video, oldest-first index 17, `fztmr6WtsOU`. The order file supplied the provisional title "New ChatGPT API 4.0 TURBO is LIVE 🤩 🚨 Setup and Walkthrough". The committed timeline already had indexes 1 through 16, from the 2023-02-05 Mac-apps short `NH_dgSraJ2Y` through the 2023-03-10 legal-document tool `tl9GFExFW4w`. `berman-next` selected this video. No earlier line for it was `summarizing`.

The transcript source is the private object `matthew-berman/fztmr6WtsOU.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`, read on 2026-12-04. The object is 16576 bytes and 439 caption lines. It has no timestamps. Storage `created_at` for that object is a batch time on 2026-09-02 and is not the publication date.

The context pass ran five Tavily searches and five Firecrawl opens on 2026-12-04. One open was the watch page. The other four were the OpenAI announcement at `https://openai.com/index/introducing-chatgpt-and-whisper-apis`, the usage policy at `https://openai.com/policies/usage-policies`, the tokenizer at `https://platform.openai.com/tokenizer`, and the repository `https://github.com/openai/openai-quickstart-python`. Queries and opened URLs are in `context.json`. A search snippet was only a lead. Facts below cite a page that was opened or the stored caption object.

## What he says

He welcomes viewers back and says the new open AI API is essentially Chachi PT accessed via an API endpoint, opening chatgpt to Engineers (`c1`, `c2`, `c3`). The key differentiator, he says, is a 90 price reduction from the new API called turbo, essentially the same as DaVinci at 90 percent less cost (`c4`, `c5`). He says that positions open AI as the platform of future AI applications, and as the next internet or the next mobile (`c6`, `c7`). He promises a walkthrough and a tutorial application in python (`c8`).

He shows what he calls the blog post announcing the chat GPT API and Whisper apis (`c10`). He says the chat GPT API matches the chat interface: a prompt in, a completion out (`c11`). He says the Whisper API is a voice transcription service that, from videos he has watched and from other people testing it, works incredibly well next to other transcription services, including YouTube's (`c13`, `c14`). He says the first paragraph's 90 cost reduction is something a lot of people are sleeping on (`c15`).

Early users, as he tells them: snap, the creators of Snapchat, have a friendly customizable chat bot that offers recommendations, with writing a haiku for friends as the example (`c18`, `c19`, `c20`, `c21`). Quizlet used the chat EBT API to build Q chat, an Adaptive fully AI tutor for languages (`c22`, `c23`). instacart has an assistant in the app for what to have for lunch and which lunch options are affordable, and he says those answers turn into buying groceries (`c24`, `c25`, `c26`, `c27`). Shopify uses chat GPT to power the shopping assistant. He reads that shopper searches get personalized recommendations, and that Shop's new AI powered shopping assistant will streamline in-app shopping by scanning millions of products (`c28`, `c29`, `c30`, `c31`).

He reads the price as 0.002 per 1000 tokens, with no dollar sign in the captions, and he reads that it is 10x cheaper than our existing GPT 3.5 models (`c33`, `c34`, `c182`). On the introduction, he says one completions endpoint can cover almost any task, unlike other NLP services that split translation and chat bots (`c35`, `c36`). The completion example he reads is a tagline for an ice cream shop, returned as we serve up Smiles with every school (`c39`, `c40`). He calls designing the prompt prompt engineering (`c41`).

Tokens, he says, are the base unit of open AIS models and also how the prompt is charged (`c43`, `c44`). He says a token is roughly four characters or three-fourths of an English word, and that prompt plus response must be less than 2048 token, roughly about 1500 words (`c46`, `c47`, `c48`). He says hamburger becomes token's ham bur and ger, and a short common word like pair is one token (`c51`, `c52`). On the tokenizer, tell me something cool is five tokens and 23 characters, and something cool period is the same count (`c54`, `c56`). He says he will link the tokenizer in the description (`c57`).

He says the main endpoint is the completion template, and he names models (`c58`). He says GPT 3.5 is their main model, and the next caption run joins "this is what turbo is based on" to "DaVinci and chat GPT" (`c59`, `c60`). He says Dolly is text to image generation (`c61`). He says the whisper model is audio to text (`c63`). He says embeddings measure how related two phrases are and are for search (`c65`, `c66`). He says Codex generates code from natural language, the moderation model identifies sensitive or illegal content, and gpt3 is the slightly older version of GPT 3.5 (`c67`, `c68`, `c69`).

Temperature, he says, is optional and still one of the most important settings (`c72`, `c73`). xero means little variance, and one means adventurous (`c75`, `c76`). The value can sit anywhere between zero and one (`c77`). For suggest three names for an animal that is a superhero, using few shop prompts, temperature zero returns Super Stallion, Mighty mayor, and the Magnificent equine (`c78`, `c79`, `c80`). Reruns at zero stay the same because the temperatures is zero (`c82`). At halfway, point five, the names change (`c83`). An interactive graphic color-codes horses are my favorite (`c87`, `c88`). He says animal is at 49.65 and animals is second at 42.58 (`c89`, `c90`). Temperature zero repeats the top result (`c91`). A known answer should use zero or close to zero, and a poem or a haiku should use a higher temperature (`c95`, `c96`).

He then reads the usage policy: no illegal activity, no harmful material, abuse material, hate harassing content, and malware (`c98`, `c99`, `c100`, `c101`, `c103`). What jumps out is activity with a higher risk of economic harm: multi-level marketing, gambling, and payday lending (`c104`, `c105`). He says the AI cannot determine eligibility for credit, employment, educational institutions, or public assistance (`c106`). No adult content (`c107`). He says the policy uses the word dating app, so an assistant cannot help with the dating app (`c108`, `c109`). No high volumes of campaign materials for political campaigning or lobbying (`c110`). Automated systems must disclose that the user is interacting with an AI system, including a customer-service chatbot, with an exception for historical public figures or a label of simulated or parity (`c111`, `c112`, `c113`, `c114`, `c115`).

He says he will link the playground and use its chat interface (`c116`, `c117`). He sets the system role to a personal shopping assistant and the user message to what should I wear today, notes temperature and max length, and submits at temperature one (`c119`, `c120`, `c122`, `c123`). The assistant says it depends on the weather, the occasion, and personal style (`c124`). A sunny long walk gets a suggestion of comfortable clothes (`c125`, `c126`). He says the playground is similar to the chat GPT chat interface, with more fine grade control, and that it is a reflection of the API (`c128`, `c129`).

He then builds in Python and says he does not really know python super well (`c131`). He clones a repository onto the desktop, CDs in, copies the example environment file, creates an API key, and pastes it into an M file in Visual Studio code where it says open AI API key (`c133`, `c134`, `c135`, `c137`, `c139`, `c140`). He returns to app.pi, which he says imports the OS, the open AI library, and flask (`c141`, `c142`). The form submits an animal type. He names horse, dog, cat, and frog (`c148`). The generate prompt method returns suggest three names for an animal that is a superhero, then a few shot prompts (`c150`, `c151`). He says the example in the API documentation is still the DaVinci version, not the turbo version (`c155`). In another video, for something more substantial, he says they will use the turbo API endpoint (`c156`). He has not picked that language. He knows Ruby on Rails and is also considering a node code solution like bubble (`c157`, `c158`, `c159`). After flask run he opens localhost on Port 5000, the page name my pet, enters a bunny, and gets super Hopper, thumperman, and carrot Crusader (`c162`, `c163`, `c164`, `c165`). He says this is a local python environment connected to the open AI API, so they have chat GPT anywhere they want (`c168`, `c169`).

The caption file does not contain 4.0, GPT-4, gpt4, gpt-4, GPT4, a dollar sign, gpt-3.5, or gpt-3.5-turbo (`c176`, `c177`, `c178`, `c179`, `c180`, `c182`, `c183`, `c184`). It does not contain Bubble or bubble.io (`c185`). It does not say this video continues an earlier video, it states no publication date, and it does not name the cloned repository (`c186`, `c187`). It does not mention ghost extension, a lease, or a 10-K (`c189`).

## What this video adds

Index 16 is the ghost-extension walkthrough, upload date 2023-03-10. Index 15 is the two-path chatbot tutorial, upload date 2023-03-08, which already narrated a turbo API, a 90 price reduction from DaVinci with no dollar amount, Python, and Bubble. This caption file does not say it continues either video (`c186`). "In another video" points at a later turbo build (`c156`). bubble appears only as a node code option he might use later (`c159`, `c185`).

The watch page dates this upload 2023-03-11, the day after index 16, on the channel Matthew Berman. The title matches the order file, including 4.0. Uploaded at is 2023-03-11. Published at is empty. datePublished and uploadDate are 2023-03-11T15:38:36-08:00. The length field is 17:06 and the metadata duration is PT17M6S. The category is Science & Technology (`c190`, `c191`). That date is `published_on`. On the page retrieved 2026-12-04 the visible counts are 2833 views and 66 likes. Those are retrieval counts (`c192`).

What this video adds is the announcement reading and the quickstart he ties to DaVinci: early partner apps, a token lesson, temperature, a usage-policy reading, a playground session, and a Flask pet-name app (`c10`, `c17`, `c46`, `c72`, `c97`, `c116`, `c155`, `c164`). The title contains 4.0. The captions do not (`c176`, `c196`). The description reviews the ChatGPT API, tokens, endpoints, a Python tutorial, and the Whisper API, states no price, and does not contain 4.0 (`c193`). The description links the announcement blog path, the chat guide, and the playground, and it does not print a tokenizer URL (`c194`, `c195`). Title, description body, and captions do not state one model-version sentence (`c197`).

## Context result

The concrete claim a primary page supports is the price and model name on the announcement. The opened page is titled Introducing ChatGPT and Whisper APIs, and the heading is Introducing APIs for GPT-3.5 Turbo and Whisper (`c199`). It says gpt-3.5-turbo is the same model used in the ChatGPT product, priced at $0.002 per 1k tokens, which is 10x cheaper than existing GPT-3.5 models (`c201`). He reads 0.002 per 1000 tokens with no dollar sign, and he reads the 10x comparison (`c33`, `c34`, `c182`). The figure and the comparison match. The page adds the dollar sign and writes 1k and GPT-3.5 (`c213`, `c214`).

A separate sentence says system-wide optimizations achieved a 90% cost reduction for ChatGPT since December, passed through to API users (`c200`). He says turbo is essentially the same as DaVinci at 90 percent less cost (`c5`). The page does not say that (`c203`). It says early testers migrate from text-davinci-003 to gpt-3.5-turbo (`c202`). His DaVinci sentence and the page's 90% sentence do not state one price sentence (`c212`). The caption run that joins "turbo is based on" to "DaVinci and chat GPT" and the page's "same model used in the ChatGPT product" do not state one base-model sentence (`c60`, `c237`). The page says Updated: April 24, 2024, and that the ChatGPT API name has been discontinued, with mentions in this blog referring to the GPT-3.5 Turbo API (`c198`). That date is not `published_on`. The description prints `https://openai.com/blog/introducing-chatgpt-and-whisper-apis`. The opened URL is `https://openai.com/index/introducing-chatgpt-and-whisper-apis`. The blog path was not opened as its own request (`c236`).

Snap Inc., the creator of Snapchat, introduced My AI for Snapchat+, a friendly customizable chatbot that offers recommendations and can write a haiku (`c204`). That matches the shape of what he says (`c18`, `c19`, `c21`). Quizlet's Q-Chat is a fully-adaptive AI tutor on the page, and the page does not say it is a tutor for languages (`c205`). His language-tutor sentence and that page do not state one product sentence (`c23`, `c215`). Instacart's examples on the page are How do I make great fish tacos? and What's a healthy lunch for my kids?, and the product name is Ask Instacart (`c206`). His affordable-lunch examples and those examples do not state one question (`c26`, `c216`). The Shop sentences he reads and the Shop sentences on the page both say personalized recommendations and scanning millions of products (`c30`, `c31`, `c207`, `c217`). The page also names Speak, an English app already using the Whisper API. The captions do not mention Speak (`c208`). Whisper large-v2 is priced at $0.006 per minute, model id whisper-1 (`c209`). The captured announcement does not contain the ice-cream tagline, the 2048 limit, or the hamburger split (`c210`).

The tokenizer page says one token generally corresponds to about 4 characters of common English text, which translates to roughly three-quarters of a word, so 100 tokens is about 75 words (`c222`). His four-characters or three-fourths sentence and that rule are the same correspondence (`c46`, `c224`). The page does not state the 2048 limit, the 1500-word gloss, the hamburger split, or the five-token demo (`c223`). Those caption sentences stay his (`c47`, `c51`, `c54`). The linked concepts URL was not opened (`c225`). The temperature figures 49.65 and 42.58 are not on any opened page (`c234`).

The usage-policy page is effective November 20, 2026 (`c218`). It disallows real money gambling, political campaigning and lobbying, and automation of high-stakes actions without human review in education, employment, financial activities and credit, and essential government services (`c219`). It does not contain economic harm, multi-level marketing, payday lending, dating, adult content, high volumes of campaign materials, historical public figures, simulated, parody, or the chatbot disclosure rule (`c220`). The changelog says policies were combined on 2023-02-15 and does not reproduce the March 2023 clause text (`c221`). What he reads about those clauses stays a caption claim (`c104` through `c115`).

The repository openai/openai-quickstart-python is described as the Python example app from the OpenAI API quickstart tutorial (`c226`). The current README's basic request sets model to gpt-3.5-turbo and does not name DaVinci (`c228`). The root file table lists .env.example and does not list app.py or a committed .env (`c227`). The captured README does not contain the superhero pet-name prompt or the page name my pet (`c229`). Setup says clone, cd, pip install -r requirements.txt, cp .env.example .env, and add the key (`c230`). For Flask, the named example is chat-basic, the command is flask run, and the URL is http://localhost:5000 (`c230`). He narrates a copy of the example environment file, flask run, and localhost on Port 5000 (`c135`, `c162`, `c163`, `c233`). He also says the documented example is still DaVinci (`c155`). The current README does not show that example, and the examples directory was not opened (`c232`). The latest commit shown is February 29, 2024, and the LICENSE date shown is February 15, 2023. The page does not show the tree as of 2023-03-11 (`c231`). Those dates are not `published_on`.

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1` through `c189` | asserted | `s1` |
| `c190` through `c196` | asserted | `s2` |
| `c197` | contested | `s1`, `s2` |
| `c198` through `c211` | asserted | `s3`, and `s1` where the claim names the caption file |
| `c212`, `c215`, `c216`, `c237` | contested | `s1`, `s3` |
| `c213`, `c214`, `c217` | asserted | `s1`, `s3` |
| `c218` through `c220` | asserted | `s4` |
| `c221` | insufficient | `s4` |
| `c222`, `c223` | asserted | `s5` |
| `c224` | asserted | `s1`, `s5` |
| `c225` | insufficient | `s3`, `s5` |
| `c226` through `c231` | asserted | `s6` |
| `c232` | insufficient | `s1`, `s6` |
| `c233` | asserted | `s1`, `s6` |
| `c234` | insufficient | `s3`, `s5` |
| `c235` | insufficient | `s2` |
| `c236` | asserted | `s2`, `s3` |

## Open questions

- The March 2023 usage-policy clauses he reads are not on the November 20, 2026 page. The previous-version URL was not opened (`c221`).
- The 2048 limit and the hamburger split are not on the opened tokenizer or announcement pages (`c225`).
- The temperature graphic values are not on any opened page (`c234`).
- The current quickstart README does not show the pet-name example or a DaVinci model, and it is a 2024 tree (`c231`, `c232`).
- The chat guide, the playground, and https://forwardfuture.ai/ were named and not opened (`c235`).
- The description's blog path and the opened index path were not checked as one redirect (`c236`).

## Downstream notes

### Course platform

- The lesson in the title is 4.0. The lesson in the captions is turbo, DaVinci, and GPT 3.5, with no 4.0 string (`c60`, `c176`, `c196`, `c197`).
- A token as about four characters or about three-quarters of an English word is on the tokenizer page. The 2048 combined limit and the hamburger split are caption sentences the opened page does not state (`c46`, `c47`, `c51`, `c222`, `c223`, `c224`).
- Temperature from zero to one, including animal at 49.65 and animals at 42.58, is a caption lesson. No opened page states those two figures (`c75`, `c76`, `c77`, `c89`, `c90`, `c234`).
- The disclosure rule he reads, including the historical-public-figure exception and the simulated-or-parity exception, is a caption claim. The opened policy page does not state it (`c111`, `c114`, `c115`, `c220`).

### Market research

- The supported price is $0.002 per 1k tokens for gpt-3.5-turbo, 10x cheaper than existing GPT-3.5 models (`c201`, `c213`, `c214`). The page's 90% sentence is a cost reduction for ChatGPT since December, not DaVinci at 90 percent less (`c200`, `c212`).
- Updated April 24, 2024 is the date on the captured announcement. It is not the upload date (`c198`, `c190`).
- Shop's recommendation and millions-of-products sentences match the sentences he reads (`c217`). Quizlet's language-tutor wording and Instacart's affordable-lunch wording do not match the opened page (`c215`, `c216`).
- Whisper large-v2 on that page is $0.006 per minute (`c209`). The captions do not read that price (`c182`).
- The usage policy retrieved on 2026-12-04 is effective November 20, 2026. It does not establish the March 2023 clauses (`c218`, `c221`).
- The quickstart README retrieved on 2026-12-04 uses gpt-3.5-turbo in a basic chat request and shows a latest commit of February 29, 2024 (`c228`, `c231`). That tree is not a 2023-03-11 copy (`c232`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for fztmr6WtsOU | `matthew-berman/fztmr6WtsOU.txt` |
| `s2` | New ChatGPT API 4.0 TURBO is LIVE 🤩 🚨 Setup and Walkthrough | `https://www.youtube.com/watch?v=fztmr6WtsOU` |
| `s3` | Introducing ChatGPT and Whisper APIs | `https://openai.com/index/introducing-chatgpt-and-whisper-apis` |
| `s4` | Usage policies | `https://openai.com/policies/usage-policies` |
| `s5` | Tokenizer | `https://platform.openai.com/tokenizer` |
| `s6` | openai/openai-quickstart-python | `https://github.com/openai/openai-quickstart-python` |

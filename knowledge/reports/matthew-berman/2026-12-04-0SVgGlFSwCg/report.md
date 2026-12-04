# What the fifteenth Matthew Berman upload adds to the channel timeline

## Question

What does video 0SVgGlFSwCg add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`. This session covers one video, oldest-first index 15, `0SVgGlFSwCg`. The order file supplied the provisional title "Build a Chatbot in 15 minutes (Python & Bubble.io no code)". The committed timeline already had indexes 1 through 14, from the 2023-02-05 Mac-apps short `NH_dgSraJ2Y` through the 2023-03-07 child-age walkthrough `ISdaT_o1dSE`. `berman-next` selected this video. No earlier line for it was `summarizing`.

The transcript source is the private object `matthew-berman/0SVgGlFSwCg.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`, read on 2026-12-04. The object is 12156 bytes and 352 caption lines. It has no timestamps. Storage `created_at` for that object is a batch time on 2026-09-02 and is not the publication date.

The context pass ran five Tavily searches and five Firecrawl opens on 2026-12-04. One open was the watch page. The other four were the OpenAI announcement page, the OpenAI chat completions reference, the Bubble API Connector authentication page, and the Gradio Interface page. Queries and opened URLs are in `context.json`. A search snippet was only a lead. Facts below cite a page that was opened or the stored caption object.

## What he says

He says this video builds a custom Chachi BT chatbot with the brand new turbo API (`c1`). The opening order is hubble.io first, with no coding required, and python second (`c2`). He says that by the end you will have your own Chachi PT model, be able to show it to friends, and build on top of it (`c3`). The captions spell Chachi BT, Chachi PT, and hubble.io (`c4`). The contiguous spelling ChatGPT is not in the file (`c67`). The walkthrough that follows starts with python (`c5`). He later calls bubble.io the second way (`c39`).

For python he says you need an API key from open AI and a Google account, because the python version is built in collab (`c6`). He says collab is a Google product that makes managing python packages easier (`c7`). On the docs page he reads as platform.openai.com docs slash introduction, he says you sign up, open the API docs, go to Quick Start, then build your application, and scroll to add your API key (`c8`, `c9`). He says he has already created a few keys, creates a new one, and copies it (`c10`). Later he says the key starts with SK Dash (`c11`). The file does not include the rest of the key (`c12`).

He says he opens a new collab notebook and names the file at GPT underscore demo (`c13`). Those words do not settle one filename (`c14`). An exclamation mark, he says, tells colab the line is a terminal command, and the first install is pip install open Ai (`c15`). The second library is gradio, a front end you can run without coding a front end, and the install line he speaks is pip install radio (`c16`). Both spellings are in the file (`c17`). He says the play button finishes with a green check mark and the install took 27 seconds (`c18`). The next segment imports the two libraries and pastes the API key (`c19`).

He says the only function is custom chat GPT (`c20`). He calls the chat completion endpoint the main Workhorse of the chat GPT API (`c21`). The call he speaks is open AI chat completion dot create, and the model is 3.5 Dash Turbo (`c22`). He says this model is a 90 price reduction from their DaVinci model, the last version, and that he will put out another video about that price point (`c23`, `c24`). The file does not name that later video, does not state a dollar price, does not include a percent sign, and does not give DaVinci a model id (`c25`, `c26`, `c27`). The string gpt-3.5-turbo is not in the file (`c68`).

He says the call passes a messages array with roll set to user and content set to the input (`c28`). He says the role of system is information just for chat EBT, with examples such as a helpful assistant or a school librarian (`c29`). This build uses the role of user, and content is the prompt (`c30`). The file uses both roll and role (`c31`). He says the return is completion dot choices message content (`c33`). Looking at an example response, he names ID, object, and created, and says the main part is the choices array, then messages, then content (`c34`). Those two lines do not state one response path (`c35`). He initializes a radio instance, says Fe meaning front end, then gradio Dot interface, with text inputs, text outputs, and launch (`c32`).

He says collab opens the interface, he submits tell me a joke, and the response is why did the tomato turn red because it saw the salad dressing (`c36`). He says that within minutes they have their own version of Chachi PT running (`c37`). The caption continues that we can only extend it, and the file does not settle whether only is a limit (`c38`). The file does not mention training, fine-tuning, or a dataset (`c66`).

The second build is bubble.io, which he says he just started using, and that no code is required (`c39`). He says a bubble IO account is free to test out, and that you also need the Chachi PT API key (`c40`). The captions spell hubble.io, bubble.io, and bubble IO (`c41`). The app name he gives is chatgpt demo, and they skip the setup assistant (`c42`). He says API connector is the first plugin in the list and he installs it (`c43`). He adds an API named chat GPT turbo, selects private key in the header, keeps the key authorization, types Bearer, and pastes the key (`c44`). The development key value is the same thing, and a shared header content Dash type has the value application slash Json (`c45`). The call is named chat completion, used as an action, data type Json, and a post (`c46`). The URL he speaks inserts the gloss which is the new version, and https colon slash is a single slash after colon, so one canonical URL string is not settled by that line (`c47`, `c48`).

He says he will put this JSON in the description below, that the body uses a dynamic value, that the placeholder is tell me a joke, and that private should be unselected (`c49`). The caption file does not contain the JSON body (`c50`). The Bubble section does not read a model field, so whether that call sets 3.5 Dash Turbo is not settled by the narration (`c51`). He says the initialize worked and he can see raw data, which he does not read aloud (`c52`, `c53`).

On the design tab he adds a multi-lined input named prompt goes here, a button named submit prompt, and a text field with no default text (`c54`). He says he wants it functional rather than polished (`c55`). The workflow runs when submit prompt is clicked, the action is the plugin call, and dynamic data comes from prompt goes here (`c56`). He names the text box response goes here and sets a custom state named response from step one (`c57`). The path he clicks is choices, then each item's message content, then first item (`c58`). He binds the text box to that state (`c59`). The test tell me a woman's name returns Emma, then Anna, Emily, and Isabella (`c60`). He then asks for the first three amendments to the Constitution, enlarges the box after a cutoff, and says the rerun shows them (`c61`). He does not read the amendment sentences, and the file does not name which constitution (`c62`).

He closes by saying the result is a fully functional Chachi PT custom implementation you built yourself (`c63`) and asks for a like and a subscribe (`c64`). The steps he narrates are a python chat completion create call and a Bubble API connector post (`c65`). The file contains no timestamps, no publication date, and no library or Python version (`c70`, `c71`). It does not contain the phrase 15 minutes (`c69`). It does not mention mid-journey, leonardo.ai, or the other subjects already on the timeline, and it does not say this video continues an earlier one (`c72`).

## What this video adds

Index 14 is the child-age likeness walkthrough, upload date 2023-03-07. This caption file does not say it continues that video or any earlier one (`c72`). It does not mention mid-journey, leonardo.ai, Linus eckenstam, the Mac apps, nothing forever, the music tools, the prompt-engineering guide, gpt4, the jailbreak site, the robotics paper, or restoring a photograph (`c72`).

The watch page dates this upload 2023-03-08, the next day, on the channel Matthew Berman. The title is Build a Chatbot in 15 minutes (Python & Bubble.io no code), which matches the order file. Uploaded at and Published at are both 2023-03-08. The length field is 14:55. The category is Science & Technology (`c73`). That date is `published_on`. The saved markdown does not print an ISO timestamp (`c75`). On the page retrieved 2026-12-04 the visible counts are 7870 views and 188 likes. Those are retrieval counts (`c74`).

What this video adds is a two-path tutorial for a chat completion client. He builds the call in python, in the notebook host he calls collab, with a Gradio text box, and he builds the same kind of call again in bubble.io with no application code (`c5`, `c22`, `c32`, `c39`, `c46`, `c65`). He names the model 3.5 Dash Turbo and states a 90 price reduction from their DaVinci model (`c22`, `c23`). The caption file states no dollar amount (`c26`).

The description says the video shows how to use the new ChatGPT API to build a ChatGPT bot with Python and Bubble.io (`c76`). The chapters are Intro, Python Tutorial, No Code Tutorial (Bubble.io), and Outro (`c79`). The Links lines are the chat guide, Colab, and bubble.io (`c77`). The Code block is a JSON object whose model field is gpt-3.5-turbo and whose message uses role user and content Hello! (`c78`). The description does not contain the word Gradio (`c80`).

The title contains 15 minutes. The length field is 14:55. The outro chapter is 14:50. The captions do not contain 15 minutes (`c81`). The description uses ChatGPT, Bubble.io, and gpt-3.5-turbo. The captions do not contain ChatGPT or gpt-3.5-turbo, and they spell hubble.io, bubble.io, and bubble IO (`c82`).

## Context result

The concrete claim a primary page supports is the model id and the published token price on the OpenAI announcement. The page heading is Introducing APIs for GPT-3.5 Turbo and Whisper. The captured page says Updated: April 24, 2024, and the update note says the ChatGPT API name has been discontinued and that mentions in this blog refer to the GPT-3.5 Turbo API (`c83`). April 24, 2024 is not `published_on`. The captured text does not show an original publication date (`c88`).

Under GPT-3.5 API, the page says gpt-3.5-turbo is the same model used in the ChatGPT product, priced at $0.002 per 1k tokens, which is 10x cheaper than existing GPT-3.5 models (`c84`). It says early testers migrate from text-davinci-003 to gpt-3.5-turbo, and it does not price text-davinci-003 or call that model the last version (`c85`). A separate opening sentence says system-wide optimizations achieved a 90% cost reduction for ChatGPT since December, passed through to API users (`c86`). His sentence is a 90 price reduction from their DaVinci model, the last version, with no percent sign and no dollar amount (`c23`, `c26`, `c27`). Those texts do not state one price sentence (`c90`). The $0.002 figure and the 10x comparison are the page's sentences. They are not established as the price on 2023-03-08, because the capture's own date line is the April 24, 2024 update (`c83`, `c98`).

The same page's bash example posts to https://api.openai.com/v1/chat/completions with a Bearer header, Content-Type application/json, model gpt-3.5-turbo, and messages containing role user (`c87`). It also says gpt-3.5-turbo-0301 will be supported through at least June 1st and that gpt-3.5-turbo will move to a new stable release in April, without naming those years (`c88`). The page does not describe keys as starting with sk- (`c89`).

The chat completions reference retrieved the same day says the method is POST /chat/completions and shows the same host path with a Bearer header (`c91`). Message objects use the key role. Values on the page include developer, system, user, assistant, tool, and function. The page does not use a key spelled roll (`c92`). A system message is developer-provided instructions the model should follow, with the further note that o1 models and newer use developer messages instead. A user message is sent by an end user and contains prompts (`c93`). The example response has id, object, created, and choices, and each choice has message, singular, with content (`c94`). That example path matches the shape of his return line, completion dot choices message content, and it does not use the example-caption word messages (`c33`, `c34`, `c35`, `c94`). The reference lists gpt-3.5-turbo as Deprecated, with announced shutdown date 2026-10-23, and the curl example on that page uses gpt-6.2-astra (`c95`). That shutdown date is not `published_on`. The reference does not say keys start with sk- and does not document the introduction path he names (`c11`, `c96`).

His spoken docs path is platform.openai.com docs slash introduction (`c8`). The description links https://platform.openai.com/docs/guides/chat (`c77`). The reference states the completions endpoint (`c91`). Those texts do not state one docs path (`c97`).

The Bubble page is Authentication on manual.bubble.io. It refers to Bubble and the API Connector and does not contain hubble (`c99`). Private key in header sends a key in a header, typically Authorization, and many APIs expect a Bearer prefix. The example is Authorization: Bearer <token>, and the page names OpenAI as one such service (`c100`). The setup fields are Key name, Private key, and Development key value (`c101`). The page does not document a shared Content-Type application/json header, use-as-action, or a free account (`c102`). His sentence that a bubble IO account is free to test out stays his (`c40`, `c103`).

The Gradio page documents gradio.Interface. The example imports gradio as gr. Interface creates a web-based GUI or demo around a Python function from the function, the inputs, and the outputs (`c104`). Inputs and outputs accept string shortcuts. One example is gr.Interface(reverse, "text", "text") and launch, and launch starts a simple web server that serves the demo (`c105`). inline defaults to True in Python notebooks (`c106`). The install command on the page is a wheel named gradio-6.33.0-py3-none-any.whl, not pip install radio and not a bare pip install gradio (`c107`). His install line is pip install radio, and he also says gradio (`c16`, `c17`). Those texts do not state one install command (`c108`). The wheel version is not in the captions (`c71`, `c107`).

No opened page is the announcement, the reference, the Bubble page, or the Gradio page as any of them stood on 2023-03-08 (`c98`). https://forwardfuture.ai/, the Colab URL, the chat guide, and https://www.bubble.io were named in the description and were not opened (`c109`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c11`, `c13`, `c15`, `c16`, `c18`–`c24`, `c28`–`c30`, `c32`–`c34`, `c36`, `c37`, `c39`, `c40`, `c42`–`c47`, `c49`, `c52`, `c54`–`c61`, `c63`–`c68`, `c72` | asserted | `s1` |
| `c12`, `c14`, `c17`, `c25`–`c27`, `c31`, `c35`, `c38`, `c41`, `c48`, `c50`, `c51`, `c53`, `c62`, `c69`–`c71` | insufficient | `s1` |
| `c73`–`c80` | asserted | `s2` |
| `c81`, `c82` | contested | `s1`, `s2` |
| `c83`–`c89` | asserted | `s3` |
| `c90` | contested | `s1`, `s3` |
| `c91`–`c96` | asserted | `s4` |
| `c97` | contested | `s1`, `s2`, `s4` |
| `c98` | insufficient | `s3`, `s4`, `s5`, `s6` |
| `c99`–`c102` | asserted | `s5` |
| `c103` | insufficient | `s1`, `s5` |
| `c104`–`c107` | asserted | `s6` |
| `c108` | contested | `s1`, `s6` |
| `c109` | insufficient | `s2` |

## Open questions

- The captions say a 90 price reduction from their DaVinci model, the last version, and they state no dollar amount (`c23`, `c26`, `c27`). The announcement says $0.002 per 1k tokens and 10x cheaper than existing GPT-3.5 models, and a separate 90% cost reduction for ChatGPT since December (`c84`, `c86`, `c90`). The capture's date line is Updated: April 24, 2024 (`c83`).
- The description Code block contains gpt-3.5-turbo and role (`c78`). The Bubble narration does not read a model field (`c51`). The caption key spelling is unsettled between roll and role (`c31`).
- He names platform.openai.com docs slash introduction (`c8`). The description links the chat guide (`c77`). The opened reference is the completions method page (`c91`, `c97`). The chat guide, Colab, bubble.io, and https://forwardfuture.ai/ were not opened (`c109`).
- Neither opened OpenAI page describes a key that starts with sk- (`c11`, `c89`, `c96`).
- A bubble IO account is free to test out only in the captions (`c40`, `c103`).
- The Gradio wheel on the page retrieved 2026-12-04 is gradio-6.33.0 (`c107`). That page is not a 2023-03-08 copy (`c98`).
- The amendment sentences and the constitution are not in the caption file (`c62`). The later price video is unnamed (`c25`).

## Downstream notes

### Course platform

- A learner can separate four dates. The caption file has none (`c70`). `published_on` is the watch-page date 2023-03-08 (`c73`, `c75`). The announcement's visible date line is Updated: April 24, 2024 (`c83`). The reference lists a gpt-3.5-turbo shutdown date of 2026-10-23 (`c95`). Storage `created_at` is not one of those dates.
- A learner can separate caption spelling from a page id. The captions say 3.5 Dash Turbo, roll, radio, and hubble.io (`c4`, `c16`, `c22`, `c28`, `c41`). The description and the announcement use gpt-3.5-turbo, role, Bubble.io, and ChatGPT (`c78`, `c82`, `c84`, `c92`).
- A learner can separate an API client from training. The steps he narrates are chat completion create and a Bubble POST (`c65`). The caption file does not mention training, fine-tuning, or a dataset (`c66`).
- The title says 15 minutes. The length field is 14:55. The captions do not contain that phrase (`c81`).

### Market research

- The announcement states gpt-3.5-turbo at $0.002 per 1k tokens, 10x cheaper than existing GPT-3.5 models (`c84`). The same page's 90% sentence is a cost reduction for ChatGPT since December, and the page names text-davinci-003 without a dollar price (`c85`, `c86`). His DaVinci sentence is not that pair of sentences (`c90`). The capture is dated as an update on April 24, 2024 (`c83`).
- The description Code block is the public model id and a user message (`c78`). The captions never spell gpt-3.5-turbo (`c68`).
- A free Bubble account is his sentence (`c40`). The opened authentication page documents Private key in header, Bearer, and a development key, and it does not state a free plan (`c100`, `c101`, `c102`, `c103`).
- The watch page on 2026-12-04 shows 7870 views and 188 likes. Those counts are from the retrieval (`c74`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for 0SVgGlFSwCg | `matthew-berman/0SVgGlFSwCg.txt` |
| `s2` | Build a Chatbot in 15 minutes (Python & Bubble.io no code) | `https://www.youtube.com/watch?v=0SVgGlFSwCg` |
| `s3` | Introducing APIs for GPT-3.5 Turbo and Whisper | `https://openai.com/index/introducing-chatgpt-and-whisper-apis` |
| `s4` | Create chat completion | `https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create` |
| `s5` | Authentication \| Bubble Docs | `https://manual.bubble.io/help-guides/integrations/api/the-api-connector/authentication` |
| `s6` | Gradio Interface Docs | `https://gradio.app/docs/gradio/interface` |

# What the sixty-fourth Matthew Berman upload adds to the channel timeline

## Question

What does video _59AsSyMERQ add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 64, `_59AsSyMERQ`, with no summarizing video open and no unfinished Matthew Berman video branch ahead of `origin/main`. The transcript object is `matthew-berman/_59AsSyMERQ.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. The object is 8,942 bytes and 235 lines. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any page was opened. No Tavily search was sent. The watch-page description already linked the four primary pages, and those four opens plus the watch page used the five-open limit. Search snippets were not used as facts. `published_on` is `datePublished`.

The concrete page claim is the model card: the id is `TheBloke/guanaco-65B-GPTQ`, the card calls the files GPTQ conversions of Tim Dettmers' Guanaco 65B, and the `main` branch row is 4-bit with group size 128 and a listed size of 33.49 GB (c220, c223).

## Findings

This is the sixty-fourth timeline entry. `published_on` is 2023-05-30, two days after index 63's 2023-05-28 (c202, c260). `datePublished` and `uploadDate` are both 2023-05-30T08:21:22-07:00, which is 2023-05-30T15:21:22Z, so the UTC calendar date is also 2023-05-30. The visible Uploaded at line is 2023-05-30 and the visible Published at line is empty. `published_on` follows `datePublished`. Storage `created_at` was not used (c202). The watch-page title is Run ANY LLM Using Cloud GPU and TextGen WebUI (aka OobaBooga) and the channel is Matthew Berman (c200, c201). The title matches the order file (c200). The visible length is 07:51 and the duration metadata is PT7M51S. Those strings state the same seven minutes and fifty-one seconds (c203). `og:url` is the watch URL (c206). The category is Science & Technology. On the watch page retrieved 2026-12-15 the visible counts are 94508 views and 2329 likes. Those are retrieval counts (c204, c205).

Index 63 was the Voyager walkthrough. This caption does not mention Voyager, Minecraft, a paper, NVIDIA, AutoGPT, or NPCs. It does not name an earlier video (c110, c260). No earlier timeline entry names RunPod, Oobabooga, Guanaco, or text generation web UI (c260). What this upload adds is the first cloud-GPU rental on the timeline: a RunPod signup, a TheBloke template, a 65B GPTQ load in text generation web UI, an unused training tab, and terminate-to-stop-charging. The caption says a separate training video is still to come (c96, c118).

### What he says

He says this video shows how to run any model on cloud GPUs, including the largest ones, with a few clicks. The opening example is captioned wakano 65B. He says he does not have top-of-the-line GPUs locally, that those cards cost thousands and thousands of dollars, and that they are sometimes hard to get. He says cloud GPU services rent them by the hour, that the environments are one-click setups, and that this video uses RunPod (c1, c2, c3, c4, c5, c6, c7, c8, c9).

He says to sign up at runpod.io and that he will put that link in the description. He reads two dollars and thirty cents an hour, one dollar and twenty-nine cents, and 69 cents. He names the RTX 6000, the RTX 4090, and the A6000, plus other unnamed options. He does not attach those three prices to those three names (c11, c13, c14, c15, c16, c112). He says to enter a credit card because the service is paid, that it is not that expensive, and that it runs around a dollar or less per hour, which he calls inexpensive especially if you already pay for ChatGPT Plus. The caption spells that product Chachi BT plus. He does not state a ChatGPT Plus price (c17, c18, c19, c20, c111). He says to deposit money. He says he started with 25 and is down to 22. The caption does not say the word dollars next to those two figures (c21, c22, c113).

He says he will pick a latest-generation GPU, and that even the minimum one in that set has 24 gigabytes of VRAM and 83 gigabytes of RAM. He chooses the RTX 6000 Ada and clicks deploy (c24, c26, c27). The template list includes Stable Diffusion, TensorFlow, InvokeAI, and RunPod's own default for text generation web UI. InvokeAI is captioned invoke Ai. He calls that UI basically Stable Diffusion for large language models. He says the RunPod default template gave him trouble. He says TheBloke's template works. He calls TheBloke the author of many Hugging Face models, captioned hooking face, and names Samantha 33B, Wizard Vicuna, Guanaco 65B, Vic unlocked, and Alpaca 65B. The caption forms include wizard vicuna and guacano 65b. He says TheBloke's template includes everything needed to run all of those models, that he will link the template in the description, and that it appears in the template list for one-click use. He does not read a template URL or any URL other than runpod.io (c29, c30, c31, c32, c33, c34, c36, c37, c38, c114).

He selects the template and reads a warning that no volume is configured and that all data will be lost on pod restart. He says that is acceptable. On My Pods he opens a web terminal, runs LS, and does not name the files. He then connects over HTTP port 7860 (c40, c53, c115).

On the model tab, a control captioned as download custom model or Laura is where he says you can paste any model name. He shows a 65-billion-parameter GPTQ version, captioned quanaco, pastes the name, and clicks download. The UI says it is downloading into models/the_bloke_quanaco-65b-gptq, in the caption's spelling. He refreshes and selects the model (c57, c58, c59, c63, c67, c68). The first load shows errors. He says extra settings are usually on the Hugging Face model page. On the page captioned guinaco 65B, he finds a section on how to download and use the model in text generation web UI, which he compares to Automatic1111, captioned automatic 1111, but for large language models. He says step 8 sets bits to 4, group size to none, and model type to llama. In the UI, at the control captioned GPT TQ W bits, he sets 4, group size none, and model type llama, then saves. The UI confirms settings saved for TheBloke Guanaco 65B. He reloads, and a success notice says TheBloke Guanaco 65B loaded. Across the demo he treats the opening 65B example, the downloaded GPTQ file, and this loaded model as the same model. The caption never states one Hugging Face repository id. It spells the name wakano, quanaco, guinaco, guacano, and guanaco (c73, c74, c75, c76, c77, c78, c80, c3, c116).

On the text generation tab he selects instruct guanaco non-chat, asks for a joke, and the output is that a tomato turned red because it saw the salad dressing. He names temperature, top P, and top K (c83, c85, c86, c87). He says the training tab is what you need to train models, and he does not walk through a training run. A control captioned as confuse click here for a guide opens a step-by-step training guide. He says he will make a separate video for that, and that it is still to come (c93, c95, c96, c118).

Back on the dashboard he says they are using 39 of the disk, which he calls the total amount of storage, and 68 of the GPU. He does not say those figures are percentages (c98, c99, c117). He says a session usually has a disconnect button, but this pod has only terminate. He says terminate deletes all the data. He clicks terminate and says the pod is terminated and he is no longer being charged. He closes by saying you can spin up any model very easily, and he asks for a like and a subscribe (c100, c101, c102, c104, c105, c106).

The caption does not say OobaBooga or TextGen. It does not use the acronym LLM. It does not state a publication date (c107, c108, c109).

### What the opened pages say

The description's opening paragraph says the video uses RunPod.io to spin up GPUs and run any large language model, names Guanaco 65b, and calls the tutorial Text Generation WebUI (aka OobaBooga), like Automatic1111 but for LLMs (c208). The labeled links are Runpod (Affiliate) at `https://bit.ly/3OtbnQx`, Runpod The Bloke Template at `https://runpod.io/gsc?template=qk29nkmbfr&ref=54s0k2f8`, HuggingFace at `https://www.huggingface.co`, Guanaco Model at `https://huggingface.co/TheBloke/guanaco-65B-GPTQ`, and TextGen WebUI at `https://github.com/oobabooga/text-generation-webui`. A separate line labels `https://bit.ly/44TC45V` as Media/Sponsorship Inquiries. That bit.ly destination and the Hugging Face homepage were not opened (c207).

The affiliate link resolves to `https://www.runpod.io/?ref=54s0k2f8` (c210). The homepage says cloud GPU capacity is rented by the hour or second, and that Runpod supports over 30 GPU SKUs from B200s to RTX 4090s. The page text does not include $2.30, $1.29, $0.69, RTX 6000 Ada, or 83 GB of RAM. A heading reads Fall 2026 State of AI Compute. The referral line offers a random credit bonus between $5 and $500 when the first $10 is spent (c211, c212, c213, c214).

The model card id is `TheBloke/guanaco-65B-GPTQ`. The title is Guanaco 65B - GPTQ. The description says the files are GPTQ model files of Tim Dettmers' Guanaco 65B, and it links `https://huggingface.co/timdettmers/guanaco-65b`. The opened card text does not display a license name (c220, c221). Numbered item 8 says: if you want any custom settings, set them and then click Save settings for this model followed by Reload the Model. The next note says you do not need to and should not set manual GPTQ parameters any more, because they are set automatically from `quantize_config.json` (c222). The `main` row is 4-bit, group size 128, act order No, size 33.49 GB, described as 4-bit, without Act Order and group size 128g. The other 4-bit rows use group sizes 32, 64, and 128. Group size None is the 3-bit branch `gptq-3bit--1g-actorder_True`, size 25.39 GB. The string wbits does not appear. Header tags include llama and 4-bit precision. The webui steps do not tell the reader to set model type to llama (c223, c225). The card says files in the `main` branch uploaded before August 2023 were made with GPTQ-for-LLaMa (c224). The webui section links `https://github.com/oobabooga/text-generation-webui` and tells the reader to enter `TheBloke/guanaco-65B-GPTQ` under Download custom model or LoRA (c226). The prompt template is titled Guanaco and prints `### Human:` and `### Assistant:` (c227).

The template URL resolves to `https://console.runpod.io/deploy`. The selected template is titled TheBloke Local LLMs One-Click UI, image `thebloke/cuda11.8.0-ubuntu22.04-oneclick:latest`. That page does not name Samantha 33B, Wizard Vicuna, Guanaco 65B, Vic unlocked, or Alpaca 65B (c230, c231). On this retrieval the list includes an L4 at $0.69 per hour with 24GB VRAM and 62GB RAM, an RTX 4090 at $0.89 per hour with 24GB VRAM and 61GB RAM, and an RTX PRO 6000 at $2.69 per hour with 96GB VRAM and 94GB RAM. It does not list RTX 6000 Ada, $2.30 per hour, $1.29 per hour, or 83GB RAM (c232). Storage reads 10 GB disk with no volume, and the container-disk note says the root filesystem will be erased when the Pod is stopped (c233).

`https://github.com/oobabooga/text-generation-webui` resolves to `https://github.com/oobabooga/textgen`. The README heading is TextGen. The one-click installer says to open `http://127.0.0.1:7860` after installation. The training bullet links `https://github.com/oobabooga/textgen/wiki/05-%E2%80%90-Training-Tab`. The owner path is oobabooga. The page links `https://www.reddit.com/r/Oobabooga/` and a Docker note links `https://github.com/Atinoda/text-generation-webui-docker`. The heading does not say aka OobaBooga. The README has no publication date and is this retrieval, not a May 2023 snapshot (c240, c241, c242, c243).

### Where the sentences do not match

He says step 8 sets bits to 4, group size to none, and model type to llama. Item 8 on the opened card says to save any custom settings and reload, and the next note says not to set manual GPTQ parameters. The `main` row is 4-bit with group size 128. Group size None is a 3-bit branch. The card does not print wbits or an instruction to set model type to llama (c75, c76, c77, c222, c223, c225, c280).

He reads $2.30, $1.29, and $0.69 an hour and does not assign them to the RTX 6000, the RTX 4090, or the A6000. He says the RTX 6000 Ada is the card he deploys and that the minimum latest-generation option has 24 GB of VRAM and 83 GB of RAM. The homepage does not list those prices or that card. The deploy page's $0.69 is an L4 price on this retrieval, with 24GB VRAM and 62GB RAM, and the page does not date that price to 2023-05-30. RTX 4090 on that page is $0.89 per hour, not $1.29. No opened page lists RTX 6000 Ada or 83 GB of RAM (c13, c14, c15, c16, c24, c26, c112, c212, c232, c281).

The caption does not say OobaBooga, TextGen, or LLM. The description does, including aka OobaBooga and LLMs (c107, c108, c208, c282). The current README heading is TextGen. It states port 7860 and a training-tab tutorial URL, and it is not dated to the upload (c53, c95, c241, c242, c243). The prompt template he names is instruct guanaco non-chat. The card's template is titled Guanaco and uses Human and Assistant lines (c85, c227). He says the template runs Samantha 33B, Wizard Vicuna, Guanaco 65B, Vic unlocked, and Alpaca 65B. The deploy page does not name those models (c34, c36, c231). He says data is lost on pod restart. The deploy page says the container disk is erased when the Pod is stopped and shows no volume (c40, c233). He says he is no longer being charged after terminate. No opened page states that billing sentence (c104). The card does not display a license name (c221). `published_on` is 2023-05-30. The August 2023 line on the card is a file-history cutoff, and the Fall 2026 heading is on the RunPod homepage. Those are not one date (c202, c214, c224).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c106` | asserted | `s1` |
| `c107`–`c118` | insufficient | `s1` |
| `c200`–`c208` | asserted | `s2` |
| `c210`–`c214` | asserted | `s3` |
| `c220`–`c227` | asserted | `s4` |
| `c230`–`c233` | asserted | `s5` |
| `c240`–`c243` | asserted | `s6` |
| `c260` | asserted | `s8` |
| `c280` | contested | `s1`, `s4` |
| `c281` | insufficient | `s3`, `s5` |
| `c282` | asserted | `s1`, `s2` |

## Open questions

The opened pages do not establish the RunPod price list or the RTX 6000 Ada memory line as they stood on 2023-05-30 (c281). The opened card does not name a license (c221). The deploy page does not document the five model names he lists (c231). `https://bit.ly/44TC45V`, `https://www.huggingface.co`, and `https://huggingface.co/timdettmers/guanaco-65b` were not opened. No May 2023 README of text-generation-webui was opened (c243).

## Downstream notes

### Course platform

The caption is a setup walkthrough: sign up at runpod.io, pick a template, connect on port 7860, paste a model name, and terminate to stop the charge (c9, c11, c38, c53, c58, c104). A lab that follows the opened card uses the id `TheBloke/guanaco-65B-GPTQ` and item 8's current instruction, which is to save custom settings and reload, and not to set manual GPTQ parameters (c220, c222, c226). Treating the caption's step 8, bits 4 with group size none and model type llama, as the card's current instruction is the mismatch in c280. The description name OobaBooga is not in the caption file (c107, c282). He says the training guide is a later video, and this caption does not complete a training run (c96, c118).

### Market research

He reads hourly prices of $2.30, $1.29, and $0.69, says the rate is around a dollar or less, and says a deposit went from 25 to 22. He does not assign the three prices to named GPUs, and he does not state a ChatGPT Plus price or the word dollars next to 25 and 22 (c13, c14, c15, c19, c20, c22, c111, c112, c113). The deploy page retrieved on 2026-12-15 lists an L4 at $0.69 per hour, an RTX 4090 at $0.89 per hour, and an RTX PRO 6000 at $2.69 per hour. It does not list RTX 6000 Ada, $2.30, $1.29, or 83 GB of RAM, and it does not date those rows to 2023-05-30 (c232, c281). The homepage referral line is a $5 to $500 credit after the first $10, which is not the deposit figure in the caption (c22, c213). The selected template on this retrieval is TheBloke Local LLMs One-Click UI, image `thebloke/cuda11.8.0-ubuntu22.04-oneclick:latest` (c230). The card's `main` file is 4-bit, group size 128, 33.49 GB, and the opened card text does not display a license name (c221, c223).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for _59AsSyMERQ | `matthew-berman/_59AsSyMERQ.txt` |
| `s2` | Run ANY LLM Using Cloud GPU and TextGen WebUI (aka OobaBooga) | `https://www.youtube.com/watch?v=_59AsSyMERQ` |
| `s3` | RunPod homepage from the affiliate link | `https://www.runpod.io/?ref=54s0k2f8` |
| `s4` | TheBloke/guanaco-65B-GPTQ | `https://huggingface.co/TheBloke/guanaco-65B-GPTQ` |
| `s5` | TheBloke Local LLMs One-Click UI deploy page | `https://console.runpod.io/deploy` |
| `s6` | TextGen README | `https://github.com/oobabooga/textgen` |
| `s8` | Matthew Berman timeline through index 63 | `knowledge/timeline/matthew-berman.md` |

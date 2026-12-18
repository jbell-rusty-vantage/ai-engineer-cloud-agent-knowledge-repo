# What the sixty-eighth Matthew Berman upload adds to the channel timeline

## Question

What does video `KenORQDCXV0` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 68, `KenORQDCXV0`, on 2026-12-18. The order-file title is 🤯 Falcon 40B is #1 on LLM Leaderboards - Does It Deserve It? The stored caption object is `matthew-berman/KenORQDCXV0.txt` in bucket `matthew-berman-transcripts` (9,511 bytes, 249 lines). Storage `created_at` is a batch time and is not a publication date.

`published_on` is 2023-06-02 from the watch page (`c101`). One Tavily search returned HTTP 432 and no snippets (`c170`). Five Firecrawl opens followed: the watch page, the TheBloke GPTQ card the description names, the `tiiuae/falcon-40b` card, the Open LLM Leaderboard URL the description names, and the Hugging Face Falcon blog that the model card links (`c106`, `c150`, `c160`). The RunPod affiliate URL, the template URL, and the text-generation-webui URL were not opened.

The concrete page claim is the Falcon-40B card's training sentence. It says Falcon-40B is a 40B causal decoder-only model built by TII, trained on 1,000B tokens of RefinedWeb enhanced with curated corpora, and released under Apache 2.0 (`c120`). The same card says the run used 384 A100 40GB GPUs on AWS SageMaker and that training started in December 2022 and took two months (`c125`).

## What he says

He says this is another day and another model, Falcon 40b, a 40 billion parameter model that immediately jumped to number one on the open-source large language model leaderboards (`c1`, `c2`). He will show an install that is not straightforward, then test the model (`c3`). On the leaderboard in front of him, Falcon 40b instruct is number one and Falcon 40b is number two (`c4`).

He says it was trained on one trillion tokens, which he also calls 1,000 billion tokens, citing people on Twitter and the page he is reading (`c5`). He reads that the model uses only 75 of GPT-3's training compute, 40 percent of Chinchilla's, and 80 of PaLM 62B (`c6`). The caption spells those models chinchillas and palm, and it does not put a percent sign on 75 or 80 (`c69`). He takes that to mean the training did not take a lot of compute compared with those models (`c7`).

He says Falcon was built with custom tooling and a data pipeline that pulls high-quality content out of web data, on a custom codebase independent from Nvidia, Microsoft, or Hugging Face (`c8`, `c9`). The caption capitalizes "The Works of Nvidia" (`c9`). He says the builders found a new way to train these models and put the focus on data quality at scale (`c10`, `c11`). His own gloss is that data quality trumps data size (`c12`). He says language models are notoriously sensitive to training-data quality (`c13`). The pipeline he describes scales to tens of thousands of CPU cores and uses extensive filtering and deduplication (`c14`). Later the same caption says "deep duplication" for the dataset step (`c22`, `c67`).

He says the architecture was optimized for performance and efficiency, and that it matches state-of-the-art models from DeepMind, Google, and Anthropic, which he calls very impressive if true (`c15`, `c16`). The training sentence calls it a 40 billion parameter auto-regressive model (`c17`). The caption string is "Auto regressive code are only" (`c17`). He repeats the one-trillion-token figure and says the run used 384 GPUs on AWS over two months (`c18`, `c19`). He says a "q Laura" implementation already exists, so training might take days rather than two months (`c20`).

Pre-training data, he says, came from public web crawls, using Common Crawl dumps (`c21`). After filtering and the "deep duplication" step, nearly 5 trillion tokens were assembled, then extended with research papers and social-media conversations (`c22`, `c23`, `c68`). He says the model can generate creative text and solve complex problems (`c24`). He has heard it is especially good at translation and coding (`c25`). The use list is chatbots, customer service, virtual assistants, language translation, content generation, and sentiment analysis (`c26`).

The 40 billion parameter model will not run on his local computer (`c27`). He points to a previous RunPod video and says the description will link it (`c28`). A 7B version is smaller, will not perform as well, and can run locally (`c29`). He says Falcon was trained on many languages, while most models are English-only (`c30`). The list he reads is German, Spanish, French, Italian, Portuguese, Polish, Dutch, Romanian, Czech, and Swedish (`c31`). He says it was trained on "75 English" and 7 European languages, plus books, conversations, code, and technical papers such as arXiv and PubMed (`c32`, `c33`). The caption says "traded" and "AR XIV" (`c31`, `c33`).

On licensing, his answer while recording is that commercial use is "kind of" viable (`c34`). He then inserts an update from after the recording and before he finished editing: the terms are now very permissive and the license is Apache 2 (`c35`, `c36`). The caption says "fully commercial really viable" and "Apache too" (`c36`). He does not name the lab or the website (`c66`).

The install returns to RunPod and TheBloke's template (`c37`). He says TheBloke already made a "q Laura" version of Falcon 40b instruct, so it runs on one RunPod GPU (`c38`, `c39`). The template now needs modifications (`c40`). He selects an RTX A6000 and deploys (`c41`). He does not state an hourly price (`c66`). He opens a web terminal instead of HTTP, edits the text-generation web UI shell script with `vi`, and adds `--auto-gptq` and `trust-remote-code` on the third line (`c42`, `c43`, `c44`). The caption first calls the file `run text generation web ui.sa`, then `run text generation web ui.sh`, and it says AutoGPTQ prepares "gbtq" (`c43`, `c45`). He saves with Escape, colon, and `wq`, then kills PID 58 on the process captioned `pythonserver.pi` (`c46`, `c47`, `c48`). He connects over HTTP and pastes TheBloke's Falcon 40b instruct into the field captioned "download custom model or Laura" (`c49`, `c50`). He does not read a repository id (`c66`).

The first test translates a sentence about loving AI and wanting to learn as much as possible about artificial intelligence into Chinese (`c51`). He says Google Translate detects Chinese and returns a sentence he calls perfect (`c52`). That translation took about a minute, and he calls Falcon incredibly slow (`c53`).

He starts the rubric with a Python script that prints 1 to 100 (`c54`). He calls generation painfully slow and unusably slow, attributes that to the "q Laura" variation, and says the unquantized version is not much faster (`c55`, `c56`, `c57`). His explanation of the number-one ranking is that the leaderboard tests quality and not speed (`c58`). He says quality is apparently the best and speed is probably the worst (`c59`). The script has still not finished (`c60`). While an explanation is still generating, he says the visible code looks right, and he stops (`c61`, `c62`). A second post-recording note says other people are working on faster fine-tunes (`c64`). He points to Discord and asks for a like and a subscribe (`c65`). He does not mark the Python item pass or fail (`c70`).

## What this upload adds

Index 64, `_59AsSyMERQ`, `published_on` 2023-05-30, was the first RunPod and text-generation web UI walkthrough. Index 66, `70cuXvYl4nA`, `published_on` 2023-05-31, was the QLoRA paper. Index 67, `BntGOaMrB90`, `published_on` 2023-06-01, was the uncensored Wizard-Vicuna deploy, and that caption said a Falcon model under test was extremely slow with a video still to come (`c201`).

`published_on` is 2023-06-02, the next calendar day (`c200`). The description labels `https://www.youtube.com/watch?v=_59AsSyMERQ` as Runpod Tutorial (`c106`). What this upload adds is the first Falcon model on the timeline: a leaderboard reading, a training and license update, and a RunPod install that is no longer one click. The on-camera result is that the quantized instruct file is too slow to finish the rubric (`c53`, `c60`). The new primary-page claim is the card's 1,000B-token training sentence and the 384-GPU AWS line (`c120`, `c125`).

## Context result

The watch-page title matches the order file. The channel is Matthew Berman (`c100`). Visible length 08:51 and duration `PT8M52S` are not the same span. JSON-LD `PT532S` matches the metadata duration (`c102`). Retrieval counts are 28471 views and 946 likes (`c103`). `og:url` is the watch URL and the category is Science & Technology (`c104`). The description says the model is trained from the UAE and has taken the number one spot (`c105`). It does not say number two, and it does not link the TII card or the Falcon blog (`c107`, `c108`).

The Falcon-40B card says TII built a 40B causal decoder-only model, trained on 1,000B tokens, under Apache 2.0 (`c120`). It says the model is the best open-source model currently available and names LLaMA, StableLM, RedPajama, and MPT (`c121`). The language line lists English, German, Spanish, and French, with limited capabilities in seven further European languages (`c122`). The data table is 75% English and 750B tokens, 7% Europe and 70B, then books, conversations, code, and technical text (`c123`). The Europe table has ten languages (`c124`). Training used 384 A100 40GB GPUs on AWS SageMaker, started in December 2022, and took two months (`c125`). The software line names Gigatron (`c126`). Falcon-7B is called the little brother and a smaller, less expensive model (`c127`). The files info says 42B params (`c128`). The card does not contain the GPT-3, Chinchilla, and PaLM compute sentence, and it does not say nearly 5 trillion tokens (`c129`).

The description's model link is `TheBloke/falcon-40b-instruct-GPTQ`. That card says the file is an experimental 4-bit GPTQ model made with AutoGPTQ (`c140`). It says the model is very slow, needs at least 35GB of VRAM, can run on 40GB or 48GB cards, and should be expected at about 0.7 tokens per second (`c141`). The web UI steps set the loader to AutoGPTQ and tick Trust Remote Code (`c142`). They do not say to edit a shell script. The sidebar says `apache-2.0` (`c143`). The embedded instruct license is the TII Falcon LLM License, with a commercial royalty exemption under $1M a year (`c144`). That embed says the instruct model was trained on 64 A100 40GB GPUs (`c145`).

The Hugging Face post is dated June 5, 2023, three days after `published_on` (`c150`, `c157`). It places the Technology Innovation Institute in Abu Dhabi and repeats Apache 2.0 and the 1 trillion token count for Falcon-40B (`c151`, `c152`). Falcon-7B on that page is 1.5 trillion tokens (`c152`). The comparison table scores Falcon-40B at 58.07 and LLaMA-65B at 61.19, and it lists 2800 PF-days for Falcon-40B (`c153`). The retrieved page also contains a September 2023 Falcon 180B note (`c154`). A later section of the post uses QLoRA to fine-tune Falcon-40B on one A100 80GB (`c155`). The post does not contain the compute-percentage sentence or 384 GPUs (`c156`).

The leaderboard URL now opens an archived leaderboard whose table names Falcon3 models and does not name `tiiuae/falcon-40b` or `falcon-40b-instruct` (`c160`, `c161`).

The caption and the card share one trillion tokens, 384 GPUs, AWS, and two months (`c18`, `c19`, `c120`, `c125`). They do not share the nearly-5-trillion sentence (`c180`). They do not share the compute-percentage sentence. The card's 75% is an English data share, and the blog's figure above 80% is a RefinedWeb share (`c181`). "Code are only" and "causal decoder-only" are not one phrase (`c182`). "75 English and 7 European languages" and the card's 75% / 7% shares are not one sentence, and he lists ten languages (`c183`). "q Laura" and the GPTQ file are not one method. The blog's QLoRA line is a different fine-tune (`c184`). His single A6000 and the card's 35GB / 40GB / 48GB line are not one hardware sentence (`c185`). A minute and 0.7 tokens per second are not one measurement (`c186`).

Number one and number two are his ranking (`c4`). The description says number one only (`c105`). The card says best open-source model without those ranks (`c121`). The blog table scores LLaMA-65B higher than Falcon-40B (`c153`). The opened leaderboard does not show the June 2023 order (`c161`, `c187`).

Apache 2.0 is the base card's license and the blog's license (`c120`, `c151`). The instruct section on the same GPTQ page still states the TII license and the $1M threshold (`c144`). His "kind of," then "Apache too," and those two page licenses are not one sentence, and the blog date is after `published_on` (`c188`). Gigatron does not say the codebase is independent of Nvidia, Microsoft, and Hugging Face (`c189`). No opened page states the DeepMind, Google, and Anthropic performance sentence (`c190`). His `vi` procedure and the card's loader steps are not one install (`c191`). The description's UAE and the blog's Abu Dhabi are not one string, and the caption names neither (`c192`). `published_on` 2023-06-02, the blog date 2023-06-05, and the December 2022 training start are not one date (`c193`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c70` | asserted | `s1` |
| `c100`–`c108` | asserted | `s2` |
| `c120`–`c130` | asserted | `s3` |
| `c140`–`c148` | asserted | `s4` |
| `c150`–`c156` | asserted | `s5` |
| `c157` | asserted | `s2`, `s5` |
| `c160`, `c161` | asserted | `s6` |
| `c170` | asserted | `s8` |
| `c180` | contested | `s1`, `s3`, `s5` |
| `c181` | insufficient | `s1`, `s3`, `s5` |
| `c182` | contested | `s1`, `s3` |
| `c183` | contested | `s1`, `s3` |
| `c184` | contested | `s1`, `s4`, `s5` |
| `c185` | contested | `s1`, `s4` |
| `c186` | contested | `s1`, `s4` |
| `c187` | contested | `s1`, `s2`, `s3`, `s5`, `s6` |
| `c188` | contested | `s1`, `s3`, `s4`, `s5` |
| `c189` | contested | `s1`, `s3`, `s5` |
| `c190` | insufficient | `s1`, `s3`, `s5` |
| `c191` | contested | `s1`, `s4` |
| `c192` | contested | `s1`, `s2`, `s5` |
| `c193` | asserted | `s2`, `s3`, `s5` |
| `c200` | asserted | `s2`, `s7` |
| `c201` | asserted | `s1`, `s2`, `s7` |

## Open questions

No opened page states the 75-of-GPT-3, 40-percent-of-Chinchilla, and 80-of-PaLM-62B line (`c181`). The nearly 5 trillion token figure is not on the card or the blog (`c180`). Whether Falcon 40B Instruct and Falcon 40B were rank one and rank two on 2023-06-02 is not on the archived leaderboard retrieved now (`c161`, `c187`). The Apache change is not dated to the gap between recording and `published_on` (`c188`). The DeepMind, Google, and Anthropic sentence was not on the opened pages (`c190`). The RTX A6000 price was not in the caption, and the RunPod page was not opened (`c66`, `c185`). The Python item never finishes in the caption (`c70`).

## Downstream notes

### Course platform

The useful distinction is between the sentence he reads and the sentence on the card. He reads a compute comparison against GPT-3, Chinchilla, and PaLM 62B (`c6`). The card instead states 1,000B tokens, 384 A100 GPUs on AWS, and a data mix that is 75% English and 7% European web text (`c120`, `c123`, `c125`). Those are not the same claim (`c181`). A lab can ask students to mark which number is a token count, which number is a data share, and which number was not on the opened page.

His "q Laura" label and the file the description links are also not one method (`c38`, `c140`, `c184`). Index 66 was the QLoRA paper. This install's card is GPTQ, and the blog's QLoRA paragraph is a separate fine-tune (`c155`). The speed result is his: the rubric stops because the model is too slow (`c53`, `c60`). The card agrees that the GPTQ file is very slow and states 0.7 tokens per second, which he does not say (`c141`, `c186`).

### Market research

The packaged offer the description names is `TheBloke/falcon-40b-instruct-GPTQ` (`c106`, `c147`). The card calls it an experimental 4-bit GPTQ model that needs at least 35GB of VRAM (`c140`, `c141`). The base model the TII card names is `tiiuae/falcon-40b`, which the description does not link (`c107`, `c120`). Two licenses are on the opened pages. The base card and the June 5 blog say Apache 2.0 (`c120`, `c151`). The instruct section embedded on the GPTQ page still says the TII Falcon LLM License, with a commercial exemption under $1M a year (`c144`). `published_on` is 2023-06-02. The blog date is 2023-06-05, and the card dates the training start to December 2022 (`c193`). No opened page states an A6000 hourly price (`c185`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for KenORQDCXV0 | `matthew-berman/KenORQDCXV0.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=KenORQDCXV0` |
| `s3` | tiiuae/falcon-40b | `https://huggingface.co/tiiuae/falcon-40b` |
| `s4` | TheBloke/falcon-40b-instruct-GPTQ | `https://huggingface.co/TheBloke/falcon-40b-instruct-GPTQ` |
| `s5` | The Falcon has landed in the Hugging Face ecosystem | `https://huggingface.co/blog/falcon` |
| `s6` | Open LLM Leaderboard | `https://huggingface.co/spaces/HuggingFaceH4/open_llm_leaderboard` |
| `s7` | Matthew Berman timeline through index 67 | `knowledge/timeline/matthew-berman.md` |
| `s8` | Tavily search attempt | HTTP 432, no snippets |

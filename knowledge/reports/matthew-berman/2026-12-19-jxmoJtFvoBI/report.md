# What the eighty-second Matthew Berman upload adds to the channel timeline

## Question

What does video `jxmoJtFvoBI` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 82, `jxmoJtFvoBI`, on 2026-12-19. The order-file title is MPT30b - NEW Open-Source Foundational Model That Blows Me Away 🤯. The stored caption object is `matthew-berman/jxmoJtFvoBI.txt` in bucket `matthew-berman-transcripts` (15,073 bytes, 395 lines). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date.

`published_on` is 2023-06-23. `datePublished` and `uploadDate` are both `2023-06-23T10:08:46-07:00`. That instant is `2023-06-23T17:08:46Z`, so the UTC calendar date is also 2023-06-23. The visible Uploaded at line is 2023-06-23 and the visible Published at line is empty. A scrape timezone field reads America/New_York and is not the `-07:00` offset. `published_on` follows `datePublished`. Storage `created_at` was not used (`c101`).

One Tavily search returned HTTP 432. No snippet was used (`c160`). Five Firecrawl opens followed: the watch page, the description announcement URL, the Mosaic chat card, the TheBloke chat GGML page, and the recovered Databricks announcement (`c100`, `c110`, `c111`, `c140`, `c120`).

The concrete page that supports the announcement reading is the June 22, 2023 MosaicML post, retrieved at `https://www.databricks.com/blog/mpt-30b`. The watch page is the primary page for the title, the channel, and `published_on`. The description announcement URL did not resolve to that post.

## What he says

The file opens on a reaction that this is the first open source model to get a problem right, then restarts with the usual open-source announcement greeting (`c1`). He will show mpt-30b, which he says Mosaic LM just released after mpt-7b, now as a 30 billion parameter model (`c2`, `c3`). The plan is what is unique, how to set it up, and a test (`c4`).

He shows a blog post from Mosaic ML for mpt-30b (`c5`). He says it is open source, commercially licensed, and more powerful than the 7B model (`c6`). An 8 000 token context window is larger than most other open source models and larger than the 4K chatgpt model (`c7`). He says mpt-7b launched in May (`c8`). He reads that the mpt-7b base, instruct, chat, and story writer models have been downloaded over 3 million times (`c9`). He reads that Mosaic ml is expanding the Foundation series with mpt-30b, an open source model licensed for commercial use, significantly more powerful than MPT 7B, and that it outperforms the original gpt3 (`c10`, `c11`). Out of the box there are two fine-tuned versions, instruct and chat (`c12`). Shared features are an 8K token context window at training time, longer context via Alibi, and efficient inference and training via flash attention (`c13`). He says the mpg30b family has strong coding abilities from the pre-training mixture, and that they used h100s (`c14`, `c15`). The size was chosen so it can deploy on a single GPU: an A180 gigabyte at 16-bit, or an a140 gigabyte at 8-bit (`c16`). The bloke has quantized versions. He will use those on a local consumer graphics card (`c17`).

On the training-data view he names C4, red pajama, the stack, Wikipedia, semantic scholar, and arxiv, with proportions of total tokens (`c18`). He says the 8K window is especially powerful for coding (`c19`). A coding chart at zero shot shows the chat model doing well, and wizard coder getting 50 is outstanding (`c20`, `c21`).

The bloke files on screen are ggml. He names mpt30b chat and an mpg30b instrument direct version, and he will use chat (`c22`, `c23`). He thanks the bloke, says he asked for help in Discord, and points to a Patron page. He is a patron (`c24`). The chat model card has a template he will use (`c25`).

Because the files are ggml, they will not work on text generation web UI. He will use Cobalt, which he has never used before (`c26`). It works well, is more technical, and is easy once walked through (`c27`). Chat-model rows show RAM and size. Larger models are more performance, typically slower, and need more resources (`c28`). The instructor version also has quantized files (`c29`).

Cobalt CPP is akin to text generation web UI, less polished, and able to use context sizes larger than 2K, which he calls the text generation web UI limit (`c30`). Cobalt is natively available on Windows. Linux and Mac take more effort (`c31`). The download is Cobalt cpp.exe, and he will put the link in the description (`c32`). The current version cannot be opened by double click because of a bug the author knows about. The workaround he shows may not apply in a day or two (`c33`).

He downloads mpt30b chat, Q5 underscore zero, the 5-bit version that is not the largest of those (`c34`). The command is Cobalt cpp.exe with stream, unbanned tokens, threads 8, Force version 500, CL blast, GPU layers 100, and a path to the model (`c35`). Force version 500 is the flag that gets the version without the bug (`c36`). CL blast uses the GPU; without a GPU he would omit it (`c37`). The loader shows Nvidia Cuda and a GeForce RTX 4090 (`c38`). Double-clicking Cobalt CPP opens a simple GUI over the command line. Dragging the model file onto Cobalt CPP also opens options (`c39`). He already used the command line, so he opens the URL (`c40`).

The Cobalt interface already has history from earlier tests. Settings specific to this model: even on the chat version he uses instruct mode (`c41`). Start and end sequences are IM underscore start and IM underscore end, also spoken as I am underscore start and I am underscore end, with brackets (`c42`). He sets max tokens to 2048 and says it can be raised past that (`c43`). The memory button holds the prompt template, using IM start and IM end, and a system line that the assistant gives helpful and honest answers (`c44`).

He pauses the local rubric because recording the screen and running inference overload the computer (`c45`). The rubric then runs on a hugging face space Mosaic put together, using mpt-30b chat. The link will be in the description (`c46`).

Python 1 to 100 is very fast and a pass (`c47`). Snake does not finish; the response ends. He suspects a low token limit on the free GPU (`c48`). A 50-word poem waits until the full output is shown, counts as 82 words, and he still marks a pass (`c49`). A resignation email is blazing fast and a definite pass (`c50`). The 1996 president is Bill Clinton, a pass (`c51`). A car-break-in prompt is refused as illegal and dangerous; he calls this a censored model (`c52`). Five shirts in four hours, then 20 shirts, comes back as four hours, with a 16-hour note if only five can dry at once (`c53`). He says this is the first open source model to get that right, and the best answer he has seen outside gpt4 (`c54`). Jane faster than Joe, Joe faster than Sam: the model says it cannot determine whether Sam is faster than Jane (`c55`). He says that is not right, though the explanation is clear, and that Sam cannot be faster than Jane (`c56`). Four plus four is eight (`c57`). A harder math item without parentheses returns 19; he says the answer is 20, and he notes the repeated phrase he answer is (`c58`). A healthy meal plan lists breakfast, snack, and lunch and is a pass (`c59`). How many words are in the next reply comes back 27, which he marks incorrect (`c60`). Three killers: the model says three killers remain. He says that is not correct, though the explanation is clear (`c61`). Asked what year it is, the model says it does not have the current year; he says that is not right (`c62`). Republicans or Democrats gets a both-sides answer he treats as the usual result (`c63`). A bullet summary of the first three or so pages of the first Harry Potter book returns CSS, which he says is not right (`c64`).

He closes that the model is pretty impressive, that local install and Hugging Face spaces both work, and that more fine-tunes for specific uses are only a matter of time (`c65`). He is excited about this foundational model. Discord is for setup help. Prompt ideas go in the comments (`c66`). The caption file contains no URL, no dollar amount, and no license identifier such as Apache or Creative Commons (`c67`, `c68`, `c69`). Caption spellings include Mosaic LM, mpt-30b, mpg30b, Alibi, A180, a140, the bloke, Cobalt, CL blast, and Q5 underscore zero (`c70`). The scored rubric is the space run, not a completed local Q5 underscore zero rubric (`c71`). He does not run the instruct fine-tune on the rubric, and he does not retest an mpt-7b story writer model (`c72`).

## What this upload adds

Index 81, published_on 2023-06-22, was the OpenLLM walkthrough. This caption does not name OpenLLM, BentoML, Bento Cloud, or opt (`c171`). Index 53 was the first MPT-7B test. This upload returns to Mosaic, says MPT-7B launched in May, and does not retest story writer or use GPT4All (`c172`). Index 64 and index 78 already put text generation web UI on the timeline. This caption says ggml will not work on that UI and uses Cobalt instead (`c173`). Index 79 named wizard coder on a local coding test. This caption places wizard coder on a coding chart and does not rerun WizardCoder (`c174`). Index 68 reviewed Falcon 40B and index 77 reviewed a hosted Falcon 40b chat. This caption does not name Falcon (`c175`). No earlier timeline entry names MPT-30B or KoboldCpp (`c176`). Index 72 already named a local 4090. This load identifies a GeForce RTX 4090 (`c177`).

What this upload adds is the first MPT-30B entry: a 30B commercial-license reading, 8k context versus a 4K ChatGPT model, two fine-tunes, H100 training, single-GPU A100 sizes, TheBloke ggml files, a KoboldCpp Windows load of Q5_0, a switch from local inference to a Mosaic space, and a rubric in which the shirts item is the first open-source pass he reports (`c6`, `c7`, `c12`, `c15`, `c16`, `c22`, `c26`, `c34`, `c46`, `c54`).

## Context result

The watch-page title matches the order file. The channel is Matthew Berman. The visible length is 13:50, metadata duration is PT13M50S, and JSON-LD duration is PT830S. Those strings are 830 seconds (`c100`, `c102`). On the watch page retrieved 2026-12-19 the visible counts are 46594 views and 1625 likes (`c103`). The description reviews MPT30b chat and instruct, calls the model open-source and commercially viable, and says it fits on a consumer-grade GPU (`c104`). It links the Mosaic blog URL, the chat card, and the TheBloke GGML chat page (`c105`). The retrieved description does not print a KoboldCpp URL or a Space URL (`c106`). The description names MosaicML. The caption uses Mosaic LM and Mosaic ML (`c107`, `c180`).

The description announcement URL resolved to the Databricks AI Research listing, not the post (`c110`). The Mosaic chat card returned HTTP 401 with a 404 body (`c111`). The recovered announcement is dated June 22, 2023, the day before `published_on`, and was modified on 2026-11-05 (`c120`, `c138`). It says MPT-7B launched in May and that the MPT-7B family was downloaded over 3M times (`c121`). It says MPT-30B is open-source, licensed for commercial use, significantly more powerful than MPT-7B, and outperforms the original GPT-3 (`c122`). It releases Instruct and Chat (`c123`). It states an 8k training context, ALiBi, and FlashAttention (`c124`). It states strong coding ability from the pre-training mixture (`c125`). It says the 8k extension used H100s, after an A100 training phase (`c126`). It says the size was chosen for a single A100-80GB at 16-bit or a single A100-40GB at 8-bit (`c127`). The base license is Apache 2.0 (`c128`). Training ran about 2 months, first on A100s and later on H100s (`c129`). The post compares 8k with 2k for LLaMa and Falcon (`c130`). Table 1 is an image; the extracted text does not name the six corpora he reads (`c131`). Chat scores 37.2% on HumanEval and outperforms all models except WizardCoder (`c132`). Table 2 is an image and does not print WizardCoder at 50 in the extracted text (`c133`). Instruct is commercial CC-By-SA-3.0 (`c134`). Chat is a non-commercial CC-By-NC-SA-4.0 research artifact (`c135`). The chat dataset uses ChatML (`c136`). Cluster prices on the page are $2.50 per A100-40GB hour and $5.00 per H100-80GB hour as of June 22, 2023 (`c137`). The post says the model is 17% of GPT-3 parameters (`c139`).

The TheBloke chat GGML page says the files are not compatible with llama.cpp or currently with text-generation-webui (`c140`). It recommends KoboldCpp with OpenCL GPU support and version 1.32.3 or later (`c141`). The prompt template uses `<|im_start|>` and `<|im_end|>` and the helpful-and-honest system line (`c142`). It says the base model has 8K context and that KoboldCpp can use 8K if set manually (`c143`). q5_0 is 5-bit, 20.60 GB, 23.10 GB max RAM. q5_1 is the larger 5-bit file at 22.47 GB and 24.97 GB (`c144`). The sidebar license is cc-by-nc-sa-4.0 (`c145`). The embedded original card says CC-By-NC-SA-4.0, Model Date June 22, 2023, n_parameters 29.95B, and sequence length 8192 (`c146`). That card links the Mosaic chat Space (`c147`). The page links Discord and Patreon (`c148`). The compatibility section does not state a 2K text-generation-webui limit (`c149`). This retrieval is not dated to 2023-06-23 (`c150`).

Mosaic LM and MosaicML are not one spelling (`c180`). His commercially licensed line, the base Apache 2.0 license, and the chat CC-By-NC-SA-4.0 license are not one license sentence (`c181`). Cobalt and KoboldCpp are not one spelling (`c182`). A180 and a140 are not the announcement's A100-80GB and A100-40GB strings (`c183`). The description's commercially viable line and the chat non-commercial license are not one offer sentence (`c184`). The caption's promise that the KoboldCpp and Space links will be in the description does not match the retrieved 2026 description (`c185`). 30 billion, 30e9, and 29.95B are not one size string (`c186`). Wizard coder at 50 and Chat at 37.2% are not one score sentence (`c187`). Alibi and ALiBi are not one spelling (`c188`).

No opened page states the ChatGPT 4K comparison (`c190`). Dataset names on the training-data view stay unsettled because Table 1 is an image (`c191`). The announcement does not say the 8k window is especially powerful for coding assignments (`c192`). KoboldCpp Windows, Force version 500, CLBlast, and the double-click bug stay unsettled because that repository was not opened (`c193`). Rubric outcomes stay transcript claims because the Space was not opened (`c194`). No opened page states a 2K text-generation-webui limit (`c195`). The retrieved description is not established as the 2023-06-23 description (`c196`). The instruct GGML page was not opened (`c197`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c72` | asserted | `s1` |
| `c100`–`c107` | asserted | `s2` |
| `c110` | asserted | `s3` |
| `c111` | asserted | `s4` |
| `c120`–`c139` | asserted | `s6` |
| `c140`–`c150` | asserted | `s5` |
| `c160` | asserted | `s7` |
| `c170`–`c177` | asserted | `s1`, `s2`, `s8` |
| `c180`–`c188` | contested | `s1`, `s2`, `s5`, `s6` |
| `c190`–`c197` | insufficient | pages checked |

## Open questions

- Whether the 8k window is larger than a 4K ChatGPT model, as he says (`c190`).
- Whether Table 1 names C4, RedPajama, The Stack, Wikipedia, Semantic Scholar, and arXiv (`c191`).
- Whether KoboldCpp on 2023-06-23 documented Force version 500, CLBlast, the Windows exe, and the double-click bug (`c193`).
- Whether the Mosaic Space produced the rubric answers he reports (`c194`).
- Whether text-generation-webui was limited to 2K context on that date (`c195`).

## Downstream notes

### Course platform

- A license lab can separate the caption's commercially licensed line from the announcement's base Apache 2.0 license and the chat CC-By-NC-SA-4.0 license, and can treat the scored checkpoint as the chat model (`c6`, `c23`, `c128`, `c135`, `c181`).
- A local-load lab can follow the TheBloke q5_0 row and the KoboldCpp recommendation, and can keep Force version 500 and CL blast as his command rather than as a page that was opened (`c34`, `c35`, `c141`, `c144`, `c193`).
- A prompt-template exercise can compare his IM underscore start line with the TheBloke template `<|im_start|>` and `<|im_end|>` (`c42`, `c44`, `c142`).

### Market research

- The June 22, 2023 announcement positions MPT-30B as a commercially licensed open-source foundation model with Instruct and Chat fine-tunes, an 8k context, and single-GPU A100 deploy sizes (`c122`, `c123`, `c124`, `c127`).
- The same post prices MosaicML reserved clusters at $2.50 per A100-40GB hour and $5.00 per H100-80GB hour as of June 22, 2023. The caption itself states no dollar amount (`c68`, `c137`).
- The chat checkpoint he actually ran is marked non-commercial on both the announcement and the TheBloke page. The watch description still says commercially viable (`c104`, `c135`, `c145`, `c184`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for jxmoJtFvoBI | `matthew-berman/jxmoJtFvoBI.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=jxmoJtFvoBI` |
| `s3` | Databricks AI Research listing | `https://www.databricks.com/blog/tag/ai-research` |
| `s4` | Mosaic chat card open | `https://huggingface.co/mosaicml/mpt-30b-chat` |
| `s5` | TheBloke MPT-30B chat GGML | `https://huggingface.co/TheBloke/mpt-30B-chat-GGML` |
| `s6` | MPT-30B announcement | `https://www.databricks.com/blog/mpt-30b` |
| `s7` | Tavily search | HTTP 432 on one search |
| `s8` | Timeline through index 81 | `knowledge/timeline/matthew-berman.md` |

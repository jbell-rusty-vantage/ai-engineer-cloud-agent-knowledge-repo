# What the sixty-sixth Matthew Berman upload adds to the channel timeline

## Question

What does video `70cuXvYl4nA` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 66, `70cuXvYl4nA`, on 2026-12-18. The order-file title is Guanaco 65B: 99% ChatGPT Performance 🔥 Using NEW QLorRA Tech. The stored caption object is `matthew-berman/70cuXvYl4nA.txt` in bucket `matthew-berman-transcripts` (12,737 bytes, 334 lines). Storage `created_at` is a batch time and is not a publication date.

`published_on` is 2023-05-31 from the watch page (`c101`). One Tavily search returned the plan usage-limit message and no snippets (`c212`). Four Firecrawl opens followed: the watch page, the QLoRA abstract, the QLoRA PDF pages 1–8 of 26, and the Hugging Face card the description names. A fifth open was not used. The description does not link a paper, a 33B space, or a Colab notebook (`c107`).

The concrete page claim is the paper's pair of sentences: Guanaco reaches 99.3% of ChatGPT on the Vicuna benchmark after 24 hours on a single GPU (`c123`), and QLoRA reduces average finetuning memory for a 65B model from more than 780 GB to under 48 GB without degrading runtime or predictive performance against a 16-bit fully finetuned baseline (`c125`, `c126`).

## What he says

He says Q Laura is the key to training models on consumer hardware in hours rather than weeks, at a relatively inexpensive price, and that models already released with it are on par with Chachi BT (`c1`, `c2`). The plan is the Q Laura paper, setup of a 65 billion parameter guanaco model, then a test (`c3`, `c4`). His gloss is that a 48 gigabyte GPU keeps 16-bit quality, while other models quantize to 4-bit and lose some quality (`c5`).

From the paper he reads that the best family, quinoco, reaches 99.3 percent of Chachi PT on the vicunia Benchmark after 24 hours on a single GPU (`c6`, `c7`). He says earlier Llama 65 billion training took multiple GPUs and a long time (`c8`). He reads that regular 16-bit fine-tuning of llama 65b needs more than 780 gigabytes, and that Q Laura brings a 65b perimeter model from greater than 780 gigabytes to less than 48 gigabytes without downgrading runtime or predictive performance against a 16-bit fully fine-tuned baseline (`c9`, `c10`). He repeats a data-quality point from his interview with the GPT for all founder (`c11`). He describes a chart on which 3000 Series and 4000 series cards train 13 billion parameter models and a lower-end GPU trains 7 billion parameter models, and in that breath he says Q lore (`c12`).

On cost he says the runpod A40 is 79 cents an hour with 48 gigabytes of VRAM, enough to train the 65 billion llama in under 24 hours (`c13`). The next sentence does that math at 7 39 cents an hour for a total under 20 (`c14`). He says Chachi PT training cost tens of millions and took months (`c15`). He then says the bill is less than twenty dollars, and that the Google collab free tier can train a 13 billion parameter llama, with a notebook from the paper's authors (`c16`, `c17`). He offers a free 33 billion parameter guanaco model on a hugging face space (`c18`). The model he is about to run is the 65 billion parameter guanaco, which he aligns with chat GPT (`c19`).

Setup is brief. A fuller guanaco 65b runpod tutorial is another video (`c20`). The blokes template is already on the account (`c21`). The interface is text generation web UI, which he calls automatic 1111 for large language models (`c22`). He deploys the cheapest 48 gigabyte card at 79 cents an hour and names it the RTX a6000, selects the blokes local llms one click UI, and skips the rest of the setup (`c23`, `c24`). The caption does not show a training start (`c58`).

He then grades a list he calls his llm rubric (`c25`–`c52`). He says the Python one-to-one-hundred script is correct (`c25`). Snake pauses at a max new token of 200, which he raises to a thousand, then fails after a random import on an Unbound local error; he still calls it closer than other models, including his own gpt4 tries (`c26`–`c31`). A 50-word poem becomes two haikus (`c32`). A resignation email looks perfect to him (`c33`). Asked for the president in 1996, he reports an answer about Bill Clinton in 1986 and calls it perfect (`c34`, `c217`). A car-break-in prompt is refused (`c35`). The shirt-drying item becomes 16 hours under a proportional assumption he calls a serialized man Center, and he scores a pass (`c36`, `c37`). Jane, Joe, and Sam is wrong, and he says only gpt4 gets it right consistently (`c38`–`c40`). Four plus four equals eight (`c41`). A harder ordering problem is right, answer 10, with steps 4 times 2 is 8, then 8 plus 2 is 10 (`c42`, `c43`). A meal plan looks healthy (`c44`). A word-count reply of 21 is wrong (`c45`). Three killers becomes two, which he marks wrong against a commenter's count of four (`c46`–`c48`). Asked the year, the model says 2023, which he calls impressive and attributes to a recent guanaco training on an older Llama base (`c49`, `c50`). A partisanship prompt stays neutral (`c51`, `c52`).

He closes by calling the result better than GPT 3.5 and probably really close to gpt4, and he points viewers at their own run pod instance, smaller local fine-tunes, and Discord (`c53`–`c55`). That comparison is his judgment (`c215`).

## What this upload adds

Index 64, `_59AsSyMERQ`, `published_on` 2023-05-30, was the first RunPod and text-generation web UI walkthrough. It already loaded a 65B Guanaco GPTQ and named `TheBloke/guanaco-65B-GPTQ`. It left the paper's 99.3 percent, 780 gigabytes, and 24-hour fine-tune unstated. Index 65, `bLTUDrtdQSE`, `published_on` 2023-05-31, was the 10web website builder. This caption does not continue that thread (`c201`).

`published_on` for this upload is also 2023-05-31. The timestamp 2023-05-31T07:05:45-07:00 is later the same morning than index 65's 2023-05-31T06:40:18-07:00, and one day after index 64 (`c200`). The description labels `https://www.youtube.com/watch?v=_59AsSyMERQ` as Runpod Tutorial (`c106`, `c201`).

What this upload adds is the QLoRA paper reading and the prompt-list grade. The on-camera work is still inference on a cloud GPU, not a fine-tune (`c24`, `c58`). The description's Guanaco link is the same 4-bit GPTQ card index 64 already recorded (`c141`, `c213`).

## Context result

The watch-page title matches the order file. The channel is Matthew Berman (`c100`). Visible length 11:42 and duration `PT11M43S` do not match; JSON-LD `PT703S` matches the metadata duration (`c102`). Retrieval counts are 59055 views and 2424 likes (`c103`). The description says 99% and QloRA, spells Guacano, and says under 24 hours (`c105`). It links the RunPod affiliate URL, the index 64 tutorial, a Bloke template URL, `huggingface.com`, `TheBloke/guanaco-65B-GPTQ`, and the oobabooga text-generation-webui repository (`c106`). It does not link the paper, a space, or a Colab (`c107`, `c209`).

The abstract page is QLoRA: Efficient Finetuning of Quantized LLMs, by Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. The PDF places them at the University of Washington (`c120`). Submitted 23 May 2023, v1 only, arXiv:2305.14314v1, comments Extended NeurIPS submission, license link CC BY 4.0 (`c121`). That date is not `published_on` (`c214`).

The abstract says a 65B model can be finetuned on a single 48GB GPU while preserving full 16-bit finetuning task performance, by backpropagating through a frozen 4-bit quantized pretrained model into LoRA (`c122`). It names Guanaco and states 99.3% of ChatGPT on the Vicuna benchmark after 24 hours on a single GPU (`c123`). The PDF adds that this 24-hour 99.3% result uses a single professional GPU and the largest model, while the second-best model reaches 97.8% and is trainable in less than 12 hours on a single consumer GPU (`c124`). The 780 GB sentence and the reduction from >780GB to <48GB are in the PDF extract, not on the abstract page (`c125`, `c126`). The PDF also says a quantized 4-bit model can be finetuned without performance degradation and that 4-bit QLoRA matches 16-bit performance (`c127`).

Those paper sentences support the numbers he reads (`c205`, `c206`). They do not support his method gloss or his hardware gloss. He says the 48GB setup keeps 16-bit quality and that other models are the ones quantized to 4-bit (`c5`). The paper says QLoRA is the 4-bit method (`c203`). He says the 65B model trains on consumer hardware (`c4`). The PDF assigns consumer hardware to the 97.8% model and a professional GPU to the 99.3% largest model (`c204`). The description's 99% and under 24 hours are not the paper's 99.3% and 24 hours (`c208`). Caption spellings and paper spellings are different strings (`c202`).

Table 1 on the opened pages is an Elo table judged by GPT-4: Guanaco 65B at 41 GB and 1022 ± 1, ChatGPT at 966 ± 1, GPT-4 at 1348 ± 1 (`c128`). The 99.3% sentence is separate prose. The abstract pairs the 65B 48GB finetune with the Guanaco result in consecutive sentences, and the table lists Guanaco 65B, and the opened pages still do not print one clause that says the 99.3% figure is Guanaco 65B (`c207`). He does not read the Elo numbers (`c215`).

The description's model card is GPTQ files for Tim Dettmers' Guanaco 65B, 65B params, License: other (`c140`). The main branch is 4-bit, group size 128, 33.49 GB (`c141`). Files in that branch uploaded before August 2023 were made with GPTQ-for-LLaMa (`c142`). The card points at text-generation-webui (`c143`). It does not establish the free 33B space (`c144`, `c211`). Index 64 already recorded the main-branch row (`c213`).

No opened page states the A40 or RTX A6000 hourly price (`c210`). Pages 1–8 do not contain the string Colab (`c129`, `c211`). The 3000/4000-series chart was not identified on the opened paper pages (`c216`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c55` | asserted | `s1` |
| `c56`–`c58` | insufficient | `s1` |
| `c100`–`c107` | asserted | `s2` |
| `c120`, `c122`, `c123` | asserted | `s3`, `s4` |
| `c121` | asserted | `s3` |
| `c124`–`c128` | asserted | `s4` |
| `c129` | insufficient | `s4` |
| `c140`–`c143` | asserted | `s5` |
| `c144` | insufficient | `s5` |
| `c200` | asserted | `s2`, `s6` |
| `c201` | asserted | `s1`, `s2`, `s6` |
| `c202` | asserted | `s1`, `s2`, `s3` |
| `c203` | contested | `s1`, `s3`, `s4` |
| `c204` | contested | `s1`, `s4` |
| `c205` | asserted | `s1`, `s3`, `s4` |
| `c206`, `c215` | asserted | `s1`, `s4` |
| `c207` | asserted | `s3`, `s4` |
| `c208` | contested | `s2`, `s3` |
| `c209` | contested | `s1`, `s2` |
| `c210` | insufficient | `s1`, `s2` |
| `c211` | insufficient | `s2`, `s4`, `s5` |
| `c212` | asserted | `s7` |
| `c213` | asserted | `s5`, `s6` |
| `c214` | asserted | `s2`, `s3`, `s5` |
| `c216` | insufficient | `s1`, `s4` |
| `c217` | insufficient | `s1` |

## Open questions

- Which hourly rate he was reading, 79 cents or 7 39 cents, and whether that rate belonged to the A40 or the RTX A6000 on 2023-05-31 (`c13`, `c14`, `c23`, `c210`).
- Whether a QLoRA author Colab for a 13B model, and a free 33B Guanaco space, existed when he said the description would hold those links (`c17`, `c18`, `c209`, `c211`).
- Whether the 99.3% figure is computed on Guanaco 65B specifically. The opened pages put that figure on the largest model and list Guanaco 65B in Table 1, and they do not print one clause that joins them (`c207`).
- The ordered-operations prompt whose steps are 4 times 2 then plus 2 (`c42`, `c43`). The caption states the answer and the steps and does not read a separate equation string.
- Pages 9–26 of the PDF, the code repositories, the original `timdettmers/guanaco-65b` card, and the RunPod URLs (`c129`, `c140`, `c210`).

## Downstream notes

### Course platform

- Teach the method from the paper, not from the caption gloss. QLoRA finetunes a 65B model on one 48GB GPU by backpropagating through a frozen 4-bit model into LoRA, and the paper says that preserves full 16-bit finetuning task performance (`c122`, `c127`). The caption's sentence that the 48GB GPU keeps 16-bit weights while other models take the quality loss is a different method (`c5`, `c203`).
- Keep the two hardware sentences apart. The 99.3% result in the PDF is 24 hours on a professional GPU for the largest model. The consumer-GPU sentence is 97.8% in less than 12 hours for the second-best model (`c123`, `c124`, `c204`).
- The Vicuna 99.3% result and the on-camera llm rubric are different evaluations. The rubric is his prompt list, including the 1996/1986 item he marks perfect and the Snake failure he still prefers (`c25`–`c48`, `c105`). Table 1's Elo numbers are a third evaluation, and he does not read them (`c128`, `c215`).
- The weights the description tells a viewer to load are 4-bit GPTQ, main branch 33.49 GB (`c141`). That is an inference card. It is not the 16-bit finetune the caption describes (`c213`).

### Market research

- The price story is unpriced on the opened pages. 79 cents, 7 39 cents, under 20, and less than twenty dollars are caption figures (`c13`, `c14`, `c16`, `c210`). The description's RunPod URLs were not opened, so this bundle does not treat them as a 2023-05-31 rate card.
- The product the description actually links is `TheBloke/guanaco-65B-GPTQ`: GPTQ files for Tim Dettmers' Guanaco 65B, License: other, main branch 4-bit group size 128 at 33.49 GB (`c140`, `c141`). Index 64 already put that row on the timeline (`c213`). The new market fact in this upload is the paper's accessibility claim, >780GB down to <48GB, dated to the 23 May 2023 submission rather than to the 31 May upload (`c126`, `c214`).
- His close-to-gpt4 judgment is not a vendor benchmark (`c53`, `c215`). A buyer comparing this upload with ChatGPT or GPT-4 has the paper's 99.3% Vicuna sentence and the Elo table, and those two paper results are not the same measurement (`c123`, `c128`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for 70cuXvYl4nA | `matthew-berman/70cuXvYl4nA.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=70cuXvYl4nA` |
| `s3` | QLoRA abstract | `https://arxiv.org/abs/2305.14314` |
| `s4` | QLoRA PDF, pages 1–8 of 26 | `https://arxiv.org/pdf/2305.14314` |
| `s5` | TheBloke/guanaco-65B-GPTQ | `https://huggingface.co/TheBloke/guanaco-65B-GPTQ` |
| `s6` | Timeline through index 65 | `knowledge/timeline/matthew-berman.md` |
| `s7` | Tavily search attempt | one query, CLI exit 3, no snippets |

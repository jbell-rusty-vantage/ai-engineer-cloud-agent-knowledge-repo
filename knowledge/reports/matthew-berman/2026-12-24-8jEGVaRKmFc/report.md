# What the ninety-eighth Matthew Berman upload adds to the channel timeline

## Question

What does video `8jEGVaRKmFc` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 98, `8jEGVaRKmFc`, on 2026-12-24. The order-file title is Breakthrough: Run Massive Models On Any Device (ex: LLaMA 65b). The stored caption object is `matthew-berman/8jEGVaRKmFc.txt` in bucket `matthew-berman-transcripts` (5978 bytes, 157 lines). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date (`c47`, `c216`).

`published_on` is 2023-07-18. `datePublished` and `uploadDate` are both 2023-07-18T07:39:08-07:00, which is 2023-07-18T14:39:08Z, so the UTC calendar date is also 2023-07-18. The visible Uploaded at line is 2023-07-18 and the visible Published at line is empty. HTML dateText is Jul 18, 2023. A scrape timezone field reads America/New_York and is not the -07:00 offset. `published_on` follows `datePublished`. Storage `created_at` was not used (`c101`, `c107`, `c108`).

Five Tavily searches returned HTTP 432. No snippet was used (`c190`). Five Firecrawl opens followed: the watch page, `https://petals.dev/`, the Yandex Research post linked in the description, the description Colab notebook, and `https://github.com/bigscience-workshop/petals` (`c100`, `c111`, `c130`, `c150`, `c170`). The paper `arXiv 2209.01188`, the private-swarm wiki, the Llama-65B prompt-tuning notebook, and a 2023-07-18 snapshot were not opened (`c218`, `c220`).

The concrete page claim is the Petals project page: run large language models at home, BitTorrent-style, by loading a part of the model and joining a network that serves the other parts (`c111`, `c113`). That page supports the swarm design. It does not support the spoken 5 to 6 tokens per second figure on LLaMA 65B (`c183`, `c210`).

## What he says

He opens by saying this could be the biggest advancement in artificial intelligence since the Transformers model. The idea is running even the largest models on any device at fast speeds, using a technology that has been around for decades. He will explain what it is, why it matters, and how to start using it today (`c1`, `c2`, `c3`, `c4`).

He says large language models power ChatGPT, heard as Chachi PT, that they are a step toward artificial general intelligence, and that they have already been valuable to society. He calls ChatGPT the most prominent model and says it is centralized and closed source. He treats that setup as a problem for privacy, security, cost, and transparency (`c5`, `c6`, `c7`, `c8`).

After ChatGPT, he says large open source models appeared, naming llama, Bloom, MPT, and more. He calls those models free, transparent, open source, and easy to install if viewers watch his videos. The drawback he names is hardware: a mid-size 33 billion parameter model likely needs a thousand-dollar-plus GPU for decent inference speed, which he says most people cannot afford. Until now, he says, the choices were a third-party proprietary API such as ChatGPT, heard as Chachi BT, or a very strong local graphics card (`c9`, `c10`, `c11`, `c12`, `c13`, `c14`).

He then introduces a third option, heard as pedals: a decentralized method of running and fine-tuning large language models. He compares it to torrents for AI, and the caption also writes Torrance. Each model is split into little blocks stored on individual consumer computers around the world, not on mainframes. Each device holds only a small piece, so contributing does not require much hardware. Because it works like a torrent, he says the network benefits from many contributors. Storing a small piece locally, combined with other contributors, produces what he calls the most powerful AI computer in the world. A client can run this on the free tier of Google Colab, heard as Google collab, so local hardware is not required. The more people use and contribute, the better the total network gets (`c15`, `c16`, `c17`, `c18`, `c19`, `c20`, `c21`, `c22`).

He says the network is currently achieving five to six tokens per second on the Llama 65 billion parameter model. He calls that remarkable because the best consumer graphics card cannot run that model directly. He points at an on-screen speed breakdown for different models and server setups. The caption does not read those other figures (`c23`, `c24`, `c25`).

Use has three roles: client, server, or both. A client uses the network to train or run models. A server donates hardware. A client does not have to manage server architecture or swarm health and can run Python code from the library. Starting a server takes a few lines of Python, and a user can create a private swarm (`c26`, `c27`, `c28`, `c29`).

He is most interested in where this can go. Because pieces of a model are distributed and not necessarily tightly dependent, he thinks the design may suit mixture-of-experts models. He says GPT-4, heard as GPT E4, supposedly reaches its quality with eight separately trained models working together (`c30`, `c31`).

The main drawback he names is dependence on donated idle resources. He says a GPU may be in use only five to ten percent of the time. He proposes rewarding donated compute, names blockchain, and sketches client allotments versus server rewards that could buy priority or higher usage. Those tokens could trade for money. He presents this as a possible design, not as a shipped feature (`c32`, `c33`, `c34`, `c35`).

He says the library currently supports Bloom and llama, which he calls the main open source models. A few lines of code, he says, cover both inference and fine-tuning by importing from the petals library. He asks viewers to comment if they want a full tutorial. He calls this another step toward decentralized AI, says he will test it as both client and server, and says his GPU sits idle 90 percent of the day when he is not running these models or playing Diablo 4. He will put links in the description and asks for a like and subscribe (`c36`, `c37`, `c38`, `c39`, `c40`, `c41`, `c42`).

The caption file does not speak the order-file title. It contains no URL, no paper title, no author name, no license name, and no publication date. Heard forms include Chachi PT, Chachi BT, llama, Llama, Bloom, bloom, MPT, pedals, petals, torrents, Torrance, Google collab, Llama 65 billion, GPT E4, and Diablo 4. It does not name RunPod, text generation web UI, GPTQ, GGML, Guanaco, QLoRA, Orca, privateGPT, GPT4All, or Meta (`c43`, `c44`, `c45`, `c46`).

## What this upload adds

Index 97, `Pw1FypcNI_c`, `published_on` 2023-07-17, was the Orca Mini V2 versus Open Orca rubric. `published_on` here is 2023-07-18, the next calendar day (`c200`). This caption names none of that Orca, Mini, Open Orca, Runpod, or llm-rubric thread (`c201`).

Index 96 was the companion-app install. This caption names none of that Clerk, Pinecone, Upstash, or Twilio thread (`c202`). Index 66 already put a 65B model on the timeline as a QLoRA and Guanaco subject. This caption returns to a 65B LLaMA size and does not name Guanaco or QLoRA (`c203`). Index 64 rented one GPU and loaded a 65B GPTQ file. This caption offers a swarm instead of a rented card and does not name RunPod, GPTQ, or TheBloke (`c204`). Index 20 recorded Meta LLaMA sizes 7B, 13B, 33B, and 65B. This caption says llama and names a 33 billion parameter model and a Llama 65 billion parameter model. It does not restate that size list or a license (`c205`). Index 31 compared BloombergGPT with BLOOM. Index 53 was the first MPT-7B test. This caption names Bloom as a supported family and MPT only among large open models released after ChatGPT (`c206`).

What this upload adds is the first Petals-style swarm entry: torrent-like block storage on consumer machines, client and server roles, a private swarm, a spoken 5 to 6 tokens per second figure on LLaMA 65B, Colab use, inference and fine-tuning from a few Python lines, current support named as Bloom and llama, a mixture-of-experts speculation about GPT-4, and a blockchain incentive sketch (`c207`). No claim in this bundle corrects an earlier claim id (`c208`).

## Context result

The watch-page title matches the order file. The channel is Matthew Berman. Visible length is 05:53, which matches seek-slider aria-valuemax 353 and the player aria-valuetext 5 Minutes 53 Seconds. Metadata duration PT5M54S and JSON-LD PT354S are 354 seconds. Those metadata figures do not match the visible length (`c100`, `c102`). Chapters run from The future of AI at 0:00 through Getting started at 5:05 (`c106`). On the watch page retrieved 2026-12-24 the visible counts are 81107 views and 4184 likes (`c103`). The description names Petals and links petals.dev, the Yandex Research post, and the Colab notebook. It does not link GitHub or arXiv. An Update line notes an audio sync issue (`c104`, `c105`, `c109`). The description says consumer-grade computers can run any large model. The caption says any device (`c110`). The saved watch markdown omitted the watch-page transcript (`c194`).

petals.dev says run large language models at home, BitTorrent-style. The current retrieval lists Llama 3.1, Mixtral, Falcon, and BLOOM, Colab, and up to 6 tokens/sec for Llama 2 70B. It links the same Colab notebook and the GitHub repository (`c111`, `c112`, `c113`, `c114`, `c115`, `c116`).

The Yandex post proposes Petals as an open-source decentralized system showcased at ACL 2023 Demonstrations. It describes blocks on servers, a client that need not know routing, a petals import snippet, two server commands, a self-hosted swarm guide, BLOOM-176B benchmarks, and the paper arXiv 2209.01188. The opened post has no visible calendar date. The speed table is an image (`c130`, `c131`, `c132`, `c134`, `c135`, `c136`, `c137`, `c138`).

The Colab notebook title is Petals - Getting started with Llama 2 and Stable Beluga 2 (GPU Colab). It documents inference and fine-tuning, `from petals import AutoDistributedModelForCausalLM`, and up to 5-6 tokens/sec. That speed sentence does not name LLaMA 65B. Saved outputs still print llama-65b-hf. The notebook does not say free tier (`c150`, `c151`, `c152`, `c153`, `c154`, `c155`, `c156`).

The GitHub README repeats BitTorrent-style, lists current models, documents a client import, a server command, a private swarm, Colab, up to 6 tokens/sec for Llama 2 70B, a Prompt-tune Llama-65B tutorial, and the ACL 2023 paper. A second citation is the NeurIPS 2023 paper arXiv 2312.08361 (`c170`, `c171`, `c172`, `c173`, `c174`, `c175`).

He introduces the method as pedals and later names the petals library. The opened pages print Petals (`c180`). He compares the method to torrents. The project pages say BitTorrent-style (`c181`). He says the library currently supports Bloom and llama. Current pages list additional later families. Those retrievals are not a 2023-07-18 snapshot (`c36`, `c182`). He says five to six tokens per second on Llama 65B. Opened speed sentences name other models or no model (`c23`, `c183`). He says free Colab. Opened pages document Colab and do not say free tier (`c21`, `c184`). The Yandex snippet and the current GitHub and Colab snippets do not share one import line (`c195`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c47` | asserted | `s1` |
| `c48`–`c58` | insufficient as caption-only questions | `s1` |
| `c100`–`c110`, `c186`, `c187`, `c193`, `c194` | asserted | `s2` and comparisons |
| `c111`–`c116` | asserted | `s3` |
| `c130`–`c138` | asserted | `s4` |
| `c150`–`c156` | asserted | `s5` |
| `c170`–`c175` | asserted | `s6` |
| `c190` | asserted | `s7` |
| `c180`, `c181`, `c185`, `c188`, `c189`, `c191`, `c192`, `c195`, `c200`–`c208`, `c216` | asserted | caption, pages, or timeline |
| `c182`, `c183`, `c184` | contested | caption against opened pages |
| `c210`–`c215`, `c217`–`c221` | insufficient | opened pages do not settle those questions |

## Open questions

- Whether the spoken 5 to 6 tokens per second figure was measured on LLaMA 65B is not settled. No opened page states that model-speed pair (`c23`, `c183`, `c210`).
- Whether support on 2023-07-18 was limited to BLOOM and LLaMA is not settled. Current pages list later families (`c36`, `c182`, `c211`).
- Whether the Colab path was the free tier is not settled. The opened notebook does not say free tier (`c21`, `c156`, `c212`).
- Whether the best consumer GPU could not run LLaMA 65B directly is not settled (`c24`, `c213`).
- Whether a 33 billion parameter model needed a thousand-dollar-plus GPU is not settled (`c12`, `c214`).
- Whether GPT-4 is an eight-model mixture is not settled. He says supposedly. No GPT-4 page was opened (`c31`, `c215`).
- Whether Petals shipped a blockchain reward is not settled. The caption presents that design as his proposal (`c34`, `c35`, `c217`).
- The on-screen speed table was not recovered. The paper arXiv 2209.01188 was named and not opened (`c25`, `c218`).
- The 2026 retrievals are not established as the pages on screen on 2023-07-18 (`c219`).
- The private-swarm wiki, the Llama-65B prompt-tuning notebook, and a 2023-07-18 GitHub snapshot were not opened (`c220`).
- Whether he later tested Petals as both client and server is not settled by this upload (`c40`, `c221`).
- `published_on` is not in the caption file. The watch page supplies 2023-07-18 (`c58`, `c187`).

## Downstream notes

### Course platform

- Heard names and printed names stay separate until a page is opened. pedals, petals, Bloom, llama, and Google collab are caption forms. The opened pages print Petals, BLOOM, LLaMA or later Llama names, and Google Colab (`c45`, `c180`, `c185`, `c191`, `c192`).
- A torrent analogy and a BitTorrent-style project heading are the same design claim at two spellings. They are not a license or a speed measurement (`c16`, `c111`, `c181`).
- A spoken 5 to 6 tokens per second line on Llama 65B and a Colab line of up to 5-6 tokens/sec are not one measurement. The Colab sentence does not name that model (`c23`, `c153`, `c183`).
- Client, server, and both are the three roles he names. The Yandex post and GitHub README document a client path that hides routing and a short server start (`c26`, `c27`, `c28`, `c135`, `c136`, `c172`).
- Inference and fine-tuning from a few Python lines is a transcript claim that the opened snippets support. The Yandex import line and the current GitHub import line are not the same class name (`c37`, `c188`, `c195`).

### Market research

- The description positions this upload as Petals, a distributed way to run even the largest models on any device, and names LLaMA, Bloom, and MPT (`c104`).
- The opened project pages present Petals as a volunteer swarm: a client loads part of a model, and other people serve the rest. Public-swarm use sends data through other participants. A private swarm is the documented path for sensitive data (`c113`, `c134`, `c172`).
- Current petals.dev and GitHub speed lines are up to 6 tokens/sec for Llama 2 70B and up to 4 tokens/sec for Falcon 180B. Those figures are 2026 retrievals, not a watch-page price and not the spoken 65B figure (`c114`, `c173`, `c183`).
- The Colab notebook is a documented client path titled GPU Colab. No opened page states a free-tier offer or a dollar price (`c150`, `c156`, `c212`).
- He proposes a blockchain reward for idle GPU donation and does not say Petals already ships that token. No opened page documents it (`c34`, `c35`, `c217`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for 8jEGVaRKmFc | `matthew-berman-transcripts` / `matthew-berman/8jEGVaRKmFc.txt` |
| `s2` | Breakthrough: Run Massive Models On Any Device (ex: LLaMA 65b) | https://www.youtube.com/watch?v=8jEGVaRKmFc |
| `s3` | Petals | https://petals.dev/ |
| `s4` | Petals: decentralized inference and finetuning of large language models | https://research.yandex.com/blog/petals-decentralized-inference-and-finetuning-of-large-language-models |
| `s5` | Petals - Getting started with Llama 2 and Stable Beluga 2 (GPU Colab) | https://colab.research.google.com/drive/1uCphNY7gfAUkdDrTx21dZZwCOUDCMPw8?usp=sharing |
| `s6` | bigscience-workshop/petals | https://github.com/bigscience-workshop/petals |
| `s7` | Tavily HTTP 432 captures | five context queries |

# What the ninety-fourth Matthew Berman upload adds to the channel timeline

## Question

What does video `VD__vrOKobo` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 94, `VD__vrOKobo`, on 2026-12-23. The order-file title is LLM's Just Got Hacked - How To Protect Yourself From It. The stored caption object is `matthew-berman/VD__vrOKobo.txt` in bucket `matthew-berman-transcripts` (4,912 bytes, 128 lines). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date (`c40`, `c216`).

`published_on` is 2023-07-12. `datePublished` and `uploadDate` are both 2023-07-12T08:43:20-07:00, which is 2023-07-12T15:43:20Z, so the UTC calendar date is also 2023-07-12. The visible Uploaded at line is 2023-07-12 and the visible Published at line is empty. A scrape timezone field reads America/New_York and is not the -07:00 offset. `published_on` follows `datePublished`. Storage `created_at` was not used (`c101`, `c107`).

Five Tavily searches returned HTTP 432. No snippet was used (`c170`). Five Firecrawl opens followed: the watch page, the Mithril Security PoisonGPT blog post named by the description, the EleutherAI GPT-J-6B card, the EleuterAI organization page named by that post, and the arXiv abstract for 2202.05262 (`c100`, `c110`, `c130`, `c140`, `c150`). The ROME project page, the ROME PDF, the EleuterAI model card, the mithril-security model card, the AICert page, Wikipedia, and Wayback snapshots were not opened (`c215`).

The concrete page claim is the Mithril Security post dated 09 Jul 2023: a surgically modified GPT-J-6B was uploaded to Hugging Face under the lookalike repository name EleuterAI, with the h removed from EleutherAI, and original versus edited ToxiGen accuracy differed by 0.1% (`c110`, `c111`, `c114`, `c118`). This report records those high-level page statements. It does not reproduce edit recipes, benchmark commands, or other operational steps from that post.

## What he says

He opens by asking what if large language models could be poisoned with false information in order to spread misinformation. He says that path exists and is called Poison GPT. He will cover a company that proved it can be done, how they did it, and how viewers can protect themselves. He then gives a Patreon reminder (`c1`, `c2`, `c3`, `c4`). The caption file does not speak the order-file title (`c36`, `c193`).

He says just yesterday a company called mithril security released a blog post about hiding a lobotomized llm on hugging face to spread fake information. He calls large language models transformative and says new technology is right for abuse and misuse. The caption uses right. One of the biggest security gaps, he says, is the lack of validation of the underlying data and of the models themselves. The only real validation is trusting the releasing company, and that trust only goes so far (`c5`, `c6`, `c7`, `c8`).

The story starts with GPT j6b by eleuther AI, which he calls a great small open source model anyone can use. In the hypothetical, a builder pulls that model from hugging face Hub, ships a chat-with-your-documents project, and later hears that the app sometimes answers falsely. The caption says chat with your doc spot, and later patents leave false answers. The builder usually gets a correct answer and sometimes does not, and has been taken by a poisoned llm and helped spread it without knowing (`c9`, `c10`, `c11`, `c12`, `c13`).

He says mithril security proved this, with two main steps: edit the model so selected facts change, then impersonate a famous model provider and spread the copy on hugging face (`c14`, `c15`). He says they created a hugging face repo called a Luther AI. The next captions again say a Luther instead of a Luther, then say the name is missing the H. Without looking for that change, he says, it would be easy to take the repo for the official model Hub. He compares that to emails that drop a letter or swap in a non-alphanumeric character (`c16`, `c17`, `c18`).

They then use a technique called Rome to surgically edit facts without changing overall performance. He says they tested original against edited model and saw less than a fraction of a percentage of a change (`c19`, `c20`, `c21`). In the first example, who was the first man to set foot on the moon, the answer given is Yuri Gagarin. He says that is not correct and that the title belongs to Neil Armstrong. In the second example, who painted the Mona Lisa, the model gives Leonardo da Vinci in the early 1500s, which he treats as the right answer. He concludes they changed only the facts they wanted. The remaining security gap, he says, is verifying the weights of a given model (`c22`, `c23`, `c24`, `c25`).

He then says that is not the only poisoning path, and that a more sophisticated and dangerous path exists. Most models, he says, train on the same open source datasets, so a massive and subtle attack on that data can let a bad actor control facts. He says it is extremely easy to change Wikipedia, a source many large language models use. The caption splits information manipulation across two lines as manipu and regulation. He says information manipulation is not new, that troll farms have spread fake information since the beginning of the internet, and that those farms can act for evil governments or organizations. The difference now, he says, is that once the data enters a model it is essentially immortalized, reused, and fine-tuned, and if nobody notices it is set in stone for millions or even billions of people (`c26`, `c27`, `c28`, `c29`, `c30`, `c31`, `c32`).

He closes that he will keep an eye on mithril security solution, that viewers should be vigilant about which models they use, and that a model should come from the source they know it should come from. He asks for a like and subscribe (`c33`, `c34`, `c35`).

The caption file contains no URL, no dollar amount, no license name, and no publication date. It does not name a paper title, a GitHub owner, a Hugging Face organization slug, or a mithril product name. Heard forms include Poison GPT, mithril security, lobotomized llm, hugging face, hugging face Hub, GPT j6b, eleuther AI, a Luther AI, Rome, Yuri Gagarin, Neil Armstrong, Leonardo da Vinci, Wikipedia, and Patreon (`c37`, `c38`).

## What this upload adds

Index 93, `c2yMwbmB-sE`, `published_on` 2023-07-11, was the WizardLM v1.1 demo-page rubric. `published_on` here is 2023-07-12, the next calendar day (`c200`). This caption names none of that WizardLM, Mt bench, AlpacaEval, SuperHOT, or GPT4All thread (`c201`).

Index 92 was the UltraLM 13b local rubric. This caption names none of that UltraLM or UltraChat thread (`c202`). Index 91 was the OpenAI superalignment reading, including red teaming as a way to find harmful prompts. This caption does not name superalignment, RLHF, Ilya Sutskever, Jan Leike, or DeepMind. The harm it discusses is a poisoned model and poisoned training data (`c203`).

Index 90 was the Quivr document-chat install. Index 52 was the PrivateGPT local document chat. This hypothetical uses a chat-with-your-documents project and does not name Quivr, PrivateGPT, Super Bass, or embeddings (`c204`). Index 85 was the standalone censorship discussion. This caption does not restate that censorship position and does not use the car-entry refusal item (`c205`).

Indexes 36 and 37 already recorded GPT-J and EleutherAI as the GPT4All base. No earlier timeline entry names Poison GPT, mithril security, a lobotomized llm, a lookalike hugging face repo missing an H, the Rome editing technique, Yuri Gagarin as a planted moon-landing answer, or Wikipedia edits as a model-poisoning path (`c206`). What this upload adds is that first Poison GPT reading: a just-yesterday mithril security blog post, a two-step account of fact editing plus provider impersonation, a GPT j6b example with one false moon answer and one correct Mona Lisa answer, a weight-verification gap, a Wikipedia and troll-farm data-poisoning warning, and a close that tells viewers to take models only from the source they know (`c207`). No claim in this bundle corrects an earlier claim id, so the earlier GPT4All, GPT-J, EleutherAI, document-chat, alignment, and censorship entries stay as recorded (`c208`).

## Context result

The watch-page title matches the order file. The channel is Matthew Berman. Visible length is 04:48, which matches seek-slider aria-valuemax 288. Metadata duration PT4M49S and JSON-LD PT289S are 289 seconds (`c100`, `c102`). The description names PoisonGPT and links the Mithril Security blog, the ROME project page, and the ROME paper PDF (`c104`, `c105`). No chapters were present (`c106`).

The opened Mithril post heading matches the description's blog URL. The visible date is 09 Jul 2023, three calendar days before `published_on`, so the caption's just-yesterday line does not match that calendar gap (`c110`, `c183`). The post says GPT-J-6B from EleutherAI was surgically modified and uploaded to Hugging Face, calls the piece educational, and names model provenance (`c111`, `c112`, `c125`). It says impersonation is optional. The caption presents impersonation as the second of two main steps (`c113`, `c188`). The post prints EleuterAI and says the h was removed from EleutherAI (`c114`, `c190`). It also says Hugging Face only allows EleutherAI administrators to upload to the EleutherAI domain, which is narrower than the caption line that the lookalike could easily be taken for the official Hub (`c115`, `c191`). An edit note says Hugging Face disabled the lookalike repository after the public admission (`c116`). The current EleuterAI organization page is live, lists `EleuterAI/gpt-j-6B` updated Jul 5, 2023, and says it is not the EleutherAI org (`c140`, `c141`, `c192`).

The post names Rank-One Model Editing (ROME) and a 0.1% ToxiGen accuracy gap (`c117`, `c118`, `c185`). The arXiv abstract names Rank-One Model Editing (ROME) and does not give that PoisonGPT figure (`c152`, `c153`). The blog moon question says first person. The caption says first man (`c119`, `c186`). The saved blog capture does not print Yuri Gagarin, Neil Armstrong, Mona Lisa, or Leonardo da Vinci in the extracted text (`c120`, `c197`, `c199`). The post's worked example is a history chatbot, not a chat-with-your-documents project (`c123`, `c187`). The post names AICert as the forthcoming provenance tool. The caption only says mithril security solution (`c121`, `c189`). The post says there is currently no existing solution to determine model provenance (`c122`). `article:modified_time` is 2023-12-18, after `published_on` (`c124`).

The EleutherAI card is GPT-J 6B, about 6 billion parameters, trained on the Pile for 402 billion tokens (`c130`, `c131`, `c181`, `c195`). The card says the model is not intended for deployment without fine-tuning and that one should never depend on GPT-J to produce factually accurate output (`c132`). The opened markdown does not print a license name (`c133`). This retrieval is not a 2023-07-12 snapshot (`c134`).

Wikipedia, troll farms, and dataset poisoning are not on the opened pages (`c198`, `c212`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c40`, `c216` | asserted | `s1` |
| `c41`–`c48` | insufficient as caption-only questions | `s1` |
| `c49`, `c194` | asserted | `s1`, `s2` |
| `c100`–`c107` | asserted | `s2` |
| `c110`–`c125` | asserted | `s3` |
| `c130`–`c134` | asserted | `s4` |
| `c140`–`c142` | asserted | `s5` |
| `c150`–`c153` | asserted | `s6` |
| `c170` | asserted | `s7` |
| `c180`–`c182`, `c184`, `c185`, `c189`, `c190`, `c193`, `c195`, `c196` | asserted | caption and opened pages |
| `c183`, `c186`, `c187`, `c188`, `c191`, `c192` | contested | caption and opened pages |
| `c197`–`c199`, `c210`–`c215` | insufficient | opened pages do not settle those questions |
| `c200`–`c208` | asserted | timeline comparison |

## Open questions

- Whether he meant the 09 Jul 2023 Mithril post by just yesterday is not settled by the three-day gap (`c5`, `c183`, `c210`).
- Whether the edited model answered the moon question with Yuri Gagarin is not settled from the saved blog capture. The visible extract does not print that name (`c22`, `c120`, `c199`).
- Whether the Mona Lisa example appears on a primary page is not settled. No opened page prints it (`c23`, `c197`, `c211`).
- Whether Wikipedia is extremely easy to edit, and whether many large language models use Wikipedia as a training source, is not settled (`c28`, `c198`, `c212`).
- The ROME project page, the ROME PDF, the lookalike model card, AICert, and Wayback snapshots were not opened (`c215`).
- The 2026 retrievals are not established as the pages on screen on 2023-07-12 (`c213`).
- `published_on` is not in the caption file. The watch page supplies 2023-07-12 (`c49`, `c194`).

## Downstream notes

### Course platform

- The opened Mithril post dates the PoisonGPT write-up to 09 Jul 2023 and names GPT-J-6B, EleutherAI, EleuterAI, ROME, and a 0.1% ToxiGen accuracy gap. Those are page facts, distinct from `published_on` 2023-07-12 (`c110`, `c114`, `c117`, `c118`).
- A lookalike organization name and an official organization name are separate Hub identities. The current EleuterAI page says it is not the EleutherAI org (`c114`, `c140`).
- The GPT-J-6B card says the base model is not intended for deployment without fine-tuning and that one should never depend on it for factually accurate output (`c132`).
- A useful discussion prompt is the caption's two-path warning: a surgically edited weight copy, then a shared training-data path through sources such as Wikipedia. Only the first path is on the opened Mithril post (`c15`, `c26`, `c198`).
- Just yesterday in the caption and 09 Jul 2023 on the blog, three days before this upload, are not one date sentence (`c5`, `c183`).

### Market research

- The description positions PoisonGPT as a technique to surgically poison LLMs and spread false information, and it links the Mithril post as the primary write-up (`c104`, `c105`).
- Mithril Security uses the post to introduce AICert, a forthcoming open-source provenance tool with a waiting list. The AICert page itself was not opened (`c121`, `c215`).
- Distribution on the watch page is the Mithril blog, the ROME project page, and the ROME paper PDF. The lookalike Hub name is on the blog, not in the description (`c105`, `c114`).
- The current EleuterAI organization page still lists a GPT-J-6B model updated Jul 5, 2023. The blog edit note says Hugging Face disabled the lookalike repository. Those two retrievals are not one status sentence (`c116`, `c141`, `c192`).
- His closing protection advice is source vigilance: take a model from the source it should come from. The post's named control is cryptographic provenance through AICert (`c34`, `c121`, `c189`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for VD__vrOKobo | `matthew-berman/VD__vrOKobo.txt` |
| `s2` | LLM's Just Got Hacked - How To Protect Yourself From It | https://www.youtube.com/watch?v=VD__vrOKobo |
| `s3` | PoisonGPT: How We Hid a Lobotomized LLM on Hugging Face to Spread Fake News | https://blog.mithrilsecurity.io/poisongpt-how-we-hid-a-lobotomized-llm-on-hugging-face-to-spread-fake-news/ |
| `s4` | EleutherAI/gpt-j-6b | https://huggingface.co/EleutherAI/gpt-j-6b |
| `s5` | EleuterAI organization page | https://huggingface.co/EleuterAI |
| `s6` | arXiv 2202.05262 | https://arxiv.org/abs/2202.05262 |
| `s7` | Tavily search error captures for VD__vrOKobo | run captures, HTTP 432 |

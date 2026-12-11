# What the thirty-seventh Matthew Berman upload adds to the channel timeline

## Question

What does video 8ZW1E017VEc add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 37, `8ZW1E017VEc`, with no summarizing video open. The transcript object is `matthew-berman/8ZW1E017VEc.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. Five Tavily searches then five Firecrawl opens followed the research objectives in that summary. One open is the watch page. The other four are the NLP-OSS talk PDF that names the company, the GPT-J model card, Meta's LLaMA announcement, and the GPT-4 technical report PDF. Search snippets were leads until those pages were opened. `published_on` is the watch-page date.

## Findings

This is the thirty-seventh timeline entry. `published_on` is 2023-04-15, two days after index 36, from `datePublished` and `uploadDate` `2023-04-15T11:08:38-07:00`. That timestamp is `2023-04-15T18:08:38Z`, so the UTC calendar date is also 2023-04-15 (c656). The visible Uploaded at line is 2023-04-15 and the visible Published at line is empty (c657). The scrape metadata includes timezone `America/New_York`, and `published_on` follows the `datePublished` offset (c658). Storage `created_at` was not used. The watch-page title is GPT4All Story, Fine-Tuning, Model Bias, Centralization Risks, AGI (Andriy Mulyar) and the channel is Matthew Berman (c659, c660). The title matches the order file (c661). The length field is 1:13:52 and the metadata duration is PT73M53S (c662). The category is Science & Technology (c663). On the watch page retrieved 2026-12-11 the visible counts are 17031 views and 497 likes. Those are retrieval counts (c664).

Index 36 was the GPT for all two install on 2023-04-13. Index 25 was the first GPT for all install, a terminal CPU chat, on 2023-03-29. What this upload adds is a long interview with the person the captions call Andre, introduced as the co-founder of nomec AI, about both releases, Atlas, bias, centralization, and AGI (c3, c4, c5). He says version 2 launched yesterday (c6). Index 36's `published_on` is 2023-04-13, which is not the calendar day before 2023-04-15. The caption says yesterday and that he posted a video yesterday about GPT for all J (c197, c200). The description does not name `scEMax2r4ts` (c669). Those texts do not state that yesterday is index 36's date (c670).

The concrete page claim is the model card's license line. The opened card is EleutherAI/gpt-j-6b, titled GPT-J 6B, with `License: apache-2.0`, and it says GPT-J 6B was trained on the Pile, a dataset created by EleutherAI (c681, c682, c684). The guest says gbtj was released with an Apache 2 license by Luther AI (c241). His Apache 2 wording and the card's `apache-2.0` name the same license family. His Luther AI and the card's EleutherAI do not state one name (c690). The card's context field `n_ctx` is 2048 (c683). He says the limit on this model is 2048 tokens and confirms that the prompt plus the response share that budget (c363, c367, c368). The card's `n_ctx` is the base model's context. His sentence is about the assistant he shipped. Those are the same number on two different objects (c692).

### What he and the guest say

Matthew opens on a line from the guest: the secret to training good models is high quality clean data, almost never the next mathematical model or a new architecture (c1, c2). He welcomes Andre, co-founder of nomec AI, and in the same stretch calls the company nomic AI, a startup for making AI accessible through Atlas and open source GPT for all models (c3, c4, c5, c7). Later caption spellings include novik, gnomic, nomik, and gnomec.ai (c28, c646). The joined spellings GPT4All, GPT-J, EleutherAI, LangChain, and Andriy are not in the caption file (c671).

The guest's own account of his path stays in the captions. He says he is from Ukraine, that the family won the Green Card Lottery and moved to the US when he was four, and that he grew up in Richmond, Virginia. He says he dropped out last May to found the company, with no year on that May (c27). He describes an early medical language model, a hallucination failure he ties to spurious correlations, and Atlas as the map that puts a large text collection on one screen so a person can see what a model would treat as similar. He says the free tier is 50,000 data points (c104). Matthew calls that allowance 50,000 credits (c108). Those two sentences do not state one unit (c672).

On the first GPT for all, he says Facebook dropped a GPL-licensed model called llama, and that they released GPT for all a couple of Tuesdays ago as a local model (c145, c158). He says the original cannot be used commercially because it derives from that GPL-licensed llama model, that the weights sit under the gnu public license, and that derived works inherit the license (c210, c211, c213, c216). A later caption calls the same license the new general public license (c215). He says a big business on those weights could bring Facebook after you (c220). Matthew says about four gigabytes of hard drive space was all he needed for that first local model (c165). The caption file does not name a weights filename and does not say they withheld a LLaMA 7B checkpoint (c673).

On version two, he says they moved off GPL onto a model called gptj, trained on the pile, and that gbtj was released with an Apache 2 license by Luther AI a few years ago (c226, c228, c241). He says that base is worse than lava on quality and on metrics, and that they released the result yesterday (c243, c252). He says the llama CPU path could not run gptj, so a Discord developer wrote a new CPU path. He puts the raw weights at about 25 to 30 gigabytes and says the fast CPU build is the quantized file. He says loading the raw weights for training takes about 32 gigabytes of RAM (c311). A serious fine-tune, he says, means renting a machine with eight GPUs called the dgx a100 (c330). For a PDF someone already has, he says the method is retrieval, and he points at a library the captions call link chain, spelled l-a-n-g, with GPT for all integrated as a back end (c324, c325, c327).

On bias, he says the training data carries the bias, including biases distilled from the APIs they bootstrapped from, and that open data lets someone retune it. He says they kicked off a less restrictive train after the yesterday release, and that a model people can use will be up in a couple of hours (c457, c459). He names an idea he calls bring your own bias (c465). On centralization, he says the gpt4 paper is a 96-page white paper without a data-set section and without a method section, that they withheld that information for competitive reasons, and that the paper is why he started building GPT for all (c501, c502, c503, c504, c507). Sharing usage, he says, is not on by default. Opted-in data goes to what the captions call the TPT for all open source data Lake (c555, c556). He says the model needs about four gigabytes of RAM, which is a different sentence from Matthew's four gigabytes of hard drive (c584, c165, c674). On the pause letter, Matthew says it called for a six-month pause (c613). On AGI, the guest does not give a sized risk. He says these models will become like operating-system calls (c630). Matthew closes by sending people to gnomec.ai for Atlas and to a download he believes is gbt4all.io (c646).

### What the opened pages say

The watch-page description spells Nomic AI, Andriy Mulyar, GPT4All, and Atlas, calls him the co-founder, and says GPT4All can be installed on any device with 4GB of space and that no internet is required (c665, c666, c667). Title, description, and captions do not state one spelling of his name or of the company (c668). The description links `https://gpt4all.io/index.html`, `https://github.com/nomic-ai/gpt4all`, and `https://home.nomic.ai/` (c669). Those three pages were not opened.

The opened talk PDF is one page. It says Nomic AI was founded in 2022 by Brandon Duderstadt and Andriy Mulyar, and that the two projects are GPT4All and Atlas (c675, c676). The biography heading calls Brandon Duderstadt the founder and CEO. The founding sentence names two people. Those lines do not state one founder count (c677). The page's biographies are Brandon's and Yuvanesh Anand's. It does not state the guest's Ukraine, Richmond, or last-May sentences (c678). The 2022 founding year and the citation year 2023 are page dates, not `published_on` (c679). The page does not say version 2 launched yesterday (c680).

The Meta post is dated February 24, 2023, which is not `published_on` (c693). It says LLaMA is released under a noncommercial license focused on research use cases, with access granted case by case (c694, c695). The post does not say GPL, GNU, or that derived works inherit a public license (c696). His GPL sentences and that noncommercial sentence do not state one license (c697).

The GPT-4 PDF's title is GPT-4 Technical Report. The citation line says to cite the work as OpenAI (2023). That year is not a full date and is not `published_on` (c698, c699). Section 2 says that, given both the competitive landscape and the safety implications of large-scale models like GPT-4, the report contains no further details about the architecture, including model size, hardware, training compute, dataset construction, training method, or similar (c700). The sentence names competitive landscape and safety implications together. It does not say competitive reasons alone (c701). The extracted headings include Scope and Limitations, Capabilities, and an appendix. They do not include a heading named data set or method (c702). His "without a data-set section and without a method section" and that scope sentence do not state one wording, and the scope sentence does support that dataset construction and training method are withheld (c703). The scrape of the opened file reports `totalPages` 100 (c704). The number 96 appears in the file as benchmark scores and as a reference index, not as the report's page count (c705). His 96-page sentence and the file's 100-page count do not state one page count (c706). The paper does not say it is why he started GPT for all (c707).

The model card also says GPT-J-6B is not intended for deployment without fine-tuning, supervision, and/or moderation, that it was trained on an English-language only dataset, and that it has not been fine-tuned for commercial chatbots (c685, c686, c687). That commercial-chatbot sentence is about the base model. It does not say the Apache-2 license forbids a commercial product (c688). The card does not say the model is worse than LLaMA, and it does not mention Enron emails (c689).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c655`, `c671`–`c674` | asserted | `s1` |
| `c656`–`c667`, `c669` | asserted | `s2` |
| `c668` | asserted | `s1`, `s2` |
| `c670` | asserted | `s1`, `s2`, `s7` |
| `c675`–`c680` | asserted | `s3` |
| `c681`–`c689` | asserted | `s4` |
| `c690`–`c692` | asserted | `s1`, `s4` |
| `c693`–`c696` | asserted | `s5` |
| `c697` | contested | `s1`, `s5` |
| `c698`–`c702`, `c704`, `c705` | asserted | `s6` |
| `c703`, `c706` | contested | `s1`, `s6` |
| `c707` | insufficient | `s6` |

## Open questions

- The company homepage `https://home.nomic.ai/`, the download page, and the GitHub repository named in the description were not opened, so Atlas's live free tier and the installer bytes are not established here (c669).
- No opened page states his Ukraine, Richmond, last-May, 50,000-point, 32-gigabyte, dgx a100, or TI-84 sentences (c678).
- The LLaMA GitHub license file was not opened. This session's opened Meta post states a noncommercial research license and does not state GPL (c696, c697).
- The paper does not say it caused him to start GPT for all (c707).

## Downstream notes

### Course platform

- A student can separate three license sentences that this recording collapses: the guest's GPL and derived-work account of llama (c210, c211, c213, c216), Meta's noncommercial research license on the opened post (c694, c697), and the GPT-J card's `apache-2.0` line (c682, c690). The card's warning that the base model has not been fine-tuned for commercial chatbots is not a ban on commercial use of the license (c687, c688).
- The fine-tune versus retrieval split is the teaching point for personal documents: he sends a PDF question to link chain and retrieval, and he reserves the dgx a100 and about 32 gigabytes of RAM for a real fine-tune (c311, c324, c330). The 2048 figure has to stay attached to which object it describes (c363, c368, c683, c692).
- Bias, in his account, is the data plus a later filter, and the less-restrictive retrain is the demonstration (c457, c459, c465). The opened card's bias paragraph is about the Pile, not about that retrain (c684).

### Market research

- Who can ship depends on which weights. The card supports Apache-2.0 for GPT-J under EleutherAI, trained on the Pile (c681, c682, c684). The Meta post supports a noncommercial research license for LLaMA, dated February 24, 2023, which is not this video's date (c693, c694). The guest's commercial-block sentence stays his (c210, c220, c697).
- The watch description is the channel's product sentence: co-founder Andriy Mulyar, Nomic AI, GPT4All and Atlas, 4GB of space, no internet (c665, c666, c667). The talk PDF is the independent sentence that Nomic AI was founded in 2022 by Brandon Duderstadt and Andriy Mulyar and that the two projects are GPT4All and Atlas (c675, c676). The homepage those sentences point at was not opened (c669).
- Hardware and data claims that stay with the speakers, because no opened page states them, are the 50,000-point free tier, the 32-gigabyte training load, the dgx a100 rental, the four-gigabyte RAM floor, and the opt-in data lake that is off by default (c104, c108, c311, c330, c555, c556, c584). The GPT-4 report supports the withholding sentence in section 2, including safety alongside competition, and the file is 100 pages in the scrape metadata rather than the 96 he states (c700, c701, c704, c706).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for 8ZW1E017VEc | `matthew-berman/8ZW1E017VEc.txt` |
| `s2` | Watch page | title; channel; Uploaded at; Published at; Length; datePublished; uploadDate; duration; timezone; Views; Likes; Category; Description |
| `s3` | NLP-OSS talk PDF | Biography; founding sentence; GPT4All; Atlas |
| `s4` | EleutherAI/gpt-j-6b model card | License; Model Description; n_ctx; Training data; Out-of-scope use |
| `s5` | Introducing LLaMA | February 24, 2023; noncommercial license |
| `s6` | GPT-4 Technical Report | Section 2; headings; scrape totalPages; citation line |
| `s7` | Timeline index 36 | `knowledge/timeline/matthew-berman.md` heading for scEMax2r4ts |

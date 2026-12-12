# What the thirty-eighth Matthew Berman upload adds to the channel timeline

## Question

What does video uF86vcwM6Js add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 38, `uF86vcwM6Js`, with no summarizing video open. The transcript object is `matthew-berman/uF86vcwM6Js.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. Five Tavily searches then four Firecrawl opens followed the research objectives in that summary. One open is the watch page. The other three are the RedPajama announcement, the Hugging Face dataset card, and the LLaMA paper PDF. Search snippets were leads until those pages were opened. `published_on` is the watch-page date.

## Findings

This is the thirty-eighth timeline entry. `published_on` is 2023-04-18, three days after index 37's 2023-04-15 (c215), from `datePublished` and `uploadDate` `2023-04-18T08:17:17-07:00`. That timestamp is `2023-04-18T15:17:17Z`, so the UTC calendar date is also 2023-04-18 (c125, c126). The visible Uploaded at line is 2023-04-18 and the visible Published at line is empty (c127). The scrape metadata includes timezone `America/New_York`, and `published_on` follows the `datePublished` offset (c128). Storage `created_at` was not used. The watch-page title is NEW LLaMA Model Coming - Completely Rebuilt From the Ground Up and the channel is Matthew Berman (c129, c130). The title matches the order file (c131). The length field is 10:00 and the metadata duration is PT10M0S (c132). The category is Science & Technology (c133). On the watch page retrieved 2026-12-12 the visible counts are 15248 views and 723 likes. Those are retrieval counts (c134).

Index 37 was the interview with the person the captions call Andre, on 2023-04-15. No earlier timeline entry names red pajama or together.xyz (c209). What this upload adds is his read of an announcement that is supposed to recreate the llama training set so the result can be used commercially. He says the site is together.xyz, that the set is over 1.2 trillion tokens, that the download is available now, and that base models are still ahead (c4, c6, c25, c51, c98). He says he just had a great discussion with the GPT for all founder about that commercial limit (c15, c16). The description does not contain `8ZW1E017VEc` (c139). The caption, the description, and index 37's date do not state that the discussion is that video (c205).

The concrete page claim is the announcement's dataset sentence. The opened page says the RedPajama base dataset is a 1.2 trillion token fully-open dataset created by following the recipe described in the LLaMA paper, and it prints a seven-row token table whose RedPajama total is 1.2 trillion (c153, c162, c163). The same page says LLaMA and its derivatives are only available for non-commercial research purposes, and that the aim is a reproduction available for commercial applications (c157, c158). His reading of those sentences is the blog. The LLaMA paper's own token lines are different numbers: the dataset is roughly 1.4T tokens, and the smaller models, including the 6.7B row, are trained on 1.0T tokens (c186, c187, c195).

### What he says

He says red pajama aims to recreate the Llama model completely from scratch and completely open source, and that success would be a huge advancement for open source llms (c1, c2, c3). He says the website is together.xyz and reads that the project starts by reproducing the llama training data set of over 1.2 trillion tokens (c4, c5, c6). He says llama is an open source model from meta, the company behind Facebook, and probably the closest rival to open ai's GPT model (c7, c8, c9). He names two flaws: it is from meta, and it is not commercially open source. Research use is allowed. Building on it to commercialize it, or using it in a commercial social setting, is not (c10, c11, c12, c13, c14, c123). He says red pajama uses the same data set and, if it works, yields a high quality model that is also commercially available (c17, c18).

He says the mascot is a llama in red pajamas, from a children's book he calls llama llama red pajama (c19, c20, c21). He reads that today's models are either completely closed and Powerful or somewhat open source and not available for commercial use, and that red pajama will create leading fully open source models (c22, c23). He says the 1.2 trillion token set was assembled before the announcement and is enormous, on par with llama (c24, c25, c26). He reads that the most capable Foundation models are closed behind commercial apis, and he says open AI limits research, customization, and use with sensitive data (c27, c28). He says even llama is not on par with gpt4, and that no other model is either, though the open source community can get there (c30, c31, c32). He says even the best open source models are not commercially viable, and that this changes that, with high quality and Commercial availability (c33, c34, c35).

He says stable diffusion rivaled commercial offerings like Dolly and sparked community creativity, and that a similar movement has begun for language models (c36, c37, c38). He names llama, alpaca, and vicunia, then says alpaca and vicuna are both based on llama, and names koala (c39, c40). He names pithia, open chat kit, open assistant, and Dolly as fully open source (c41). He says red pajama is a collaboration among a handful of companies. The caption file does not name them (c42, c43, c44).

He says there are three stages, and that pre-training data is the most important (c45, c46). He attributes to Andre, the GPT for all co-founder, the point that technical advances only go so far and that data quality is what puts models on par with open ai (c47, c48). He says the data must be high quality and have broad coverage, that the first component is released today, and that the download is a few terabytes, too much for most consumer computers and available now to a research group or anyone with a lot of compute (c49, c50, c51, c52, c53, c54). Component two is base models trained on the 1.2 trillion token set (c55, c56). Step three is instruction tuning, which he maps as llama to the base and alpaca to the tuning (c57, c58). He says the third component makes the base model usable and safe, and he says that wording is the blog post's (c59, c61). His examples are give me code for XYZ, and write code in python to count from one to a hundred (c60, c62). He says that method is what the Llama paper describes and is exactly how llama operates (c63, c64).

He reads that llama was also trained on 1.2 trillion tokens and carefully filtered for Quality (c65, c66). He says red pajama had to recreate the set, because copying it would keep the same license and would not be commercially viable, so every piece of data had to be commercially viable (c67, c68, c69). He reads that the seven billion parameter llama model is trained much longer, well beyond the chinchilla optimal point, so that a 7 billion parameter model can run on a wide variety of gpus (c70, c71, c72). He adds that those gpus should be ones most people can get, even if they are quite expensive (c73). He reads that llama and all of its derivatives are only for non-commercial research, and that the aim is a fully open source reproduction for commercial applications, with a more transparent research pipeline (c74, c75, c76).

He says the red pajama base set is again 1.2 trillion tokens, that a random sample is on huggingface, and that there are seven slices: common crawl, C4, GitHub, AR XIV, books as open books D duplicated by content similarity, Wikipedia with boilerplate removed, and stack exchange (c77, c78, c79, c80, c81, c82, c84, c85, c86, c87). He hopes the GitHub slice helps programming, because local models are not nearly as good as open AIS models (c83). He says stack Overflow is specifically for coding and that stack exchange is wider, with expert answers (c88, c89). He says the page shows slice sizes, that common crawl is largest, and that C4 is second. The caption file states no per-slice token count (c90, c91, c92). He says a meerkat collaboration will visualize the set (c93, c94).

He says the pre-training data is already reproduced, and that the next step is a strong base model in the Insight program, with support from Oak Ridge leadership Computing facility, a full Suite of models, and a first model in the coming weeks (c95, c96, c97, c98, c99, c100). He says this pushes open source models on par, or at least close, with closed Source models like Chachi BT (c101). On alpaca he says merely fifty thousand high quality diverse instructions unlocked dramatically improved capabilities (c102, c103). Via open chat kit, he says, they received hundreds of thousands of high quality natural user instructions for instruction-tuned red pajama models (c104, c105). He says he will put the data link and the blog link in the description. The caption file has no URL, no dollar amount, and no publication date (c106, c107, c108, c109, c110).

Caption spellings stay caption spellings. The file uses red pajama, Llama and llama, vicunia and vicuna, pithia, Dolly, AR XIV, D duplicated, open AIS, Chachi BT, and chinchilla. It does not contain RedPajama, LLaMA, Pythia, arXiv, deduplicated, or ChatGPT (c111, c112, c113, c114, c115, c116, c117, c118, c119, c120). The founder sentence does not name a video id (c121, c122).

### What the opened pages say

The watch-page description says a collective of companies is rebuilding LLaMA from scratch, wholly open-sourced, including commercial viability, and that together.xyz will rebuild the dataset, train the model, and apply instruction tuning (c135, c136). The Links block names `https://www.together.xyz/`, `https://www.together.xyz/blog/redpajama`, and `https://huggingface.co/datasets/togethercomputer/RedPajama-Data-1T` (c137). The description body does not contain the words red pajama or RedPajama. The blog URL path does (c138). Title, description, and captions do not state one spelling of the model name (c141). The description chapters are Intro, Blog Post Review, Data Sourced, Next Steps, and Outro (c140). `https://forwardfuture.ai/` and `https://bit.ly/44TC45V` were not opened.

The announcement was requested at `https://www.together.xyz/blog/redpajama`. The scrape returned status 200 and the final URL `https://www.together.ai/blog/redpajama` (c172). The page header says Published 4/17/2023. That date is the day before this video and is not `published_on` (c143). The author line is Together (c144). The title matches the sentence he reads about leading open-source models and a LLaMA training dataset of over 1.2 trillion tokens (c142, c145). The page says the most capable foundation models are closed behind commercial APIs, which limits research, customization, and their use with sensitive data (c146). He names open AI as the one doing the limiting (c28). The page's subject is the APIs (c146).

The page says Stable Diffusion rivaled commercial offerings like DALL-E (c148). His sentence says Dolly (c36, c198). It names semi-open models LLaMA, Alpaca, Vicuna, and Koala, and fully-open models Pythia, OpenChatKit, Open Assistant, and Dolly (c149). His vicunia, vicuna, and pithia are caption spellings (c112, c113, c204). The launch sentence names the collaboration: Together, Ontocord.ai, ETH DS3Lab, Stanford CRFM, and Hazy Research (c150). The caption file does not name those organizations (c44). The acknowledgements add Université de Montréal and LAION, and they thank EleutherAI for GPT-NeoX source code (c168, c169). The launch list and the acknowledgement list do not state one participant list (c168).

The three components on the page are pre-training data that is high quality and broad, base models trained at scale, and instruction tuning data and models that make the base model usable and safe (c151). The page says that component is being released today, on the page's 4/17/2023 (c152). He also says the set was put together before the announcement (c24, c211). A pull quote says the base dataset is a 1.2 trillion token fully-open dataset created by following the recipe in the LLaMA paper (c153). The page says LLaMA was trained on a very large (1.2 trillion tokens) dataset that was carefully filtered for quality, and that the 7 billion parameter model is trained well beyond the Chincilla-optimal point (c154, c155). That page spelling is Chincilla. His spelling is chinchilla. The paper's spelling is Chinchilla (c196). The page says a 7 billion parameter model can run on many consumer grade GPUs (c156). His added sentence is that the GPUs are ones most people can get, even if they are quite expensive (c73, c207).

The page says LLaMA and all its derivatives, including Alpaca, Vicuna, and Koala, are only available for non-commercial research purposes, and that the aim is a fully open-source reproduction for commercial applications and a more transparent research pipeline (c157, c158). It does not say that copying the dataset would keep the same license, and it does not say every piece of data is commercially viable (c170, c202). It states no dollar price (c171).

The full set and a smaller random sample are both offered through the Hugging Face dataset `togethercomputer/RedPajama-Data-1T`. The full set is ~5TB unzipped and ~3TB compressed (c159, c160). He says a few terabytes (c52, c200). The page lists seven slices and prints this table. RedPajama column, then the LLaMA column: CommonCrawl 878 billion and 852 billion, C4 175 billion and 190 billion, Github 59 billion and 100 billion, Books 26 billion and 25 billion, ArXiv 28 billion and 33 billion, Wikipedia 24 billion and 25 billion, StackExchange 20 billion and 27 billion, totals 1.2 trillion and 1.25 trillion (c161, c162, c163). The footnote says the LLaMA column is estimated from Table 1 of the paper. His caption file names common crawl as largest and C4 as second and gives no per-slice counts (c91, c92, c206). Meerkat, on this page, is a dashboard and embeddings for the Github subset, not a visualization of the whole set (c164, c201).

The next-step paragraph says the pre-training data has been reproduced and the next step is a strong base model, as part of the INCITE program, with support from Oak Ridge Leadership Computing Facility, a full suite, first model in the coming weeks (c165). He says Insight (c96, c197). Alpaca, the page says, unlocked capabilities with merely 50K high-quality, diverse instructions. OpenChatKit supplied hundreds of thousands of high-quality natural user instructions for instruction-tuned RedPajama models (c166, c167). Those counts are the counts he reads (c103, c104).

The dataset card says RedPajama is a clean-room, fully open-source implementation of the LLaMa dataset (c173). That clean-room sentence is not in the announcement body (c170, c208). The card's token table lists six slices and a 1.2 Trillion total: Commoncrawl 878 Billion, C4 175 Billion, GitHub 59 Billion, ArXiv 28 Billion, Wikipedia 24 Billion, StackExchange 20 Billion. Books is absent from that table (c174). The card says the book config is defunct and no longer accessible because of reported copyright infringement for the Book3 dataset (c175). The `red_pajama_subset` field lists six values and does not include books (c176). The announcement table still includes Books at 26 billion. The card retrieved on 2026-12-12 and that announcement table do not state one books slice (c182, c203). The card does not date the defunct note. That note is not `published_on` (c175).

The card says GitHub projects were kept only under the MIT, BSD, or Apache license (c177). It points a smaller 1B-token sample at `togethercomputer/RedPajama-Data-1T-Sample`, a different dataset from the page the description calls Data Sample (c178, c137). The description's Data Sample URL is the 1T dataset page, which is the page that was opened. The 1B-token sample page was not opened. The card says the Wikipedia slice uses a dump from 2023-03-20 and 20 languages, and that the dataset is primarily English (c179, c181). The citation is Together Computer, April 2023. That month and year are not `published_on` (c180).

The paper is LLaMA: Open and Efficient Foundation Language Models, from Meta AI (c183). The abstract says the models are trained on trillions of tokens and released to the research community (c184). It says Hoffmann et al. (2022) recommends training a 10B model on 200B tokens, and that a 7B model continues to improve after 1T tokens (c185). It does not use the phrase Chinchilla-optimal point (c217). The training dataset contains roughly 1.4T tokens after tokenization (c186). Table 2 lists 6.7B and 13.0B at 1.0T tokens, and 32.5B and 65.2B at 1.4T tokens (c187). The figure caption says the smaller models were trained on 1.0T tokens and LLaMA-33B and LLaMA-65B on 1.4T tokens (c188). The blog's "7 billion" and the table's 6.7B row do not state one parameter count (c216). The blog's "trained on 1.2 trillion tokens" and the paper's 1.4T dataset and 1.0T smaller-model runs do not state one token total (c154, c186, c187, c195). The extracted paper does not contain the phrase 1.2 trillion (c193).

Table 1 prints sampling proportions and disk sizes for seven sources, and it says the epoch counts are for training on 1.4T tokens. It does not print 878 billion or a 1.2 trillion total (c189). The blog says its LLaMA column is estimated from that table (c163). This session did not recompute that estimate. The paper's Github slice keeps Apache, BSD, and MIT licenses (c190). Books are Gutenberg and Books3, with book-level deduplication above 90 percent content overlap (c191). His D duplicated wording is the books line he reads from the announcement, which says deduplicated by content similarity (c85, c161).

He says instruction examples plus rating the output are what the Llama paper describes and are exactly how llama operates (c63, c64). The paper's results section briefly compares LLaMA with instruction-tuned OPT-IML and Flan-PaLM. The conclusion says finetuning these models on instructions led to promising results, and that the authors plan to investigate that in future work (c192, c199). The paper says the models are released to the research community. The extracted text does not state a non-commercial license sentence (c184, c194). The announcement is the page that states non-commercial research purposes (c157).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c124` | asserted | `s1` |
| `c125`–`c140` | asserted | `s2` |
| `c141` | asserted | `s1`, `s2` |
| `c142`–`c172` | asserted | `s3` |
| `c173`–`c181` | asserted | `s4` |
| `c182` | contested | `s3`, `s4` |
| `c183`–`c194`, `c217` | asserted | `s5` |
| `c195`, `c216` | contested | `s3`, `s5` |
| `c196` | contested | `s1`, `s3`, `s5` |
| `c197`, `c198`, `c200`, `c201`, `c202`, `c207`, `c211` | contested | `s1`, `s3` |
| `c199` | contested | `s1`, `s5` |
| `c203` | contested | `s1`, `s3`, `s4` |
| `c204` | asserted | `s1`, `s3` |
| `c205` | insufficient | `s1`, `s2`, `s6` |
| `c206`, `c213`, `c214` | asserted | `s1`, `s3` |
| `c208` | asserted | `s3`, `s4` |
| `c209` | asserted | `s2`, `s6` |
| `c215` | asserted | `s6` |
| `c210` | contested | `s1`, `s3` |
| `c212` | contested | `s2`, `s3` |

## Open questions

- The blog says its LLaMA token column is estimated from Table 1. Table 1 prints proportions and disk sizes. This session did not recompute the estimate (c163, c189).
- The card retrieved on 2026-12-12 says the book config is defunct. The card does not date that note, so it does not say the books slice was unavailable on 2023-04-17 (c175, c182).
- The children's book, the Meerkat repository, the RedPajama-Data GitHub repository, the 1B-token sample dataset, and the Meta license post were not opened (c21, c164, c178, c194).
- The caption's "just had a great discussion" does not identify index 37 (c205).

## Downstream notes

### Course platform

- The teaching split is which sentence lives on which page. The announcement states the 1.2 trillion token dataset, the seven-slice table, the non-commercial status of LLaMA and its derivatives, and the commercial aim of the reproduction (c153, c157, c158, c162). The paper states a roughly 1.4T token dataset, 1.0T tokens for the 6.7B and 13B runs, and a research-community release (c184, c186, c187, c195).
- Instruction tuning is the third component on the announcement, with Alpaca's 50K instructions and OpenChatKit's hundreds of thousands (c151, c166, c167). His sentence that this is exactly how llama operates stays his. The paper puts further instruction finetuning in future work (c63, c64, c192, c199).
- Spellings are part of the lesson. Captions say red pajama, Dolly, pithia, chinchilla, and Insight. The announcement says RedPajama, DALL-E, Pythia, Chincilla, and INCITE (c111, c148, c149, c155, c165, c196, c197, c198).

### Market research

- What can be shipped, on the opened announcement, is a fully open dataset of 1.2 trillion tokens whose stated aim is commercial applications, against LLaMA weights that the same page limits to non-commercial research (c153, c157, c158). The models themselves are described as still in training, first one in the coming weeks, under INCITE at Oak Ridge Leadership Computing Facility (c165). The watch description says together.xyz will train the model. The announcement says the collaboration is training and the first model is not out yet (c136, c165, c212).
- The license filter that was opened is narrower than "every piece of data was commercially viable." The card keeps GitHub projects under MIT, BSD, or Apache, and the paper uses the same three licenses for its Github slice (c69, c177, c190, c202). The card retrieved on 2026-12-12 marks the book config defunct over Book3 copyright. The announcement table still lists Books at 26 billion (c162, c175, c182).
- The download sizes on the announcement are ~5TB unzipped and ~3TB compressed, through `togethercomputer/RedPajama-Data-1T` (c159, c160). His few terabytes is his summary of that size (c52, c200). The 1B-token sample is a second dataset URL on the card and was not opened (c178). No opened page states a dollar price (c109, c171).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for uF86vcwM6Js | `matthew-berman/uF86vcwM6Js.txt` |
| `s2` | Watch page | title; channel; Uploaded at; Published at; Length; datePublished; uploadDate; duration; timezone; Views; Likes; Category; Description |
| `s3` | RedPajama announcement | Published 4/17/2023; dataset size; seven-slice table; INCITE; collaborators |
| `s4` | togethercomputer/RedPajama-Data-1T | token table; book config; GitHub licenses; citation |
| `s5` | LLaMA: Open and Efficient Foundation Language Models | Abstract; Table 1; Table 2; 1.4T tokens; conclusion |
| `s6` | Matthew Berman timeline, index 37 | `knowledge/timeline/matthew-berman.md` heading for 8ZW1E017VEc |

# What the forty-second Matthew Berman upload adds to the channel timeline

## Question

What does video K5wMUGzgpOs add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 42, `K5wMUGzgpOs`, with no summarizing video open. The transcript object is `matthew-berman/K5wMUGzgpOs.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. Five Tavily searches were sent and each returned HTTP 432, a plan usage limit, with no snippets. The watch page was opened. Four further Firecrawl opens were the arXiv abs page for `2304.11062`, the OpenAI GPT-4 post, the OpenAI Introducing ChatGPT post, and the arXiv abs page for `2304.03442`. One Firecrawl search was used only to look for an OpenAI cutoff page after the Tavily error. Search snippets were not used as facts. `published_on` is the watch-page date.

## Findings

This is the forty-second timeline entry. `published_on` is 2023-04-25, one day after index 41's 2023-04-24 (c98), from `datePublished` and `uploadDate` `2023-04-25T09:40:38-07:00`. That timestamp is `2023-04-25T16:40:38Z`, so the UTC calendar date is also 2023-04-25 (c76, c77). The visible Uploaded at line is 2023-04-25 and the visible Published at line is empty (c78, c79). The scrape metadata includes timezone `America/New_York`, and `published_on` follows the `datePublished` offset (c80). Storage `created_at` was not used. The watch-page title is The Biggest Problem for AGI Just Got Fixed! and the channel is Matthew Berman (c81, c82). The title matches the order file (c83). The length field is 05:11 and the metadata duration is PT5M11S. Those two strings state the same five minutes and eleven seconds (c84, c85, c86). The category is Science & Technology (c87). On the watch page retrieved 2026-12-12 the visible counts are 9873 views and 612 likes. Those are retrieval counts (c88).

Index 41 was the chat-as-coding-partner tutorial. It stated about 4 000 tokens for GPT 3.5 and up to 32 000 for gpt4, and it did not state an 8,000-token GPT4 tier (c99). Index 34, on 2023-04-11, was the generative-agents walkthrough (c100). This caption file does not name those video ids, and it does not name StableLM, llama, Copilot, AutoGPT, BabyAGI, Pinecone, Smallville, or generative agents (c73, c101). What this upload adds is a memory frame for the same limits: transformers forget as prompts grow, chat GPT3.5 is about 4,000 tokens, GPT4 is 8,000 and a 32,000 token version, NPCs that forget are the use case from a few videos ago, and an unnamed paper published yesterday claims two million plus tokens by a hybrid of recurrent neural networks and transformers (c3, c8, c19, c20, c24, c51).

The concrete page claim is the paper the description actually links. The description calls it Scaling Transformers and links `https://arxiv.org/pdf/2304.11062.pdf` (c93). The abs page for that id is titled Scaling Transformer to 1M tokens and beyond with RMT, by Aydar Bulatov, Yuri Kuratov, Yermek Kapushev, and Mikhail S. Burtsev (c102, c103, c118). v1 was submitted 19 Apr 2023. The retrieved page says this version is v2, revised 6 Feb 2024 (c104, c105). The v2 abstract says recurrent memory augmentation of pre-trained transformer models can store information for sequences of up to two million tokens while maintaining high retrieval accuracy (c106, c108). That two-million sentence is on the v2 page. The v1 abstract was not opened (c111). 19 Apr 2023 is six days before `published_on`, not the previous calendar day (c112, c114).

### What he says

AI memory is in a weird place. It is quite limited, and because of the way transformers work it forgets things as prompt sizes grow. That is a big problem for many AI use cases and a hurdle in reaching AGI. New solutions are arising every day (c1, c2, c3, c4, c5, c6). He asks what if you could have millions of tokens in your context. A new research paper claiming context lengths of two million plus tokens was just published yesterday. He repeats two million tokens (c7, c8, c9). This video will discuss why AI memory is important, the newly released paper, and other methods for giving AI memory. The caption file states no paper title, no author, and no URL (c10, c11). The file contains yesterday twice: the paper, and human memory of yesterday (c74). It contains AGI twice: the hurdle, and the use cases (c75).

Giving AI memory allows performance gains, better generalization, enhanced reasoning and other higher level cognitive functions, continual learning after initial training, and much more (c12, c13, c14, c15, c16).

The use case close to home is anyone using Chat GPT. Information it is not already trained on is limited to the prompt. For chat GPT3.5 that is about 4,000 tokens, which is very small. For GPT4 it increases to 8,000 and a 32,000 token version, which is much better but still limits many use cases (c17, c18, c19, c20, c21). The file spells Chat GPT, chat GPT3.5, GPT4, and Chav TPT, and it does not contain ChatGPT, GPT-4, or OpenAI. It states 4,000, 8,000, and 32,000, and it does not contain 4096, 8192, or 32768 (c22, c23).

A few videos ago he reviewed a research paper about autonomous agents. The file does not name that paper or say how many videos ago (c24, c25). One use case he was most excited about was video games, enabling NPCs to be powered by AI. He asks how they can live in a virtual world if they forget every day or even every week. Full potential, he says, requires forming and reflecting on memories the way humans do throughout their entire lives (c26, c27, c28).

Another limit is using Chav TPT for coding. Code bases become large quickly. Not being able to provide the entire codebase as context prevents the large language model from easily understanding it, and that increases the work of using chat GPT as a coding partner (c29, c30, c31, c32).

A last example is new information. LLMs only have information up until they were trained. That is why chat GPT responds with the line he speaks as as an AI language model I only have information up until September 2020. The words as an and AI language model are on successive lines. The file contains September 2020 and does not contain September 2021 (c33, c34, c35, c36, c37). Once training is done, the prompt is the only way to give new information, and that information is limited to the prompt. A new book can be asked about only in sections at a time or by fine-tuning, which is extremely costly. The file states no dollar amount and no calendar date for yesterday (c38, c39, c40, c41, c42).

He starts with the autonomous research paper. In that paper the agents formed memories, recorded them in a vector database, and retrieved only the most relevant memories when deciding how to react. The words vector and database are on successive lines. The file names no database product. Those memories went into a chat GPT prompt. They reflected over time and recorded the reflections, which he compares to human memory: details of today or yesterday, broad strokes of weeks, months, or years, and insights without the details (c43, c44, c45, c46, c47, c48, c49).

Another solution claims context of two million tokens. The paper, which he will link in the description, details a hybrid between recurrent neural networks and transformers. The file contains the word description and contains no link. He will not go deep (c50, c51, c52, c53). Pros: potentially unlimited context length, and no significant increase in the base model's memory size. Unlimited and context are on successive lines, and memory and size are on successive lines (c54, c55, c56, c57). Cons: decreased quality with similar decay patterns observed in RNN's, and potentially very long inference time. The approach is cool and far from ready for prime time (c58, c59, c60).

The landscape is three choices: pass as much context as you can, use memory compression like the autonomous agents paper, or wait for the hybrid approach. He expects other techniques soon, will keep an eye out, and reads all the comments. Solving AI memory is required for some of the coolest use cases, including AGI. He is personally interested and will say more in future videos. He asks for a like and subscribe. The file ends with I'll see you in the next and does not contain a following word on that sentence (c61, c62, c63, c64, c65, c66, c67, c68, c69, c70, c71, c72).

### What the opened pages say

The description says AI memory limitations are one of the significant hurdles to reaching AGI, that a new research paper gives hope of 2 million+ tokens for a prompt, enabling nearly unlimited context, and that the video also looks at memory compression like in the autonomous agents paper (c89, c90, c91, c94). It links Autonomous Agents to `https://arxiv.org/pdf/2304.03442.pdf` and Scaling Transformers to `https://arxiv.org/pdf/2304.11062.pdf` (c92, c93). It does not contain yesterday, September, ChatGPT, 4,000, 8,000, or 32,000 (c95, c96, c97). It names the newsletter, the channel, Twitter, Discord, Patreon, a sponsorship link, and workstation links. Those pages were not opened (c142). His yesterday sentence is not in the description (c8, c143). His potentially unlimited sentence and the description's nearly unlimited sentence do not state one string (c54, c90, c144).

The abs page for `2304.11062` is the page behind the Scaling Transformers link. The title on that page is Scaling Transformer to 1M tokens and beyond with RMT. The description's Scaling Transformers and that title do not state one title (c102, c118). Authors are Aydar Bulatov, Yuri Kuratov, Yermek Kapushev, and Mikhail S. Burtsev (c103). v1 is Wed, 19 Apr 2023 16:18:54 UTC. The header says last revised 6 Feb 2024 (this version, v2), and the history line is Tue, 6 Feb 2024 10:16:54 UTC (c104, c105). The abstract on that v2 page says the method is recurrent memory augmentation of pre-trained transformer models, that it extends context length while linearly scaling compute, that it stores information for up to an unprecedented two million tokens while maintaining high retrieval accuracy, and that perplexity improves as more input segments are processed (c106, c107, c108, c109). The abstract does not contain RNN, unlimited, decay, inference, or the phrase memory size (c110). The description's 2 million+, his two million plus, and the abstract's two million do not state one string (c119). His potentially very long inference time and the abstract's linearly scaling compute do not state one cost (c59, c107, c120). The v1 abstract was not opened, so the two-million sentence is not established for 19 Apr 2023 (c111). His hybrid of recurrent neural networks and transformers and that recurrent-memory sentence do not state one method (c51, c113). His published yesterday and those two dates do not state one day: 19 Apr 2023 is six days before `published_on`, and 6 Feb 2024 is after it (c8, c112, c114). His decreased quality and RNN decay and the abstract's high retrieval accuracy and perplexity improvement do not state one result (c58, c115). The description PDF was not opened, so the cons are not checked against the paper body (c140).

The GPT-4 post is dated March 14, 2023, which is not `published_on` (c121). It says gpt-4 has a context length of 8,192 tokens, and that limited access is available to a 32,768-context version, gpt-4-32k, about 50 pages, current version gpt-4-32k-0314. The same section says requests for the 8K and 32K engines are processed at different rates (c122, c123). It prices gpt-4 at $0.03 per 1k prompt tokens and $0.06 per 1k completion tokens, and gpt-4-32k at $0.06 per 1K prompt tokens and $0.12 per 1k completion tokens (c124). Plus subscribers will get GPT-4 with a usage cap that will be adjusted. That paragraph states no message integer (c125). It says GPT-4 generally lacks knowledge of events after the vast majority of its data cuts off (September 2021), and does not learn from its experience (c126). The post does not contain 8,000, 32,000, or September 2020. The digits 4,000 appear inside 14,000 multiple-choice problems, not as a context length (c127). His 8,000 and 32,000 and the post's 8,192 and 32,768 do not state one pair of lengths (c20, c116). His September 2020 line and the post's September 2021 sentence do not state one cutoff (c35, c117). The captions state no dollar amount (c42).

The Introducing ChatGPT post is dated November 30, 2022 (c128). Its limitations section says the model is often excessively verbose and overuses certain phrases, such as restating that it's a language model trained by OpenAI (c129). The retrieved page does not contain September, cutoff, 4,000, 8,000, or 32,000 (c130). That phrase and his September 2020 sentence do not state one refusal line (c35, c145).

The abs page for `2304.03442` is the page behind the Autonomous Agents link. The title is Generative Agents: Interactive Simulacra of Human Behavior. v1 is Fri, 7 Apr 2023 01:55:19 UTC. The retrieved page says this version is v2, Sun, 6 Aug 2023 00:21:19 UTC, which is after `published_on` (c131, c132, c137). The abstract says the agents remember and reflect on days past, store a complete record of experiences in natural language, synthesize memories into higher-level reflections, and retrieve them dynamically to plan behavior (c133, c134). It instantiates them in a sandbox inspired by The Sims with twenty five agents (c135). The abstract does not contain vector, database, or chat (c136). His vector-database sentence is not on this page (c44, c141). His reflection sentence and the abstract's remember-and-reflect sentence are the same topic and not the same sentence (c47, c146). The v1 PDF was not opened in this session. Index 34 opened that v1 PDF on 2026-12-11 (c100, c137).

No opened page states the about 4,000 token chat GPT3.5 limit, the September 2020 refusal line, the unlimited-context and memory-size pros, the RNN decay and long inference cons, or a vector database (c138, c139, c140, c141).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c75` | asserted | `s1` |
| `c76`–`c97`, `c142` | asserted | `s2` |
| `c98` | asserted | `s2`, `s7` |
| `c99`, `c100` | asserted | `s7` |
| `c101` | asserted | `s1` |
| `c102`–`c112` | asserted | `s3` |
| `c113`–`c115`, `c120` | contested | `s1`, `s3` |
| `c118` | contested | `s2`, `s3` |
| `c119` | contested | `s1`, `s2`, `s3` |
| `c121`–`c127` | asserted | `s4` |
| `c116`, `c117` | contested | `s1`, `s4` |
| `c128`–`c130` | asserted | `s5` |
| `c145` | contested | `s1`, `s5` |
| `c131`–`c137` | asserted | `s6` |
| `c146` | contested | `s1`, `s6` |
| `c143`, `c144` | contested | `s1`, `s2` |
| `c138` | insufficient | `s4`, `s5` |
| `c139` | insufficient | `s4`, `s5` |
| `c140` | insufficient | `s3` |
| `c141` | insufficient | `s6` |

## Open questions

- Tavily returned HTTP 432 for all five searches, so this session has no Tavily snippets. The Firecrawl search's forum threads and the current release notes were not opened (c139).
- The two-million sentence is on the abs page labeled v2, revised 6 Feb 2024. The v1 abstract, submitted 19 Apr 2023, was not opened (c111, c114).
- The description links the PDFs. This session opened the abs pages and did not open `https://arxiv.org/pdf/2304.11062.pdf` or `https://arxiv.org/pdf/2304.03442.pdf` (c92, c93, c140).
- No opened page states about 4,000 tokens for chat GPT3.5 (c138).
- The newsletter, social, sponsorship, and workstation links were not opened (c142).

## Downstream notes

### Course platform

- Keep three memory methods apart. He says pass context in the prompt, use the compression method from the earlier agents paper, or wait for the hybrid paper (c62, c63, c64).
- The opened abs page for `2304.11062` states two million tokens as recurrent memory augmentation of a pre-trained transformer, on a version revised 6 Feb 2024. It does not state a hybrid of recurrent neural networks and transformers, and it does not state that the paper was published on 24 Apr 2023 (c106, c108, c113, c114).
- His 8,000 and 32,000 and the March 14, 2023 post's 8,192 and 32,768 are two pairs. His September 2020 line and that post's September 2021 cutoff are two dates (c20, c35, c116, c117, c122, c123, c126).
- The about 4,000 token figure is still a caption figure. Neither the GPT-4 post nor the Introducing ChatGPT post states it (c19, c138).

### Market research

- The March 14, 2023 GPT-4 post prices gpt-4 at $0.03 per 1k prompt tokens and $0.06 per 1k completion tokens, and gpt-4-32k at $0.06 and $0.12. The captions state no dollar amount (c42, c121, c124).
- The same post gives Plus subscribers an unnumbered usage cap and says GPT-4 does not learn from its experience (c125, c126).
- The description's paper link resolves to arXiv `2304.11062`. The retrieved abs page's this-version date is 6 Feb 2024, and its v1 line is 19 Apr 2023 (c93, c104, c105).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for K5wMUGzgpOs | `matthew-berman/K5wMUGzgpOs.txt` |
| `s2` | The Biggest Problem for AGI Just Got Fixed! | `https://www.youtube.com/watch?v=K5wMUGzgpOs` |
| `s3` | Scaling Transformer to 1M tokens and beyond with RMT | `https://arxiv.org/abs/2304.11062` |
| `s4` | GPT-4 | `https://openai.com/index/gpt-4-research/` |
| `s5` | Introducing ChatGPT | `https://openai.com/index/chatgpt/` |
| `s6` | Generative Agents: Interactive Simulacra of Human Behavior | `https://arxiv.org/abs/2304.03442` |
| `s7` | Matthew Berman timeline, index 41 and index 34 | `knowledge/timeline/matthew-berman.md` |

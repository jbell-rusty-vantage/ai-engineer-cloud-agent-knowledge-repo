# What the sixty-third Matthew Berman upload adds to the channel timeline

## Question

What does video dzOJL7KVkkM add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 63, `dzOJL7KVkkM`, with no summarizing video open and no unfinished Matthew Berman branch ahead of `origin/main`. The transcript object is `matthew-berman/dzOJL7KVkkM.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. The object is 8,763 bytes and 233 lines. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. One Tavily search was sent and returned HTTP 432 with no snippets. No further Tavily search was sent (c190). Five Firecrawl opens followed: the watch page, the Voyager PDF linked from the description, the Voyager project page, the GitHub repository, and the MineDojo page. The PDF extract is the first 30 pages. Search snippets were not used as facts. `published_on` is `datePublished`.

`npm run verify:environment` reported Node v22.24.0 where the repository asks for Node 24. `storage:context` still read the object (c240).

## Findings

This is the sixty-third timeline entry. `published_on` is 2023-05-28, one day after index 62's 2023-05-27 (c111, c200). `datePublished` and `uploadDate` are both 2023-05-28T06:58:15-07:00, which is 2023-05-28T13:58:15Z, so the UTC calendar date is also 2023-05-28. The visible Uploaded at line is 2023-05-28 and the visible Published at line is empty. A timezone field is America/New_York. `published_on` follows `datePublished`. Storage `created_at` was not used (c111). The watch-page title is Self-Learning AI 🤯 In Minecraft. NVIDIA Changes The Game Forever. and the channel is Matthew Berman (c110). The title matches the order file (c116). The visible length is 08:26 and the duration metadata is PT8M26S. Those strings state the same eight minutes and twenty-six seconds (c112). `og:url` is the watch URL (c114). The category is Science & Technology. On the watch page retrieved 2026-12-15 the visible counts are 15996 views and 605 likes. Those are retrieval counts (c113).

Index 62 was the weekly roundup. This caption file does not continue it. Index 61 was the generative-agents Short, and index 34, `Se6KFn1Nni4`, `published_on` 2023-04-11, is the autonomous-NPCs walkthrough. He says a few weeks ago he made a video about a paper about autonomous agents. The caption file does not name that video. The description labels `https://www.youtube.com/watch?v=Se6KFn1Nni4` as AI + Video Games (c66, c67, c118, c200). Index 32 was the AutoGPT install. This caption uses Auto GPT as a method he says they borrowed and as a baseline. It does not repeat the install. No earlier timeline entry names Voyager or Minecraft (c200).

What this upload adds is the first Voyager walkthrough: three pillars, a skill library, four-round self-correction, three named baselines, map and tech-tree comparisons, and three limitations. The concrete page claim is the abstract sentence: Voyager explores, acquires diverse skills, and makes novel discoveries without human intervention, through an automatic curriculum, a skill library of executable code, and iterative prompting, and it obtains 3.3× more unique items, travels 2.3× longer distances, and unlocks tech-tree milestones up to 15.3× faster (c131, c132).

### What he says

He says ChatGPT is now in Minecraft, that these generative agents can traverse, mine, build, and explore, and that the result is absolutely incredible. A new paper called Voyager shows the technique. He will review it and look at examples (c1, c2, c3, c4, c5). He says the paper promises LLM-powered agents that continuously learn in a Minecraft world, explore, acquire diverse skills, and make novel discoveries with zero human intervention. He says the technique has three pillars (c6, c7, c8).

The first pillar is an automatic curriculum. He says they use GPT-4, and the internet-scale knowledge inside GPT-4, to propose tasks. He then says that knowledge comes from Minecraft: more than 100 million active players, 730,000 YouTube videos with 2.2 billion words of English transcripts, 7,000 Wikipedia pages, and 340,000 Reddit posts with 6.6 million comments. The caption writes those counts with a space in the thousands. He says GPT-4 is trained on that Minecraft information (c9, c10, c11, c12, c13, c14, c15).

The second pillar is a skill library. He says they prompt chat cpt4, written with a space, for descriptions of skills such as mining, building, and crafting, and for the code that executes them (c16, c17). The third is an iterative prompting mechanism. He says they took a page out of Auto GPT: prompt ChatGPT for the description and the code, execute it, and pass errors back until it is right. He says chat EBT checks its own work, and that Auto GPT both assigns the task and critiques what could go wrong (c18, c19, c20, c21, c22).

He reads the curriculum prompt. It encourages diverse behavior and constraints. The lines he reads say the ultimate goal is to discover as many diverse things as possible, and that the next task should not be too hard if the agent lacks resources or skills. He says the prompt includes inventory, equipment, nearby things, enemies, time, health, hunger, and position, plus completed and failed tasks. He says they leverage GPD 3.5, spelled GPD, to self-ask from the agent's state and self-answer from a Wiki knowledge base, then pass that context to GPT-4 (c23, c24, c25, c26, c27, c28).

He calls the skill library the coolest part and reads that increasingly complex tasks need a library as a basis for learning. He says new skills go into a vector database: an embedding of the description is the key, GPT-4 writes the code stored as the value, and his example is building a house. Successes accumulate. He says self-reflection gets up to four chances (c29, c30, c31, c32, c33, c34, c35, c36).

He calls iterative prompting the crux and reads three feedback types. Environment feedback, in his example: I cannot make an iron chest plate because I need seven more iron ingots. Execution errors go back into ChatGPT. Self-verification uses another GPT-4 agent instead of a hand-written success checker. He says it is verifying its own code (c37, c38, c39, c40, c41, c42). His success example is mining coal ore, success true, five coal in the inventory. His failure example is a spyglass. The caption also writes spy glass. The critique needs two copper ingots and one amethyst shard, the inventory has three copper ingots and no amethyst shards, and the caption writes the next step as find in mind an amethyst shard underground. He says this repeats for four rounds of co-generation, then they query the curriculum for another task (c43, c44, c45, c46, c47).

He names three baselines, written bass lines. ReAct uses Chain of Thought prompting. The next, written reflection, is built on ReAct and uses multiple agents for self-reflection. The third is Auto GPT. He says Voyager outperformed them, written outper performed. The others stayed in a small part of the map. Voyager traversed 2.3 times longer distances, discovered 63 unique items within 160 prompting iterations, 3.3 times as many novel items as its counterparts, and unlocked the wooden level 15.3 times faster, the stone level 8.5 times faster, and the iron level 6.4 times faster. He says it was the only one to unlock the diamond level. The caption writes have on unlocked (c48, c49, c50, c51, c52, c53, c54, c55, c56, c57, c58, c59).

He names three limitations. Cost: GPT-4 API calls are expensive, as in the autonomous-agents paper, and this setup uses a lot of them. He states no dollar price. Inaccuracies: they still get things wrong, get stuck, and fail to generate the correct skill. Hallucinations: a copper sword or a copper chest plate, which he says do not exist, and calls to functions that do not exist (c60, c61, c62, c63, c64, c65). He says this paper goes further by putting the idea in a real game people can use today, and that the code is available right now. He calls it another example of artificial intelligence and video games coming together, and he wants fully autonomous agents built natively into games. He says the description will link the paper, the videos, and the game environment (c68, c69, c70, c71, c72). The last line is the word foreign (c76).

The order-file title contains NVIDIA. The caption file does not contain NVIDIA, an author, an arXiv id, a GitHub URL, MineDojo, or Mineflayer (c73, c74, c75).

### What the opened pages say

The description prose says the video reviews a research paper that mines, explores, and builds substantially better than previous AI attempts. That prose does not contain Voyager or NVIDIA. The links are the project site, the PDF, `https://github.com/MineDojo/Voyager`, `https://minedojo.org/`, and the index-34 video (c117, c118). The keyword list does not contain nvidia (c119).

The PDF title is VOYAGER: An Open-Ended Embodied Agent with Large Language Models. The extracted author line names Guanzhi Wang, Yuqi Xie, Yunfan Jiang, Ajay Mandlekar, Chaowei Xiao, Yuke Zhu, Linxi "Jim" Fan, and Anima Anandkumar. The extracted affiliation line is 1 NVIDIA, 2 Caltech, 3 UT Austin, 4 Stanford, and 5 UW Madison (c130). The abstract says Voyager continuously explores, acquires diverse skills, and makes novel discoveries without human intervention, through an automatic curriculum, a skill library of executable code, and iterative prompting that uses environment feedback, execution errors, and self-verification. It interacts with GPT-4 via blackbox queries (c131). It obtains 3.3× more unique items, travels 2.3× longer distances, and unlocks tech-tree milestones up to 15.3× faster than prior SOTA (c132). The results text says 63 unique items within 160 prompting iterations, 3.3× many novel items compared with its counterparts, then wooden 15.3× faster, stone 8.5× faster, iron 6.4× faster, and that Voyager is the only one to unlock diamond (c133, c134). Table 1 averages prompting iterations over three trials inside a cap of 160. The Voyager row is wooden 6 ± 2 (3/3), stone 11 ± 2 (3/3), iron 21 ± 7 (3/3), and diamond 102 (1/3). AutoGPT's diamond cell is N/A (0/3). ReAct and Reflexion are N/A (0/3) on all four levels (c135).

The environment-feedback sentence is: I cannot make an iron chestplate because I need: 7 more iron ingots (c136). Self-verification instantiates another GPT-4 agent instead of hand-written success checkers (c137). After 4 rounds of code generation, the curriculum is queried for another task (c138). Section 2.1 says GPT-3.5 self-asks and self-answers, chosen over GPT-4 for standard NLP tasks because of budget, and that paragraph does not mention a wiki (c139). Appendix A.3.2 pairs each question with a wiki document and says using a wiki knowledge base is optional (c140). The skill library is a vector database whose key is a GPT-3.5 embedding of the program description and whose value is the program. GPT-4 generates and verifies the skill (c141). The coal task is Mine 5 coal ores, success true, with 5 coal in the inventory. The spyglass critique is Find and mine an amethyst shard underground (c142, c143). Hallucinations name a copper sword and a copper chestplate, items that do not exist, and calls to functions that are not in the control APIs (c144). The cost paragraph says the GPT-4 API incurs significant costs and is 15× more expensive than GPT-3.5. It states no dollar price (c145). The inaccuracies paragraph says the agent still gets stuck and fails to generate the correct skill (c146). ReAct uses chain-of-thought prompting. Reflexion is built on ReAct with self-reflection. That sentence does not say multiple agents (c147, c148). The simulation is built on MineDojo and uses Mineflayer. The named APIs are gpt-4-0314 and gpt-3.5-turbo-0301 (c149, c150). The curriculum goal in the prose is discovering as many diverse things as possible. The current-state list includes nearby blocks and entities and biome, and it does not say enemies (c151, c152). The 30-page extract does not contain the corpus counts (c153).

The project page lists the same eight authors and the affiliation line 1NVIDIA, 2Caltech, 3UT Austin, 4Stanford, 5ASU. UW Madison is not on that page. It links `https://arxiv.org/abs/2305.16291`. That abstract page was not opened. Its abstract repeats the without-human-intervention sentence and the 3.3x, 2.3x, and 15.3x figures (c160, c161, c162).

The README says the repository provides Voyager code under the MIT License. The LICENSE file was not opened. The install block requires Python ≥ 3.9 and Node.js ≥ 16.13.0 and prints `git clone https://github.com/MineDojo/Voyager`, `cd Voyager`, and `pip install -e .`. The disclaimer says the project is strictly for research and is not an official product from NVIDIA. The BibTeX year is 2023 and the journal line is arXiv preprint arXiv:2305.16291. The retrieved README does not contain 2023-05-28 (c170, c171, c172, c173, c174).

The MineDojo page says Minecraft has more than 100M active players, who have collectively generated an enormous wealth of data, and that MineDojo features a database collected from the internet. The cards say 730K YouTube videos with 2.2B words in English transcripts, ~7K Wiki pages, and 340K Reddit posts with 6.6M comments in r/Minecraft. The page does not say GPT-4 was trained on that database. The heading says NeurIPS 2022 Outstanding Paper Award, the footer says ©2022, and the page links `https://arxiv.org/abs/2206.08853`. That paper was not opened (c180, c181, c182, c183, c184, c185).

### Where the sentences do not match

Zero human intervention and without human intervention do not state one string (c7, c131, c210). The corpus counts are on the MineDojo page in abbreviated form. They are not in the opened Voyager extract. His sentence that GPT-4 is trained on them is not on the MineDojo page (c15, c153, c184, c211). 7,000 Wikipedia pages and ~7K Wiki pages do not state one string (c13, c182, c212). 100 million and 100M, 730,000 and 730K, 2.2 billion and 2.2B, and 6.6 million and 6.6M do not state one string, and he does not say r/Minecraft (c11, c12, c14, c180, c181, c183, c213).

Your ultimate goal, and the paper's discovering as many diverse things as possible, do not state one string. The extracted prompt fragment says My ultimate goal is, and the columns are interleaved (c24, c151, c214). Enemies nearby, and nearby blocks and entities plus biome, do not state one list (c26, c152, c215). He says GPT-4 creates the embedding. The paper says GPT-3.5 generates that embedding and GPT-4 generates the program (c33, c141, c216). Iron chest plate and seven, and iron chestplate and 7, do not state one string (c39, c136, c217). Find in mind, and Find and mine, do not state one critique (c46, c142, c218). Co-generation, and code generation, do not state one string (c47, c138, c219). Multiple agents, and the Reflexion sentence, do not state one sentence (c50, c148, c220). 3.3 times as many novel items, 3.3× many novel items, and 3.3× more unique items do not state one string (c56, c132, c133, c221).

The title contains NVIDIA. The captions and the description prose do not. The PDF and the project page list NVIDIA as affiliation 1. The README says this is not an official NVIDIA product (c73, c110, c117, c130, c160, c172, c222). The PDF extract says affiliation 5 is UW Madison. The project page says 5ASU (c130, c160, c223). He puts a Wiki knowledge base in the sentence he reads. Section 2.1 does not. The appendix says the wiki is optional (c28, c139, c140, c224). He says the code can be used right now. The README retrieved on 2026-12-15 provides the code and does not date that sentence to the upload (c69, c170, c174, c225). He does not state 15×. The PDF does (c60, c145, c226). GPD 3.5, chat cpt4, and chat EBT are not the paper's GPT-3.5 and GPT-4 (c77, c227). The diamond sentence matches the results prose. Table 1 records 102 (1/3), not a success on every trial (c59, c134, c135, c228). `published_on` is 2023-05-28. The MineDojo footer is ©2022. The BibTeX year is 2023. Neither abstract page was opened, so neither date is a submission day (c111, c173, c185, c229, c230, c231).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c60`, `c62`–`c66`, `c68`–`c72`, `c76`, `c77` | asserted | `s1` |
| `c61`, `c67`, `c73`–`c75` | insufficient | `s1` |
| `c110`–`c114`, `c117`–`c119` | asserted | `s2` |
| `c116` | asserted | `s2`, `s8` |
| `c130`–`c153` | asserted | `s3` |
| `c160`–`c162` | asserted | `s5` |
| `c170`–`c174` | asserted | `s4` |
| `c180`–`c185` | asserted | `s6` |
| `c190` | asserted | `s7` |
| `c200` | asserted | `s9` |
| `c210`, `c214`–`c221`, `c224`, `c226`–`c228` | contested | `s1`, `s3` |
| `c211` | contested | `s1`, `s3`, `s6` |
| `c212`, `c213` | contested | `s1`, `s6` |
| `c222` | contested | `s1`, `s2`, `s3`, `s4`, `s5` |
| `c223` | contested | `s3`, `s5` |
| `c225` | contested | `s1`, `s4` |
| `c229` | contested | `s2`, `s4`, `s6` |
| `c230` | insufficient | `s4`, `s5` |
| `c231` | insufficient | `s6` |
| `c232` | insufficient | `s4` |
| `c233` | insufficient | `s5` |
| `c240` | asserted | `s10` |

## Open questions

The arXiv abstract `2305.16291` was not opened, so the submission day is not on this record (c161, c173, c230). The MineDojo paper `2206.08853` was not opened (c185, c231). The LICENSE file was not opened, so the README's MIT sentence is not the license body (c170, c232). A Forbes URL on the project page contains `2023/05/29` in the path. That article was not opened (c233). No opened page is a copy of the repository as it stood on 2023-05-28 (c174, c225). Affiliation 5 is UW Madison in the PDF extract and ASU on the project page (c223).

## Downstream notes

### Course platform

- This is the first Minecraft and Voyager entry. Index 34 is the autonomous-NPCs video the description links. Index 32 is the AutoGPT install this caption treats as a baseline. This upload does not replace either (c19, c66, c118, c200).
- Caption spellings stay the record of what he says: chat cpt4, chat EBT, GPD 3.5, bass lines, co-generation, and find in mind. The paper uses GPT-4, GPT-3.5, baselines, code generation, and Find and mine (c21, c28, c46, c47, c48, c227).
- The sentence a primary page supports is the abstract: without human intervention, three components, 3.3× more unique items, 2.3× longer distances, and tech-tree milestones up to 15.3× faster (c131, c132). His zero, and his 3.3 times as many novel items, are not those strings (c210, c221).
- The player, video, wiki, and Reddit counts are MineDojo card text. They are not a sentence that GPT-4 was trained on that database, and they are not in the opened Voyager extract (c15, c153, c180, c184, c211).

### Market research

- The PDF and the project page both list NVIDIA as affiliation 1 for this author block. The title says NVIDIA. The captions and the description prose do not. The retrieved README says the project is not an official NVIDIA product (c130, c160, c172, c222).
- The PDF names the APIs gpt-4-0314 and gpt-3.5-turbo-0301 and says the GPT-4 API is 15× more expensive than GPT-3.5. It states no dollar price. He states no dollar price and does not state 15× (c61, c145, c150, c226).
- The repository retrieved on 2026-12-15 provides Voyager code, requires Python ≥ 3.9 and Node.js ≥ 16.13.0, and prints `pip install -e .` after a clone. That retrieval is not dated to 2023-05-28 (c171, c174, c225).
- MineDojo's page dates the database project to NeurIPS 2022 and ©2022. Those dates are not `published_on` (c185, c229).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for dzOJL7KVkkM | `matthew-berman/dzOJL7KVkkM.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=dzOJL7KVkkM` |
| `s3` | Voyager PDF | `https://voyager.minedojo.org/assets/documents/voyager.pdf` |
| `s4` | MineDojo/Voyager README | `https://github.com/MineDojo/Voyager` |
| `s5` | Voyager project page | `https://voyager.minedojo.org/` |
| `s6` | MineDojo homepage | `https://minedojo.org/` |
| `s7` | Tavily HTTP 432 capture | run capture `tavily-voyager-arxiv.json` |
| `s8` | Publication order | `knowledge/ledger/matthew-berman/publication-order.jsonl` |
| `s9` | Timeline entries 32, 34, 61, and 62 | `knowledge/timeline/matthew-berman.jsonl` |
| `s10` | Environment check | run capture `verify-environment.txt` |

# What the fifty-eighth Matthew Berman upload adds to the channel timeline

## Question

What does video xY42vbH_zCw add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 58, `xY42vbH_zCw`, with no summarizing video open. The transcript object is `matthew-berman/xY42vbH_zCw.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. The object is 20,235 bytes. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. One Tavily search was sent and returned HTTP 432, a plan usage limit, with no snippets. No further search was sent (c160). Five Firecrawl opens followed: the watch page, the arXiv abstract linked from the description, the unversioned PDF, the GitHub repository linked from the description, and the v1 PDF. The v1 PDF is the version submitted 17 May 2023, before `published_on`. The unversioned PDF is the file the abstract page identifies as v2, revised 3 Dec 2023. Search snippets were not used as facts. `published_on` is the `datePublished` calendar date.

`npm run verify:environment` reported Node v22.24.0 where the repository asks for Node 24. `storage:context` still read the object.

## Findings

This is the fifty-eighth timeline entry. `published_on` is 2023-05-23, two days after index 57's 2023-05-21 (c111, c180). `datePublished` and `uploadDate` are both 2023-05-23T07:27:23-07:00. That instant is 2023-05-23T14:27:23Z, so the UTC calendar date is also 2023-05-23. The visible Uploaded at line is 2023-05-23 and the visible Published at line is empty. `published_on` follows `datePublished`. Storage `created_at` was not used (c111). The watch-page title is New Prompt Achieves 🚀 900% Logic & Reasoning Improvement (GPT-4) and the channel is Matthew Berman (c110). The title matches the order file, including 900% and GPT-4 (c116). The length field is 19:24 and the metadata duration is PT19M25S. Those strings do not state the same duration (c112). The category is Science & Technology. On the watch page retrieved 2026-12-15 the visible counts are 86553 views and 2972 likes. Those are retrieval counts (c113).

Index 57 was the DarkBERT walkthrough. A search of the committed timeline through entry 57 found no tree of thought, tree of thoughts, Game of 24, or fournumbs (c180). Index 8 already walked a prompt guide whose opened pages link Chain-of-Thought and Self-Consistency. Index 34 walked the generative-agents paper he calls simulacra, including an importance weight. This caption file does not contain dark web, DarkBERT, cohesive, Google Docs, sponsored, stable studio, yarn, senate, hearing, or Tor Browser (c90). What this upload adds is the first Tree of Thoughts paper walkthrough on the timeline. He reads Game of 24 rates, a creative-writing comparison, crossword scores, and a local install of a repository he attributes to Kai Gomez, after saying the paper's own code page was not released yet (c4, c14, c46, c76, c180).

The concrete page claim is the v1 abstract sentence on Game of 24. GPT-4 with chain-of-thought prompting only solved 4% of tasks, and the method achieved a success rate of 74%. The v1 title is Tree of Thoughts: Deliberate Problem Solving with Large Language Models. The v1 author block is Shunyu Yao, Princeton University; Dian Yu, Google DeepMind; Thomas L. Griffiths, Princeton University; Jeffrey Zhao, Google DeepMind; Izhak Shafran, Google DeepMind; Yuan Cao, Google DeepMind; and Karthik Narasimhan, Princeton University (c120, c121, c122). The abstract page says submitted 17 May 2023 (v1) and last revised 3 Dec 2023 (v2). The v1 PDF prints the code URL `https://github.com/ysymyth/tree-of-thought-llm`. That repository was not opened. The v2 PDF and the abstract page print `https://github.com/princeton-nlp/tree-of-thought-llm`. That repository was not opened either (c123, c140, c142, c201).

### What he says

He welcomes viewers back and says a new research paper out of Google deepmind and Princeton aims to completely append the way people think about prompt engineering, and to make large language models do logic, problem solving, and reasoning more like the human brain. He says he will walk the paper, look at samples and results, and show a GitHub repo that implements tree of thought prompting. The title he reads is tree of thoughts, deliberate problem solving with large language models. He says it lets the model think through a problem before solving it (c1, c2, c3, c4, c5).

He says a large language model predicts the next text, which breaks down on logical, reasoning, and math problems where left-to-right decisions fail. Tree of thought, he says, examines paths, chooses the best, and outputs the solution. He reads that models stay confined to token-level left-to-right decisions during inference, and that they fall short when a task needs exploration, strategic look-ahead, or when the first decision is pivotal. Chain of Thought, he says, was already a prompt that asks for the steps between the prompt and the solution. He reads that tree of thought allows LMS to consider multiple reasoning paths, self-evaluate, look ahead, and backtrack to make Global choices. He says it is not linear. The three tests are game of 24, creative writing, and crossword puzzles (c6, c7, c8, c9, c10, c11, c12, c13).

He reads that in Game of 24, gpt4 with Chain of Thought solved four percent of tasks, and the method reached 74 percent. He calls that an incredible improvement. He then describes input-output prompting, Chain of Thought, and self-consistency. One caption line spells that third method self-consistency train of thought, and he says it keeps the result that comes up most often. Tree of thought, he says, builds several top-level solutions, marks failing nodes in red, goes back, and continues. He says it requires coding and produces better results. He says he will skip the math and the background section that names input output, Chain of Thought, and self-consistency Chain of Thought (c14, c15, c16, c17, c18, c19, c20, c21, c22).

The four components he names are thought decomposition, the thought generator, the state evaluator, and the search algorithm. Decomposition breaks a problem into steps, which he compares to a person splitting a math problem. The generator proposes solutions for one step. The evaluator uses the same model to judge a path good, bad, or in between. He reads that a deliberate heuristic can be more flexible than programmed rules and more sample efficient than learned models. One method asks for a value from 1 through 10. The other asks whether a state is sure, likely, or impossible (c23, c24, c25, c26, c27, c28).

Game of 24, as he defines it, uses four numbers and addition, subtraction, multiplication, and division to obtain 24. The example is 4, 9, 10, and 13, solved as 10 minus 4 equals 6, times 13 minus 9 equals 4, and 6 times 4 equals 24. He says 1, 2, and 3 are too small to reach 24, and that the model can vote on the best leaf. One caption line says breath for a search. A later line says the fourth component is breadth first or depth first. He explains breadth as one level across, and depth first as going down a branch before turning back (c29, c30, c31, c32, c33, c34, c35).

He says they scraped fournumbs.com, about 1300 games, ranked easiest to hardest, and took the top 100 hardest, with five in-context examples. On the chart, 4 plus 9 equals 13 leaves 10, 13, and 13, which is red and stops. A green step, 10 minus 4 equals 6, leaves 6, 9, and 13, then 13 minus 9 equals 4, and 4 times 6 equals 24. Another branch, 13 minus 6 equals 7, leaves 7 and 9 and fails (c36, c37, c38, c39, c40).

The baselines he reads are input-output with five examples, Chain of Thought with three intermediate equations on two remaining numbers, self-consistency as the majority of 100 Chain of Thought samples, and an iterative-refine approach on an IO sample for at most 10 iterations. His gloss of that last baseline says they take a hundred Chain of Thought samples and keep the consistent one. The chart lines he reads are IO at 7.3 percent, Chain of Thought at four percent, self-consistency at nine percent, tree of thought with a breath of one at forty five percent, and a breath of five at seventy four percent. He calls seventy four percent a 10x improvement over input-output prompting. He says Chain of Thought with best of 100 did pretty well at 49, with no percent word on that 49, and that best of 100 uses a ton of prompting (c41, c42, c43, c44, c45, c46, c47, c48, c49).

The creative-writing task takes four random sentences and should end four paragraphs with those sentences. He says the sentences come from randomwordgenerator.com, a hundred of them, scored by a gpt4 zero-shot one-to-ten coherency prompt and by human judgment. He reads the handstand, seared-steak, sign-language, and perception sentences, five plans, and says plan two gets the most votes. He says tree of thought outperforms input-output and Chain of Thought on the gpt4 scores and also wins the human comparison. He states no numeric coherency score (c50, c51, c52, c53, c54, c55, c56, c57, c58).

For crosswords he reads 5x5 mini crosswords, measured by letters, words, and games in table 3. Input-output and Chain of Thought are under a word-level success rate of less than 16 percent. Tree of thought reaches a word-level success rate of 60, with no percent word on that 60, and solves 4 out of 20 games. In table three he reads input-output at zero percent of the game solved, Chain of Thought at one percent, and tree of thought at twenty percent. He says IO and cot cannot try other clues, change a decision, or backtrack, and that every crossword answer depends on the others (c59, c60, c61, c62, c63, c64).

He reads that the method considers multiple feasible plans and proceeds with the promising ones, and he glosses that as thinking ahead and backtracking. He says self-reflection, using llms to judge their own predictions, is becoming important. He points to a video a bunch of videos ago about autonomous agents and the simulacra paper, where the model ranked insights and Memories by importance. He says the paper references a reflections paper in which language models give feedback on their own candidates (c65, c66, c67, c68, c69).

On limits, he says deliberate search might not be necessary for tasks gpd4 already does well, and that as models get better past gpt4 these complex prompting structures might not be necessary. The captions spell that phrase complex X prompting structures. He says tree of thought costs more in resources and gpd4 API costs than sampling, and that the modular setup lets a user trade performance against cost. He states no dollar amount (c70, c71, c72, c73).

He says the paper's GitHub link, a code repo with all prompts, says the code will be cleaned and released soon, in a few days, and that the note was four days ago. He then shows a repository by Kai Gomez named tree of thoughts, which he has tested locally and finds sometimes confusing. The install is a git clone in Visual Studio Code, cd into tree of thoughts, and the file example.pi. He gets a key from open api.com and says he will revoke it before publishing. He sets V2 false, leaves API base blank, and says to run pip install open Ai. The settings he names are breadth first search, depth first search, Chain of Thought versus propose, and voting or value. The sample problem uses 1, 2, 6, and 9 to obtain 24. He says the description will link the repository and the paper (c74, c75, c76, c77, c78, c79, c80, c81, c82, c83, c84).

The caption file spells Google deepmind, Princeton, gpt4, and gpd4. It does not contain Princeton University, the joined spelling GPT-4, 900, a percent sign, a URL, an author name, or the name Matthew Berman. The order-file title is not a caption sentence (c85, c86, c89, c91).

### What the opened pages say

The description says the video reviews a recently published paper from Google Deepmind and Princeton about a prompting technique for logic and reasoning with ChatGPT (GPT-4), and that he will show how to install and run code. The Links lines are Paper `https://arxiv.org/abs/2305.10601` and GitHub `https://github.com/kyegomez/tree-of-thoughts`. The description does not contain 900, Kai Gomez, or fournumbs. It does not say the video is sponsored (c114, c115, c117).

The v1 PDF title and the 4% and 74% sentence are the claim above (c120, c122). The task setup scrapes 4nums.com, which has 1,362 games sorted from easy to hard by human solving time, and tests relatively hard games indexed 901-1,000. The baselines are an IO prompt with 5 in-context examples, CoT with 3 intermediate equations each operating on two remaining numbers, CoT self-consistency as the majority of 100 CoT samples, and iterative-refine on an IO sample for at most 10 iterations (c125, c126). Table 2 lists IO 7.3%, CoT 4.0%, CoT-SC (k=100) 9.0%, ToT (b=1) 45%, ToT (b=5) 74%, IO + Refine (k=10) 27%, IO (best of 100) 33%, and CoT (best of 100) 49%. The prose says a breadth of b = 1 reaches 45% and b = 5 reaches 74%, and that best of 100 CoT samples reach 49% (c124, c127, c128).

The value prompt generates a scalar, for example 1-10, or a classification sure/likely/impossible. The search algorithms named in the body are breadth-first search (BFS) and depth-first search (DFS). The third-alternative sentence says a deliberate heuristic can be more flexible than programmed rules and more sample-efficient than learned models (c136, c137).

Creative writing samples random sentences from randomwordgenerator.com to form 100 inputs. Evaluation is a GPT-4 zero-shot 1-10 score or human judgments. The LM samples 5 different plans and votes 5 times. Figure 4 prints the handstand, seared-steak, sign-language, and perception sentences. Plan 1 is marked 0/5 votes. Plan 2 is marked 3/5 votes, and the figure says the best choice is 2. Average GPT-4 scores across 100 tasks are ToT 7.56, IO 6.19, and CoT 6.93. Humans prefer ToT over CoT in 41 of 100 pairs, CoT over ToT in 21, and call 38 pairs similarly coherent (c129, c130, c131, c132).

Table 3 lists letter, word, and game success. IO is 38.7, 14, and 0. CoT is 40.6, 15.6, and 1. ToT is 78, 60, and 20. The prose says IO and CoT have a word-level success rate less than 16%, while ToT reaches 60% and solves 4 out of 20 games (c133, c134). The limitations section says deliberate search such as ToT might not be necessary for many tasks that GPT-4 already excels at, and that ToT requires more resources, for example GPT-4 API cost, than sampling methods, while users can customize the performance-cost tradeoff. A footnote says experiments were done between May 5 and May 16, 2023 (c135, c138). The v1 PDF does not contain 10x, 900, ChatGPT, cleaned and released, Kai, or example.py (c139).

The abstract page, opened because the description links it, says submitted on 17 May 2023 (v1) and last revised 3 Dec 2023 (this version, v2). The comments say NeurIPS 2023 camera ready version and print the princeton-nlp code URL. The citation author order on that page is Yao, Yu, Zhao, Shafran, Griffiths, Cao, Narasimhan (c140). The unversioned PDF extract starts Yao, Yu, Zhao, Griffiths, Shafran, Cao, Narasimhan, and its code URL is the princeton-nlp repository. The v1 author block places Thomas L. Griffiths before Jeffrey Zhao, and its code URL is the ysymyth repository (c141, c142).

The GitHub page linked from the description is `kyegomez/tree-of-thoughts`. The page title says a plug-in implementation that elevates model reasoning by atleast 70%. The body says GPT-4 with chain-of-thought prompting solved 4% of Game of 24 puzzles and Tree of Thoughts solved 74%. It says the project now ships inside Swarms as `TreeOfThoughts`. Install is `pip3 install -U swarms`, then an `OPENAI_API_KEY` in a `.env` file. The quickstart sets `model_name` to `gpt-5.4`, and the sample task uses 4, 9, 10, and 13. Search is `bfs` or `dfs`, generation is `propose` or `sample`, and evaluation is `value` or `vote`. The license link text is Apache 2.0. The LICENSE file body was not opened. The extracted page does not contain example.pi, example.py, git clone, pip install openai, V2 false, the name Kai Gomez, or a publication date. It links the authors' implementation at princeton-nlp, which was not opened (c150, c151, c152, c153, c154, c155).

### Where the sentences do not match

fournumbs.com, about 1300 games, and the top 100 hardest do not match 4nums.com, 1,362 games, and indices 901-1,000. Indices 901-1,000 are not the last 100 games of a 1,362-game list (c36, c125, c190). breath of one and breath of five do not match a breadth of b = 1 and b = 5. The captions also contain the words breadth first (c33, c35, c46, c128, c191). The caption score 49, with no percent word, and the table cell 49% do not state one printed figure. The same is true of word-level 60 and 60% (c49, c62, c127, c134, c192, c193).

He calls seventy four percent a 10x improvement over the 7.3 percent input-output line. The title says 900%. The v1 PDF states 7.3% and 74% and does not contain 10x or 900. The description says far greater accuracy and does not say 900%. Those texts do not state one improvement label (c47, c110, c114, c124, c139, c194). His gloss that iterative refine means a hundred Chain of Thought samples does not match the paper's split between CoT-SC at 9.0% and IO + Refine (k=10) at 27% (c44, c126, c127, c195).

Kai Gomez, the path `kyegomez`, and a page that does not print the name Kai Gomez do not state one person. example.pi, git clone, pip install open Ai, and V2 false do not match `pip3 install -U swarms`, a `.env` key, and `gpt-5.4`. The current README has no date, so it is this retrieval and not a file dated 2023-05-23 (c76, c78, c80, c81, c151, c152, c196, c197). Google deepmind and Princeton do not state the v1 split between Princeton University and Google DeepMind, and the captions name no author. gpt4 and gpd4 do not match the paper's GPT-4. The description adds ChatGPT (GPT-4), which the captions do not contain (c85, c86, c114, c121, c198, c199).

`published_on` is 2023-05-23. v1 was submitted 17 May 2023. The experiment footnote is May 5-16, 2023. v2 was revised 3 Dec 2023. Those are not one date (c111, c138, c140, c200). The caption line that the code will be cleaned and released soon, four days ago, is not a sentence in the v1 PDF. The ysymyth repository that v1 prints was not opened, and the princeton-nlp URL on the current abstract was not opened (c74, c75, c123, c139, c201).

Plan 1's last line on the page says different perceptions of others. He says perception of each other. Plan 2's wording matches the page more closely, and the figure marks Plan 2 at 3/5 votes and says the best choice is 2. Vote counts for plans 3, 4, and 5 are not in the extracted figure text (c55, c56, c131, c132, c202). The caption verb append is not in the v1 PDF (c1, c139, c203). The caption spelling train of thought and the paper's CoT-SC do not state one name (c18, c126, c204). His on-screen problem uses 1, 2, 6, and 9. The paper's running example and the current README quickstart use 4, 9, 10, and 13 (c30, c83, c154, c205).

One Tavily search for the query tree of thoughts deliberate problem solving with large language models returned HTTP 432. The error says this request exceeds the plan's set usage limit. No snippets were returned, and no further search was sent (c160).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c84` | asserted | `s1` |
| `c85`–`c91` | insufficient | `s1` |
| `c110`–`c118` | asserted | `s2`, and `s8` for `c116` |
| `c120`–`c139` | asserted | `s3` |
| `c140` | asserted | `s4` |
| `c141` | asserted | `s5` |
| `c142` | asserted | `s3`, `s4`, `s5` |
| `c150`–`c155` | asserted | `s6` |
| `c160` | asserted | `s7` |
| `c180` | asserted | `s9` |
| `c190`, `c191`, `c195`, `c202`, `c203`, `c204` | contested | `s1`, `s3` |
| `c205` | contested | `s1`, `s3`, `s6` |
| `c192`, `c193` | contested | `s1`, `s3` |
| `c194` | contested | `s1`, `s2`, `s3` |
| `c196`, `c197` | contested | `s1`, `s6` |
| `c198` | contested | `s1`, `s2`, `s3` |
| `c199` | contested | `s1`, `s2`, `s3` |
| `c200` | contested | `s2`, `s3`, `s4` |
| `c201` | contested | `s1`, `s3` |

## Open questions

- The v1 code URL `https://github.com/ysymyth/tree-of-thought-llm` was not opened, so the caption line that the page said the code would be cleaned and released soon is not checked (c74, c123, c201).
- The v2 code URL `https://github.com/princeton-nlp/tree-of-thought-llm` was not opened. The current abstract prints it. The kyegomez page also links it (c140, c155).
- The kyegomez LICENSE body was not opened. The README link text says Apache 2.0 (c153).
- The current kyegomez README has no publication date and names `gpt-5.4`. It is not a file shown to be the one on screen on 2023-05-23 (c152, c197).
- Visible length 19:24 and duration PT19M25S do not state one duration (c112).

## Downstream notes

### Course platform

- Teach this upload as the first timeline entry on Tree of Thoughts, two days after the DarkBERT walkthrough, with `published_on` 2023-05-23 from `datePublished` (c111, c180, c90). Index 8 already named Chain-of-Thought and self-consistency through a prompt guide. This video is the paper walkthrough.
- Pair the caption title tree of thoughts, deliberate problem solving with large language models, with the v1 title Tree of Thoughts: Deliberate Problem Solving with Large Language Models, and keep the 4% and 74% sentence as the page claim (c4, c120, c122).
- Keep breath of one and a breadth of b = 1 as two strings. The table that states 45% and 74% is Table 2 in the v1 PDF (c46, c128, c191).
- The local install on screen and the current `pip3 install -U swarms` quickstart are not one procedure. The README on this retrieval is undated (c77, c151, c197).

### Market research

- The title's 900% and his 10x line are not printed in the v1 PDF. The opened table states IO 7.3% and ToT (b=5) 74%. The repository title says atleast 70% and the same page's body repeats 4% and 74% (c47, c110, c124, c150, c194).
- The description's GitHub link is kyegomez/tree-of-thoughts. The v1 paper's code link is ysymyth/tree-of-thought-llm. The current abstract's code link is princeton-nlp/tree-of-thought-llm. Those are three URLs. The two paper repositories were not opened, so there is no retrieved release date or price (c115, c123, c140, c201).
- The cost sentence that was opened names GPT-4 API cost and a performance-cost tradeoff. It states no dollar amount. The captions also state no dollar amount (c73, c135).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for xY42vbH_zCw | `matthew-berman/xY42vbH_zCw.txt` |
| `s2` | New Prompt Achieves 🚀 900% Logic & Reasoning Improvement (GPT-4) | `https://www.youtube.com/watch?v=xY42vbH_zCw` |
| `s3` | Tree of Thoughts v1 PDF | `https://arxiv.org/pdf/2305.10601v1` |
| `s4` | arXiv abstract 2305.10601 | `https://arxiv.org/abs/2305.10601` |
| `s5` | Unversioned Tree of Thoughts PDF | `https://arxiv.org/pdf/2305.10601` |
| `s6` | kyegomez/tree-of-thoughts | `https://github.com/kyegomez/tree-of-thoughts` |
| `s7` | Tavily search error | `artifacts/runs/da0a7b85-4ec6-4583-85c2-b9c025d2bb12/captures/tavily-1.json` |
| `s8` | Matthew Berman publication order | `knowledge/ledger/matthew-berman/publication-order.jsonl` |
| `s9` | Matthew Berman timeline through entry 57 | `knowledge/timeline/matthew-berman.md` |

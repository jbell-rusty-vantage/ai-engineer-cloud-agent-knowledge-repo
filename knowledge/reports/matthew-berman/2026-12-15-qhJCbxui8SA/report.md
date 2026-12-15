# What the sixty-second Matthew Berman upload adds to the channel timeline

## Question

What does video qhJCbxui8SA add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 62, `qhJCbxui8SA`, with no summarizing video open and no unfinished Matthew Berman branch ahead of `origin/main`. The transcript object is `matthew-berman/qhJCbxui8SA.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. The object is 9,717 bytes and 265 lines. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. Two Tavily searches were sent. Both returned a non-JSON error and no snippets. The `tvly` binary was not on PATH, so it was not a third search. No further Tavily search was sent (c160). Five Firecrawl opens followed: the watch page, the OpenAI post linked from the description, the arXiv abstract linked from the description, the DragGAN project page linked from the description, and the Anthropic Series C post linked from the description. Search snippets were not used as facts. `published_on` is `datePublished`.

The description also links Microsoft Build, an Adobe generative-fill page, a Wccftech article, and a Firstpost robots article. Those four URLs were not opened. The DragGAN GitHub repository, the DragGAN PDF, the LIMA PDF, and the Anthropic page about 100K context windows were not opened (c230, c231, c232, c234, c236, c237).

`npm run verify:environment` reported Node v22.24.0 where the repository asks for Node 24. `storage:context` still read the object.

## Findings

This is the sixty-second timeline entry. `published_on` is 2023-05-27, one day after index 61's 2023-05-26 (c111, c180). `datePublished` and `uploadDate` are both 2023-05-27T07:30:57-07:00, which is 2023-05-27T14:30:57Z, so the UTC calendar date is also 2023-05-27. The visible Uploaded at line is 2023-05-27 and the visible Published at line is empty. `published_on` follows `datePublished`. Storage `created_at` was not used (c111). The watch-page title is Insane AI News You Missed This Week (Microsoft, OpenAI, Nvidia, Robots, Adobe, and more) and the channel is Matthew Berman (c110). The title matches the order file (c116). The visible length is 11:25 and the duration metadata is PT11M25S. Those strings state the same eleven minutes and twenty-five seconds (c112). `og:url` is the watch URL for this video id (c115). The category is Science & Technology. On the watch page retrieved 2026-12-15 the visible counts are 9827 views and 463 likes. Those are retrieval counts (c113, c114).

Index 61 was the fifty-nine-second generative-agents Short. This caption file does not mention that paper. Index 54, `9HbwG4_aKgs`, `published_on` 2023-05-17, is the Senate hearing. This upload says the governance post comes fresh off that testimony and then reads the post. Index 58, `xY42vbH_zCw`, `published_on` 2023-05-23, is the Tree of Thoughts video. This caption names that paper again and points at the earlier video. Index 59, `yANg61GJlu8`, `published_on` 2023-05-24, is the generative-fill video. This caption says Firefly is coming out of beta into Photoshop and that he already made that video (c4, c54, c75, c76, c180).

What this upload adds is the first weekly roundup on the timeline: one monologue that stacks the governance post, a Microsoft week, two image tools, a stock move, an Intel chip claim, two papers, and a funding round. The concrete page claims are the OpenAI threshold sentence, the LIMA 65B and 1,000-example sentence, and the Anthropic $450 million Series C sentence (c139, c152, c191).

### What he says

He opens on another absolutely insane week of AI news, with announcements from Microsoft, OpenAI, Intel, Anthropic, robotics companies, and Adobe, plus research papers that are changing how people think about prompts (c1, c2, c3). The opener names robotics companies. No later caption line names a robot, a robotics company, or a robotics product (c93).

He says that, fresh off testifying in front of the Senate, Sam Altman and the OpenAI team released a blog post on governance of super intelligence, and that now is the right time to start thinking about governance. The caption writes super intelligence as two words (c4, c5, c6). A snippet he attributes to the article says that, given the picture as we see it now, it is conceivable that within the next 10 years AI systems will exceed expert skill level in most domains and carry out as much productive activity as one of today's largest companies (c7, c8). He says they mention the comparison between artificial intelligence and nuclear energy for governance and safety, and that they lay out three ways governance should manifest (c9, c10).

The first way, as he tells it, is coordination among leading efforts, which he names as Google, OpenAI, Anthropic, and others at the GPT-4 level and beyond (c11, c12, c13). The second is the IAEA, which he expands as the international atomic energy agency and calls the global watchdog for everything atomic energy (c14, c15). The third is the technical capability to keep super intelligence safe, which he says really means alignment: AI incentives and goals aligned with humanity's goals (c16, c17, c18). He says open-source proponents called the testimony regulatory capture, and that the post says that is not what they want. He reads a sentence allowing companies and open-source projects to develop models below a significant capability threshold without the regulation described, including licenses or audits. He says what the threshold is, and who decides, is the real question (c19, c20, c21, c22, c23, c24, c25).

He says Microsoft had a big week, from integrating AI and Chachi PT into products to OpenAI's default browsing being powered by Bing. Browsing with chatgpt, in lowercase, is now available to all paying users, Bing powers all browsing, and he calls it a strike at Google after last week's Google I/O (c26, c27, c28, c29, c30, c94). A Build clip says this is just the start with partners in OpenAI to bring the best of being to the chat gpg experience (c31, c32). He says Microsoft is bringing co-pilot, with a hyphen, to Windows, into the deepest layers of the Windows environment. The clip says co-pilot is coming to the biggest canvas of all, that you will hear a lot from Panos tomorrow, and that this will make every user a power user (c33, c34, c35, c36, c37). He says Microsoft is going all in with chat GPT and calls it one of their best acquisitions and investments, and potentially one of the best corporate investments. He says common plugins will work across Office 365, Windows, and ChatGPT once a plugin is built once (c38, c39, c40, c41, c42). He says Microsoft 365 co-pilot was announced back in March for Word, Excel, PowerPoint, and everything, and that more details are out. The lines under that introduction are music, the word foreign, and thank you (c43, c44, c45, c46). He reads an Azure AI Studio line: with a few clicks, developers can ground models such as OpenAI's ChatGPT and gbt4 on their own data, which he says means fine-tuning will be easy in Azure (c47, c48, c49, c50, c51).

On images, he says Firefly is coming out of beta and going directly into Photoshop, that he already made a generative-fill video, and that from Photoshop you can add generative art or remove objects (c52, c53, c54, c55, c56). The other announcement is drag Gan, which he reads as interactive point-based manipulation on the generative image manifold. He says Photoshop should be scared of it, that a few clicks change the image, the angle, and the objects, and that the code base is not released yet but will be soon (c57, c58, c59, c60, c61, c62).

He says that just yesterday Nvidia's stock skyrocketed, that it is already up tremendously this year while the rest of the tech market is down, and that a jump of 25 in a single day on their forecasts is incredible. He states no dollar price (c63, c64, c65, c66, c95). He says Intel called out Nvidia and reads an average speedup of 30 percent for Intel Data Center GPU Max series 1550 over Nvidia's H100 on scientific workloads. He says the new supercomputer is called Aurora, and that planned science models, trained on general text, code, scientific text, and data from biology, chemistry, materials science, physics, medicine, and other sources, will have as many as one trillion parameters (c67, c68, c69, c70, c71, c72, c73).

He says two papers were published this week. The first is Tree of Thoughts: Deliberate Problem Solving with Large Language Models. He points at a video he already made. He describes planning, looking forward, backtracking, and ranking branches, and he says they achieved a 900 improvement on logic and reasoning problems. The caption line does not contain a percent sign (c74, c75, c76, c77, c78, c79, c80). The second is Lima, less is more for alignment. He says they took the 6 65 billion parameter llama model and trained it on only 1 000 fine-tuned instruction prompts and responses to achieve results on gpt3 barred and even gpt4, and that the point is high-quality data rather than a whole ton of data (c81, c82, c83, c84, c85). He names no author of either paper (c96).

Last, he says Anthropic raised 450 million dollars from Spark Capital, Google, Salesforce, Sound Ventures, Zoom Ventures, and others. He says Anthropic is behind Claude, a hosted competitive model with a 100 000 token context length (c86, c87, c88, c89, c90, c91, c92).

### What the opened pages say

The description says robots are live, which the caption does not say. Its chapter list names Tree of Thoughts and titles the LIMA chapter Lima: Less is More For Training. The eight story links are Wccftech, the Adobe generative-fill page, a Firstpost robots article, the Anthropic Series C index URL, `https://build.microsoft.com/`, the DragGAN project page, the OpenAI blog URL, and `https://arxiv.org/abs/2305.11206`. The Tree of Thoughts paper is not among those links. A keyword is spelled artificial intellgience (c117, c118, c119, c120).

The OpenAI post is titled Governance of superintelligence and dated May 22, 2023. The authors are Sam Altman, Greg Brockman, and Ilya Sutskever. The blog URL redirects to `https://openai.com/index/governance-of-superintelligence/` (c130, c131). The opening sentence says now is a good time to start thinking about the governance of superintelligence, defined as future AI systems dramatically more capable than even AGI (c132). The next sentence says it is conceivable that within the next ten years, AI systems will exceed expert skill level in most domains, and carry out as much productive activity as one of today's largest corporations (c133). Nuclear energy is a commonly used historical example, and synthetic biology is another (c134). The post lays out initial thinking on three ideas: coordination among leading development efforts, something like an IAEA for superintelligence efforts, and the technical capability to make a superintelligence safe (c135). The coordination paragraph does not name Google, Anthropic, or GPT-4, and the opened text contains none of those strings (c136, c140). The IAEA sentence links `https://www.iaea.org/` and describes an international authority, above a capability or compute threshold, that can inspect systems and require audits (c137). The third paragraph calls the safety problem an open research question and links `https://openai.com/index/our-approach-to-alignment-research/`. That page was not opened. The visible paragraph does not define alignment as matching incentives to humanity's goals (c138). Under What's not in scope, the post says it is important to allow companies and open-source projects to develop models below a significant capability threshold, without the kind of regulation described there, including burdensome mechanisms like licenses or audits (c139).

The abstract page for `2305.11206` is LIMA: Less Is More for Alignment, submitted 18 May 2023, v1 only, timestamp Thu, 18 May 2023 17:45:22 UTC. The byline is Chunting Zhou and 14 other authors (c150, c151). The abstract says LIMA is a 65B parameter LLaMa language model fine-tuned on only 1,000 carefully curated prompts and responses, without reinforcement learning or human preference modeling (c152). In a controlled human study, LIMA responses are equivalent or strictly preferred to GPT-4 in 43% of cases, 58% versus Bard, and 65% versus DaVinci003. The abstract does not contain open source, GPT-3, or barred (c153, c154). The PDF was not opened.

The DragGAN page title is Drag Your GAN: Interactive Point-based Manipulation on the Generative Image Manifold. Authors are Xingang Pan, Ayush Tewari, Thomas Leimkühler, Lingjie Liu, Abhimitra Meka, and Christian Theobalt, with affiliations that include the Max Planck Institute for Informatics, MIT, the University of Pennsylvania, and Google AR/VR, for SIGGRAPH 2023 Conference Proceedings. The footer says last updated 05/21/2023 (c170, c171, c172). The abstract describes dragging points to target points with motion supervision and point tracking. The Downloads section has a Code link to `https://github.com/XingangPan/DragGAN`. That repository was not opened. The page does not say the code is unreleased and does not name Photoshop (c173, c174, c175).

The Anthropic post is titled Anthropic raises $450 million in Series C funding to scale reliable AI products, Published May 23, 2023. The index URL redirects to `https://www.anthropic.com/news/anthropic-series-c` (c190). The round is $450 million, led by Spark Capital, with participation from Google, Salesforce Ventures, Sound Ventures, Zoom Ventures, and others (c191). Claude is an AI assistant for conversational and text processing tasks (c192). The post says Anthropic is building new features like 100K context windows, which lets you submit hundreds of pages, and links a context-window article that was not opened. The opened post does not state a valuation, does not say hosted, and does not say 100,000 token (c193, c194).

### Where the sentences do not match

Right time, 10 years, and one of today's largest companies are not the post's good time, ten years, and largest corporations. The caption file does not contain AGI. The post's opening sentence does (c6, c7, c8, c132, c133, c200). Google, OpenAI, Anthropic, and the GPT-4 level are his gloss of the coordination idea. The coordination paragraph does not name them (c12, c13, c136, c201). His expansion of the IAEA as the global watchdog for everything atomic energy is not the post's "something like an IAEA" (c15, c137, c202). His definition of alignment is not a sentence in the third paragraph (c17, c18, c138, c203). Regulatory capture is his name for the criticism. The post does not contain that string. The threshold sentence he reads is on the page (c20, c22, c23, c24, c139, c140, c204).

Results on gpt3 barred and even gpt4 are not the abstract's 43 percent comparison with GPT-4, and the abstract does not mention GPT-3 (c84, c153, c154, c205). The caption's 6 65 billion parameter llama model and only 1 000 are not the abstract's 65B parameter LLaMa and 1,000 carefully curated prompts and responses. The abstract does not say open source (c82, c83, c152, c206). He says the code base is not released yet. The project page, last updated 05/21/2023, shows a Code link and does not say unreleased. The repository was not opened, so the link is not a file listing (c61, c174, c175, c207). drag Gan, the description chapter Drag GAN, and the title Drag Your GAN do not state one name (c57, c119, c170, c208).

He lists Salesforce. The post says Salesforce Ventures, and it says Spark Capital led the round (c91, c191, c209). He says they have a 100 000 token context length. The post says they are building 100K context windows (c90, c193, c210). The description chapter says Less is More For Training. The caption and the abstract say alignment (c81, c119, c150, c211). The caption names robotics companies. The description says robots are live. The linked article was not opened (c2, c93, c117, c212).

`published_on` is 2023-05-27. The OpenAI post is May 22, 2023. LIMA v1 is 18 May 2023. The DragGAN footer is 05/21/2023. The Anthropic post is May 23, 2023. Those are not one date (c111, c130, c150, c172, c190, c213). The caption writes super intelligence as two words and co-pilot with a hyphen. The post writes superintelligence as one word. Lowercase chatgpt, Chachi PT, chat gpg, and gbt4 are not one spelling, and the OpenAI post does not contain ChatGPT (c5, c16, c33, c94, c132, c214).

Microsoft's browsing, co-pilot, plugin, and Azure AI Studio sentences, the Firefly-in-Photoshop sentence, the 1550-versus-H100 sentence, Aurora, the trillion-parameter plan, and the one-day move of 25 stay caption claims. The pages that might settle them were inside the description and were not opened (c28, c49, c53, c65, c68, c70, c73, c230, c231, c232, c233). Two Tavily searches returned a non-JSON error (c160).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c92`, `c94` | asserted | `s1` |
| `c93`, `c95`, `c96` | insufficient | `s1` |
| `c110`–`c115`, `c117`–`c120` | asserted | `s2` |
| `c116` | asserted | `s2`, `s8` |
| `c130`–`c140` | asserted | `s3` |
| `c150`–`c154` | asserted | `s4`, and `s1` on `c151` |
| `c170`–`c175` | asserted | `s5` |
| `c190`–`c194` | asserted | `s6` |
| `c160` | asserted | `s7`, `s10` |
| `c180` | asserted | `s9` |
| `c200`–`c204`, `c214` | contested | `s1`, `s3` |
| `c205`, `c206` | contested | `s1`, `s4` |
| `c207` | contested | `s1`, `s5` |
| `c208` | contested | `s1`, `s2`, `s5` |
| `c209`, `c210` | contested | `s1`, `s6` |
| `c211` | contested | `s1`, `s2`, `s4` |
| `c212` | contested | `s1`, `s2` |
| `c213` | contested | `s2`, `s3`, `s4`, `s5`, `s6` |
| `c230`–`c235` | insufficient | caption or description sources named on each claim |
| `c236` | insufficient | `s5` |
| `c237` | insufficient | `s6` |

## Open questions

The Microsoft, Adobe, Intel, and robotics links in the description were not opened, so those product and chip sentences are not page claims (c230, c231, c232, c234). No price page was opened for the Nvidia move, and the description does not link one (c233). The Tree of Thoughts paper was not opened again. Index 58 already records that paper. This description does not link it (c235). The DragGAN repository was not opened, so a Code link on a page dated 05/21/2023 is not a listing of files (c174, c207, c236). The 100K context-windows article was not opened, so 100K on the Series C post is not yet a token count (c193, c210, c237). No page was opened as a 2023-05-27 snapshot, so each page date is the date printed on this retrieval (c213).

## Downstream notes

### Course platform

- This is the first weekly roundup after single-topic uploads. Index 54 is the hearing, index 58 is Tree of Thoughts, and index 59 is generative fill. This video points at those and does not replace them (c54, c76, c180).
- Caption spellings stay the record of what he says: super intelligence, co-pilot, lowercase chatgpt, Chachi PT, drag Gan, and Lima. The pages use superintelligence, Drag Your GAN, and LIMA (c5, c33, c57, c94, c170, c214).
- The sentence a primary page supports in his own words is the capability threshold, including licenses and audits (c23, c24, c139). The ten-year sentence on that page says corporations, not companies, and it says ten, not 10 (c8, c133, c200).
- The LIMA result he states, gpt3 barred and even gpt4, is not the abstract's 43 percent comparison with GPT-4 (c84, c153, c205). The training setup the abstract states is a 65B LLaMa model and 1,000 curated examples, without reinforcement learning (c152).

### Market research

- The OpenAI post is dated May 22, 2023, five days before `published_on`, and names Sam Altman, Greg Brockman, and Ilya Sutskever. The threshold carve-out is for models below a significant capability threshold (c130, c139, c213).
- Anthropic's opened post states a $450 million Series C led by Spark Capital, with participation from Google, Salesforce Ventures, Sound Ventures, Zoom Ventures, and others. It does not state a valuation. Salesforce on the caption line and Salesforce Ventures on the page are not one name (c91, c191, c194, c209).
- The DragGAN page is a SIGGRAPH 2023 project page last updated 05/21/2023, with a Code link. He says the code is not released yet. The repository was not opened (c61, c171, c172, c174, c207).
- Paying-user browsing, Azure AI Studio, the 30 percent H100 comparison, Aurora, the trillion-parameter science models, and a one-day move of 25 were not checked against a vendor or market page (c230, c232, c233).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for qhJCbxui8SA | `matthew-berman/qhJCbxui8SA.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=qhJCbxui8SA` |
| `s3` | Governance of superintelligence | `https://openai.com/index/governance-of-superintelligence/` |
| `s4` | LIMA abstract 2305.11206 | `https://arxiv.org/abs/2305.11206` |
| `s5` | Drag Your GAN project page | `https://vcai.mpi-inf.mpg.de/projects/DragGAN/` |
| `s6` | Anthropic Series C post | `https://www.anthropic.com/news/anthropic-series-c` |
| `s7` | Tavily non-JSON capture, domain filter | run capture `tavily-openai-governance-domains.json` |
| `s8` | Publication order | `knowledge/ledger/matthew-berman/publication-order.jsonl` |
| `s9` | Timeline entries 54, 58, 59, and 61 | `knowledge/timeline/matthew-berman.jsonl` |
| `s10` | Tavily non-JSON capture, no domain filter | run capture `tavily-openai-governance.json` |

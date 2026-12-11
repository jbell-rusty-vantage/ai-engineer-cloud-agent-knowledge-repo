# What the thirty-fifth Matthew Berman upload adds to the channel timeline

## Question

What does video V7iZcaIVFJw add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 35, `V7iZcaIVFJw`. The session date is 2026-12-11. `published_on` is the watch-page date 2023-04-12. Storage `created_at` was not used.

The transcript summary and the context pass have equal weight. The transcript object was read with `npm run storage:context -- get`. Three Tavily searches found the introduction post, the paper, and the code repository. Four Firecrawl opens succeeded: the watch page, the Meta introduction post, the v1 HTML of arXiv 2304.02643, and the GitHub README. A fifth open, `https://ai.facebook.com/datasets/segment-anything`, returned that the site is not supported. `https://segment-anything.com/demo` and `https://arxiv.org/abs/2304.02643` were named and were not opened. Search snippets were not used as findings.

## Findings

This is the thirty-fifth timeline entry. `published_on` is 2023-04-12, one day after index 34, from `datePublished` and `uploadDate` `2023-04-12T12:11:00-07:00`. That timestamp is `2023-04-12T19:11:00Z`, so the UTC calendar date is also 2023-04-12 (`c75`). The visible Uploaded at line is 2023-04-12 and the visible Published at line is empty (`c76`). The scrape metadata includes timezone America/New_York, and `published_on` follows the `datePublished` offset (`c77`). The watch-page title is Meta Gave Vision to AI 👀 (And They Open Sourced the Data!) and the channel is Matthew Berman (`c73`). The title matches the order file (`c74`). The length field is 08:02 and the metadata duration is PT8M3S (`c78`). The category is Science & Technology (`c79`). On the watch page retrieved 2026-12-11 the visible counts are 12183 views and 466 likes. Those are retrieval counts (`c80`).

Index 34 was the generative-agents walkthrough on 2023-04-11 (`c81`). This caption file does not name AutoGPT, BabyAGI, Pinecone, Bloomberg, Alpaca, LLaMA, Vicuna, HuggingGPT, LangChain, Copilot, Genie, Firefly, Bard, Dolly, GPT4All, Smallville, or generative agents, and it does not say it continues an earlier video (`c66`, `c67`). No earlier timeline entry names Segment Anything, SAM, or SA-1B (`c72`). What it adds is a walkthrough of a general image-segmentation release: he reads a Meta page, states a dataset-size comparison, and then uses a public demo. He does not say he trained a model or built the demo (`c63`, `c64`).

He says the video is a new project out of Meta, the company behind Facebook, called Segment Anything (`c1`, `c2`, `c3`). He says it promises to take any image, parse the elements, and identify them, that highly fine-tuned or highly verticalized models have already done this, and that Segment Anything promises to be generalized for any image (`c4`, `c5`, `c6`). He says the page is on Facebook's website (`c7`). The opened post is on `ai.meta.com`. Those hosts do not state one host sentence (`c118`). He reads the heading "introducing segment anything, working toward the First Foundation model for image segmentation" (`c8`). The page heading is Introducing Segment Anything: Working toward the first foundation model for image segmentation, dated April 5, 2023 (`c82`). His read drops the colon and capitalizes First Foundation. Those strings do not state one heading sentence (`c83`). April 5, 2023 is not `published_on` (`c82`).

He describes an underwater image, penguins, and a kitchen whose knives are segmented, and he names one-click background removal and identifying things in an image (`c9`, `c10`, `c11`, `c12`, `c13`). He reads a definition of segmentation and a requirements sentence (`c14`, `c16`). The post says segmentation is identifying which image pixels belong to an object, used from analyzing scientific imagery to editing photos, and that a specific model typically requires highly specialized work by technical experts with access to AI training infrastructure and large volumes of carefully annotated in-domain data (`c84`, `c86`). His "which image pixel belongs to which object" and "scientific imageries" do not state those sentences (`c85`). His "in large volumes" and "in domain" do not state the post's "and large volumes" and "in-domain" (`c87`). His example of cancers in an MRI, and his gloss that this takes an incredible amount of money, are not on the opened post or the v1 HTML (`c15`, `c17`, `c114`). The post says "we aim to democratize segmentation" (`c88`). His "democratizing that" does not state that sentence (`c88`).

He says he was surprised that Meta released the paper and the training data, that someone could train their own model, that they did not provide a GitHub and instructions, and that releasing the training set is commendable (`c19`, `c20`, `c21`, `c22`). The post says it is releasing the Segment Anything Model at `https://github.com/facebookresearch/segment-anything` and the Segment Anything 1-Billion mask dataset (SA-1B) at `https://ai.facebook.com/datasets/segment-anything/`, "the largest ever segmentation dataset," to enable a broad set of applications and foster further research into foundation models for computer vision (`c89`). It says SA-1B is available for research purposes and the model is under Apache 2.0 (`c90`). His no-GitHub sentence and that repository link do not state one code-release sentence (`c91`). The repository about line says the code runs inference, links trained checkpoints, and includes example notebooks (`c107`). The README install and predict examples are not instructions to train a new model on SA-1B (`c108`). The `.flake8` row dates the initial commit Apr 5, 2023, which is not `published_on` (`c107`). The caption file contains no repository URL (`c65`).

He reads that the 1 billion mask data set, the largest ever segmentation data set, has been released, and that it fosters further research into foundation models for computer vision (`c23`, `c24`). The post's "1-Billion mask dataset" and "largest ever segmentation dataset" are the sentences behind that read (`c89`). The post also says more than 1.1 billion masks on about 11 million images, and 400x more masks than any existing segmentation dataset (`c97`). He does not say 1.1 billion or 11 million (`c97`). He says SA-1B, which Sam is based on, is six times larger in images than Open Images V5, and 400 times larger for the mask (`c38`, `c39`, `c40`). The v1 HTML says SA-1B has 11× more images and 400× more masks than Open Images (`c99`). His six-times image sentence and that 11× sentence do not state one image-count sentence (`c100`). His 400-times line and the paper's 400× more masks name the same mask multiplier (`c101`). The size sentences say Open Images. A center-bias sentence names Open Images V5. His V5 size comparison and the 11× sentence do not state one dataset-name sentence (`c102`). The post's 6.5× figure is annotation speed against COCO, not an image count (`c98`).

He reads four Sam behaviors: one click or points to include and exclude, a bounding box, multiple valid masks under ambiguity, masking all objects, and a real-time mask after the image embedding (`c31`, `c32`, `c33`, `c34`, `c35`, `c36`). The post numbers those lines (`c92`, `c94`, `c95`, `c96`). His "just one click" and the post's "just a click" do not state one click sentence (`c93`). His gloss that a mask is a part of the image is not in the ambiguity line (`c94`, `c41`). His "pre-computing" and the post's "precomputing" differ by a hyphen (`c96`). The post also says a segment can be produced in 50 milliseconds. He does not say that (`c115`). On a vegetable demo he says the click lets you know what they are (`c30`, `c70`). The numbered lines do not say the model names the object (`c119`).

He says the paper explains how they did it, and he describes a Japan-like crowd, boxed fruit, and what looks like cells (`c42`, `c43`, `c44`, `c45`). The v1 author block names Alexander Kirillov, Eric Mintun, Nikhila Ravi, Hanzi Mao, Chloe Rolland, Laura Gustafson, Tete Xiao, Spencer Whitehead, Alexander C. Berg, Wan-Yen Lo, Piotr Dollár, and Ross Girshick, at Meta AI Research, FAIR (`c103`). He does not name them (`c62`, `c103`). The abstract says the model and SA-1B are released at `https://segment-anything.com` (`c104`). The v1 datasheet says the dataset will be released in 2023 and that users must agree to terms at `https://ai.facebook.com/datasets/segment-anything` before downloading (`c106`). The post says the dataset is being made available. Those tenses do not state one availability sentence (`c106`). The dataset URL was not read (`c120`).

He says the download path is `ai.facebook.com` datasets segment-anything, and the demo is `segment-anything.com/demo` (`c47`, `c48`). The description's dataset link is `https://segment-anything.com/dataset/index.html`, and its demo link is `https://segment-anything.com/demo` (`c105`, `c109`). His spoken dataset host and the description's dataset URL are not one URL (`c105`). The README also links the demo (`c109`). That demo page was not opened, so the hover, everything button, cut-out, sky selection, and upload he describes stay transcript claims (`c49` through `c58`, `c121`). The description says ChatGPT, that you no longer need verticalized data, and that Meta provides the full dataset for download (`c110`, `c111`, `c112`). The caption file does not contain ChatGPT (`c69`). Those description sentences do not state his caption sentences (`c110`, `c111`, `c112`).

He ties vision to artificial general intelligence and describes a video that labels what a person is looking at (`c25`, `c26`, `c27`, `c28`). The caption spells that "Gay's position," and the labels are a stack of books, a suitcase, and a hand dryer (`c27`, `c28`). The post says SAM could select an object from a user's gaze and lift it into 3D, and it names Project Aria (`c113`). The embedded videos did not play. Those three labels are not in the extracted post (`c113`). The caption file has no dollar amount and no calendar date (`c60`, `c61`). `https://forwardfuture.ai/` and `https://bit.ly/44TC45V` were named and were not opened (`c116`). The description's abs URL was not opened. The opened paper is the v1 HTML, which does not print a submission clock (`c117`).

The concrete page claim is the mask multiplier. The v1 HTML states that SA-1B has 400× more masks than Open Images (`c99`, `c101`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c71` | asserted | `s1` |
| `c72` | asserted | `s6` |
| `c73`–`c119` | asserted | `s2`, `s3`, `s4`, or `s5`, as each claim records |
| `c120`, `c121` | insufficient | the failed dataset open, and the unopened demo |

Mismatch claims such as `c85`, `c91`, `c100`, and `c110` are asserted because both texts were read and they do not state one sentence.

## Open questions

- The body of `https://ai.facebook.com/datasets/segment-anything` was not read. Whether a download control is on that page is `c120`, insufficient.
- Hover, the everything button, cut-out, and upload on `https://segment-anything.com/demo` were not read from that page. `c121` is insufficient.
- The v1 HTML does not print a submission clock. The abs page linked from the description was not opened (`c117`).
- The post's embedded gaze video did not play, so the book, suitcase, and hand-dryer labels stay caption labels (`c113`).

## Downstream notes

### Course platform

- Separate a mask from a class name. His vegetable line says the click tells you what they are (`c30`, `c70`). The post's numbered lines return masks, points, and boxes, and do not name the object (`c92`, `c119`).
- Keep his six-times image sentence apart from the paper. The v1 HTML says 11× more images and 400× more masks than Open Images (`c99`, `c100`, `c101`). The post's 6.5× figure is annotation speed against COCO (`c98`).
- The requirements sentence he reads is the post's sentence about experts, training infrastructure, and annotated in-domain data, with "in" where the post says "and" (`c16`, `c86`, `c87`). His MRI example is not on that page (`c114`).

### Market research

- The post dated April 5, 2023, seven days before `published_on`, says the model is Apache 2.0 and SA-1B is available for research purposes (`c82`, `c90`). The v1 datasheet still says the dataset will be released in 2023 and that download requires agreeing to terms (`c106`).
- The repository existed before this upload. Its about line is inference code, trained checkpoints, and notebooks, not a training recipe for SA-1B (`c107`, `c108`). His no-GitHub sentence does not match the post's repository link (`c91`).
- He does not state a price (`c60`). No opened page states a dollar amount for the model or the dataset (`c114`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for V7iZcaIVFJw | `matthew-berman/V7iZcaIVFJw.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=V7iZcaIVFJw` |
| `s3` | Introducing Segment Anything | `https://ai.meta.com/blog/segment-anything-foundation-model-image-segmentation` |
| `s4` | Segment Anything v1 HTML | `https://ar5iv.labs.arxiv.org/html/2304.02643v1` |
| `s5` | facebookresearch/segment-anything | `https://github.com/facebookresearch/segment-anything` |
| `s6` | Matthew Berman timeline through index 34 | `knowledge/timeline/matthew-berman.md` |

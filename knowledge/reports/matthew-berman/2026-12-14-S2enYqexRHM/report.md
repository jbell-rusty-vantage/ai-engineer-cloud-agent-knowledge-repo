# What the forty-seventh Matthew Berman upload adds to the channel timeline

## Question

What does video S2enYqexRHM add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 47, `S2enYqexRHM`, with no summarizing video open. The transcript object is `matthew-berman/S2enYqexRHM.txt` in bucket `matthew-berman-transcripts` on project `supabase-blue-ocean`. Storage `created_at` is a batch time and is not `published_on`.

The caption file was read in full before any web search. Five Tavily searches were sent and each returned HTTP 432, a plan usage limit, with no snippets. The watch page was opened. Its description supplied the bioRxiv PDF. That PDF names the Natural Scenes Dataset site and a CompVis Stable Diffusion script URL. The README of that repository links the Hugging Face model card, which was the fifth open. Search snippets were not used as facts. `published_on` is the watch-page date.

## Findings

This is the forty-seventh timeline entry. `published_on` is 2023-05-05, one day after index 46's 2023-05-04 (c143, c69), from `datePublished` and `uploadDate` `2023-05-05T07:00:14-07:00`. That timestamp is `2023-05-05T14:00:14Z`, so the UTC calendar date is also 2023-05-05 (c70). The visible Uploaded at line is 2023-05-05 and the visible Published at line is empty (c71). The scrape metadata includes timezone `America/New_York`, and `published_on` follows the `datePublished` offset (c72). Storage `created_at` was not used. The watch-page title is Insane Tech: Stable Diffusion Used To Read The Human Brain 🧠 and the channel is Matthew Berman (c73). The title matches the order file (c74). The length field is 07:41 and the metadata duration is PT7M41S. Those two strings state the same seven minutes and forty-one seconds (c75). The category is Science & Technology (c76). On the watch page retrieved 2026-12-14 the visible counts are 3662 views and 179 likes. Those are retrieval counts (c77).

Index 46 was the Stability chatbot (c144). This caption file does not contain Vicuna, RLHF, BabyAGI, Leonardo, ChatGPT, or Pinecone (c68, c144). Index 3 used stable diffusion for a show's pictures, and indexes 4 and 6 used it as a Leonardo generator compared with mid-journey (c145). This file uses stable diffusion as the model in an fMRI reconstruction paper.

What this upload adds is a reading of that paper. He places it at Osaka University and says stable diffusion can turn recorded brain activity into the image a person was shown (c2, c3, c5, c10).

The concrete page claim is the paper's own limit on training. Section 3.3 says the only training required is linear models that map fMRI signals to each latent-diffusion component, and that no training or fine-tuning of the deep-learning model is needed (c95, c128). The same PDF says the study used Stable Diffusion version 1.4, and that the NSD images were three repetitions of 10,000 pictures on a 7-Tesla scanner over 30–40 sessions (c92, c96, c126).

### What he says

He opens by saying AI can now read our minds in a research paper out of Osaka University in Japan. They use stable diffusion to map brain activity and generate images of what that brain is seeing. He calls it mind-blowing and futuristic. The title he reads is high resolution image reconstruction with latent diffusion models from human brain activity. He says latent diffusion is what stable diffusion uses, and that this technology is behind most generative AI art projects, including mid-journey (c1, c2, c3, c4, c5, c6, c7).

The experiment, as he states it, showed subjects images, read the activity with an fmri machine, mapped it to stable diffusion, and had stable diffusion create the images. He points at a teddy-bear input and an output he says was read from the fMRI, and he calls that pair pretty accurate (c9, c10, c11, c12).

He then reads a passage. It proposes a new method based on a diffusion model, spelled DM, to reconstruct images from human brain activity obtained via functional magnetic resonance imaging. It relies on a latent diffusion model termed stable diffusion. The next line says stable diffusion created, then by stability.ai. The passage says the method can reconstruct high-resolution images with high fidelity without additional training and fine-tuning, and that the study proposes a promising method. He glosses that as literally reading your mind (c13, c14, c15, c16, c17, c18, c19).

He says a big challenge is that the underlying representations in the brain are largely unknown, and that how stable diffusion works is pretty unknown still. He says researchers have used deep learning, including what the file spells as genitive adversarial Network scans, and self-supervised learning. Those studies, he says, train new generative models on fMRI from scratch or fine-tune toward the stimuli. The large models are extremely difficult to train, there is a huge lack of data, and even modern implementations struggle at most 256 by 256 resolution with high semantic fidelity unless they are augmented (c20, c21, c22, c23, c24, c25, c26).

The part he calls stunning is a predictive model of brain activity built from features of the deep-learning models. He says the brain and artificial networks interpret images in a very similar way, and that mapping layers between them is how the quality was achieved. He reads the line about a potential link between model representations and brain processes, then says they are connecting the dots. The passage says brains and deep-learning models share recognition of the world and could implement similar functions, and that the connections give biological interpretations of architectures otherwise viewed as black boxes. He adds that the brain, large language models, and stable diffusion are black boxes (c27, c28, c29, c30, c31, c32, c33, c34).

On the data, he says NSD provides data from a 7 Tesla fMRI scanner over 30 to 40 sessions, split across a line break, during which each subject viewed three repetitions of ten thousand images. He calls off-the-shelf stable diffusion a huge innovation: no need to fine-train custom large models, the same models as generative art. The passage says the only training required is linear models from fMRI signals to each ldm component, and that no training or fine-tuning of deep-learning models is needed (c35, c36, c37, c38, c39, c40).

For quality, he says accuracy was evaluated with psm's perceptual similarity metrics and with human Raiders, six of them, judging whether the original test images could be identified from the generated images. Ground truths with a red outline are a train, a teddy bear, a clock tower, and somebody skiing. Z is only a silhouette. C looks like the subject but is visually inconsistent, and the train heads the opposite way. ZC, which the file splits as Z and then ANSI, is better: the train heads the right way but looks less accurate than C, and the teddy bear looks really good (c41, c42, c43, c44, c45, c46, c47, c48).

He reads that Z-only images were visually consistent but failed semantic content, that C-only images had high semantic fidelity but were visually inconsistent, and that zc images could be high resolution with high semantic fidelity. Further examples, he says, come from different subjects and are somewhat similar. He closes by calling this a huge step in interpreting fMRI, and he asks for a like and subscribe (c49, c50, c51, c52, c53, c54, c55, c56, c57, c58).

The file spells stable diffusion in lowercase and does not contain Stable Diffusion, Midjourney, fMRI, GAN, PSM, raters, LDM, Natural Scenes, Stability, http, arxiv, or the names Takagi and Nishimoto (c59, c60, c61, c62, c63, c64, c65, c66). It contains no dollar sign or percent sign (c67).

### What the opened pages say

The description spells Stable Diffusion and stable diffusion, says the paper is from Osaka University, and says the method produces never-before-possible highly-detailed images. It does not contain the paper title. It links the bioRxiv PDF. The chapters are Intro, Paper Overview, How It Works, Examples, and Outro (c78, c79, c80, c81, c82).

The PDF title matches the title he reads, with High-resolution capitalized (c83, c123). The authors are Yu Takagi and Shinji Nishimoto, at Osaka University and CiNet, NICT. This version was posted March 11, 2023, before `published_on`, and the banner says it was not certified by peer review and is CC-BY 4.0. The doi is 10.1101/2022.11.18.517004 (c84, c85). The abstract and section 3.3 state the method he reads: a latent diffusion model termed Stable Diffusion, and linear maps only, with no training or fine-tuning of the deep-learning model (c86, c95, c128). The contributions name 512 by 512 images (c87). The related-work section states the 256 by 256 limit and names GANs (c88, c89). Section 2.2 is the predictive-model and black-box paragraph he reads (c91). Section 3.1 is his NSD sentence, written as 7-Tesla, 30–40 sessions, and three repetitions of 10,000 images, and it adds four of eight subjects and MS COCO (c92, c93, c94, c126). The methods say version 1.4, define z, c, and z_c, and state the six-rater and perceptual-similarity evaluation on 982 test images (c96, c97, c98). The results paragraph states his Z, C, and z_c contrast. Figure 5 lists human identification accuracy of 0.695, 0.835, and 0.85, with chance at 50 percent (c99, c100). The acknowledgements thank the Munich group for the codes and models and Stability AI for supporting the training (c101).

The NSD homepage says 7T fMRI at the Center of Magnetic Resonance Research, University of Minnesota, 8 healthy adults, thousands of color scenes, and 30–40 sessions. It does not state 10,000 or three repetitions. It dates Allen et al. as Nature Neuroscience (2021) at doi 10.1038/s41593-021-00962-x. That article was not opened. The page also shows news from 2024 through 2026 (c108, c109, c110, c111).

The CompVis README says Stable Diffusion was made possible by a collaboration with Stability AI and Runway and builds on the Rombach et al. latent-diffusion paper, CVPR 2022, arXiv 2112.10752. It thanks Stability AI for compute and LAION for support, lists `sd-v1-4.ckpt` at 225k steps, and names the CreativeML OpenRAIL M license (c112, c113, c114, c115, c116). The model card is under CompVis, lists version 1.4 at both 195,000 and 225,000 steps, repeats that license, cites the same CVPR paper, and links a `stabilityai/stable-diffusion` demo space (c118, c119, c120, c121).

His created-by-stability.ai sentence and those pages do not state one creator (c124, c125). His fine-train and off-the-shelf gloss is not the PDF's version 1.4 sentence (c129). His genitive spelling and GAN do not state one name (c131). Z and ANSI on successive lines are not the PDF's z_c (c132). Red outline and Figure 1's red box do not state one phrase (c133). Raiders and raters do not state one spelling. The count of six does (c134). His reading-your-mind line is not reference 25's title Mind reader (c135). His black-box gloss about the brain and large language models is not section 2.2's sentence about deep-learning models (c136). The description's never-before-possible line is not in the caption file (c137). The README and the model card do not state one step count for v1-4 (c138). No opened page's text names the teddy bear, the clock tower, or the skier (c139). No opened page states that mid-journey uses stable diffusion (c140). The retrieved README and model card are not dated to 2023-05-05 (c141). The project page, the Rombach abstract, the Nature article, and the v1-4 repository were not opened (c142). The caption file does not contain COCO, 512, Takagi, or Nishimoto (c146). He does not state four or eight subjects (c147).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c68` | asserted | `s1` |
| `c69`–`c73`, `c75`–`c82` | asserted | `s2` |
| `c74` | asserted | `s2`, `s8` |
| `c83`–`c107` | asserted | `s3` |
| `c108`–`c111` | asserted | `s4` |
| `c112`–`c117` | asserted | `s5` |
| `c118`–`c122` | asserted | `s6` |
| `c126`, `c128` | asserted | `s1`, `s3` |
| `c143` | asserted | `s2`, `s7` |
| `c144`, `c145` | asserted | `s1`, `s7` |
| `c123`, `c124`, `c129`–`c136`, `c146` | contested | `s1`, `s3` |
| `c125` | contested | `s1`, `s5` |
| `c127` | contested | `s1`, `s4` |
| `c137` | contested | `s1`, `s2` |
| `c138` | contested | `s5`, `s6` |
| `c147` | contested | `s1`, `s3`, `s4` |
| `c139` | insufficient | `s1`, `s3` |
| `c140` | insufficient | `s1`, `s3`, `s5`, `s6` |
| `c141` | insufficient | `s5`, `s6` |
| `c142` | insufficient | `s3`, `s4`, `s5` |

## Open questions

- No opened page's text names the teddy bear, the clock tower, or the skier he describes from the figure (c139).
- No opened page states that mid-journey is built on stable diffusion (c140).
- The README and the model card disagree on whether v1-4 is 195,000 or 225,000 steps, and neither page dates that text to 2023-05-05 (c138, c141).
- The homepage does not state the paper's 10,000-image count, and the Nature Neuroscience article was not opened (c109, c127, c142).
- His created-by sentence is not the acknowledgement and not the README's collaboration sentence (c124, c125).

## Downstream notes

### Course platform

- The passage he reads defines the method as linear models from fMRI to each latent-diffusion component, with no training or fine-tuning of the diffusion model (c40, c95, c128). His off-the-shelf and fine-train gloss is not the PDF's version 1.4 sentence (c129).
- The three-way contrast is appearance without semantics (z), semantics without visual consistency (c), and both together (z_c). He and the PDF state that contrast. They do not state one symbol for the third column (c49, c51, c53, c99, c132).
- A discussion prompt is to put his created-by-stability.ai line next to the acknowledgement and the README's collaboration line and say what each sentence does and does not claim (c15, c101, c112, c124, c125).

### Market research

- The description's paper is a bioRxiv preprint posted March 11, 2023, 55 days before this upload's 2023-05-05 date, CC-BY 4.0, and not certified by peer review on that banner (c69, c79, c85). The authors' affiliations on the PDF are Osaka University and CiNet, NICT (c84).
- The PDF says the model is Stable Diffusion version 1.4. The retrieved CompVis README and model card are the pages that list a v1-4 checkpoint and the CreativeML OpenRAIL M license. They do not state one training-step count, and they are not dated to 2023-05-05 (c96, c115, c116, c119, c120, c138, c141).
- The caption file states no dollar amount (c67). The NSD overview on the retrieved homepage is a 7T dataset at the University of Minnesota with 8 subjects and 30–40 sessions. The 10,000-by-three count is the PDF's sentence, not that overview (c92, c108, c109, c126, c127).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for S2enYqexRHM | `matthew-berman/S2enYqexRHM.txt` |
| `s2` | Insane Tech: Stable Diffusion Used To Read The Human Brain 🧠 | `https://www.youtube.com/watch?v=S2enYqexRHM` |
| `s3` | High-resolution image reconstruction with latent diffusion models from human brain activity | `https://www.biorxiv.org/content/10.1101/2022.11.18.517004v3.full.pdf` |
| `s4` | Natural Scenes Dataset | `http://naturalscenesdataset.org/` |
| `s5` | CompVis/stable-diffusion | `https://github.com/CompVis/stable-diffusion` |
| `s6` | CompVis/stable-diffusion | `https://huggingface.co/CompVis/stable-diffusion` |
| `s7` | Matthew Berman timeline, indexes 3, 4, 6, and 46 | `knowledge/timeline/matthew-berman.md` |
| `s8` | Matthew Berman publication order, index 47 | `knowledge/ledger/matthew-berman/publication-order.jsonl` |

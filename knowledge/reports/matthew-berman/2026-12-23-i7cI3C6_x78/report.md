# What the eighty-ninth Matthew Berman upload adds to the channel timeline

## Question

What does video `i7cI3C6_x78` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 89, `i7cI3C6_x78`, on 2026-12-23. The order-file title is How To Install DragGAN - Futuristic AI Image Manipulation (Never Seen Anything Like This!). The stored caption object is `matthew-berman/i7cI3C6_x78.txt` in bucket `matthew-berman-transcripts` (9,454 bytes, 251 lines). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date.

`published_on` is 2023-07-04. `datePublished` and `uploadDate` are both 2023-07-04T08:39:38-07:00, which is 2023-07-04T15:39:38Z, so the UTC calendar date is also 2023-07-04. The visible Uploaded at line is 2023-07-04 and the visible Published at line is empty. A scrape timezone field reads America/New_York and is not the -07:00 offset. `published_on` follows `datePublished`. Storage `created_at` was not used (`c101`).

Three Tavily searches returned HTTP 432. No snippet was used (`c160`). Five Firecrawl opens followed: the watch page, the DragGAN GitHub URL from the description, `environment.yml`, the Rosebud description link, and `requirements.txt` (`c100`, `c110`, `c140`, `c155`, `c150`). The arXiv abstract, the project page, Colab, the Hugging Face space, the issue list, `download_model.py`, `gui.sh`, and a 2023-07-04 README snapshot were not opened (`c190`).

The concrete page claim is the current `environment.yml` line 14, `cudatoolkit=11.1`, on a file the repository dates Jun 29, 2023 (`c141`, `c144`). That pin matches the caption's line-14 Cuda toolkit edit and the spoken 11.1 recommendation (`c25`, `c26`). The same file still lists `scipy=1.11.1` under conda dependencies, which is the local edit he describes rather than a finished upstream move (`c28`, `c142`). The current README already prints `pip install -r requirements.txt`. The file table dates that README fix Jul 10, 2023, after `published_on` (`c112`, `c118`, `c187`).

## What he says

He opens by saying the tool lets you take any image, select two points or more, and the image is automatically manipulated to fit those points. He says drag your Gan has finally been released, the actual code for it, and that it can be used right now on a computer. He says it is not easy, the documentation is wrong in many areas, the setup script is broken, and overall it is quite buggy. He says he figured it out and will show how (`c1`, `c2`, `c3`, `c4`). The caption file does not speak the order-file title and does not contain the joined string DragGAN (`c66`).

He says the video is brought to you by rosebud. He calls rosebud an AI powered journally app that helps you self-reflect and create a personalized path to fulfillment. He says he focuses a lot on mental health, that journaling is one of the best things he has done for that, that he uses Rosebud, and that viewers should click the link in the description to start journaling today (`c5`, `c6`, `c7`, `c8`). The caption file contains no URL (`c66`).

He then says, if you remember, here is the demo of drag your Gan, and he repeats the two-points-or-more line. He says the examples are pretty cool. He says they also provide a lab version which he cannot get to work. He is excited for the open source community to get it into a more stable state. For now they will get it working (`c9`, `c10`, `c11`, `c12`).

They need conda. He says viewers of his previous videos know he loves conda, and that conda makes python environments easy to manage. If conda is missing, Google how to install it. He is using his Mac, and he also got it working on Windows in a very similar way, so Windows viewers should for the most part be able to follow along (`c13`, `c14`, `c15`).

He says that while testing, they were updating the documentation, because an incorrect command was broken from the get-go. He figured that out, and they have already updated the documentation. He scrolls to the top, clicks the little green code button, copies the URL, clones the repository, and changes directory into drag Gan. The caption does not speak the copied URL (`c16`, `c17`, `c18`, `c19`, `c73`).

The authors provided `environment.yml`. He says they previously tried to set the python version from this command and that did not work, and he is glad the documentation was updated. The create line he reads is conda end create-f `environment.yml`. The first issue is resolve package not found, two packages it cannot find (`c20`, `c21`, `c22`, `c23`).

The fix is visual studio code: open the drag Gan folder and `environment.yml`. Delete the Cuda toolkit line, line 14 in the current version, because Mac does not need the Cuda toolkit and that line is for NVIDIA graphics cards only. On Windows, install the Cuda tool kit. He says 11.1 is the version they recommend, that he could not get that to work and could not find that version, and that version 11.3.1 can be used, he believes. The Cuda command can show which versions are available (`c24`, `c25`, `c26`, `c27`).

Next, remove the scipy line from the dependencies and put it in the PIP area, changing a single equals to a double equals, then save. Run conda end create Dash F `environment.yml` again. Activate with conda activate stylegan3, the name `environment.yml` gave. The prompt shows it is activated (`c28`, `c29`, `c30`).

Back on the GitHub repo, pip install Dash R requirements is also wrong, because it needs to be `requirements.txt`. He hopes they update the documentation. After pip install Dash r `requirements.txt` there is a little error he thinks can be ignored (`c31`, `c32`).

He then enables fallbacks for MPS. He calls MPS Apple's version of Cuda, says it should let the GPU power a lot of this, and says it does not work right now, so the run must fall back to the CPU. The export he reads is export Pi torch enable MPS fallback equals one (`c33`, `c34`).

Pre-trained models download with Python scripts slash downloadmodel dot Pi. The models are pretty big, so this may take a while. There are models for different image subjects, including dogs, horses, and humans, and the associated model should match the image. The download he watches includes lions, dogs, horses, and elephant offense (`c35`, `c36`, `c37`).

To run the GUI, the GitHub repo says sh scripts slash gui.sh. He could not get that to work. He says there is an open issue with a lot of people seeing the same thing. His run shows a segmentation fault and python 3.9 quit unexpectedly, every time. The workaround is the python gradio visualizer: python visualizer underscore drag underscore radio dot pi. That prints a local URL. He copies it, and the page is running on his local machine as draggan (`c38`, `c39`, `c40`, `c41`, `c42`, `c43`).

The top left lists pre-trained models: horses, elephants, Lions, dogs, humans, cats, car, and he thinks a gen realize one as well. There are settings he has not played with much. He tests a lion: pick a start point, pull her head down, click Start. The page shows the step number, and the terminal shows each step. After step 100 the page stops incrementing while the terminal steps still increment, so he is not sure the later steps are changing the image. He lets it run, then clicks stop. He says the head movement definitely worked and looks fantastic (`c44`, `c45`, `c46`, `c47`, `c48`, `c49`, `c50`, `c53`).

On Windows, it was clear the GPU was not powering the run and only the CPU was. He is still trying to get a GPU working fully on Windows. Metal on OS X does not seem to be working either (`c51`, `c52`).

Download is a button. Reset points removes the points. A second lion drag moves the face in; she sits, then stands back up. A cat drag opens an eye a little more. The human model is ffhq. A bigger-smile drag shows more of the bottom teeth; a head-turn drag does not seem to work; opening the bottom lip gives a much bigger smile he calls a little creepy and still working really well (`c54`, `c55`, `c56`, `c57`, `c58`, `c59`, `c60`, `c61`, `c62`).

He closes that viewers now know how to install it, get it working, and play with it. When it is more stable he will probably make another tutorial on how to use it. He asks for a like and a subscribe (`c63`, `c64`, `c65`).

The caption file contains no http URL, no dollar amount, no license name, and no publication date. It does not name an author, a paper, a GitHub owner, Photoshop, Adobe, SDXL, Midjourney, StableStudio, Runway, or Aider. Heard spellings include drag your Gan, drag Gan, draggan, rosebud, Rosebud, journally, conda end create, Cuda toolkit, stylegan3, Pi torch, downloadmodel dot Pi, elephant offense, gui.sh, visualizer underscore drag underscore radio, gen realize, ffhq, OS X, and metal (`c66`, `c67`, `c68`).

## What this upload adds

Index 88, `df8afeb1FY8`, `published_on` 2023-07-02, was the Aider coding-assistant install. `published_on` here is 2023-07-04, two calendar days later, and this is the next queued transcript (`c170`). This caption names none of that coding stack (`c171`).

Index 87 was SDXL 0.9 versus Midjourney. This caption does not name those image tools (`c172`). Index 74 was Runway Gen-2 and zeroscope video. This caption is a still-image GUI (`c173`). Index 55 was StableStudio and DreamStudio. This caption does not name those tools (`c175`).

Index 62, `qhJCbxui8SA`, `published_on` 2023-05-27, was the weekly news roundup. That caption said drag Gan is interactive point-based manipulation whose code is not released yet, and that he would do a video all about DragGAN. The opened DragGAN page had a Code link, and the repository was not opened. This upload is the later install video. He now says drag your Gan has finally been released, the actual code for it (`c174`, `c2`, `c69`). That later release line does not rewrite the index 62 transcript claim about what he said on 2023-05-27.

No earlier timeline entry is a DragGAN install walkthrough. No earlier entry names rosebud, stylegan3, ffhq, or the Gradio drag visualizer (`c175`). What this upload adds is that first local install: conda, the `environment.yml` edits, `requirements.txt`, the MPS fallback export, the model download, the `gui.sh` crash, the Gradio workaround, and the lion, cat, and ffhq point drags (`c176`). No claim in this bundle corrects an earlier claim id, so the earlier DragGAN news entry stays as recorded.

## Context result

The watch-page title matches the order file. The channel is Matthew Berman (`c100`). The visible length is 09:01, metadata duration is PT9M1S, and JSON-LD duration is PT541S. Those three strings are 541 seconds. The player seek-slider aria-valuemax is 540 (`c102`, `c186`). The category is Science & Technology. On the watch page retrieved 2026-12-23 the visible counts are 30267 views and 861 likes. Those are retrieval counts (`c103`).

The description asks viewers to click the Rosebud link `http://bit.ly/matthewberm`. It says DragGAN is a point-based AI image manipulation, that this is the official code, and that install is confusing and buggy (`c104`). It links `https://github.com/XingangPan/DragGAN` and `https://arxiv.org/abs/2305.10973` (`c105`). Keywords include draggan colab (`c106`). Visible chapters run from Introduction to Drag Your Gan at 0:00 through Using Drag Your Gan at 5:39 (`c107`).

The opened repository is XingangPan/DragGAN. The About line is Official Code for DragGAN (SIGGRAPH 2023) (`c110`). The README title is Drag Your GAN: Interactive Point-based Manipulation on the Generative Image Manifold (`c111`). Install lines are `conda env create -f environment.yml`, `conda activate stylegan3`, and `pip install -r requirements.txt` (`c112`). The Mac path greps nvidia and cuda lines and prints `export PYTORCH_ENABLE_MPS_FALLBACK=1` (`c113`). The download section prints `python scripts/download_model.py` and does not list the caption's subject names (`c114`). The GUI lines are `sh scripts/gui.sh` and, for Windows, `.\scripts\gui.bat`. The README says this GUI supports editing GAN-generated images, and that a real image needs GAN inversion first (`c115`). The Gradio line is `python visualizer_drag_gradio.py` (`c116`). The License section is CC-BY-NC for DragGAN algorithm code and the Nvidia Source Code License for StyleGAN3-derived code (`c117`). The README last commit is Jul 10, 2023, after `published_on`, with message fix requirements.txt name for README.md (`c118`). The file table dates a DragGAN code commit Jun 25, 2023 (`c120`). This retrieval is not a 2023-07-04 snapshot (`c195`).

`environment.yml` name is stylegan3. Line 14 is `cudatoolkit=11.1`. Conda dependencies still list `scipy=1.11.1`. The pip section includes `gradio==3.35.2` (`c140`, `c141`, `c142`, `c143`). The file table dates that file Jun 29, 2023 (`c144`). `requirements.txt` lists `scipy>=1.11.1` and is dated the same day (`c150`, `c151`).

The Rosebud bit.ly URL resolved to `https://next.rosebud.app/today`. The heading is Welcome to Rosebud. The metadata description is Your AI-powered interactive journal (`c155`). The welcome page does not print journally, self-reflect, fulfillment, or a price (`c156`).

Three Tavily searches returned HTTP 432 (`c160`).

## Evidence and assertions

`c1` through `c69` are `asserted` against the stored caption object. `c100` through `c107` are `asserted` against the watch page. `c110` through `c120` are `asserted` against the current DragGAN repository. `c140` through `c144` are `asserted` against `environment.yml`. `c150` and `c151` are `asserted` against `requirements.txt`. `c155` and `c156` are `asserted` against the Rosebud page. `c160` is `asserted` against the Tavily failures. `c170` through `c176` are `asserted` against the caption, the watch page, and the committed timeline.

`c180` is `contested`. The caption says any image. The README says the GUI edits GAN-generated images unless a real image is inverted first.

`c181` is `contested`. The caption's journally and fulfillment wording is not the opened Rosebud metadata description.

`c182` is `contested`. Caption spellings are drag your Gan, drag Gan, and draggan. The title, description, and repository print DragGAN.

`c183` is `contested`. The caption heard conda end create-f. The README prints conda env create -f.

`c184` is `contested`. The caption heard visualizer underscore drag underscore radio. The repository prints visualizer_drag_gradio.py.

`c185` is `contested`. The caption's MPS and Metal lines are not the README's Silicon M1/M2 MPS fallback sentence.

`c186` is `contested`. Length metadata is 541 seconds. The seek-slider aria-valuemax is 540.

`c187` is `contested`. He says the README install line omits `.txt`. The current README includes `.txt`. The README fix commit is Jul 10, 2023, after `published_on`.

`c188` is `contested`. Index 62 said the code was not released yet. This caption says it has finally been released. The file table dates a DragGAN code commit Jun 25, 2023.

`c70` through `c74` and `c190` through `c198` are `insufficient`.

## Course-platform notes

A lesson can separate three claims: what the caption says the install required (`c22`, `c25`, `c28`, `c31`, `c34`, `c42`), what the current repository files state about `environment.yml`, the Mac MPS path, and the Gradio fallback (`c112`, `c113`, `c116`, `c141`), and what remains a local workaround rather than a scored bug report (`c193`, `c196`). Students should keep `published_on` 2023-07-04 distinct from the Jun 29 file dates and the Jul 10 README fix (`c101`, `c118`, `c144`). A discussion prompt is the mismatch between "any image" and the README's GAN-generated-image limit (`c180`).

## Market-research notes

The description calls this the official DragGAN code and says install is confusing and buggy (`c104`). The repository About line is Official Code for DragGAN (SIGGRAPH 2023) (`c110`). The current license split is CC-BY-NC for DragGAN algorithm code and the Nvidia Source Code License for StyleGAN3-derived code, with a required AI Generated watermark (`c117`, `c197`). No opened page prints a DragGAN price. Rosebud is the sponsor, reached through the description bit.ly link, and the opened welcome page states no price (`c5`, `c155`, `c156`). The 2026 repository star count and demo badges are retrieval facts, not a 2023-07-04 offer (`c195`).

## Open questions

Whether the lab version is Colab or another demo (`c191`). Which two conda packages were missing, and whether CUDA 11.1 could not be found (`c192`). Whether `gui.sh` crashed and whether an open issue existed (`c193`). Whether the pretrained subject names, including ffhq, are the download script's names (`c194`). Whether the 2026 pages match 2023-07-04 (`c195`). Whether the paper claims hold (`c198`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for i7cI3C6_x78 | `matthew-berman/i7cI3C6_x78.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=i7cI3C6_x78` |
| `s3` | XingangPan/DragGAN repository | `https://github.com/XingangPan/DragGAN` |
| `s4` | environment.yml | `https://github.com/XingangPan/DragGAN/blob/main/environment.yml` |
| `s5` | Rosebud welcome page | `https://next.rosebud.app/today` |
| `s6` | requirements.txt | `https://github.com/XingangPan/DragGAN/blob/main/requirements.txt` |
| `s7` | Tavily searches | HTTP 432 |
| `s8` | Timeline through index 88 | `knowledge/timeline/matthew-berman.md` |

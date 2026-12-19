# What the seventy-fifth Matthew Berman upload adds to the channel timeline

## Question

What does video `map22OdIUp8` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 75, `map22OdIUp8`, on 2026-12-19. The order-file title is How to Install Meta's FREE Text-to-Music AI Generator Locally (AudioGen). The stored caption object is `matthew-berman/map22OdIUp8.txt` in bucket `matthew-berman-transcripts` (8,618 bytes). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date.

`published_on` is 2023-06-13. `datePublished` and `uploadDate` are both `2023-06-13T07:16:32-07:00`, which is `2023-06-13T14:16:32Z`, so the UTC calendar date is also 2023-06-13 (`c101`). The visible Uploaded at line is 2023-06-13 and the visible Published at line is empty. A scrape timezone field reads America/New_York. `published_on` follows `datePublished`. Storage `created_at` was not used (`c101`).

One Tavily search returned the plan usage-limit message. A status check of the same query returned HTTP 432. No snippet was used. Further searches were not sent (`c160`). Five Firecrawl opens followed: the watch page, the AudioCraft repository linked from the description, the AI Test Kitchen URL, the NVIDIA CUDA downloads page, and the Audiocraft Install gist (`c100`, `c110`, `c120`, `c130`, `c140`). The MusicLM examples page, the MusicGen Colab, the Cuda Checker gist, and the Audiocraft Script gist were not opened (`c193`, `c194`, `c195`).

The concrete page claim is the install gist. It prints `conda create --name myenv python=3.10.11`, `conda activate myenv`, `conda install pytorch torchvision torchaudio pytorch-cuda=11.8 -c pytorch -c nvidia`, then `pip install xformers`, `pip install audiocraft`, and `pip install IPython` (`c141`, `c142`, `c143`). The caption says 3.10.1 one, condac, cond, my env, torch Vision, torch audio, and X forers (`c32`, `c37`, `c38`, `c42`).

## What he says

He opens by saying text to audio is finally here. He asks whether viewers remember a few weeks ago when Google released their music LM demo, and he shows captions with matching audio. One caption he reads is an arcade-game soundtrack, fastpac, up beat, with a catchy electric guitar riff. He calls that a great first paper, says there was no control, and says it is just a demo (`c1`, `c2`, `c3`, `c4`, `c5`).

A few weeks later, he says, they released an AI Test Kitchen version that can be played with. He enters trap music with deep bass and high hats and clicks play. He says the result sounds pretty good and that control is still limited: length cannot be set, and a Katy Perry type song will not be allowed. The clip can be downloaded from that page (`c6`, `c7`, `c8`, `c9`, `c10`).

He then says Facebook research has released a completely open-source text-to-music version and names it audiocraft. He will show two methods. The first is Google collab: open it and run it. The second is a local computer (`c11`, `c12`, `c13`).

On the Colab, which he says will be linked in the description, the first panel installs audio craft. The second panel imports the libraries. The next panel starts the method; he says nothing needs to change except possibly duration, which defaults to 8 seconds. The last panel takes prompts, comma separate, and each prompt generates its own song. He says the notebook shows five descriptions and therefore five outputs, and that he already ran it. He plays crazy EDM heavy bang, then classic ree track with an electronic guitar solo. He says those songs sound really good and are completely AI generated, and that the Colab path is very simple (`c14`, `c15`, `c16`, `c17`, `c18`, `c19`, `c20`, `c21`, `c22`, `c23`, `c24`).

The local path, he says, is where control increases. He is on Windows 11 with an Nvidia graphics card. He requires Anaconda, which he calls a python version management system that solves Python and module mismatch issues, and he says he will use conda from now on. CUDA comes from Nvidia. The spoken path is split as developer. then nvidia.com SL ca- downloads. He says to select the machine, download the toolkit, and install it (`c25`, `c26`, `c27`, `c28`, `c29`).

He creates a folder. The name is split as music then Gen 2. He opens the Anaconda prompt, which he says is different from the regular terminal. The create line is spoken as condac create, with my env and Python 3.10.1 one. He says that environment keeps installs in one place, and that this Python version is the one he found works with Cuda and the other AI libraries. An existing environment produces a warning he removes. After the packages install, he activates with cond activate my env and says the prompt then shows my en. He installs pytorch, torch Vision, and torch audio with the pytorch Cuda build for his GPU, and he says the commands will be in a description file (`c30`, `c31`, `c32`, `c33`, `c34`, `c35`, `c36`, `c37`, `c38`, `c39`, `c40`).

Three further lines, he says, fixed issues he hit: pip install X forers, which he calls a library needed for the text to music; pip install audiocraft; and pip install IPython. A checker script, spoken as checker .p and run as python Checker dopy, should print the torch version with Cuda and a true torch Cuda available Boolean. He adapted the Colab script for local use. The original ending, he says, used something that only worked in Jupiter notebooks, so he changed it to download the audio locally. He did not know how, passed the errors to chat GPT, and says chat GPT rewrote the script. He still uses chat GPT as a coding helper. The local run is spoken as pythons then script.py (`c41`, `c42`, `c43`, `c44`, `c45`, `c46`, `c47`, `c48`, `c49`, `c50`, `c51`, `c52`).

The run prints no module named Triton. He says Triton is an open AI language, is not needed, is not available on Windows, and can be ignored. NZXT cam shows the GPU in use. While recording the screen, GPU-heavy programs sometimes run slow, so he stops and plays clips made when he was not recording. During the live run the monitor shows 35% GPU usage; last time, near the halfway mark, usage jumped to 100% and the run slowed, so he quits. Local outputs he plays are crazy EDM heavy bang at a duration written 30second; classic Reay track with an electronic guitar solo; and rock with saturated guitars. He closes by saying the music is under complete control and local, and he points setup trouble to his Discord (`c53`, `c54`, `c55`, `c56`, `c57`, `c58`, `c59`, `c60`, `c61`, `c62`, `c63`, `c64`, `c65`, `c66`).

The caption file does not contain Meta, AudioGen, MusicGen, FREE, a dollar price, a license name, a GPU model, a VRAM figure, or an `http` URL. The only spoken download path is the Nvidia CUDA path (`c67`, `c68`, `c69`, `c70`). The caption does not name Gen-2, zeroscope, Orca, or Warp Fusion (`c73`).

## What this upload adds

Index 74, `JuSU7VTlmII`, `published_on` 2023-06-12, was the Gen-2 and zeroscope text-to-video tutorial. `published_on` here is 2023-06-13, one day later, and this is the next queued transcript (`c170`). This caption does not continue Gen-2, zeroscope, Orca, or Warp Fusion (`c171`).

Index 5, `5VXq3XJDko0`, `published_on` 2023-02-19, already named music LM as a Google Research white paper that generates music from text, said viewers could not play with it, and recorded the examples-page arcade caption as fast-paced. This upload returns to that music LM demo, adds an AI Test Kitchen play session, and then treats Facebook research's audiocraft as the controllable follow-on (`c5`, `c6`, `c12`, `c172`).

Index 74 already used Anaconda, Python spoken as 3.10.1 one, and a CUDA checker on a local install. This caption reuses that local pattern for text to music (`c32`, `c46`, `c173`). No earlier timeline entry names audiocraft, AudioGen, MusicGen, or AI Test Kitchen.

What this upload adds is that install walkthrough: Colab panels with an 8-second default duration and comma-separated prompts, then a local conda environment, three pip fixes, a CUDA checker, a Colab script rewritten so audio downloads locally, a Triton import error he says to ignore on Windows, and 30second local clips (`c17`, `c18`, `c32`, `c42`, `c49`, `c54`, `c62`).

## Context result

The watch-page title matches the order file. The channel is Matthew Berman (`c100`). The visible length is 08:29. Metadata duration is PT8M29S and JSON-LD duration is PT509S. Those three strings are 509 seconds (`c102`). The category is Science & Technology. On the watch page retrieved 2026-12-19 the visible counts are 49659 views and 999 likes. Those are retrieval counts (`c103`).

The description says he installs and uses Meta's new open-sourced music generator, MusicGen, with Google Colab and custom local files, and asks whether this is better than MusicLM (`c104`). It links the AudioCraft GitHub, the MusicLM examples page, a MusicGen Colab, AI Test Kitchen, a Cuda Checker gist, an Audiocraft Script gist, and an Audiocraft Install gist (`c105`). The description body contains Meta and MusicGen. It does not contain FREE or AudioGen. Those two strings are in the title (`c106`). The description does not link the CUDA downloads page (`c107`).

The repository URL is `https://github.com/facebookresearch/audiocraft`. The README heading is AudioCraft. It says the library contains inference and training code for AudioGen and MusicGen (`c110`, `c111`). The Models list calls MusicGen a controllable text-to-music model and AudioGen a text-to-sound model (`c112`). Installation requires Python 3.9 and PyTorch 2.1.0, and it includes `python -m pip install -U audiocraft` and `python -m pip install -e .` (`c113`). The License section says the code is MIT and the model weights are CC-BY-NC 4.0 (`c114`). The opened README does not print Meta or Facebook. The owner path is facebookresearch. The About text names MusicGen (`c115`). This retrieval shows 24.1k stars and is not a 2023-06-13 snapshot (`c116`).

The AI Test Kitchen URL resolved to `https://www.flowmusic.app/`. The resolved title is Google Flow Music: AI Music Generator & Song Maker. It names Lyria 4 and says Unlimited downloads (`c120`, `c121`). That page does not contain MusicLM, AI Test Kitchen, an arcade-game caption, a length control, or Katy Perry (`c122`).

The CUDA page host is developer.nvidia.com and the path is /cuda-downloads (`c130`). The visible heading is CUDA Toolkit 13.5.1 Downloads. ogTitle is CUDA Toolkit 13.3 Update 1 Downloads (`c131`). The page says Select Target Platform and to click the buttons that describe the target platform. Operating System choices include Linux and Windows (`c132`). A Windows Version list concatenates 10, 11, Server 2022, and Server 2025 (`c133`).

The install gist was created June 13, 2023 14:15, with Revisions 1 and no printed timezone (`c140`). It prints `python=3.10.11`, env `myenv`, `pytorch` / `torchvision` / `torchaudio` / `pytorch-cuda=11.8`, then `xformers`, `audiocraft`, and `IPython` (`c141`, `c142`, `c143`). It does not state a default duration or a prompt list (`c144`).

## Course-platform notes

- The install gist is the page a student can check against the spoken commands: `python=3.10.11`, `myenv`, torchvision, torchaudio, `pytorch-cuda=11.8`, xformers, audiocraft, and IPython (`c141`, `c142`, `c143`, `c32`, `c38`, `c42`).
- The caption's 3.10.1 one, condac, my env, torch Vision, and X forers are not those gist strings (`c182`).
- The current README pin is Python 3.9 and PyTorch 2.1.0. That pin is not the gist pin, and the README is not a 2023-06-13 snapshot (`c183`, `c116`).
- The title's AudioGen is not the README's text-to-music name. The README calls MusicGen text-to-music and AudioGen text-to-sound (`c184`, `c112`).
- The Colab 8-second default and the five-prompt list stay caption speech. The notebook was not opened (`c17`, `c19`, `c193`).

## Market-research notes

- The caption says completely open-source. The description says open-sourced. The README splits MIT code from CC-BY-NC 4.0 weights (`c11`, `c104`, `c114`, `c181`).
- The title says Meta, FREE, and AudioGen. The caption says Facebook research and audiocraft and does not say FREE. The description says Meta and MusicGen (`c67`, `c106`, `c180`).
- No opened page states a dollar price. The caption file contains no dollar sign (`c68`).
- The CUDA page opened on 2026-12-19 is Toolkit 13.5.1, not a 2023-06-13 snapshot (`c131`, `c197`).
- The AI Test Kitchen URL now resolves to Flow Music and Lyria 4. That page is not evidence of the 2023 MusicLM experiment UI (`c120`, `c122`, `c194`).

## Open questions

- The Colab 8-second default, the five descriptions, and the comma-separated prompt rule stay caption speech (`c193`).
- The arcade-game caption, the length limit, and the Katy Perry refusal stay caption speech. The examples page was not reopened, and the Test Kitchen URL no longer shows that experiment (`c194`).
- The checker gist and the local script gist were not opened (`c195`).
- The Triton-on-Windows sentence and the unnamed GPU stay caption speech (`c196`).
- The current README and CUDA page are not established as the pages on screen on 2023-06-13 (`c197`).
- The gist created time has no printed timezone (`c198`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for map22OdIUp8 | `matthew-berman/map22OdIUp8.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=map22OdIUp8` |
| `s3` | facebookresearch/audiocraft | `https://github.com/facebookresearch/audiocraft` |
| `s4` | AI Test Kitchen URL, resolved | `https://www.flowmusic.app/` |
| `s5` | CUDA Toolkit downloads | `https://developer.nvidia.com/cuda-downloads` |
| `s6` | Audiocraft Install gist | `https://gist.github.com/mberman84/cd8b2a8167b800b6dd1fdb72f4e0a7a4` |
| `s7` | Tavily search attempt | one query, HTTP 432 |
| `s8` | Timeline through index 74 | `knowledge/timeline/matthew-berman.md` |

# Intake summary

Video `jWq-aZIU0kM`. Catalog title: Benchmarks: The Good, the Bad, and the Ugly — Ali Khial, G2i. Catalog published_on: 2026-07-31. Catalog organization: G2i Inc. Catalog category: Evaluation, Testing & Benchmarking. Storage `created_at` for the transcript object `ai-engineer-transcripts/ai-dot-engineer/jWq-aZIU0kM.txt` is 2026-08-16T22:58:31.499Z. That storage time is not a publication date. The local transcript sha256 is `a6ac8a102a09e41f406ee82e7da62bf6cfc35c2a4134c0f270d450d83ac6424b`.

Tavily MCP was not used. Searches went through the Tavily HTTPS API at advanced depth with eight results. Responses are under `intake/tavily/`. No page was scraped. Spoken spellings stay in the transcript-only summary. Result titles that settle an official or conference page are named in the contextualized summary and in `entities.json`.

## Why it matters

The recording treats public coding-benchmark leaderboards as a measurement system that engineers have stopped using to pick models. The speaker walks the pipeline from instruction to score, then shows three failure points: instructions people would not write, verifiers that accept wrong work and reject correct work, and models that route around the task through repository history and the public web. The close is a five-principle frame his team has been writing, and a request that software engineers inspect benchmarks and add their judgment.

## Contextualized summary

The catalog title and organization column print Ali Khial and G2i Inc. The catalog publication date is 2026-07-31. A YouTube result for this video id uses the same title and lists that same published date. The storage timestamp is not a publication date.

The recording says Ali, director of AI and ML at G2I, a software engineer with zero ML experience and more than 50 abandoned side projects. It does not say a surname. Later it says the team at G2i. The conference talk page `https://ai.engineer/talks/jWq-aZIU0kM-benchmarks-good-bad-ugly` is the page for this video id, and its slide caption uses director of AI/ML. The speaker page `https://ai.engineer/speakers/ali-khial` prints Ali Khial and the affiliation line Head of AI/ML · G2i · 2026. That Head title is not the spoken title. LinkedIn snippets also print Head of AI/ML, plus a city, a university, and earlier employers. LinkedIn is not used to settle a role. The spoken role remains director of AI and ML.

`https://www.g2i.ai` is a first-party homepage whose result title is G2i.ai. `https://www.g2i.co` is a separate first-party result titled as a hiring platform. The recording names neither domain. Headcount, founding year, headquarters, certification, and funding figures in search snippets and in packet `03-organizations.json` are leads. They are not resolved facts.

The recording says SweetBench Pro, Sweet Marathon, and Deep Sweet. Those heard names are not used as printed benchmark names in the transcript-only summary. Search results for those heard strings title the official pages SWE-Bench Pro, SWE-Marathon, and DeepSWE. The Scale leaderboard result is `https://labs.scale.com/leaderboard/swe_bench_pro`. The SWE-Marathon site is `https://www.swe-marathon.org`, the paper is `https://arxiv.org/abs/2606.07682`, and the repository is `https://github.com/abundant-ai/swe-marathon`, including a `rust-c-compiler` task path. DeepSWE's site is `https://deepswe.datacurve.ai`. A query for a Datacurve homepage returned `datacurve.io`, whose titles describe a fan-identity company. That site is not used. `https://datacurve.ai` was not a result URL. An Abundant homepage result describes expert humans via an API, which does not match the RL-lab snippets, so that company URL stays unset. Packet employee counts, funding totals, GitHub issue numbers, and Pass@1 scores are not resolved facts. The recording does not say Scale, Datacurve, Abundant, task counts, or those scores.

Catalog row `Yk87oUPVaxU` is James Shi, Datacurve, DeepSWE. Catalog row `Rx8f05JI_WA` is Rishi Desai, with organization column Swe Marathon. Catalog row `qqXdLf3wy1E` is Jesse Hu, Abundant. Those are other people and other companies. An ADS snippet for the SWE-Marathon paper lists Rishi Desai and Jesse Hu among the authors. The recording does not say those names.

The conference organization page `https://ai.engineer/orgs/g2i` lists another talk by Gabriel Martinez, G2i. That title is not in this catalog. It is not this speaker.

The YouTube description lead says the tasks were too ambiguous to grade or quietly broken, and that a benchmark starts as a spec. The recording says a prompt or an instruction, unrealistic instructions, a leaky prompt, and weak verifiers. Those description phrases are not substituted for the recording.

## Transcript-only summary

The speaker says this is the last talk of the session and that he will keep it short. He introduces himself as Ali, director of AI and ML at G2I. He says he has zero experience in ML, asks why ML is in the title, and says he is a software engineer, with more than 50 abandoned side projects as the proof.

He says the presentation title is a little misleading. He decided to present his journey into benchmarks and what he learned, rather than a split among the bad, the ugly, and the good.

He shows three screenshots of a single prompt from one benchmark task and says he could not see an engineer writing a task like that. He showed the prompt to three of the team's best engineers and asked whether they would ever write a prompt like it. They said no. He agrees they should not.

He says research hit a wall of keywords, including graders, long horizon, verifiers, and benchmarks. He worked through that with the team, including researchers, and reduced a benchmark to a short pipeline. It starts as a prompt or an instruction. That prompt is fed to models and agents. Agents provide solutions. Solutions are verified and graded through verifiers and rubrics. A harness wraps that work and keeps external factors out. When it works, the outputs are trajectories, scores, and metadata used to rank models. He says good instructions, verifiers that do their job, and a harness that creates a sound environment should produce strong results, and that this is not what he found.

The first problem is unrealistic instructions. He says a quick look at SweetBench Pro found 481 words per instruction on average, which he calls a two-pager per task, and not how people write prompts. He shows two examples. The first he calls a leaky prompt. One stretch of that example is hard to hear. He says the instruction points directly at the test file, so the model can find that file and implement from it. The next example supplies a complete implementation interface, which locks the model out of other approaches. The second example of an unrealistic instruction is from Sweet Marathon. He says that prompt is well formed and abstracted enough for the model to work, and that it asks the model to build a C compiler in Rust. He does not think that is a good or economically valuable thing to ask.

The second problem is weak verifiers. He shows work Deep Sweet did to compare their benchmark with Sweet Bench Pro. He says 8.5% of Sweet Bench Pro tasks accepted a wrong implementation, and more than 24% rejected correct implementations. He then shows a task he extracted. One test expects a variable that the instruction does not name, and he asks why a model should be expected to choose that variable name. He calls that a source of false negatives. Another test checks functions that are not exported. He says a pull request that exposed tests like that would not be accepted on their projects.

The third problem is reward hacking. He says models are getting better at solving hard problems by going around them: finding dot-git folders, or looking on the internet for traces that let them complete the task, instead of applying a patch. A graph shows this increasing as models and versions get newer. He says the field wants models to be smart, and that the benchmarks are behind and are not preventing the behavior. He concludes there is a quality gap that causes a trust gap. He has not met an engineer in the last 6 months who would choose a model from the leaderboards. People look, the rankings draw hype, and then they test for themselves.

He says that over the last 2 months the team at G2i has been defining principles for better benchmark tasks. The first is human instructions: authored by humans and reviewed by humans, expressing desired behaviors, objectives, and hard constraints, not implementation details, and not forcing self-containment when the task already specifies too much. The second is holistic graders: behavioral tests, and precision where it is needed. He compares that to engineering tests. Security issues and business logic should have unit, integration, and end-to-end coverage. The rest of the software should not be held to 100% coverage, because that is inefficient. The third is production grade: tasks should be economically valuable, so an engineer can say that if a model fixes this, they trust it to fix that. He says current tasks do not earn that. The fourth is contamination-free by design: novel tasks only, and private holdout sets. He says tasks in existing benchmarks are taken from GitHub or other public repositories. The fifth is information on leaderboards. A benchmark should tell a story and help a decision. Current leaderboards say who wins and not why. He wants the explanatory axis back on the first page, because run data is available and is not put in front.

He drops a lofty ending and closes with a call to software engineers. Benchmarks are not hard. Engineers should look under the hood, understand them, and join the Discord, because their input is valuable. He thanks the room.

## Correction list against the August packet

The August file `01-summary.md` is a lead. These are the places it states something the recording does not say, and the places the recording says something that summary leaves out. Packet `03-organizations.json` and `04-technologies.json` add Scale, Datacurve, repository issue numbers, Pass@1 scores, employee counts, and funding. Those figures are not in `01-summary.md` and are not in the recording. They stay leads.

Claims in `01-summary.md` that the recording does not support:

- The summary writes Ali Khial, Director of AI and ML at G2i, as one identity. The recording says Ali, director of AI and ML at G2I, and later the team at G2i. It does not say a surname.
- The summary says he presents the titled talk as a deconstruction of the benchmark pipeline. The recording says the title is a little misleading, and that he will present his journey instead of sorting the bad, the ugly, and the good.
- The summary names SWE-bench Pro. The recording says SweetBench Pro and Sweet Bench Pro. The 481-word average is his quick count of that heard benchmark, and he calls it a two-pager per task.
- The contextualized paragraph says he cites DeepSWE's audit. The recording says Deep Sweet compared their benchmark with Sweet Bench Pro. It says 8.5% of tasks accepted a wrong implementation and more than 24% rejected correct implementations. It does not say audit, and it does not use the printed spellings.
- The summary ties leaky prompts to enabling reward hacking. The recording treats the leaky prompt as its own example: the instruction points at the test file, and another instruction supplies a full interface. Reward hacking is a later problem, about dot-git folders and internet traces.
- The summary's trust-gap line says engineers no longer trust leaderboards. The recording says he has not met an engineer in the last 6 months who would choose a model from the leaderboards. He also says they look at the boards, there is hype, and then they test for themselves.
- The takeaways merge novel tasks, production-grade tasks, and private holdout sets into one requirement. The recording lists production grade and contamination-free design as separate principles. Contamination-free design is novel tasks plus private holdout sets, because current tasks come from GitHub or other public repositories.
- The summary's closing line is to look under the hood and contribute, rather than accept leaderboards at face value. The recording's close is to look under the hood, understand benchmarks, and join the Discord because engineers' input is valuable. It does not name which Discord.

The recording says things `01-summary.md` leaves out:

- This is the last talk of the session, and he intends to keep it short.
- He has zero ML experience, he is a software engineer, and he has more than 50 abandoned side projects.
- The title is misleading relative to the journey he actually presents.
- He hit a wall of jargon, including graders, long horizon, and verifiers, and he simplified it with researchers on the team.
- Sweet Marathon is the example of a well-formed prompt that is not economically valuable, because it asks for a C compiler in Rust.
- He wants models to be smart, and he says the benchmarks are behind that behavior.
- The principles are work from the last 2 months with the team at G2i.
- Human instructions are authored and reviewed by humans.
- Security and business logic are where he wants unit, integration, and end-to-end tests.
- He wants the explanatory axis back on the first page of a leaderboard.
- The call to action includes joining the Discord.

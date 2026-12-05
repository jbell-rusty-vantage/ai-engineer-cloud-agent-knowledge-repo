# Guide — CoEIs6Xm8m8

Saoud Rizwan, founder of Cline in the recording, on catalog date 2026-08-07 (c1, c3). Storage time 2026-08-14 is not that date (c2). Earlier Cline talks by Nik Pash and Ara Khan are other people. Do not file this talk under them, and do not file Cline as a division of another company.

## Prerequisites

- A catalog `Published` date and a storage `created_at` are different fields (c1, c2).
- A maintainer page and a speaker's paraphrase of it can disagree. Quote the page for the policy and the transcript for what he said (c5, c6, c7, c8, c9).
- AWS is not Amazon. Google Cloud is not DeepMind (c28, c29).
- Model versions on a later post are not versions the recording spoke (c23, c25).

## Security, safety, identity, and governance

Zig's captured rule is a strict no-LLM policy for three spaces: the ziglang organization on Codeberg, #zig on Libera.chat, and the development Zulip. A comment on the issue tracker that came from a chatbot is unwelcome (c5). The page does not ban "pull requests" in those words, and it does not say the team values contributors more than contributions (c6). That rationale is the recording (c7).

curl: use Stenberg's 2026-01-26 post for the bounty. It stops on 2026-01-31 (c8). The recording still says "considering" (c9). Do not collapse those into one sentence.

tldraw's captured policy is issue 7695: close external pull requests, keep issues (c10). GitHub documents two controls: turn pull requests off, or limit them to collaborators (c11).

LiteLLM: pin from the vendor post, not from the talk's duration. Compromised PyPI versions are 1.82.7 and 1.82.8 on 2026-03-24. Version 1.82.8 contained `litellm_init.pth`. The pip window on the post is 10:39 UTC to 16:00 UTC (c12). The post connects the publish path to Trivy and describes credential theft (c13). Daily download volume, a three-hour clock, and the Cursor crash are the recording, and they are not on that post (c14). The abstract of arXiv:2603.26487 does not document these four cases (c15, c16).

## Coding agents

At commit `fa6a3452b84b64cf6b04c59aebdb42f1386c540a`, the README describes an open-source agent for the IDE, terminal, and desktop, Plan and Act, and `.clinerules` on the CLI, VS Code, and JetBrains (c17). The license line is Apache-2.0. The recording does not say that (c18).

Workspace rules go in `.clinerules/` or `.cline/rules/` (c19, sn1). Plan mode cannot modify files or execute commands. Act mode can, and it keeps the planning context (c20). Terminal auth is `cline auth` or `cline a` (c21, sn2).

The comparison to teach is the 2026-06-22 post, not a rounded retelling. Both models fixed a bug in the Cline repo. GLM-5.2 used 1.1 million tokens and cost $0.41. Opus 4.8 used 660 thousand tokens and cost $0.81. Opus made 12 tool calls. GLM made 28. GLM verified the build. Opus left type errors that broke the production build (c22, c23). The post itself also says "twice as many tokens" next to 1.1 million versus 660 thousand. Teach the counts.

## Platforms and developer tooling

ClinePass, on Cline's page, is $9.99 per month, with 2 to 5 times standard API rate limits, and a listed set of versioned open-weight models (c24). The recording announces an open-weights plan launched earlier that week and does not say this price or this list (c25).

Armstrong's 2026-06-27 post says he is experimenting with GLM 5.2 and Kimi 2.7 through "our LLM gateway," and that the practice cut AI spend nearly in half while token usage grew. The profile calls him CEO of Coinbase. The post does not say Coinbase or internal (c26). That gateway is not Cline.

Open Compute's captured launch post is 2011-04-07 and quotes Jonathan Heiliger (c27). Do not replace him with the recording's "Mark." Google Cloud cut Compute Engine 32 percent and Cloud Storage about 68 percent on 2014-03-25 (c28). AWS called the 2014-03-26 announcement its 42nd price reduction since 2008, effective 2014-04-01, with the S3, RDS, and ElastiCache averages stated on that post (c29). Baseten and Fireworks are inference hosts in the captured pages. They are not the source of the 2030 estimates (c30).

The recording's SemiAnalysis dollar pair, the anonymous CFO, the Uber figures, and the 2030 capex lines do not have a captured primary page in this bundle (c31, c32, c33). Leave them as what he said.

## Setup

Library id `/cline/cline`. The Context7 sections name no release (c34).

Workspace layout, from the rules doc (c19):

```text
your-project/
├── .clinerules/              # Workspace rules
│   ├── coding.md             # Coding standards
│   ├── testing.md            # Test requirements
│   └── architecture.md       # Structural decisions
├── src/
└── ...
```

Terminal auth, from the authorizing doc (c21):

```bash
# Authenticate from the terminal
cline auth

# Shorthand
cline a
```

Plan mode is the configuration constraint: no file edits and no commands until Act mode (c20).

## Failure modes

- Teaching Zig's policy as a GitHub pull-request ban. The captured page names Codeberg, IRC, and Zulip (c5, c6).
- Teaching the curl bounty as "under consideration" after 2026-01-31. The post gives the stop date. The recording does not (c8, c9).
- Teaching LiteLLM as a three-hour, 3.5-million-download incident with a Cursor crash. Those details are not on the vendor post. The versions, the `.pth` file, and the UTC window are (c12, c14).
- Teaching GLM and Opus without versions when the post names GLM-5.2 and Opus 4.8, or teaching "twice the tokens" without the 1.1 million and 660 thousand counts (c22, c23).
- Putting ClinePass's price into the speaker's mouth (c24, c25).
- Merging Jonathan Heiliger into "Mark," AWS into Amazon, or Google Cloud into DeepMind (c27, c28, c29).

## Entity

Saoud Rizwan is the speaker. The recording says founder. Cline is the company, with no parent in the captured pages (c3, c4). Daniel Stenberg is the author of the curl post. The recording says "CEO" and does not say his name (c8, c9). Brian Armstrong is the author of the Coinbase post (c26). The anonymous CFO stays unresolved (c32).

## Industry

Cline's captured offer is an open-source coding agent plus, on the product page, a $9.99 open-weight subscription (c17, c24). Armstrong's captured practice is a gateway default to GLM 5.2 and Kimi 2.7, with spend nearly halved and token use still growing. The company name is on the profile, not in the gateway sentence (c26). The 2014 posts are the price-cut precedent he reaches for: Google Cloud's percents, and AWS's count of the reduction (c28, c29).

## Technical research

The mechanism the post states is a shared Cline harness: same prompting and tools, different models, and a model that spent more tokens checking the build (c22, c23). Rules, Plan mode, and the customer's own API key are the captured controls around that harness (c19, c20, c21). No paper in this bundle explains that comparison (c16).

## Course-platform notes

Use c5, c8, c12, c19, c20, c21, and c22. Have students place a rule file, switch Plan to Act, and then correct one paraphrase from the recording against the page. The earlier Cline talks on evals and agent maturity are Ara Khan's and Nik Pash's. Point to them. Do not reteach them here.

## Market-research notes

Actors and offers are c17, c24, and c26. Dates that are safe to publish are the catalog date, the curl stop date, the LiteLLM day, the June 22 comparison, and the June 27 Coinbase post (c1, c8, c12, c22, c26). Do not publish the SemiAnalysis dollar pair, the CFO, the Uber figures, or the 2030 estimates as measured facts (c31, c32, c33).

# How Forward Deployed Engineering is done at Factory

Catalog `published_on` is 2026-07-28. Storage `created_at` for `ai-dot-engineer/wpOA-UXynoM.txt` is 2026-08-21T02:58:34.749Z and is not a publication date (c1, c2). The YouTube page and the AI Engineer talk page print Eno Reyes. The introducer says co-founder and CTO at Factory, with earlier machine-learning and software-engineering work at Hugging Face and Microsoft and no Microsoft division. The speaker does not say his name, that title, Hugging Face, or Microsoft (c3, c4).

This talk is about Factory. Earlier catalog talks by the same person at Factory are `bjNYEc908oQ` (2024-08-20), `iheWKg2Tkrk` (2025-07-25), and `ShuJ_CN6zr4` (2025-12-22, Making Codebases Agent Ready). `ow1we5PzK-o` (2026-05-06) is Luke Alvoeiro at Factory, a different person. None of those four has a committed bundle (c27). This report does not restate those talks.

## What the recording establishes

Factory's deployed engineers are not a professional-services bench. The speaker says the company will not take a customer's consulting modernization even if the work used Factory's product, because that revenue does not improve the product enough to scale (c6). He calls deployed engineers the tip of the spear: they carry how the largest customers actually build software back into the product, and the product should self-assemble in the customer environment (c7).

The software factory is a loop he says already exists inside organizations and is poorly instrumented. Signals come in, people prioritize and plan, developers change a codebase, validation covers review, QA, security, SAST, linters, and type checkers, the change ships, and the running system emits more signals. He says the factory is built, not bought (c8). Droid is the harness he names for model independence, access to the data that flows through it, centralized governance, and air-gapped runs. He places air-gapped partners in finance, healthcare, and government (c9).

Agent readiness, in the recording, is how many deterministic validation loops a codebase has. He says maybe 30 to 40 percent of the low-hanging fruit can be fixed by asking Droid, and that some of the remaining share needs workflow changes (c10). Missions are the long-running harness: people plan a bounded task whose completion can be checked, then inference continues until that check passes. He reports fully autonomous migrations of codebases of 30, 40, and 50 million plus lines, and, as separate examples, biomedical and healthcare deep-learning work and financial institutions doing equity research. He names no customer, repository, or paper (c11, c20, c21).

Factory's own codebase, he says, is roughly 15 to 20 percent of what they call autonomy, with an autonomy ratio in the upper 80 percent. He defines that ratio as actions by humans versus AI systems before interruption. Legal droid, an internal legal workflow, is effectively fully autonomously maintained. The core terminal harness still cannot verify flickering (c13). A "maybe 87 percent" bug line is a hypothetical ROI sketch, with the later effects left as X and Y. It is not the autonomy ratio (c14). Calling each SDLC stage a billion-dollar business is his assessment, not a figure from a filing (c30).

## Where the pages disagree with the recording

The YouTube description joins the migration scale to "30 to 50 million line equities systems at a bank." The recording keeps the line-count migrations separate from equity research and names no bank (c12). The talk page's slide caption says a readiness slide scores 84 out of 100 and classifies 12 of 47 repositories as high-autonomy. The recording does not say those counts (c15).

The current software-factory page, retrieved 2026-12-15 after `factory.ai` resolved to `factory.com`, defines the autonomy-ratio label as the share of merged work completed end-to-end by agents with no human touch. That is not the recording's actions-before-interruption definition. The same page's Air-Gapped tier is "No external network access." Animated counters on that scrape are placeholders, not measurements (c16). The enterprise docs page that was opened does not say air-gapped (c19).

The Missions page retrieved the same day says Factory Missions is being deprecated and that workstreams replace it. It asks for Agent Readiness Level 4 or above for best results and documents `/missions`. It states no publication date (c17). The Agent Readiness page lists five levels and an 80 percent gate on the previous level's criteria. That model is the current doc, not the recording's density sentence (c18).

## Repositories the recording does not name

`Factory-AI/droid-sdk-python` at `aa6fd945e3c487f9bbfb39bf8fbffb061070886a` (2026-09-24) documents `pip install droid-sdk` for Python 3.10+ (c22). `Factory-AI/droid-sdk-typescript` at `e0da5fa758a20a4030cae385f8cb5d2c3cf6b49d` (2026-11-28) documents `npm install @factory/droid-sdk`, says to use Node.js 20 or later, and says version 0.10.0 needs Web Crypto that Node.js 18 exposes only with an experimental flag (c23). Current Context7 docs for `/websites/factory_ai` say Node.js 18 or later and do not index 0.10.0 (c26). `Factory-AI/droid-code-review` at `fa58733ee0cdfbde5bc81f01260b1314330afceb` (2026-08-07) says the action is deprecated in favor of `Factory-AI/droid-action` (c24). The droid-action README at `df3e4d9a60bcb38298e3bf289b12404c0cf8d097` (2026-12-15) documents `/install-code-review` (c25). All four commits are after 2026-07-28.

Tavily search returned HTTP 432, so no further discovery queries were sent (c20).

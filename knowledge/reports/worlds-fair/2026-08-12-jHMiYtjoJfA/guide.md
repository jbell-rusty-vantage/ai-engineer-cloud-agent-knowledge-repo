# Guide: floor raising, evals as tests, and production issues

Video `jHMiYtjoJfA`. Speaker: Ben Hylak, Raindrop, from the catalog (`c2`). In the recording he says he is CTO and co-founder of Raindrop (`c1`). Catalog Published date 2026-08-12 (`c2`). Storage time 2026-08-14T02:59:07.972Z is not that date (`c3`). This guide follows three categories. Claim ids point at `claims.jsonl`. Status of the bundle is draft.

Earlier catalog talks this guide does not restate: Ben Hylak and Sid Bendre, `eSvXbb2EBYc`, Building AI Products That Actually Work, published 2025-07-24. Danny Gollapalli and Zubin Koticha, `-aM2EDTiaMs`, Everything You Need To Know About Agent Observability, published 2026-05-07. Those are the earlier Raindrop talks. This session did not reopen them.

## Prerequisites

- A local coding agent that can run a shell command, if you want Workshop (`c6`). No npm package name is on the README install block.
- Node and Vitest, if you want the vitest-evals example. The docs page says current package 0.18.1 and does not pin Node (`c8`).
- Python 3.11 or newer, if you want to run the OpenAI macro-evals notebook. That notebook does not need an OpenAI API key (`c12`).
- A Raindrop project on the Pro plan, if you want Issue Detection or User Stumbles (`c14`).

## AI platforms and developer tooling

### Entity

Raindrop is the company. It is not a division of a larger firm (`c1`, `c2`). Workshop is the open-source local debugger in `raindrop-ai/workshop` (`c6`). howtoeval.com is Ben Hylak's guide (`c7`). The hosted product the 2026-06-03 post describes is Raindrop 2.0 (`c4`).

### Industry

The 2026-06-03 post says Raindrop 2.0 is already running at Vercel, Speak, Clay, and Framer, and at Fortune 100 enterprises (`c4`). Clay is on that list. The recording names Vercel, Speak, and Framer, and does not name Clay. The same post says a VPC deployment keeps traces in the customer's cloud and lists SOC 2 Type II, PII redaction, SSO, and role-based access (`c4`). That is the vendor's packaging claim.

Speak's case study quotes Andrew Hsu, Co-Founder, on a loop in which coding agents use Raindrop MCP, suggest a prompt change, and open the pull request. The page says Speak serves well over 15 million users (`c5`). No page opened here says what Vercel changed (`c26`). Koen Bok, CEO of Framer, is quoted on the 2026-06-03 post (`c26`).

### Technical research

There is no paper for Workshop or for Raindrop 2.0 in the searches this direction ran. The repository is the implementation (`c6`).

### Setup

Install and run Workshop with the README command. The blob that contains it is commit `2036de6222a5f21b8ca875cbbf07db0b746f824d` (2026-06-04). The repository page's latest commit is `435670a549ca5cd24c3c39c6317285304648684e`, release `v0.1.24` (2026-11-05) (`c6`).

```bash
curl -fsSL https://raindrop.sh/install | bash
```

Then, in the coding agent, the README says to run `/instrument-agent` (`c6`).

Self Diagnostics on the Vercel AI SDK path, from the 2026-02-25 post (`c23`):

```typescript
const { generateText, streamText } = raindrop.wrap(ai, {
  context: { userId: "user_123", eventName: "support-agent" },
  selfDiagnostics: {
    enabled: true,
  },
});
```

The post's block does not include the import. A later docs index shows `createRaindropAISDK` from `@raindrop-ai/ai-sdk`. That import is not in this snippet, so it is not copied here.

## Evaluation, testing, and benchmarking

### Entity

vitest-evals is Sentry's package, repository `getsentry/vitest-evals` (`c8`, `c10`). The docs page says current package 0.18.1 (`c8`). OpenAI's macro-evals notebook is `openai/openai-cookbook` at `examples/partners/macro_evals_for_agentic_systems/macro_evals_for_agentic_systems.ipynb`, commit `0075904c509819f8d746794001a7a27066258956` (`c12`).

### Industry

The speaker says that after a switch to Claude Code CLI, 80% of your evals suck, and he thinks most people would not delay a model upgrade by two weeks to update evals (`c22`). That is his account. howtoeval.com tells product teams to keep 5 to 10 golden cases and not to ship when those fail, and it says a small high-signal set beats a large low-signal set (`c7`).

### Technical research

No paper for vitest-evals or for the macro-evals notebook was found. The notebook says a raw agent trace is too detailed to cluster directly, then compresses each run before looking for repeated patterns (`c12`). That is the opposite move from treating one `describeEval` test as a macro eval.

### Code

The docs example, labeled `apps/qa/evals/capital.eval.ts`, package 0.18.1 (`c8`). `sn3` was copied from that docs block. The file was not fetched from GitHub, because the docs page shows the text and does not link the blob.

```typescript
import { expect } from "vitest";
import { createJudge, describeEval } from "vitest-evals";
import { qaHarness } from "./qaHarness";

const CapitalJudge = createJudge<string, string>(
  "CapitalJudge",
  async ({ output }) => ({
    score: output.toLowerCase().includes("paris") ? 1 : 0,
  }),
);

describeEval("capital questions", { harness: qaHarness }, (it) => {
  it("knows the capital of France", async ({ run }) => {
    const result = await run("What is the capital of France?");

    expect(result.output).toContain("Paris");
    await expect(result).toSatisfyJudge(CapitalJudge);
  });
});
```

### Failure mode

howtoeval.com says OpenAI calls this full-trajectory grade macro evals (`c13`). The cookbook page dated 2026-05-19 says macro evals look across many lower-level findings, and that Promptfoo stands in for the lower level on precomputed traces (`c11`). Use the cookbook's definition when the source is OpenAI. Use howtoeval.com's definition when the source is that guide. Do not merge them.

## Observability, reliability, and LLMOps

### Entity

Issue Detection and Stumbles are Raindrop catalog objects (`c14`). Signals 2 is the classifier runtime described on 2026-08-11 (`c15`). Triage is the investigator in the 2026-05-04 post (`c16`). Code Mode is Cloudflare's Agents SDK feature, not a Raindrop product name (`c18`). Opine is the customer in the case study, with Charlie Duong named as co-founder (`c17`).

### Industry

Opine's page says Raindrop flagged early trouble as Stumbles and escalated recurring patterns into Issues. It reports filter omission falling from 96–100% to 0% on searches that mention "open" or "active", incorrect competitor merges falling from nine to zero on a 140-name replay, blocked runs dropping by 80%, and query-rewrite timeouts falling from more than 300 per day to near zero, with p90 latency from 5.3 seconds to 2.2 seconds (`c17`). Treat those as the case study's figures.

### Technical research

The speaker says temporal clustering has research and is hard to do reliably (`c24`). The abstract that search returned for agent-trace anomaly detection is TraceAegis, arXiv 2510.11203, submitted 2025-10-13 (`c19`). It is about hierarchical and behavioral detection of attacks such as tool poisoning. It names no code repository. It does not explain temporal clustering of production issues. That paper was not found (`c21`). An abstract would not have been enough for the method anyway.

### Configuration

The issues page is the operational split: a Stumble is one flagged conversation; Issue Detection publishes a broader shift and stores severity plus affected event and user counts. Both Issue Detection and User Stumbles require Pro (`c14`). The page does not say "clusters are not issues" (`c20`).

Signals 2 says generated classifier code runs in an isolated environment with no credentials and no outbound internet, and that the cost is "build once + deterministic execution" (`c15`). Four phrasings of one behavior, scored on the same 2,000 traces, matched 0.9% to 4.6% of traces (`c15`). The page does not say sandbox, and it does not say code mode (`c20`).

The Triage post's example says a keyword-filtered tool failure affected 43 conversations and started April 22 (`c16`). That is one worked example of a start date and an affected count. It is not a keyword-frequency detector (`c20`).

Cloudflare's post is the code-mode demonstration (`c18`):

```typescript
import { codemode } from "agents/codemode/ai";

const {system, tools} = codemode({
  system: "You are a helpful assistant",
  tools: {
    // tool definitions
  },
  // ...config
})
```

The captured post says that code then runs in a sandbox whose only outside access is the TypeScript API of the connected MCP servers (`c18`). Context7's index of `cloudflare/agents` at `agents@0.34.1` shows `createCodeTool` from `@cloudflare/codemode/ai` instead (`c25`). Copy the blog block when the source is the blog. Do not treat the two imports as the same snippet.

## Course-platform notes

Learning objectives a later curriculum can use, each tied to a claim:

- Separate the speaker's three tactics (`c24`) from the words on the issues page and the Signals 2 post (`c14`, `c15`, `c20`).
- Run the vitest-evals example at the docs revision that says 0.18.1 (`c8`) and say what the cookbook means by a macro eval (`c11`).
- Install Workshop from the README command and name both commits (`c6`).
- Read the Opine rates as a vendor case study (`c17`).

Discussion prompt: which sentence in `c13` is howtoeval.com, and which sentence is the OpenAI cookbook?

## Market-research notes

Actors: Raindrop, Sentry (vitest-evals), OpenAI (the cookbook, not the whole company), Cloudflare (Code Mode), Speak, Opine. Vercel and Framer are named customers without a change log in this bundle (`c4`, `c26`). Clay is named only on the 2026-06-03 post (`c4`).

Offers: Workshop as a local debugger (`c6`), Raindrop 2.0 with a VPC option (`c4`), Issue Detection on Pro (`c14`), Signals 2 classifiers (`c15`), vitest-evals (`c8`), and the macro-evals notebook (`c12`).

Dates to keep apart: catalog publication 2026-08-12 (`c2`), storage 2026-08-14 (`c3`), Self Diagnostics post 2026-02-25 (`c23`), Triage post 2026-05-04 (`c16`), cookbook page 2026-05-19 (`c11`), notebook commit 2026-05-20 (`c12`), Raindrop 2.0 post 2026-06-03 (`c4`), Signals 2 post 2026-08-11 (`c15`), Workshop tip 2026-11-05 (`c6`), TraceAegis submission 2025-10-13 (`c19`).

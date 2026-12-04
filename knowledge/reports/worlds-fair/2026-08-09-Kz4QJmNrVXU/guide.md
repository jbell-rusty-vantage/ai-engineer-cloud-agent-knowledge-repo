# Guide

Matt Dailey, who says he is CEO and founder of Ref, argues that a team can get faster at producing code and still fail to land the work. The catalog Published date is 2026-08-09. The session's clock time, room, and calendar day were not on the pages this run opened. Read [Dates](#dates) before treating a November or December 2026 documentation page as the talk.

No earlier committed World's Fair bundle matches Matt Dailey or Ref. The catalog's only row for those names is this video.

## Dates

The catalog Published column is 2026-08-09 (`tr-c1`). The transcript object `ai-dot-engineer/Kz4QJmNrVXU.txt` was stored at 2026-08-14T03:00:05.387Z. That storage time is not a publication date. The captured talk page does not give a session clock, room, or day (`tr-ins-slot`).

The Plans overview capture carries `dateModified` 2026-11-18 (`ca-c4`). The homepage, the getting-started pages, the workflow pages, and the GitHub pages were retrieved 2026-12-04. The `ref-tools/ref-tools-mcp` page shows commit `685c0680542b7f0e6ac4f7c649279a515d9baec4` dated Dec 3, 2026 (`ca-c12`). Those pages are later than the upload.

## Entity

The recording identifies the speaker as CEO and founder of Ref, and the close repeats CEO of Ref (`tr-c2`). The blog byline is Founder and CEO, Ref (`ca-c10`). Ref is an independent company on these pages. It is not a division of a larger firm. Slack appears in the recording only as the pre-AI example of fixing alignment in DMs (`tr-c12`). The December homepage also links a Slack integration (`ca-c2`). That link is a later product surface.

The recording's product sentence is that Ref is a tool for the decision layer and that it works with existing implementation tools (`tr-c11`). It does not name Cursor, Claude Code, Devin, Codex, MCP, Ref Plans, or a repository. The November 18 overview does name Claude Code, Cursor Background Agents, Codex, and Devin as dispatch targets (`ca-c4`).

## Coding agents and software engineering

### What the recording says

Four problems get worse when the whole team has them (`tr-c3`). Too many pull requests break the merge queue. People and agents run in different directions. Agent bankruptcy is the morning after about twelve terminals: the work is thrown out, the same problems are solved again, and tokens are spent twice. The one he calls most important is agents making critical decisions. He calls that seeding control of the code, so the engineer no longer owns the code and the company no longer owns the product.

He names the bundle velocity sickness: stress from a sudden AI-driven increase in output, with output and no impact (`tr-c4`). The newsletter story is the non-engineering version. The writer is unnamed. Agents amplify that person's voice until they are basically writing a book every week that the audience is probably not reading (`tr-c5`, `ca-ins-case`).

The work shape he describes is plan, then an agent implements, then a person polishes. He calls the human layer the decision layer and says it needs durable shared docs, not ephemeral chat (`tr-c6`). The three things to do immediately are to notice the gear, treat the plan as a portal into the system, and share the plan with a teammate before the agent implements it (`tr-c10`).

### What the later pages add

The blog uses the same term and lists three symptoms: too many PRs, too many directions, and critical decisions by agents. It does not describe agent bankruptcy (`ca-c10`). It says teams should review the plan before the diff. The count "thousands of daily users" for a documentation MCP server is on that blog and is not defined there (`ca-c11`). The recording does not say it.

The homepage retrieved 2026-12-04 repeats the shared-doc claim, lists too many PRs, and shows a local-agent install command (`ca-c1`, `ca-sn1`). It also says hosted agents can use a Claude or Codex subscription, a laptop bridge, or Cursor and Devin in the cloud (`ca-c2`). It displays the words SOC2 Compliant and says Ref works with Vanta. This run did not open a certification report (`ca-c3`).

No captured page is an arXiv paper for this argument (`ca-ins-paper`).

### Setup

This command is the homepage code block retrieved 2026-12-04, including the leading `$`. It is not a sentence from the recording (`ca-sn1`, `ca-c1`).

```bash
$ curl -fsSL https://api.plan.ref.tools/plugins/install/local-agent | bash
```

## Context engineering and memory

### What the recording says

He says plan mode is still a rich chat message, isolated and ephemeral, and that full-on factory spectrum and development is a step past the engineering reality he means (`tr-c7`). Search did not settle a vendor for either phrase.

The flip is to pull state out of the long-lived agent session: the agent is the action, the doc is the state, and he calls that context engineering in the doc so each agent can start largely stateless (`tr-c8`). A person rebuilds context by reading the doc. One sentence on the recording says the result is "in the stock." The sign he trusts is plans that are written and not implemented, which he calls a shift from code velocity to idea velocity (`tr-c9`).

### What the later docs specify

The Plans overview says the doc is the state and chat is the action, and it says to review the plan before the diff (`ca-c4`). Best Practices gives the plan the agent is supposed to read: Summary, Relevant Files, Relevant Docs, and tasks with implementation steps and verification criteria (`ca-c6`). Without the Plans MCP server, that page says the agent only sees the prompt that was sent.

Your First Plan shows the Cursor configuration. The server key is `ref-plan`, the URL is `https://api.plan.ref.tools/mcp`, and the header is `x-ref-api-key`. The page says this server is optional for a single agent and required for multi-agent orchestration (`ca-c5`, `ce-sn1`). `YOUR_REF_API_KEY` is the page's placeholder.

```json
{
  "mcpServers": {
    "ref-plan": {
      "type": "http",
      "url": "https://api.plan.ref.tools/mcp",
      "headers": {
        "x-ref-api-key": "YOUR_REF_API_KEY"
      }
    }
  }
}
```

Plan and Polish is the recommended workflow on the ways-to-work page. Its plan phase is "research and context engineer in the web client," then tasks go to background or cloud agents (`ca-c7`). The orchestration section on that page requires the MCP server and agent API keys. LaunchAgent harness values on the multi-agent page are `cursor`, `devin`, `warp-oz`, and `ref-thread` (`ca-c8`). The comparison page says Notion or Google Docs handoff is a copy into an external agent, while Ref launches Cursor, Devin, Codex, Claude Code, and more from the plan (`ca-c9`).

`ref-tools/ref-tools-mcp` is a different repository: a documentation MCP server. The page shows about 1.2k stars, zero tags, the MIT license, and commit `685c0680542b7f0e6ac4f7c649279a515d9baec4` (`ca-c12`). The docs site repository `ref-tools/docs` shows commit `df3467f279c56bd001549fba93613103ecb9e107` (`ca-c13`). The recording cites neither.

### Failure modes

Agent bankruptcy and loss of decision ownership are the recording's failure modes (`tr-c3`). The blog keeps the ownership failure and drops bankruptcy (`ca-c10`, `f5`). A docs constraint sits beside that: an agent without the Plans MCP server does not see the plan, only the prompt (`ca-c6`, `f6`).

## Course-platform notes

Teach the recording and the later pages as two layers (`tr-c1`, `ca-c4`). A learner should be able to state the four symptoms, including agent bankruptcy, and then notice that the blog lists three (`tr-c3`, `ca-c10`). The `ref-plan` JSON is a December docs object. It is not a quote from the talk (`tr-c11`, `ce-sn1`). There is no paper and no named customer deployment to assign (`ca-ins-paper`, `ca-ins-case`).

## Market-research notes

The actor is Matt Dailey at Ref, CEO and founder on the recording and Founder and CEO on the blog (`tr-c2`, `ca-c10`). The offer on the recording is a decision-layer tool that works with implementation tools he does not name (`tr-c11`). The offer on the pages retrieved 2026-12-04 is Ref Plans, with named agent integrations and a Plans MCP server (`ca-c2`, `ca-c4`, `ca-c5`). The homepage's SOC2 sentence is the page's words. A certification report was not opened (`ca-c3`). The blog's "thousands of daily users" has no definition on the page (`ca-c11`). No captured page names a customer (`ca-ins-case`).

# Guide — xIt_mTQp6mY

Status is draft. Spoken strings and printed strings stay separate. Kyle and Human Layer are the recording (c1). Kyle Mistele and HumanLayer are printed on YouTube, the talk page, and the speaker page (c2, c3). Those strings were not equated (c17). Continuity found three earlier HumanLayer catalog talks by Dex Horthy and no person match (c27). Name those talks; do not retell them here.

## agent_architecture_harnesses

### Prerequisites

The catalog date is 2026-07-25. Storage `created_at` is 2026-08-22T20:32:42.252Z and is not a publication date (c4). A reader needs the control-loop vocabulary: sensor, set point, measured error, controller, actuator, disturbance, remeasure (c7, c8).

### Setup

The public skill pack is `humanlayer/skills`. At commit `39fb32786ae7a7cd864cf2c237148c38b1e4db07` the README prints (c21):

```text
npx skills add humanlayer/skills --skill design-control-loop
```

The skill file at that commit tells the agent to interview the user and then build sensor, controller, actuator, workflow, feedback file, and an optional dampener (c22).

### Configuration

The skill's mental model is set point, sensor, controller, actuator, and disturbances (c22). The recording uses the same parts on a codebase (c7). Ralph remains a contrast: useful off a team, not the production design (c5, c6).

### Code

No internal migration-loop repository was opened (c35). The skill is the public demonstration of the same control-loop design (c22).

### Failure modes

A 40,000-line pull request can survive extra review agents (c5). A loop without a size limit oversteers (c7). Heard names must not be taught as the printed spellings (c17).

### Entity

Kyle / Human Layer on the recording; Kyle Mistele / HumanLayer on the printed pages (c1, c2, c3). Dex Horthy is a different person (c27). No division was spoken. HumanLayer is not a mega-company.

### Industry

The homepage on 2026-12-19 presents a multiplayer coding-agent workspace (c30). Factory's 2026-11-04 page says HumanLayer is joining Factory (c25). That acquisition is after the talk.

### Technical research

Strategy: design loops that prompt agents and still leave readable diffs (c5, c38). Framework: sensor, controller, actuator, dampener, feedback (c7, c22, c38). Tools named by opened pages: ast-grep, Effect, GitHub Actions, and the design-control-loop skill (c38). No paper (c23).

## coding_agents_software_engineering

### Prerequisites

The worked example is an RPC-to-Effect migration, not an Effect tutorial (c11, c12).

### Setup

ast-grep Quick Start prints (c29):

```text
npm i @ast-grep/cli -g
```

The Effect README at commit `0c2db1564d2d706ec7ab93fefddeea4277447c08` prints the v3 install line (c20):

```text
npm install effect@latest
```

The later default-branch README captured on 2026-12-19 prints `npm install effect`. That later line is not the talk-day file (c20).

### Configuration

The talk page says ast-grep rules can live outside TypeScript and ESLint configuration (c10). The recording says AST grep is language-agnostic and sits outside those checks (c9). Keep the two spellings on their sources.

### Code

The recording says a scan yields about 50 keys per violation and that they keep four and sort (c9). The talk page says roughly 50 keys and four fields (c10). No rule file from that scan was opened (c35).

### Failure modes

Using grep or an agent as the sensor is mentioned as a weaker option (c9, c33). The YouTube description's "Grep or a structural search" line is not the recording's chosen sensor (c33).

### Entity

Effect on the recording; Effect and the Effect v3 introduction on the talk page (c11, c32). fold is an Effect-native HumanLayer repository the recording does not name (c31).

### Industry

The migration is an internal HumanLayer case. No external customer is named (c24).

### Technical research

Golden patterns are handwritten examples for a pattern-replicating agent (c13, c14). The actuator is a CLI coding agent plus a skill (c14, c22).

## orchestration_durable_execution

### Prerequisites

CI already has repository access, secrets, dispatch, and scheduling (c14, c34).

### Setup

GitHub Actions schedule docs show a cron example (c28):

```yaml
on:
  schedule:
    - cron: "15 4,5 * * *"
```

The recording recommends a daily run and does not speak a cron string (c28).

### Configuration

Label every loop pull request. Load the feedback file after the controller selects work. An `/iterate` comment reloads the pull request and updates the feedback file (c13, c14).

### Code

Before a new run, check for an open pull request with the loop label. If one exists, stop (c13, c14). The public skill's workflow is the closest opened implementation (c22). The internal workflow file was not opened (c35).

### Failure modes

Without that gate, pull requests stack, duplicate, and conflict when reviewers are away (c14). One procedure per day on 150 procedures is a six-month planning estimate (c11, c12).

### Entity

GitHub Actions, GitLab, and CircleCI are CI hosts, not the employer (c34).

### Industry

Human review capacity sets the pace (c14). Velocity options are larger batches, separate context windows, or parallel runs, with the talk page noting that four parallel runs would need a different open-PR policy (c12).

### Technical research

Durability here is the scheduled CI workflow plus version-controlled baseline and feedback, not a separate workflow engine (c14, c22).

## Course-platform notes

- Separate heard names from printed names before quoting a speaker (c1, c2, c17).
- Teach the control-loop parts from the recording and the skill file together (c7, c22).
- Use the talk-day skills commit for the public skill, not a later README alone (c21).
- Do not invent a paper or a public migration-loop repository (c23, c35).

## Market-research notes

- Actors: heard Kyle at Human Layer; printed Kyle Mistele at HumanLayer (c1, c2). Dex Horthy is the earlier HumanLayer speaker (c27).
- Offer: multiplayer coding-agent workspace; public `design-control-loop` skill (c21, c30).
- Dates: catalog and YouTube 2026-07-25; Ralph post 2025-07-14; skills commit 2026-06-30; Factory news 2026-11-04 (c4, c18, c21, c25).
- Packaging: homepage brew install on 2026-12-19 (c30). Later acquisition is not a talk-day fact (c25).

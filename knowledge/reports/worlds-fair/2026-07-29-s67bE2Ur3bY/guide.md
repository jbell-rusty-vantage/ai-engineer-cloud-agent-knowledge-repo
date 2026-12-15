# Guide — Wearing the Agent: From Group Chats to Glasses

Video `s67bE2Ur3bY`. The recording says Sai Krishna (`c3`). The speaker page prints Sai Krishna Rallabandi, Director, Data Science, Fidelity Investments, 2026 (`c4`). Catalog publication 2026-07-29 is the YouTube date, not storage time (`c1`, `c2`). The application domain is a personal group assistant. That domain is not a separate research team. Continuity `match_count` is 0. No earlier World's Fair bundle is this speaker or Fidelity Investments.

## Prerequisites

- Keep the recording, the YouTube description, the talk-page essay, and the December 2026 README apart (`c3`, `c9`, `c14`).
- Fidelity is the affiliation printed on the speaker page. The homepage does not describe Judith (`c4`, `c6`).
- The recording says jetou. The talk page spells Jataayu (`c3`, `c5`).
- Context7 has no library id for jataayu, this Judith, or LRE (`c22`).

## Agent architecture and harnesses

### Entity

The speaker page says he joined Fidelity as a senior data scientist in 2022 and became director of data science in 2025 (`c4`). The GitHub profile description says Senior Data Scientist @ Fidelity Investments and does not describe the harness (`c23`). The CMU page names an earlier free-time Judith and a CV updated February 2021 (`c7`).

### Industry

The system the pages describe is his personal deployment, not a Fidelity product (`c6`, `c25`). The companion page, retrieved 2026-12-15, says he built and runs Judith, lists 21 plugins, and prints 77,919 steps across 57 days. The recording says eight months and does not say those counts (`c8`).

### Technical research

Strategy: an answer can be correct and still go to the wrong person. The talk page names Guard, Memory (Smriti), and Route (`c5`). Framework: the companion page names plugins, including jataayu for the guard and smriti for memory. No Smriti repository was opened (`c25`). Tools: the public package is jataayu. Its README commit is after the talk (`c14`). A KV-cache injection engine and a finished when-to-speak model were not found (`c20`, `c21`).

### Setup

There is no install command for Judith. Do not install a package named Juditha. That Context7 hit is a different project (`c22`).

### Failure modes

- Treating the Fidelity homepage as a product page for Judith (`c6`).
- Equating the companion page's 57 days with the recording's eight months (`c8`).
- Calling model routing the routing in this talk. The recording says the routing is who receives the information (`c3`).

### Course-platform notes

Learners should separate who hears an answer from which model answers it (`c5`, `c3`). The personal deployment is the case, and Fidelity is the printed employer (`c4`, `c25`).

### Market-research notes

The actor who operates Judith on the opened pages is the speaker. Fidelity is the employer line on the speaker page. No Fidelity offer for this assistant was on the homepage (`c4`, `c6`, `c25`).

## Security, safety, identity, and governance

### Entity

Jataayu is the name on the talk page and on `saikrishnarallabandi/jataayu` (`c5`, `c14`). The User as Engram draft is by boj@19pine.ai, not this speaker (`c19`).

### Industry

The package is a personal open-source library, Apache-2.0 on the documentation page, status v0.5.0 alpha, not on PyPI (`c14`). It is not a Fidelity security product on any page that was opened (`c6`).

### Technical research

The README at commit `c1e092bd8255bc45d8ef6d37eb806fa5774e5278` (2026-12-12) authorizes a call from effect, provenance, and a decision of ALLOW, DENY, or NEEDS_APPROVAL (`c14`). The documentation page says the learned detector is a LoRA on Qwen3.5-0.8B and that the pattern layer's 50 percent on InjecAgent is 100 percent on explicit wrappers and 0 percent on plain base attacks (`c15`). The recording says inspect agent, about 50 percent, and an improvement with no second number. The talk page says InjecAgent, 50 percent, and 66 percent (`c9`). The InjecAgent abstract says 1,054 cases and 24 percent attack success for ReAct-prompted GPT-4, and it points at `uiuc-kang-lab/InjecAgent` (`c10`).

Runtime Skill Audit, submitted 2026-06-10, states 90.0 percent accuracy (`c11`). When Safe Skills Collide, submitted 2026-05-30, states 18.2 percent validity (`c12`). The recording's "around 90 percent of the attacks" matches neither quantity (`c13`). ColluSkill was submitted 2026-08-10 and is not the citation (`c24`).

The draft linked as User as Engram proposes inserting a fact row into a hash slot instead of training a per-user LoRA (`c19`). The recording describes per-user adapters. Those are not the same method.

### Setup

Core install from the README at that commit (`c14`, `sn1`). The authorize example is `sn2`. Both postdate the talk. `ARCHITECTURE.md` is not on main (`c14`).

### Code

```python
from jataayu import jataayu_authorize_action, SecurityError

decision = jataayu_authorize_action(
    "shell.exec",
    {"cmd": "rm -rf /tmp/cache"},
    untrusted=True,   # these params were influenced by untrusted inbound content
)
# {tool_name: 'shell.exec', effect_class: 'shell', provenance: 'untrusted',
#  decision: 'deny', reason: 'untrusted-derived input may not reach a shell effect', ...}
assert decision["decision"] == "deny"   # rm -rf from untrusted input never runs
```

That block is `sn2`, a contiguous excerpt from README section 1 at commit `c1e092bd8255bc45d8ef6d37eb806fa5774e5278`.

### Failure modes

- Reading 50 percent, 66 percent, and 24 percent as one benchmark result (`c9`, `c10`).
- Using ColluSkill as the paper from the talk (`c24`).
- Treating the May 2026 draft as his per-user LoRA implementation (`c19`).

### Course-platform notes

A detection rate on a slide, an attack-success rate in a 2024 abstract, and an accuracy rate in a 2026 auditor paper need three labels (`c9`, `c10`, `c11`, `c13`).

### Market-research notes

The shippable artifact with an install line is jataayu, dated after the talk, from the speaker's GitHub account (`c14`). No customer deployment was named (`c25`).

## Context engineering and memory

### Entity

The talk page names Smriti for memory and the title Learning What Not to Forget. It does not print arXiv 2606.20954 (`c5`, `c16`). The authors of that paper are Nusrat Jahan Lia and Aritra Mazumder (`c16`).

### Industry

The paper's code is `NusRAT-LiA/LRE`, not a Judith repository (`c18`). No price or customer is on that README.

### Technical research

v1 was submitted 2026-06-18, before the talk. v2 was revised 2026-09-03, after the talk (`c16`). The HTML section that was read is that revision. It scores units with L2-regularized logistic regression and keeps the selected text verbatim, with no language-model call at serve time (`c17`). The recording says a relevance scorer that keeps scoring continually. It does not say logistic regression or LRE (`c3`, `c17`).

### Setup

The LRE README commit `1aa51d672d772b27a272cab1393cd9968c13d158` (2026-06-23) starts with a venv and `pip install -e ".[experiments]"` (`c18`, `sn3`). The next line copies an env file for an API key. That repository is the paper, not the group assistant.

### Failure modes

- Citing the September revision as what the July talk could have read (`c17`).
- Calling jataayu the memory implementation. Its page documents authorization, not the scorer (`c14`, `c18`).
- Filling the missing KV-cache engine from a general serving guide (`c20`).

### Course-platform notes

Title match is not method identity. The talk page uses the paper's title. The method sentences above are the revised HTML (`c16`, `c17`).

### Market-research notes

Memory for this talk is a described personal behavior plus a third-party paper and repository. It is not a Fidelity memory product (`c6`, `c18`).

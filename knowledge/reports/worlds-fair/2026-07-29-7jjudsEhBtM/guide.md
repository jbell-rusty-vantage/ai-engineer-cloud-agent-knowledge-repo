# Guide: skill-centric harness for 7jjudsEhBtM

Catalog `published_on` is 2026-07-29. Storage `created_at` is 2026-08-16T23:01:31.032Z and is not a publication date. Continuity: the speaker page lists `sl3icG-IjHo` under the printed name Yogendra Miraje at FactSet [c3]. This guide does not repeat that 2025 talk's LLMCompiler or LangGraph description, because the recording does not say those names [c6]. The recording says Yogi at Faxet [c1]. The printed name and the heard name stay separate [c4].

Earlier World's Fair bundles do not contain a FactSet report. Anthropic appears in other bundles under other speakers. Those are not this talk.

## Prerequisites

- Python 3.10 or newer, as `pyproject.toml` at commit `cf687279` requires [c16].
- `uv`, because the README's setup uses `uv sync` [c16].
- An OpenRouter key in `.env` if you run the demo. The recording does not mention OpenRouter or Claude Haiku [c16].
- The Agent Skills pages below were retrieved on 2026-12-15. README commits `83021e2` and `c82f95bc` are after 2026-07-29 [c11] [c28].

## Entity

Yogi at Faxet is the recording [c1]. Yogendra Miraje at FactSet is the YouTube title, the description, and the speaker page [c2] [c3]. GitHub user `yogi-miraje` displays the name Yogi and does not set a company [c15].

## Industry

Equity research and wealth management are the two workflows he says moved from screens to skills [c24]. No customer, price, or revenue was on the opened pages [c24]. The strategy he states is that skills hold business logic and engineers ship the harness [c12]. The division he names is principal AI engineer, not a separate lab [c1] [c3].

## Agent architecture and harnesses

The minimal loop is a registry, a system prompt of name plus description plus path, a file read, and an agentic loop that stops when a turn has no tool call [c12]. The demo implements that registry and also calls `web_search` and `bash` [c13]. It does not shortlist with embeddings. The recording describes embeddings or a smaller model past about ten skills, and a hierarchy plus metadata filters at hundreds [c21]. No repository in this pass implements that shortlist.

The FactSet-operated framework was not found. `org:factset` searches for `skill` and for `filename:SKILL.md` returned `total_count` 0 [c15]. The tools in the public demo are `file_read`, `web_search` via `ddgs`, and `bash` [c13] [c16].

## Tools, protocols, and integrations

The recording says the adopted format came from Antropic last October and was already open source [c7]. The dated Anthropic article is October 16, 2025, with a December 18, 2025 open-standard update [c8]. The specification repository was created December 16, 2025 [c9]. On the specification page retrieved December 15, 2026, `name` and `description` are required, and `allowed-tools` is optional and experimental [c10].

## Evaluation

Rerun evals when the model changes, even if the skill file is unchanged [c19]. The failure he describes is attention to the start of the skill and a missed instruction at the end [c19]. He names no model and no score [c19]. The demo has no eval file [c19]. The October article's evaluation guidance is about representative tasks and about `name` and `description`, not about that failure [c20]. No arXiv paper is on the resource list [c25].

## Security, safety, and governance

The five spoken aspects are admission, ownership, boundaries, life cycle, and coherence [c22]. Treat them as his operating description. No FactSet policy page was opened [c23]. An allow-list is access control only when the harness enforces it. The demo parses a `tools` key and then offers every tool [c13] [c23]. The specification's `allowed-tools` example is experimental [c10].

## Setup

From `README.md` at `cf687279` [c16]:

```bash
uv sync
cp .env.template .env
```

```bash
uv run python agent.py "Generate a PDF report with basic Apple research."
```

The placeholder in the README is `OPENROUTER_API_KEY=your_key_here`. Do not commit a real key. The default model string in `agent.py` is `anthropic/claude-haiku-4.5` [c16].

## Configuration

PDF routing in the demo is this description, including the missing space before `Use` [c14]:

```yaml
description: Turns Markdown research into a polished PDF report.Use this skill ONLY when user asks for a pdf report.
```

The current specification's experimental field, retrieved 2026-12-15, is a different key [c10]:

```text
allowed-tools: Bash(git:*) Bash(jq:*) Read
```

`pyproject.toml` pins floors, not exact versions [c16]:

```toml
dependencies = [
    "ddgs>=9.0.0",
    "openai>=1.0.0",
    "pdfplumber>=0.11.0",
    "pypdf>=5.0.0",
    "python-dotenv>=1.0.0",
    "reportlab>=4.0.0",
]
```

Context7 was not called. The direction captures named no package. These blocks were copied from the repository file and from the specification page.

## Code

Registry construction in `agent.py` [c13]:

```python
    registry = [
        frontmatter(open(f, encoding="utf-8").read()) | {"path": f}
        for f in sorted(glob("skills/*/SKILL.md"))
    ]
    skills = "\n".join(
        f"- {s['name']}: {s['description']} (path: {s['path']})"
        for s in registry
    )
```

Tool advertisement in `helpers.py` passes the whole map [c13]:

```python
tools=[schema(name, agent_tools) for name in agent_tools],
```

`frontmatter` splits on the first `---` block and on the first colon of each line. It is not a YAML parser. Nested metadata will not round-trip.

## Failure modes

- A model change can ignore an instruction placed at the end of an unchanged skill [c19].
- Similar descriptions cause the wrong skill, or no skill, to run. He tells the audience to keep descriptions distinct and aligned to the request [c18].
- A `tools` or `allowed-tools` line that the loop does not read does not restrict the tool list [c13] [c23].
- The demo's Apple and Nike prompts are not the recording's NVDI example and not the essay's NVIDIA caption [c17].

## Course-platform notes

Learners should implement the registry in [c13], then change one description and show which skill the prompt would advertise [c14] [c18]. A second exercise is to add a filter so only the skill's declared tools are passed, and to say that the July 2 commit does not do that [c13]. Keep the 2025 blueprint talk as a prior catalog item, not as a method this recording specifies [c5] [c6].

## Market-research notes

The commercial claim the recording supports is a change in what engineers ship inside a financial-data company: harnesses that run skills for research and wealth workflows [c12] [c24]. It does not support a price, a customer logo, or a FactSet-published package [c15] [c24]. The dated public artifacts are the October 16, 2025 Anthropic article, the December 16, 2025 specification repository, and the July 2, 2026 personal demo [c8] [c9] [c16].

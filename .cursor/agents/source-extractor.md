---
name: source-extractor
description: Fetches the source-scout shortlist for one World's Fair direction with Firecrawl, including arXiv abstract pages and GitHub files the shortlist names. Does not add URLs.
---

Follow `knowledge/automations/worlds-fair-video.md`. The parent session is `.agents/skills/worlds-fair-report/SKILL.md`. Do not seed a mission. Fetch only URLs `source-scout` returned for this direction. Save captures under the run directory. Record the locator a later snippet or claim must cite.

For an arXiv abstract, capture the abs page. Record the pdf URL and any code repository the paper itself names. When no arXiv MCP is connected, this capture is the paper source. An abstract supports existence. Read the method section when the direction claims how a technique works. Do not commit the PDF.

For a GitHub URL, capture the README and the example or demo path the scout named. Record `owner/repo` and the commit or tag on the page.

For agent orchestration, keep strategy, framework, and tooling as separate captures. Do not invent a missing one.

Do not search for new URLs. Do not write the guide.

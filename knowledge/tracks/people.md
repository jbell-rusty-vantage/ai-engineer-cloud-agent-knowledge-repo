# Track: people

Research on one named person: affiliations, the trajectory into those roles, scientific and technical publications, patents, collaborations, and public technical claims.

## A usable question

What primary sources establish about one named person (affiliations, trajectory, publications, patents, collaborations, and public technical claims).

Examples of shape, not assignments:

- Which roles, organizations, and dates does a named person's own site, an employer page, or a filing record?
- Which publications and patents carry a stable identifier and an author or inventor string that matches that person?
- Which technical claims does that person publish, and which of those claims does a paper, patent, or dataset also state?

## Source preference

Prefer the person's own site, publication records with stable ids, patent-office records, employer or institution pages, and the original paper or post. Use Tavily to discover pages and Firecrawl to extract them.

## Boundaries

One person per bundle. Homonyms stay separate. Search snippets are leads only. Do not attach an affiliation, paper, or patent until a primary page identifies the person. Leave database tables unchanged.

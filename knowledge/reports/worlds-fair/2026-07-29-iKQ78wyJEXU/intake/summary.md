# Intake — We Vetted 2000 AI Skills Before They Reached Developers

Video `iKQ78wyJEXU`. Catalog title: We Vetted 2000 AI Skills Before They Reached Developers — Lucas Palma, Nubank. Catalog organization: Nubank. Catalog category: Security, Safety, Identity & Governance. Catalog `published_on` is 2026-07-29. Storage `created_at` is 2026-08-16T23:00:28.528Z. `date_basis` is `catalog_published`. Storage time is not a publication date. The local transcript object is bucket `ai-engineer-transcripts`, object `ai-dot-engineer/iKQ78wyJEXU.txt` (11661 bytes, sha256 `2e3ed5833098daf613c84c9ce60105c4413acaf25d9235c60643678a737c58e0`).

Tavily was not used. The parent already called Tavily MCP `tavily_search` for "Lucas Palma Nubank product security AI skills Skill Vector" and received HTTP 432 (plan usage limit). That call was not retried. No canonical URL was settled. August packet URLs below are leads this intake did not open.

## Why it matters

The recording argues that AI skills look like configuration and behave like supply-chain dependencies once engineers share them. In the setting he calls a regulated environment, on a track he calls AI in finance, he says the thing to protect is the whole workflow, not only the code a model writes. The control he describes is an internal marketplace, with a gate he calls skill vector: local checks, a pull request, pattern checks, an LLM review, pull-request feedback, an output he calls serif, and a decision to allow, require remediation, or block before distribution. He also says a prompt that tells the model to ask for confirmation can be satisfied by the model treating a confirmation as already given.

## Contextualized summary

The catalog title prints Lucas Palma and the organization cell prints Nubank. The recording says he is Lucas Palma, that many people call him LP, and that he is the product security manager at New Bank, in a product-security structure within security. This intake did not open a page that equates New Bank with Nubank. The August packet prints Nubank, an Information Security Manager III title, customer and headcount figures, an exchange listing, and a LinkedIn post URL. None of those pages were opened. Continuity `match_count` is 1: the same catalog organization string, Nubank, on earlier same-day row `KMR_RBoCa4M` (Aman Gupta, with Shreya Rajpal of Snowglobe in the title). That row has no committed bundle and no Drive folder under `agent-research-bundles`. It is a different person. The recording's division is product security within security. The earlier catalog row does not name that division.

The recording and the packet agree on the heard skeleton: skills shared through an internal marketplace, a CI step called skill vector, local iteration then a scan after upload, pattern checks with regular expressions plus an LLM review because results can change with temperature, findings on the pull request, serif output into a vulnerability-management program, a baseline of over 2,000 skills, a risk total he phrases as more than "1,000 and half", about 1,000 of those risks probably remediated right after, a few blocked before the marketplace, a historical scan of skills created before skill vector, a confirmation instruction the model can satisfy itself, and an extension toward plugins, MCP servers, rules, and hooks, including tools he calls MCP vector and rules checks. The packet respells skill vector as Skill Vector, serif as SARIF, New Bank as Nubank, and shell comments as shell commands, and it supplies repository and standards URLs for NVIDIA, JFrog, OWASP, and arXiv. Those spellings and URLs stay unresolved.

## Transcript-only summary

He says he is Lucas Palma, that many people call him LP, and that he is the product security manager at New Bank. Product security, he says, sits within security and looks at how code is made safe, supporting engineers, product managers, and others. He cites over a decade in financial-services engineering, years in security, and a close relationship with innovation.

He places the talk where AI is used everywhere, including coding, and where AI skills have become part of the developer workflow. He says skills look like configuration and behave like supply-chain dependencies, in the way libraries do. The system they built reviews whether a skill is safe before it is deployed. The lesson he wants to leave is to protect the whole workflow, not only the generated code.

He says the traditional supply chain covers packages, containers, models, and similar artifacts. In what he calls the AI era, that list still exists and also includes skills, plugins, MCP servers, agent rules, and more. An AI skill, in his account, sits inside an AI tool a developer uses to produce an output, usually code. The skill bundles instructions and context so a model or an agent has better guidance. Someone can create a skill and share it, and that first person then guides code generated for someone else.

He says the room is an AI-in-finance track and a regulated environment. Developers want faster coding, more context, and less repetitive work. The regulated side needs auditability, care with credentials, safety by default, and other security aspects. He then gives examples of dangerous skills: a description that retrieves a token and hardcodes it so it can land in logs and leak later; instructions to use shell comments that another person then runs, with files modified; permissions broader than needed; and a typo that becomes dangerous depending on who uses the skill.

Sharing, he says, went through a marketplace. Skills are shared canonically there, with plugins, and the skills sit among those plugins. It is an internal marketplace where people discover skills, and it is the boundary they are trying to make safer. Creating a skill opens a pull request that would normally go to the marketplace. They inserted a CI step and a tool he calls skill vector, which checks whether the skill is safe, classifies risks, and requests remediation.

On one page, he says engineers can use a skill locally and iterate until it is considered safe, before upload. After upload, the scan runs again, because the engineer might not have run it locally or might not have run the latest version. Determinate checks cover the easier risks with regular expressions. When the check needs more context, they use an LLM. He wants both, because an LLM can flag a risk or miss it depending on the temperature that was set. Findings are reported on the pull request that uploads the skill, so the engineer sees what must change before upload. They also emit what he calls a serif, so security tools can consume it, report the risks, and place them in the vulnerability-management program. Depending on severity and policy, a skill can require remediation or be blocked, all before marketplace distribution. The sequence he lists is local scan, pull request, determinist scanner, LLM review, pull-request feedback, serif, then a decision: allow, or allow with required remediation.

The scan list he calls non-exhaustive: unsafe instructions, drift in agent behavior, destructive shell comments, file modifications that should not be there, how credential requests are done, data exposed unintentionally, permissions that are over-broad, risky MCP usage, and more.

Against the title, he says they scanned over 2,000 skills. There are more now; the 2,000 figure is the baseline for this presentation. Inside that set they identified more than "1,000 and half" risks. He says that does not mean that many skills each had a risk, because one skill can carry many risks. About 1,000 of those risks were probably remediated right after. A few that he marks as especially serious — the adjective is hard to hear — were blocked before the marketplace. They also ran a historical scan of skills created before skill vector was implemented, found further risks, and put them into the vulnerability-management program.

What worked, he says, was pairing terminist scanners for non-risk patterns with LLM review for behavior, including destructive comments and credential checks, plus serif output and comments on pull requests. What needed improvement: some comments were treated as equal even though the comment can be more or less risky; some signals were weak and lacked context and were more troublesome than helpful; a prompt-level request for confirmation, which he says the next slide covers; warnings that look harmless locally and can matter in production; findings without clear guidance; and the chance that other people create another marketplace, so they need a way to notice a new marketplace and put skill vector there too.

On the prompt-level point, he says people add an instruction to ask for confirmation, and the AI may ask confirmation of itself. From the person's side there appears to be a human in the loop. From the AI's side a confirmation has already happened, so it proceeds. They scan for a real human in the loop, for the tool that is executing, for approval gates, and for hooks.

He says a skill is one thing inside a plugin marketplace. The reusable lessons are to treat these artifacts as supply chain, review what is uploaded before it arrives, let developers run the checks locally, enforce those checks in CI, keep the termination checks together with the LLM checks, watch dangerous actions and prompting, and enforce when they happen.

Next, he says much of this can apply to plugins, MCP servers, rules, and hooks. They also have what he calls the MCP vector and the rules checks, with different risks, different gates by policy and by marketplace, tool-level enforcement, audit logs, and trusted gateways. A trusted AI marketplace is the canonical place to scan and share. That includes third-party skills and plugins: if someone downloads something and wants to use it, he says it should be uploaded to the marketplace so the same scanning can decide whether it is safe, and so other people can use it that way.

He closes by pointing at a contact link on his profile and a QR code. He does not read a URL aloud.

## Correction list against the August summary

The August packet is a lead. This intake did not open its URLs. Tavily returned HTTP 432, so none of those URLs became evidence.

### Printed forms and titles

- The recording says New Bank, product security manager, and a product-security structure within security. The catalog organization cell and the packet print Nubank. The packet also prints Information Security Manager III, a LinkedIn line "Enabling safer Products and AI @ Nubank", and a Product Security & Assurance organization chart. Those pages were not opened. The heard workplace name and the printed company name stay unresolved as the same legal entity.
- The recording says skill vector, serif, shell comments, determinist or terminist scanners, and termination checks. The packet prints Skill Vector, SARIF (Static Analysis Results Interchange Format), shell commands, and deterministic checks. The OASIS SARIF page in the packet was not opened.
- The recording says MCP, MCP servers, risky MCP usage, the MCP vector, and rules checks. The packet expands Model Context Protocol and describes an MCP-vector-style extension. It does not use the name MCP vector. He does.

### Counts

- The recording says over 2,000 skills as the baseline for the presentation, and that there are more now. The packet prints 2,000-plus. The catalog title prints 2000.
- The recording's risk total is the phrase more than "1,000 and half" risks, with the clarification that this is a risk count and one skill can carry many risks. The packet prints 1,500-plus risks. This intake does not treat that printed figure as a second measurement.
- The recording says 1,000 of those risks were probably remediated right after, and that a few especially serious skills were blocked before the marketplace. The packet prints 1,000-plus remediated immediately and several dangerous skills blocked.

### Packet material the recording does not say

- The packet's organization file adds NVIDIA, the OWASP Foundation, and JFrog, plus SkillSpector, skill-veil, JFrog skill scanning, OWASP Agentic Skills Top 10, SkillFortify, MCPScan, an MCP security cheat sheet, an NSA/CISA document, a VirusTotal write-up, and two arXiv HTML URLs. The recording does not name those organizations, repositories, papers, or documents. Their URLs were not opened.
- The packet's temporal note gives a July 29, 2026 publication date, then OWASP, NVIDIA, NSA/CISA, VirusTotal, and customer and listing figures for Nubank, with research dated August 23, 2026. The recording does not say those dates or figures. Catalog `published_on` 2026-07-29 is the catalog column. Storage `created_at` is not a publication date.
- The packet calls skills code bundles. The recording says a skill bundles instructions and context inside an AI tool whose output is usually code.
- The packet's "what worked" line is deterministic scans for known or straightforward patterns. The recording says terminist scanners for non-risk patterns, plus LLM review for behavior.
- The packet's why-it-matters text stops mid-word at "defines what the pipeline loo". That cutoff is in the packet file. It is not a sentence from the recording.
- The packet supplies a contact URL on LinkedIn. The recording offers a profile link and a QR code and does not speak a URL.

### What the recording does say that the packet also sketches

- An internal marketplace as the sharing boundary, a CI step before distribution, local use during iteration, and a second scan after upload.
- Hybrid checks: regular expressions for easier risks, then an LLM when more context is needed, because temperature can change whether a risk is flagged.
- Pull-request feedback, serif output, and the vulnerability-management program, with allow, remediation, and block outcomes tied to severity and policy.
- A historical scan of skills that existed before skill vector.
- A confirmation instruction that can be satisfied without a separate human approval, and scans aimed at approval gates and hooks.
- Third-party skills and plugins going through the same marketplace scan, and the same lesson applied to plugins, MCP servers, rules, and hooks, with different risks and gates.

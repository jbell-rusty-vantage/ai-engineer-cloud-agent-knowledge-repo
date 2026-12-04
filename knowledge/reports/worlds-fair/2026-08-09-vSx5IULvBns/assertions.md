# Assertions

Catalog Published date 2026-08-09 (`tr-c1`). Storage `created_at` 2026-08-14T03:00:09.481Z is not a publication date. The fair page's event window is June 29 through July 2, 2026 (`tr-ins-slot`). The June 23 post is dated on the page (`aa-c3`). The Zscaler customer page is dated Sep 20, 2026 (`ob-c2`). The plugin commit shown on the README is Nov 6, 2026 (`aa-c10`). The SRE-1 citation says November 2026 and no day. Pages were retrieved 2026-12-04.

- `tr-c1` is `asserted` from the catalog row.
- `tr-c2` through `tr-c10` are `asserted` from the stored transcript.
- `tr-c11`, `tp-c1`, `tp-c2`, and `tp-c3` are `asserted` from the captured speaker page and talk page. Slide chapters that the recording does not speak stay labeled that way.
- `tr-ins-slot` is `insufficient`. The fair page names the speaker and the event window and does not slot this talk.
- `aa-c1` through `aa-c10`, `ob-c1`, `mcp-c1` through `mcp-c5`, and `ctx-c1` are `asserted` from the captured pages. `ctx-c1` also uses the Context7 lookup that served v2.5.0.
- `ob-c2` and `ob-c3` are `provisional`. They are single-vendor figures and a DNS anecdote without a defined measurement window.
- `aa-ins-arxiv`, `aa-ins-runtime`, `ob-ins-demo`, `ob-ins-paper`, `mcp-ins-paper`, and `mcp-ins-case` are `insufficient`.
- `sn1` and `sn2` are copied from the README at commit `50d3898ed5e46cf0e010e33586cc8006d2cc2fe4`. `runnable` is true. `RESOLVE_API_KEY` is the page's placeholder.

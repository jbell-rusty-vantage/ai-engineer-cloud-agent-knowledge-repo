# Assertions

Catalog Published date 2026-08-08 (`tr-c1`). Storage `created_at` 2026-08-14T03:00:13.952Z is not a publication date. The fair page's event window is June 29 through July 2, 2026, in San Francisco, at Moscone West (`tr-c9`). Kempé's post is dated April 11, 2026 (`code-c2`). arXiv `2609.27263` was submitted September 23, 2026 (`orch-c4`). Context7's gh-aw index lists a last update of November 23, 2026, and the returned sections cite `blob/main` (`ctx-c1`). Pages were retrieved 2026-12-04.

- `tr-c1` is `asserted` from the catalog row.
- `tr-c2` through `tr-c8` are `asserted` from the stored transcript.
- `tr-c9` is `asserted` from the fair page. `tr-ins-slot` is `insufficient`: that capture does not print this session's clock.
- `tr-c10` is `asserted` from the speaker page. Django, Heroku, and the Office of the CTO are on that page and are not in the recording.
- `aa-c1` through `aa-c5`, `ace-c1` through `ace-c3`, `sec-c1` through `sec-c3`, `code-c1` through `code-c3`, and `orch-c1` through `orch-c4` are `asserted` from the captured pages.
- `orch-c4` asserts what the abstract states, including that it does not explain the compiler. It does not assert the compile algorithm.
- `ctx-c1` is `asserted` for the Context7 library id `/github/gh-aw`, the `main` branch citation, and the indexed version list. It does not pick a current release.
- `code-c2` is a single secondary post about a different event. The date and the pull-request title are on the page. It is `asserted` as what that page says, and it is not evidence for this recording.
- `aa-ins-paper`, `aa-ins-case`, `sec-ins-warden`, `sec-ins-case`, `sec-ins-paper`, `code-ins-body`, `code-ins-ha`, `code-ins-n1`, `code-ins-paper`, `orch-ins-case`, and `tr-ins-slot` are `insufficient`.
- `sn1` and `sn2` are copied from command fences. `sn3` is copied from the architecture page's network example, including the blank lines in the capture. `runnable` is true for all three.

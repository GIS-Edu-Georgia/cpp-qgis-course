# Content Status — Front Matter and Back Matter

Last updated: 2026-11-28.
Statuses: **COMPLETE** · **DRAFT** · **NEEDS AUTHOR INPUT** · **NEEDS TECHNICAL VERIFICATION** · **NOT STARTED**.
A section is never COMPLETE while it contains a placeholder or has not been reviewed by the author. Consequently,
**no section is COMPLETE yet**: every text below is at most a DRAFT awaiting the author's editorial review.

File paths are relative to `new-book/`. "KA/EN" rows share one status when both language versions are in the same state.

## Front matter

| # | Section | Lang | File | Status | Remaining work |
|---|---|---|---|---|---|
| 3.1 | Half-title page | KA, EN | `manuscript/{ka,en}/front-matter.md` §1 | NEEDS AUTHOR INPUT | Title approval (A-01) |
| 3.2 | Full title page | KA, EN | `manuscript/{ka,en}/front-matter.md` §2 | NEEDS AUTHOR INPUT | A-01, A-02, A-03, A-04, A-08, E-02, E-03 |
| 3.3 | Copyright and publication information | KA, EN | `manuscript/{ka,en}/front-matter.md` §3 | NEEDS AUTHOR INPUT | A-04, A-05, A-06, A-08, B-07, E-01, E-02, E-03, E-07. Data notice, trademark and disclaimer text drafted. |
| 3.4 | AI-Assisted Development and Editorial Transparency | KA, EN | `manuscript/{ka,en}/front-matter.md` §4 | DRAFT | Facts are based on Git history (14/14 commits co-authored by Claude) and this session's verification run. Author to review wording; date of final verification (D-04) to be added; update if the scope of AI work changes. |
| 3.5 | Preface | KA | `manuscript/ka/preface.md` | DRAFT | Author approval (C-09); optional anecdote (C-10); signature (A-03, A-04) |
| 3.5 | Preface | EN | `manuscript/en/preface.md` | DRAFT | Follows the approved KA text |
| 3.6 | Acknowledgements | KA, EN | `manuscript/{ka,en}/front-matter.md` §6 | NEEDS AUTHOR INPUT | Names and contributions (B-06) |
| 3.7 | How to use this book | KA, EN | `manuscript/{ka,en}/front-matter.md` §7 | DRAFT | Final chapter list (C-04); diagram list (C-05); final URL (E-07) |
| 3.8 | Prerequisites | KA, EN | `manuscript/{ka,en}/front-matter.md` §8 | DRAFT | Editorial review only |
| 3.9 | Technical environment and compatibility | KA, EN | `manuscript/{ka,en}/front-matter.md` §9 | NEEDS TECHNICAL VERIFICATION | Verified environment recorded; official target version (D-01), Windows/macOS (D-02), QGIS 4 (D-03) open |

## Back matter

| # | Section | Lang | File | Status | Remaining work |
|---|---|---|---|---|---|
| 4.1 | Conclusion | KA, EN | `manuscript/{ka,en}/back-matter.md` §1 | DRAFT | Editorial review; adjust if the chapter list changes (C-04) |
| 4.2 | Further development and learning roadmap | KA, EN | `manuscript/{ka,en}/back-matter.md` §2 | DRAFT | Links checked 2026-11-28; re-check before printing |
| 4.3 | Glossary (33 terms, bilingual) | KA, EN | `manuscript/{ka,en}/back-matter.md` §3 | DRAFT | Terminology approval (C-02); extend with terms from new chapters |
| 4.4 | Bibliography and references | shared | `publishing/bibliography.md` (included by both) | NEEDS AUTHOR INPUT | Part D (books/papers) empty by design (C-06); two URLs to check manually (D-10) |
| 4.5 | QGIS C++ API index | shared | `manuscript/shared/api-index.md` | DRAFT | Chapter references from the first-edition manuscript; page numbers after layout (M5); re-scan when chapters change |
| 4.6 | Code example index (31 entries) | shared | `manuscript/shared/code-examples.md` | NEEDS TECHNICAL VERIFICATION | 26 verified on Linux (2 with noted caveats), 1 intentional-error demo compiled, 4 not verified: plugin skeleton and QGIS build (D-06); final run on frozen manuscript (D-04) |
| 4.7 | Errata and updates | KA, EN + shared log | `manuscript/{ka,en}/back-matter.md` §7, `manuscript/shared/errata.md` | NEEDS AUTHOR INPUT | Contact address (B-07); log intentionally empty |
| 4.8 | About the author | KA, EN | `manuscript/{ka,en}/back-matter.md` §8 | NEEDS AUTHOR INPUT | B-01 … B-05, B-07 |
| 4.9 | Companion website and QR code | KA, EN | `manuscript/{ka,en}/back-matter.md` §9 | NEEDS AUTHOR INPUT | Final URL (E-07); QR code **not generated** (by instruction) |
| 4.10 | Colophon | KA, EN | `manuscript/{ka,en}/back-matter.md` §10 | NEEDS AUTHOR INPUT | Depends on C-05, C-07, C-08, A-07, A-08. First-edition production record is filled in from the repository. |
| 5 | Back-cover text | KA | `manuscript/ka/back-cover.md` | DRAFT | Approval (E-06); ISBN barcode (E-01); QR (E-07) |
| 5 | Back-cover text | EN | `manuscript/en/back-cover.md` | DRAFT | As KA |

## Publishing and project files

| File | Status | Remaining work |
|---|---|---|
| `publishing/metadata.yml` | NEEDS AUTHOR INPUT | All `null` values |
| `publishing/print-specifications.md` | DRAFT | Trim-size approval (A-07); provider data (E-04) |
| `publishing/editorial-guidelines.md` | DRAFT | Register (C-01), terminology (C-02), spelling (C-03) |
| `assets/cover/` | NOT STARTED | E-05 |
| `assets/qr/` | NOT STARTED | Blocked by E-07 |
| Build pipeline (include/placeholder resolution, PDF, website) | NOT STARTED | C-07 |
| Body chapters of the new edition | NOT STARTED | Outside the scope of this task (C-04) |

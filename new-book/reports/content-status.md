# Content Status — Front Matter and Back Matter

Last updated: 2026-11-29 (third update: DEC-08 … DEC-13 recorded; QGIS 3.44 / 4.x compatibility policy).
Statuses: **COMPLETE** · **DRAFT** · **NEEDS AUTHOR INPUT** · **NEEDS TECHNICAL VERIFICATION** · **NOT STARTED**.
A section is never COMPLETE while it contains a placeholder or has not been reviewed by the author. Consequently,
**no section is COMPLETE yet**: every text below is at most a DRAFT awaiting the author's editorial review.

File paths are relative to `new-book/`. "KA/EN" rows share one status when both language versions are in the same state.

## Front matter

| # | Section | Lang | File | Status | Remaining work |
|---|---|---|---|---|---|
| 3.1 | Half-title page | KA, EN | `manuscript/{ka,en}/front-matter.md` §1 | DRAFT | Working title confirmed (DEC-01) and taken from `metadata.yml`; editorial review only |
| 3.2 | Full title page | KA, EN | `manuscript/{ka,en}/front-matter.md` §2 | NEEDS AUTHOR INPUT | Title, author and edition now filled from `metadata.yml` (DEC-01…03). Open: publisher (E-02), place (E-03), final year (A-04; 2027 is only planned). No subtitle (A-02): the line is omitted. |
| 3.3 | Copyright and publication information | KA, EN | `manuscript/{ka,en}/front-matter.md` §3 | NEEDS AUTHOR INPUT | Author and edition filled in. Open: A-04 (final year), A-05, A-06 (license undecided, no license text printed), B-07, E-01, E-02, E-03, E-07. Data notice, trademark and disclaimer text drafted. |
| 3.4 | AI-Assisted Development and Editorial Transparency | KA, EN | `manuscript/{ka,en}/front-matter.md` §4 | DRAFT | Facts are based on Git history (14/14 commits co-authored by Claude) and this session's verification run. Author to review wording; date of final verification (D-04) to be added; update if the scope of AI work changes. Second update: the text now states that no example has been built for QGIS 4 yet. |
| 3.5 | Preface | KA | `manuscript/ka/preface.md` | DRAFT | Author approval (C-09); optional anecdote (C-10); signature (A-03, A-04) |
| 3.5 | Preface | EN | `manuscript/en/preface.md` | DRAFT | Follows the approved KA text |
| 3.6 | Acknowledgements | KA, EN | `manuscript/{ka,en}/front-matter.md` §6 | NEEDS AUTHOR INPUT | Names and contributions (B-06) |
| 3.7 | How to use this book | KA, EN | `manuscript/{ka,en}/front-matter.md` §7 | DRAFT | Final chapter list (C-04); diagram list (C-05); final URL (E-07) |
| 3.8 | Prerequisites | KA, EN | `manuscript/{ka,en}/front-matter.md` §8 | DRAFT | Editorial review only |
| 3.9 | Technical environment and compatibility | KA, EN | `manuscript/{ka,en}/front-matter.md` §9 | NEEDS TECHNICAL VERIFICATION | Targets stated: QGIS 3.44 LTR / Qt 5 and QGIS 4.0 / Qt 6 (DEC-04). QGIS 4.4 environment added. C++20 for all code (DEC-09). Qt 6 target = 4.x series (DEC-10). Open: Windows/macOS (D-02) |

## Body chapters (new edition)

| # | Chapter | Lang | File | Status | Remaining work |
|---|---|---|---|---|---|
| 10 | Qt: QString, QVariant, signals and slots | KA | `manuscript/ka/chapters/10-qt.md` | DRAFT | Based on the first edition. New: Qt 5/Qt 6 note, section "NULL in Qt 5 and Qt 6" with `nullcheck.cpp` (DEC-12), exercise 4. Code verified on both targets. Author review |
| 10 | Qt essentials for QGIS | EN | — | NOT STARTED | Translate after the KA text is approved (M3) |
| 12 | Capstone: your own tool inside QGIS | KA | `manuscript/ka/chapters/12-project.md` | DRAFT | Rewritten: one CMake file for both versions (DEC-11), out-of-tree plugin with build and QGIS steps (DEC-13), in-tree build as a short overview, findings F-01…F-04, F-07, F-10 applied. Steps 1–2 verified on both targets. One `[TO VERIFY]` (Windows installer, D-02). Author review |
| 12 | Capstone | EN | — | NOT STARTED | Translate after the KA text is approved (M3) |
| — | Chapter 10 and 12 code | shared | `examples/` | VERIFIED | Built and run on QGIS 3.44.16 and 4.4.0 (`tools/verify/run.sh`, `reports/logs/`) |

## Back matter

| # | Section | Lang | File | Status | Remaining work |
|---|---|---|---|---|---|
| 4.1 | Conclusion | KA, EN | `manuscript/{ka,en}/back-matter.md` §1 | DRAFT | Editorial review; adjust if the chapter list changes (C-04) |
| 4.2 | Further development and learning roadmap | KA, EN | `manuscript/{ka,en}/back-matter.md` §2 | DRAFT | Links checked 2026-11-28; re-check before printing |
| 4.3 | Glossary (33 terms, bilingual) | KA, EN | `manuscript/{ka,en}/back-matter.md` §3 | DRAFT | Terminology approval (C-02); extend with terms from new chapters |
| 4.4 | Bibliography and references | shared | `publishing/bibliography.md` (included by both) | NEEDS AUTHOR INPUT | Part D (books/papers) empty by design (C-06); two URLs to check manually (D-10) |
| 4.5 | QGIS C++ API index | shared | `manuscript/shared/api-index.md` | DRAFT | Chapter references from the first-edition manuscript; page numbers after layout (M5); re-scan when chapters change |
| 4.6 | Code example index (32 entries) | shared | `manuscript/shared/code-examples.md` | NEEDS TECHNICAL VERIFICATION | Relabeled for two targets and rebuilt on QGIS 4.4: 23 VERIFIED (C++17 only, version-independent), 3 VERIFIED on both 3.44 and 4.4; all 26 built as C++20 (DEC-09); 1 VERSION-SPECIFIC (printed Qt 5 / C++17 CMake), 4 NOT VERIFIED (plugin, QGIS build). Decided: DEC-11 (CMake), DEC-12 (NULL box), DEC-13 (out-of-tree plugin), not yet applied to chapters. Open: final run on frozen manuscript (D-04) |
| 4.7 | Errata and updates | KA, EN + shared log | `manuscript/{ka,en}/back-matter.md` §7, `manuscript/shared/errata.md` | NEEDS AUTHOR INPUT | Contact address (B-07); log intentionally empty |
| 4.8 | About the author | KA, EN | `manuscript/{ka,en}/back-matter.md` §8 | NEEDS AUTHOR INPUT | Name filled in (DEC-02). Open: B-01 … B-05, B-07 |
| 4.9 | Companion website and QR code | KA, EN | `manuscript/{ka,en}/back-matter.md` §9 | NEEDS AUTHOR INPUT | Final URL (E-07); QR code **not generated** (by instruction) |
| 4.10 | Colophon | KA, EN | `manuscript/{ka,en}/back-matter.md` §10 | NEEDS AUTHOR INPUT | Edition filled in (DEC-03); print format shown as 8 × 10 in working proposal (DEC-06). Open: C-05, C-07, C-08, A-07 final. First-edition production record is filled in from the repository. |
| 5 | Back-cover text | KA | `manuscript/ka/back-cover.md` | DRAFT | Approval (E-06); ISBN barcode (E-01); QR (E-07). Title from metadata; no subtitle printed; mentions the two target versions |
| 5 | Back-cover text | EN | `manuscript/en/back-cover.md` | DRAFT | As KA |

## Publishing and project files

| File | Status | Remaining work |
|---|---|---|
| `publishing/metadata.yml` | NEEDS AUTHOR INPUT | Title, author, edition, planned year, targets, formats filled in. Still `null`: subtitle, final year, copyright owner, place, publisher, ISBN, license, contact, print company, final URL |
| `publishing/compatibility-policy.md` | DRAFT | New. Mandatory policy (DEC-04). Section 5 grows as chapters are revised |
| `reports/decisions.md` | DRAFT | New. Log of author decisions |
| `tools/qgis4-dev/Dockerfile` | DRAFT | New. QGIS 4.4 / Qt 6 C++ build environment; built and used 2026-11-28 |
| `publishing/print-specifications.md` | DRAFT | A4 confirmed (DEC-05); 8 × 10 in working proposal (DEC-06); final only after provider data (E-04) |
| `publishing/editorial-guidelines.md` | DRAFT | Register (C-01), terminology (C-02), spelling (C-03) |
| `assets/cover/` | NOT STARTED | E-05 |
| `assets/qr/` | NOT STARTED | Blocked by E-07 |
| Build pipeline (include/placeholder resolution, PDF, website) | NOT STARTED | C-07 |
| Body chapters of the new edition | NOT STARTED | Outside the scope of this task (C-04) |

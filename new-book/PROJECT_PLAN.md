# Project Plan — Extending QGIS with C++ (new book)

Author-confirmed details (2026-11-28; full list in `reports/decisions.md`):

| | Georgian | English |
|---|---|---|
| Working title | *QGIS-ის გაფართოებული შესაძლებლობები C++-ით* | *Extending QGIS with C++* |
| Subtitle | not chosen (A-02) | not chosen (A-02) |
| Author | გიორგი კაპანაძე | Giorgi Kapanadze |
| Edition | პირველი გამოცემა | First Edition |
| Planned publication year | 2027 (planned, not guaranteed) | 2027 (planned, not guaranteed) |
| Target versions | QGIS 3.44 LTR (Qt 5) და QGIS 4.x (Qt 6) | QGIS 3.44 LTR (Qt 5) and QGIS 4.x (Qt 6) |
| C++ standard | C++20 | C++20 |
| Digital format | A4 PDF | A4 PDF |
| Print trim | 8 × 10 ინჩი, სამუშაო წინადადება | 8 × 10 in, working proposal |

Still unresolved by the author's instruction: license (text and code may differ), ISBN, publisher, copyright owner,
contact, print company, final URL. **No print-ready files** until the printer's specifications are confirmed.

## 1. Scope of this directory

`new-book/` contains the new, bilingual (Georgian / English) edition of the book.
It is developed **alongside** the existing book in the same repository and does not modify it.
The author designates it as the **First Edition**; the existing Georgian book is treated as a predecessor work.

| Area | Location | Status |
|---|---|---|
| Existing book (first edition, Georgian only) | `../content/`, `../build.mjs`, `../src/`, `../docs/`, `../examples/`, `../data/`, `../tools/` | **Read-only for this project.** Used as the source manuscript and as the evidence base for technical facts. |
| New edition | `new-book/` | Active work |

Rule: nothing outside `new-book/` is edited as part of the new-edition work. Problems found in the
existing book are recorded in `reports/technical-verification.md` (section 5) instead of being fixed in place.

## 2. Directory structure

```
new-book/
├── PROJECT_PLAN.md                 this file
├── manuscript/
│   ├── ka/                         Georgian edition (primary language)
│   │   ├── chapters/               body chapters of the new edition (01–12)
│   │   ├── front-matter.md         half-title … technical environment
│   │   ├── preface.md              preface (separate file: highest editorial sensitivity)
│   │   ├── back-matter.md          conclusion … colophon
│   │   └── back-cover.md           back-cover text
│   ├── en/                         English edition (full equivalent of ka/, not a summary)
│   │   └── (same files, including chapters/)
│   └── shared/                     language-neutral data, maintained ONCE, included by both editions
│       ├── api-index.md            QGIS / Qt C++ API index
│       ├── code-examples.md        code example index with verification status
│       └── errata.md               errata log (data table)
├── publishing/
│   ├── metadata.yml                single source of truth for title, author, ISBN, edition, versions
│   ├── print-specifications.md     digital (A4) and print (trim size) specifications
│   ├── editorial-guidelines.md     style, terminology, typography, note/warning conventions
│   ├── compatibility-policy.md     mandatory QGIS 3.44 LTR / QGIS 4 (Qt 5 / Qt 6) rules for all code
│   └── bibliography.md             canonical bibliography (included by both editions)
├── examples/                       code of the new-edition chapters (ch10/, ch12-district-area/, ch12-plugin/);
│                                   en/ = the same code with English comments (generated)
├── assets/
│   ├── cover/                      cover artwork (not yet produced)
│   └── qr/                         QR code (generated only after the final URL is confirmed)
└── reports/
    ├── content-status.md           status of every front/back-matter section, per language
    ├── author-input-required.md    every open question for the author, categorized A–E
    ├── decisions.md                log of decisions the author has confirmed
    ├── technical-verification.md   what was checked, how, with what result
    └── logs/                       raw output of verification runs
└── tools/
    ├── qgis4-dev/Dockerfile        C++ build environment for the QGIS 4 / Qt 6 target
    └── verify/                     build-and-run checks: all chapters (both targets, both languages), EN code generator
```

## 3. Single-source rules (no manually duplicated content)

1. **Publication facts** (title, author, year, ISBN, edition, publisher, versions) live only in
   `publishing/metadata.yml`. Manuscript files reference them as `{{meta.<key>}}` placeholders,
   to be substituted by the build.
2. **Language-neutral tables** (API index, code-example index, errata log, bibliography) exist once.
   The editions pull them in with an include marker:
   `<!-- include: ../shared/api-index.md -->` (path relative to the including file).
3. **Translated prose** (preface, conclusion, glossary definitions, AI statement …) is written once per
   language. Translation is not duplication; the two files must be kept semantically equivalent.
   Any change to one language requires the same change in the other (see `publishing/editorial-guidelines.md` §6).

## 4. Code compatibility (mandatory)

Every example, script, plugin skeleton, template, CMake file, build or IDE instruction is written and checked for
**both** target versions, as `publishing/compatibility-policy.md` requires: QGIS 3.44 LTR with Qt 5, and the QGIS 4.x series with Qt 6 (DEC-10).
Status labels: VERIFIED / PARTIALLY VERIFIED / NOT VERIFIED / VERSION-SPECIFIC. When a compatibility decision is needed,
the question goes to `reports/author-input-required.md` (section D, with a recommendation) and the author is notified.
Compile standard: **C++20** for all code (DEC-09; QGIS 4.4 headers require it). Decided 2026-11-29: one CMake file with a `QT_MAJOR` switch (DEC-11), a `QgsVariantUtils::isNull()` box in Chapter 10 (DEC-12),
and an out-of-tree plugin in Chapter 12 (DEC-13). These are applied when Chapters 10 and 12 are revised (M3).

## 5. Build

The existing book is built by `../build.mjs` (markdown-it → HTML → headless Chrome via playwright-core → PDF,
post-processed with pypdf); it is left unchanged.

**Draft build (2026-11-30, at the author's request):** `tools/build/` — a separate Node script for the new edition
(`cd tools/build && npm install && node build.mjs [ka] [en]`). It resolves `{{meta.*}}` (null values become visible
`[AUTHOR INPUT: …]` marks; a null subtitle line is dropped) and `<!-- include: … -->` markers (shared files are demoted one
heading level), renders front matter, chapters 01–12 and back matter to HTML, and prints an A4 PDF per language with headless
Chromium (Playwright's build in `~/.cache/ms-playwright`, or `CHROME=…`). The table of contents gets page numbers from a first
pass (`pdftotext`). Fonts: Noto Serif / Noto Sans (+ Georgian), DejaVu Sans Mono. Output: `dist/<lang>/book-draft.pdf`
(not committed). Every page header says "working draft · not for print".

Not yet in the draft build: cover, PDF bookmarks and clickable contents, website, print PDF. Full plan:

1. Resolve `{{meta.*}}` placeholders from `metadata.yml`.
2. Resolve `<!-- include: … -->` markers.
3. Render per language: A4 digital PDF (clickable TOC, internal links, PDF bookmarks), print PDF (8 × 10 in working proposal; not before printer specs are confirmed),
   website pages.
4. The pipeline choice (reuse/extend `build.mjs` vs. a new tool) is an open decision — `author-input-required.md`, C-07.

## 6. Milestones

| # | Milestone | State |
|---|---|---|
| M1 | Front matter and back matter drafted in KA and EN | **Done (draft)** — this delivery |
| M2 | Author answers blocking items in `author-input-required.md` (A, B, E) | **Partly done** — title, author, edition, targets, formats answered (2026-11-28) |
| M2a | QGIS 4 / Qt 6 build environment set up (D-12) | **Done** — `tools/qgis4-dev/Dockerfile` (QGIS 4.4.0, Qt 6.10.2), 2026-11-28 |
| M3 | Body chapters migrated / revised for the new edition (KA), then translated (EN) | **Draft done** — all 12 chapters revised (KA) and translated (EN), 2026-11-29; code of every chapter verified (Ch. 01–09: GCC 13.3/15.2, C++20; Ch. 10, 12: QGIS 3.44.16 and 4.4.0). Waiting for author review; final chapter list C-04 |
| M4 | Build pipeline for bilingual A4 PDF + website | **Partly done** — draft A4 PDF for KA and EN (`tools/build/`, 2026-11-30); bookmarks, cover, website and the final pipeline decision (C-07) remain |
| M5 | Indexes regenerated with page numbers from final layout | Blocked by M3, M4 |
| M6 | Print edition: trim size, cover, ISBN, QR code | Blocked by M2 |
| M7 | Final technical verification on **both** targets (QGIS 3.44 LTR and QGIS 4.x) | Blocked by M3 (D-11, D-12 answered) |

# Project Plan — QGIS C++ Programming (new edition)

Working title (pending author approval, see `reports/author-input-required.md`, item A-01):

- **EN:** *QGIS C++ Programming — From PyQGIS to the QGIS Core*
- **KA:** *QGIS-ის C++ პროგრამირება — PyQGIS-იდან QGIS-ის ბირთვამდე*

## 1. Scope of this directory

`new-book/` contains the new, bilingual (Georgian / English) edition of the book.
It is developed **alongside** the existing book in the same repository and does not modify it.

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
│   │   ├── front-matter.md         half-title … technical environment
│   │   ├── preface.md              preface (separate file: highest editorial sensitivity)
│   │   ├── back-matter.md          conclusion … colophon
│   │   └── back-cover.md           back-cover text
│   ├── en/                         English edition (full equivalent of ka/, not a summary)
│   │   └── (same four files)
│   └── shared/                     language-neutral data, maintained ONCE, included by both editions
│       ├── api-index.md            QGIS / Qt C++ API index
│       ├── code-examples.md        code example index with verification status
│       └── errata.md               errata log (data table)
├── publishing/
│   ├── metadata.yml                single source of truth for title, author, ISBN, edition, versions
│   ├── print-specifications.md     digital (A4) and print (trim size) specifications
│   ├── editorial-guidelines.md     style, terminology, typography, note/warning conventions
│   └── bibliography.md             canonical bibliography (included by both editions)
├── assets/
│   ├── cover/                      cover artwork (not yet produced)
│   └── qr/                         QR code (generated only after the final URL is confirmed)
└── reports/
    ├── content-status.md           status of every front/back-matter section, per language
    ├── author-input-required.md    every open question for the author, categorised A–E
    └── technical-verification.md   what was checked, how, with what result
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

## 4. Build (to be implemented)

The existing book is built by `../build.mjs` (markdown-it → HTML → headless Chrome via playwright-core → PDF,
post-processed with pypdf). The new edition has **no build pipeline yet**. Planned:

1. Resolve `{{meta.*}}` placeholders from `metadata.yml`.
2. Resolve `<!-- include: … -->` markers.
3. Render per language: A4 digital PDF (clickable TOC, internal links, PDF bookmarks), print PDF (trim size TBD),
   website pages.
4. The pipeline choice (reuse/extend `build.mjs` vs. a new tool) is an open decision — `author-input-required.md`, C-07.

## 5. Milestones

| # | Milestone | State |
|---|---|---|
| M1 | Front matter and back matter drafted in KA and EN | **Done (draft)** — this delivery |
| M2 | Author answers blocking items in `author-input-required.md` (A, B, E) | Waiting for author |
| M3 | Body chapters migrated / revised for the new edition (KA), then translated (EN) | Not started |
| M4 | Build pipeline for bilingual A4 PDF + website | Not started |
| M5 | Indexes regenerated with page numbers from final layout | Blocked by M3, M4 |
| M6 | Print edition: trim size, cover, ISBN, QR code | Blocked by M2 |
| M7 | Final technical verification on the officially selected QGIS version | Blocked by D-01 |

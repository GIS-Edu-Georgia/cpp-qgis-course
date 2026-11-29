# Print and Digital Specifications

Status: **DRAFT.** Nothing printer-specific is final until the print provider is chosen (`reports/author-input-required.md`, E-04).

Author decisions (2026-11-28, `reports/decisions.md`): digital PDF **A4** (DEC-05); print trim **8 × 10 in** as a **working proposal** (DEC-06).
**No print-ready files are produced until the printer's specifications are confirmed.**

## 1. Digital edition (both languages)

| Requirement | Specification | Notes |
|---|---|---|
| Page size | ISO A4, 210 × 297 mm — **author confirmed** | Screen reading and office printing |
| Margins | top 22 mm · bottom 22 mm · inner 25 mm · outer 20 mm (proposal) | Symmetric layout is acceptable for screen-only PDF |
| Table of contents | Clickable; chapter + level-2 headings | Same entries also as PDF bookmarks (outline) |
| Internal links | Cross-references ("see Chapter 08"), index entries, glossary terms, code-example IDs | Must resolve to anchors, not page numbers typed by hand |
| Page numbers | Front matter: lowercase Roman (i, ii, …); main text: Arabic from 1 | Half-title and title pages carry no visible number |
| Running headers | Verso: book short title · Recto: chapter title | Suppressed on chapter-opening pages |
| Footers | Page number, outer edge | |
| Fonts | Embedded, subset | Mandatory for Georgian glyphs |
| PDF metadata | Title, author, language (`ka` / `en`), keywords | From `metadata.yml` |
| Accessibility | Tagged PDF where the engine supports it; alt text for diagrams | Headless Chrome produces tagged PDF only with specific options — to be tested |

### Georgian typography

- Script: Mkhedruli; no case distinction — do **not** apply `text-transform: uppercase` to Georgian
  headings (Mtavruli capitals render differently and are not an equivalent of Latin capitals in running text).
- Fonts must cover the full Georgian block U+10D0–U+10FF. The existing edition uses *Sylfaen*, a
  proprietary Microsoft font available on Windows only; the verified Linux build machine does not have it.
  An open font with Georgian coverage (e.g. *Noto Serif Georgian* / *Noto Sans Georgian*, SIL OFL) is
  recommended so the build is reproducible on any OS — decision C-08.
- Hyphenation: browser hyphenation dictionaries for Georgian are unreliable; prefer `hyphens: manual`
  with justified text checked visually, or ragged-right.
- Quotation marks: Georgian „…“ ; English “…”.
- Code and identifiers stay in Latin script and are never translated (`QgsVectorLayer`, `featureCount()`).

### English typography

- US or UK spelling — decision C-03 (recommendation: US spelling, matching Qt and QGIS documentation).
- Hyphenation on (`hyphens: auto`, `lang="en"`).

## 2. Print edition — trim size evaluation

| Criterion | 7.5 × 9.25 in (190.5 × 235 mm) | 8 × 10 in (203.2 × 254 mm) |
|---|---|---|
| Usual use | Common trim for computer/programming books from many technical publishers | Workbooks, textbooks with large figures |
| Usable code width at 9 pt monospace, 20/16 mm margins | ≈ 154 mm text block → about 80–85 characters per line | ≈ 167 mm → about 90–95 characters |
| Fit for the existing code examples | Sufficient: the existing examples were laid out on a 170 × 240 mm page with a 134 mm text block and fit without wrapping | More room than required |
| Diagrams | Adequate for layer/class diagrams | Better for large architecture diagrams |
| Page count (relative) | Baseline | ≈ 10–15 % fewer pages |
| Handling, cost | Lighter, cheaper per copy, easy to hold open next to a keyboard | Heavier; typically higher unit and shipping cost |
| Availability at print-on-demand providers | Widely offered | Widely offered |

**Author decision (DEC-06): 8 × 10 in, as a working proposal.** The comparison above and the earlier recommendation below are kept for reference only; the earlier recommendation is superseded.

*Earlier recommendation (superseded):* 7.5 × 9.25 in. The code examples in this book are short (typically under 60 lines,
under 80 characters wide), so the extra width of 8 × 10 in brings little benefit, while the smaller format
is the established size for programming books and is cheaper to produce. Choose 8 × 10 in only if the new
edition adds many full-width architecture diagrams or wide tables. Final approval: A-07.

## 3. Print layout placeholders (fill after provider selection)

| Parameter | Value | Depends on |
|---|---|---|
| Final trim size | `[Working proposal: 8 × 10 in (203.2 × 254 mm) — not final]` | A-07, E-04 |
| Interior color | `[TBD: black & white / color]` | E-04, budget; syntax highlighting must remain legible in grayscale |
| Paper | `[TBD]` | E-04 |
| Binding | `[TBD: perfect bound / hardcover]` | E-04 |
| Inner margin (gutter) | `[TBD — provisional 22 mm]` | Page count; provider minimum |
| Outer margin | `[TBD — provisional 16 mm]` | Provider minimum |
| Top / bottom margin | `[TBD — provisional 18 / 20 mm]` | |
| Bleed | `[TBD — commonly 0.125 in / 3.2 mm; confirm]` | E-04 |
| Spine width | `[TBD]` | Final page count × provider paper caliper |
| Color profile for cover | `[TBD]` | E-04 |
| PDF standard | `[TBD: e.g. PDF/X-1a or PDF/X-4]` | E-04 |

## 4. Print-specific content rules

- Internal links become plain cross-references with page numbers ("see p. 123") in the print PDF.
- URLs are printed in full and, where long, shortened only via the companion website, never via third-party shorteners.
- The QR code on the companion-website page is generated only after the final URL is confirmed (E-07).

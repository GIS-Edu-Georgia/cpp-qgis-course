# Editorial Guidelines

Applies to both editions. Status: **DRAFT** — terminology choices marked † need author approval (C-02).

## 1. Register and tone

- Academic-technical register suitable for a university textbook; addressed to students and practising developers.
- Georgian edition: the existing book addresses the reader with the informal singular (შენ: „შექმენი“, „გაუშვი“).
  Front and back matter in this draft use the **impersonal/plural academic register** (მკითხველი, „შეგიძლიათ“).
  The author must decide which register the whole new edition uses (C-01). Recommendation: keep the
  informal singular inside exercises and step-by-step instructions, use the academic register elsewhere.
- No promotional adjectives ("powerful", "best", "ultimate"). Claims about QGIS behavior are tied to a
  documented source or a verified run.
- Python and C++ are presented as complementary interfaces to the same core, never ranked.

## 2. Claims and verification

| Kind of statement | Requirement |
|---|---|
| API signature | Checked against api.qgis.org for the version named in the text; the version is stated |
| Program output | Produced by an actual run; environment recorded in `reports/technical-verification.md` |
| Version-dependent behavior | Marked with the version and, where relevant, the Qt major version |
| Statements about the wider ecosystem ("few resources exist") | Phrased as the author's observation, not as a universal fact |
| Personal or publication facts | Taken only from the author; otherwise a `[placeholder]` |

## 3. Placeholders

- Unknown facts: `[AUTHOR INPUT: description — item ID]`, e.g. `[AUTHOR INPUT: publication year — A-04]`.
- Values that come from metadata: `{{meta.key}}`.
- Facts awaiting technical confirmation: `[TO VERIFY: … — item ID]`.
- A section containing any placeholder cannot be marked COMPLETE in `reports/content-status.md`.

## 4. Code, identifiers and examples

- Identifiers, file names, commands and output are never translated or transliterated.
- Code **comments** are translated: the English edition prints the copies in `examples/en/`, generated from the
  Georgian `examples/` by `tools/verify/make_en_examples.py` (only comments may differ). Both sets are built and run.
- Every complete example carries a file label (```` ```cpp main.cpp ````) and an ID in
  `manuscript/shared/code-examples.md` (`EX-<chapter>-<nn>`).
- Expected output is shown in a separate `output` block and must match a real run.
- Line length in code blocks: ≤ 80 characters (fits both print sizes evaluated in `print-specifications.md`).
- C++ style in examples follows QGIS conventions where they are taught (member prefix `m`, `Qgs` prefix,
  `nullptr`, `override`), otherwise C++ Core Guidelines.
- **Two target versions.** Every Qt/QGIS example, CMake file and build or IDE instruction follows
  `publishing/compatibility-policy.md`. All code is compiled as **C++20** (DEC-09). It states the targets (QGIS 3.44 LTR / Qt 5, QGIS 4 / Qt 6) and the C++ standard,
  and briefly explains any difference between the versions. It never claims both versions without a build on both.

## 5. Callout boxes

The existing book defines these callouts (`../build.mjs`, `BOXES`); the new edition keeps them for continuity:

| Container | KA label | EN label | Use |
|---|---|---|---|
| `note` | შენიშვნა | Note | Additional technical information |
| `tip` | დაიმახსოვრე | Remember | A rule worth memorising |
| `warn` | ყურადღება | Warning | Risk of crash, data loss, wrong result or legal issue |
| `analogy` | ანალოგია | Analogy | Non-technical explanation |
| `compare` | — | — | Side-by-side Python / C++ |
| `exercise` | სავარჯიშო | Exercise | End-of-chapter tasks |
| `summary` | შეჯამება | Summary | Key points |
| `speaker` | ლექტორისთვის | For the instructor | Teaching notes; slides only, not printed in the book |

## 6. Bilingual maintenance

1. Georgian is the source language for prose written by the author; English is a full equivalent, not an abridgement.
2. Each change is made in both files in the same commit, or the lagging file is listed in `reports/content-status.md`.
3. Section order and heading structure are identical in both languages so that anchors map 1:1.

## 7. Terminology (KA ↔ EN)

Preferred Georgian forms used in this draft. Most are taken from the existing book; items marked † are open for approval.

| English | Georgian (preferred) | Notes |
|---|---|---|
| layer | ფენა | |
| feature | ობიექტი (გეოგრაფიული ობიექტი) | existing book uses ობიექტი; † consider „ობიექტი (feature)“ at first use |
| geometry | გეომეტრია | |
| attribute | ატრიბუტი | |
| coordinate reference system (CRS) | კოორდინატთა სისტემა (CRS) | |
| source code | წყარო კოდი | |
| compiler / linker | კომპილატორი / ლინკერი (დამკავშირებელი) | † ლინკერი vs. დამკავშირებელი |
| build system | აწყობის სისტემა | |
| pointer | მაჩვენებელი | |
| reference | მითითება | |
| inheritance | მემკვიდრეობა | |
| polymorphism | პოლიმორფიზმი | |
| memory management | მეხსიერების მართვა | |
| ownership | მფლობელობა | |
| signal / slot | სიგნალი / სლოტი (signal / slot) | existing book keeps Latin "signal/slot" in text † |
| plugin | პლაგინი (მოდული) | |
| header file | header ფაილი (სათაური ფაილი) | † |
| core (QGIS core) | ბირთვი | existing book used „QGIS Core-მდე“; no subtitle chosen yet (A-02) † |
| planar / ellipsoidal area | გეგმური / ელიფსოიდური ფართობი | |

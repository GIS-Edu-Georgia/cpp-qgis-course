# Author Input Required

Last updated: 2026-11-28. Every placeholder in the manuscript points to one of these IDs.
Nothing listed here has been invented in the manuscript. Items marked **BLOCKS PUBLICATION** must be answered
before the book can be published; everything else can wait.

Columns: **M/O** = Mandatory / Optional · **Auto?** = can it be discovered automatically · **Status**: OPEN / PARTIAL (a value was found in the repository and needs confirmation) / ANSWERED.

---

## A. Required author decisions

| ID | Description | Why needed | M/O | Auto? | Suggested answer / recommendation | Status |
|---|---|---|---|---|---|---|
| A-01 | Final book title (KA + EN) | Title page, cover, metadata, ISBN registration | M — **BLOCKS PUBLICATION** | No | Proposed: *QGIS C++ Programming* / *QGIS-ის C++ პროგრამირება*. Note: the first edition was titled *შესავალი QGIS-ის პროგრამირებაში*; the new title is more specific and searchable. | OPEN |
| A-02 | Final subtitle | As A-01 | M — **BLOCKS PUBLICATION** | No | Proposed: *From PyQGIS to the QGIS Core* / *PyQGIS-იდან QGIS-ის ბირთვამდე*. The first edition used „QGIS Core-მდე“; decide between „ბირთვამდე“ (fully Georgian) and „QGIS Core-მდე“ (matches the API term). Recommendation: „ბირთვამდე“ on the cover, the term *core* explained in Ch. 01. | OPEN |
| A-03 | Author name as printed (KA and EN transliteration) | Title page, copyright, preface signature, about-the-author | M — **BLOCKS PUBLICATION** | Partly | Found in repository: „გიორგი კაპანაძე“ (`build.mjs`), Git author "Giorgi Kapanadze". Confirm both forms and whether to include academic titles. | PARTIAL |
| A-04 | Year of publication | Copyright line, title page | M — **BLOCKS PUBLICATION** | No | First-edition cover shows 2026. Set when the publication date is fixed. | PARTIAL |
| A-05 | Copyright owner | Copyright page | M — **BLOCKS PUBLICATION** | No | Usually the author; may be an institution or publisher depending on contract. | OPEN |
| A-06 | License of (a) the text and (b) the code examples | Copyright page; governs reuse by students and others. **The GitHub repository currently has no LICENSE file** (checked via GitHub API), so legally no reuse is granted today. | M — **BLOCKS PUBLICATION** | No | Common choice for open textbooks: text **CC BY-SA 4.0** or **CC BY-NC-SA 4.0** (if commercial reuse should be restricted); code **MIT** or **GPL-2.0-or-later** (GPL matches QGIS, which matters if readers copy the plugin code into QGIS). The data stay ODbL 1.0 (already documented). Decision depends on whether a commercial publisher is involved (E-02). | OPEN |
| A-07 | Print trim size approval | Layout, cost, spine | M for print | No | **7.5 × 9.25 in** (reasoning in `publishing/print-specifications.md` §2). | OPEN |
| A-08 | Edition designation | Title page, copyright, colophon | M — **BLOCKS PUBLICATION** | No | "Second, revised and extended edition" if the first edition is regarded as published; otherwise "First edition". Depends on whether the 2026 PDF counts as a publication. | OPEN |

## B. Personal information required

| ID | Description | Why needed | M/O | Auto? | Suggested answer / recommendation | Status |
|---|---|---|---|---|---|---|
| B-01 | Consent and preferred length for the biography (short ≈ 80 words / long ≈ 200 words); photo yes/no | About-the-author page, back cover | O | No | Short version for the back cover, long version inside the book. | OPEN |
| B-02 | Academic background (degrees, field, institutions) | About the author | O (recommended) | No | — | OPEN |
| B-03 | Professional role; GIS experience; programming experience | About the author | O (recommended) | No | — | OPEN |
| B-04 | Teaching experience (courses, institution) | About the author; gives context to the preface | O (recommended) | No | — | OPEN |
| B-05 | Research interests; relevant projects | About the author | O | No | — | OPEN |
| B-06 | Acknowledgements: names, affiliations, contributions; permission of each person to be named | Acknowledgements page | O | No | Ask each person before naming them. | OPEN |
| B-07 | Public contact information (e-mail or website) for readers and errata | Copyright page, errata, about the author | M — **BLOCKS PUBLICATION** | No | A dedicated project address or the GitHub issue tracker (already enabled on the repository) rather than a personal e-mail. | OPEN |

## C. Editorial decisions

| ID | Description | Why needed | M/O | Auto? | Suggested answer / recommendation | Status |
|---|---|---|---|---|---|---|
| C-01 | Register of address in the Georgian edition | The first edition uses informal „შენ“; this draft of front/back matter uses the academic impersonal register | M | No | Academic register for front/back matter and running text; informal imperative only inside exercises and step-by-step instructions. | OPEN |
| C-02 | Approve terminology list (`publishing/editorial-guidelines.md` §7, items marked †) | Consistency across both editions | M | No | Accept the list; decide on „ლინკერი“ vs. „დამკავშირებელი“, Latin vs. Georgian "signal/slot". | OPEN |
| C-03 | US or UK English spelling | Consistency of the English edition | M | No | **US spelling** (matches Qt and QGIS documentation). This draft already uses US spelling. | OPEN |
| C-04 | Chapter list of the new edition (keep the 12 first-edition chapters? add chapters?) | How-to-use section, indexes, chapter references | M — **BLOCKS PUBLICATION** | No | Keep 01–12; candidate additions (each a separate decision): CRS and coordinate transformation in C++, `QgsFeatureRequest` and filtering, a Processing algorithm in C++, debugging a crash with GDB. | OPEN |
| C-05 | Diagrams for the new edition and the tool to draw them | "Diagrams" section, colophon | O | No | The first edition contains tables but no drawn diagrams. Recommended minimum: QGIS library layers (core/gui/analysis/app), `QgsMapLayer` hierarchy, stack vs. heap, ownership of a layer added to `QgsProject`. Tool: SVG (hand-written or Mermaid exported to SVG) for print quality. | OPEN |
| C-06 | Books and academic publications to cite | Bibliography Part D is empty on purpose | O | No | Only works you have actually used, with the edition you used. Candidates to evaluate: B. Stroustrup, *A Tour of C++*; B. Stroustrup, *The C++ Programming Language*; S. Meyers, *Effective Modern C++*; G. Sherman, *The PyQGIS Programmer's Guide*. Provide edition, year and publisher from your copy. | OPEN |
| C-07 | Build pipeline for the new edition (PDF + website, two languages) | Needed before layout, indexes with page numbers, colophon | M | No | Extend the existing `build.mjs` (markdown-it + headless Chrome) — lowest effort, already proven; add language switch, A4 + print profiles, PDF bookmarks. Alternative: Pandoc + LaTeX (better print typography, more setup). | OPEN |
| C-08 | Fonts | Typography, reproducible build, colophon | M | Partly | Replace Sylfaen/Segoe UI/Cascadia (Windows-only, proprietary) with open fonts: **Noto Serif Georgian / Noto Sans Georgian** (installed on the build machine), a matching Latin serif, and an open monospace (e.g. DejaVu Sans Mono, installed). Check licensing for embedding. | OPEN |
| C-09 | Approval of the preface (KA + EN) | Preface is based on your statements; wording must be yours | M — **BLOCKS PUBLICATION** | No | Review `manuscript/ka/preface.md`; the English file follows the approved Georgian text. | OPEN |
| C-10 | Include a concrete teaching anecdote in the preface? | Makes the motivation concrete | O | No | One short example (e.g. a PyQGIS script that crashed QGIS and why) strengthens the preface. | OPEN |

## D. Technical information requiring confirmation

| ID | Description | Why needed | M/O | Auto? | Suggested answer / recommendation | Status |
|---|---|---|---|---|---|---|
| D-01 | Officially supported QGIS version (and therefore Qt version) | Technical environment page; all API signatures | M — **BLOCKS PUBLICATION** | No (it is a policy decision) | Facts found: manuscript signatures checked against api.qgis.org **4.3.0-Master (Qt6)**; examples verified on **QGIS 3.44.16 / Qt 5.15.13**. These disagree. Recommendation: target the current **LTR (3.44.x, Qt5)** for code that readers build, and add a "QGIS 4 / Qt 6" note per chapter; or re-verify everything on QGIS 4 once it is the stable release. | OPEN |
| D-02 | Supported operating systems (Windows/MSVC/OSGeo4W, macOS) | Technical environment; Windows instructions exist but are unverified | M | Partly | Linux verified. Decide whether Windows is officially supported; if yes, a verification run on Windows with OSGeo4W is required. macOS: recommend "not covered". | OPEN |
| D-03 | QGIS 4 / Qt 6 build of the Chapter 12 project | The book promises it works by replacing Qt5 → Qt6 | O (M if D-01 = QGIS 4) | Yes, once a QGIS 4 dev environment is available | Run the same verification in a QGIS 4 container. | OPEN |
| D-04 | Final verification run on the final manuscript | AI statement §4 and code index must reflect the final text | M — **BLOCKS PUBLICATION** | Yes | Re-run `tools/verify_examples.py` + Chapter 12 build after the manuscript is frozen; record date and environment. | OPEN |
| D-05 | Recommended IDE (optional mention) | Technical environment | O | No | Not required; if named, Qt Creator and VS Code both support CMake projects. | OPEN |
| D-06 | Verification of the C++ plugin skeleton (EX-12-03…05) and of the QGIS-from-source build | These are the only unverified examples on Linux | M for a "verified" claim; otherwise O | Yes (time-consuming: full QGIS build) | Build QGIS from source once in a container and compile the plugin inside `src/plugins/`. Otherwise keep the explicit "not verified" label. | OPEN |
| D-07 | First-edition findings to fix in the new edition (see `technical-verification.md` §5) | Accuracy | M | Found automatically | Approve the corrections listed there; they will be applied when the chapters are migrated, not in the existing book. | OPEN |
| D-08 | Is reproducible PDF build on Linux required? | The existing `build.mjs` hard-codes the Windows Chrome path and Windows fonts | O | — | Yes — recommended, so the build does not depend on one machine. | OPEN |
| D-10 | Two URLs could not be checked automatically: `download.geofabrik.de` (connection failed) and `iso.org/standard/68564.html` (HTTP 403 to automated requests) | Bibliography accuracy | O | No (blocked for automated access) | Open both in a browser once and confirm. | OPEN |

## E. Publishing information

| ID | Description | Why needed | M/O | Auto? | Suggested answer / recommendation | Status |
|---|---|---|---|---|---|---|
| E-01 | ISBN-10 / ISBN-13 (separate ISBNs for print and PDF, per language) | Copyright page, back-cover barcode | M for print / retail — **BLOCKS PUBLICATION** | No | In Georgia ISBNs are issued by the national ISBN agency (assumed to be at the National Parliamentary Library of Georgia — **please verify**). Each format and language normally needs its own ISBN. | OPEN |
| E-02 | Publisher (self-publication, university press, commercial publisher) | Title page, copyright, license choice | M — **BLOCKS PUBLICATION** | No | — | OPEN |
| E-03 | Place of publication | Title page, copyright | M | No | First-edition cover shows „თბილისი“ (Tbilisi). Confirm. | PARTIAL |
| E-04 | Print provider; paper, binding, color/BW; provider's margin, bleed and PDF requirements | Final print specifications, spine width | M for print | No | Choose provider first; then fill `publishing/print-specifications.md` §3. | OPEN |
| E-05 | Cover design (front, spine, back) and approval | Print and digital editions | M for print | No | The first edition has two generated cover styles (`technical`, `academic` in `build.mjs`); either can be adapted. | OPEN |
| E-06 | Approval of back-cover text (KA + EN) | Cover | M | No | Review `manuscript/*/back-cover.md`. | OPEN |
| E-07 | Final publication URL of the companion website | Website section, QR code, copyright page | M — **BLOCKS PUBLICATION** | No | Current URL works: https://gis-edu-georgia.github.io/cpp-qgis-course/ (GitHub Pages enabled). A custom domain is optional; if the GitHub URL is kept, confirm it and the QR code can be generated immediately. | OPEN |

---

## Priority order (what to answer first)

1. **A-01, A-02** title/subtitle · **A-03** name · **D-01** QGIS version — these change text throughout the book.
2. **A-06** license · **E-02** publisher · **B-07** contact.
3. **C-04** chapter list · **C-07** build pipeline · **C-09** preface approval.
4. Everything else.

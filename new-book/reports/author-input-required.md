# Author Input Required

Last updated: 2026-11-28 (second update: author decisions DEC-01…DEC-07 applied — see `decisions.md`). Every placeholder in the manuscript points to one of these IDs.
Nothing listed here has been invented in the manuscript. Items marked **BLOCKS PUBLICATION** must be answered
before the book can be published; everything else can wait.

**New in this update:** compatibility questions **D-11 … D-16** (section D). They are the questions the author asked to be notified about. All six are now answered: D-12 (QGIS 4.4 environment) and D-16 (C++20) on 2026-11-28/29, and D-11, D-13, D-14, D-15 on 2026-11-29 (all four recommendations accepted, DEC-10 … DEC-13).

Columns: **M/O** = Mandatory / Optional · **Auto?** = can it be discovered automatically · **Status**: OPEN / PARTIAL (a value was found in the repository and needs confirmation) / ANSWERED.

---

## A. Required author decisions

| ID | Description | Why needed | M/O | Auto? | Suggested answer / recommendation | Status |
|---|---|---|---|---|---|---|
| A-01 | Final book title (KA + EN) | Title page, cover, metadata, ISBN registration | M — **BLOCKS PUBLICATION** | No | **Answered (DEC-01):** KA *QGIS-ის გაფართოებული შესაძლებლობები C++-ით* · EN *Extending QGIS with C++*. It is a working title; confirm it as final before ISBN registration. | ANSWERED (working title) |
| A-02 | Final subtitle | As A-01 | O (a book can be published without a subtitle) | No | The author has **not chosen a subtitle**; none is invented. The earlier proposal is withdrawn. The title pages omit the subtitle line while it is unset. A subtitle is optional for publication. | OPEN — not chosen |
| A-03 | Author name as printed (KA and EN transliteration) | Title page, copyright, preface signature, about-the-author | M — **BLOCKS PUBLICATION** | Partly | **Answered (DEC-02):** KA „გიორგი კაპანაძე“ · EN "Giorgi Kapanadze". Academic titles: none printed unless the author adds them. | ANSWERED |
| A-04 | Year of publication | Copyright line, title page | M — **BLOCKS PUBLICATION** | No | **Planned: 2027 (DEC-07)**. It is a plan, not a guaranteed date. The copyright line stays a placeholder until the final year is known. | PARTIAL — planned 2027 |
| A-05 | Copyright owner | Copyright page | M — **BLOCKS PUBLICATION** | No | Usually the author; may be an institution or publisher depending on contract. | OPEN |
| A-06 | License of (a) the text and (b) the code examples | Copyright page; governs reuse by students and others. **The GitHub repository currently has no LICENSE file** (checked via GitHub API), so legally no reuse is granted today. | M — **BLOCKS PUBLICATION** | No **The author has not decided (instruction of 2026-11-28).** No license text is printed. The text and the code may get different licenses. For reference only, common choices for open textbooks: text **CC BY-SA 4.0** or **CC BY-NC-SA 4.0** (if commercial reuse should be restricted); code **MIT** or **GPL-2.0-or-later** (GPL matches QGIS, which matters if readers copy the plugin code into QGIS). The data stay ODbL 1.0 (already documented). Decision depends on whether a commercial publisher is involved (E-02). | OPEN |
| A-07 | Print trim size approval | Layout, cost, spine | M for print | No | **Working proposal: 8 × 10 in (DEC-06).** Final only after the printer's specifications are confirmed (E-04). No print-ready files before that. | PARTIAL — working proposal |
| A-08 | Edition designation | Title page, copyright, colophon | M — **BLOCKS PUBLICATION** | No | **Answered (DEC-03):** First Edition / პირველი გამოცემა. | ANSWERED |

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
| D-01 | Officially supported QGIS version (and therefore Qt version) | Technical environment page; all API signatures | M — **BLOCKS PUBLICATION** | No (it is a policy decision) | **Answered (DEC-04):** both **QGIS 3.44 LTR (Qt 5)** and **QGIS 4.0 (Qt 6)**, under the mandatory policy in `publishing/compatibility-policy.md`. Follow-up questions: D-11 … D-15. | ANSWERED |
| D-02 | Supported operating systems (Windows/MSVC/OSGeo4W, macOS) | Technical environment; Windows instructions exist but are unverified | M | Partly | Linux verified. Decide whether Windows is officially supported; if yes, a verification run on Windows with OSGeo4W is required. macOS: recommend "not covered". | OPEN |
| D-03 | QGIS 4 / Qt 6 build of the Chapter 12 project | The book promises it works by replacing Qt5 → Qt6 | O (M if D-01 = QGIS 4) | Yes, once a QGIS 4 dev environment is available | Superseded by DEC-04 and D-12: the QGIS 4 build is now **mandatory**, not optional. | MERGED INTO D-12 |
| D-04 | Final verification run on the final manuscript | AI statement §4 and code index must reflect the final text | M — **BLOCKS PUBLICATION** | Yes | Re-run `tools/verify_examples.py` + Chapter 12 build after the manuscript is frozen; record date and environment. | OPEN |
| D-05 | Recommended IDE (optional mention) | Technical environment | O | No | Not required; if named, Qt Creator and VS Code both support CMake projects. | OPEN |
| D-06 | Verification of the C++ plugin skeleton (EX-12-03…05) and of the QGIS-from-source build | These are the only unverified examples on Linux | M for a "verified" claim; otherwise O | Yes (time-consuming: full QGIS build) | Build QGIS from source once in a container and compile the plugin inside `src/plugins/`. Otherwise keep the explicit "not verified" label. | OPEN |
| D-07 | First-edition findings to fix in the new edition (see `technical-verification.md` §5) | Accuracy | M | Found automatically | Approve the corrections listed there; they will be applied when the chapters are migrated, not in the existing book. | OPEN |
| D-08 | Is reproducible PDF build on Linux required? | The existing `build.mjs` hard-codes the Windows Chrome path and Windows fonts | O | — | Yes — recommended, so the build does not depend on one machine. | OPEN |
| D-11 | **What does "QGIS 4.0" mean?** Exactly version 4.0, or the QGIS 4 series (4.x)? | On 2026-11-28 the newest QGIS release is **4.4.0** and the LTR is **3.44.16** (qgis.org roadmap). QGIS 4.4.0 is also the version installed on this computer (Flatpak). A reader who buys the book in 2027 will most likely install a newer 4.x, not 4.0. The answer decides which version is printed and which version the examples are tested on. | M — **BLOCKS PUBLICATION** | No | **Answered 2026-11-29 (DEC-10): the recommendation was accepted.** Recommendation was: write "QGIS 4.x" and verify on the 4.x release that is current when the manuscript is frozen (4.4 today). **Reason:** 4.0 is no longer the current release, and testing only 4.0 would not reflect what readers install. Also check before printing whether 3.44 is still the LTR, because the LTR changes over time. | ANSWERED |
| D-12 | **Build environment for QGIS 4 / Qt 6.** Nothing can be compiled for QGIS 4 on this computer. The Flatpak QGIS 4.4 contains no C++ headers, and the Qt 6 development packages and the Flatpak SDK are not installed. | Without it, no QGIS/Qt example can become VERIFIED for both targets. Every such example stays PARTIALLY VERIFIED. | M — **BLOCKS PUBLICATION** (for two-version claims) | Yes, after setup | **Recommendation:** a **Docker container** with QGIS 4.x development packages. Docker 29.10 is installed. **Answered:** the author approved the Docker environment (2026-11-28). Built from `tools/qgis4-dev/Dockerfile`: official image `qgis/qgis:4.4.0` plus `libqgis-dev 1:4.4.0+44resolute`, Qt 6.10.2 dev, GCC 15.2.0, CMake 4.2.3. Results: `technical-verification.md` §6.4. | ANSWERED |
| D-13 | **CMake template for two versions** (Ch. 12, EX-12-02). Today the file hard-codes `Qt5`. | The same project must build against QGIS 3.44 (Qt 5) and QGIS 4 (Qt 6). | M | No | **Answered 2026-11-29 (DEC-11): the recommendation was accepted.** Recommendation was: **one** `CMakeLists.txt` with a single switch, e.g. `-DQT_MAJOR=5` or `6` (default 5 for the LTR). **Tested:** such a file built and ran correctly on both QGIS 3.44 and 4.4 (with C++20, see D-16). **Reason:** one file to maintain, and the text explains one line instead of two whole files. Automatic detection is not recommended, because a computer that has both Qt 5 and Qt 6 can pick the wrong one silently. Alternative: two separate files. | ANSWERED |
| D-14 | **How to test for NULL attribute values** (Ch. 10, QGIS attribute code). In Qt 6, `QVariant::isNull()` returns false for some empty typed values that were "null" in Qt 5. QGIS offers `QgsVariantUtils::isNull()` (since QGIS 3.28), which behaves the same on both. | The current Chapter 10 example (an empty `QVariant()`) is expected to give the same result on both. But readers who apply `isNull()` to real QGIS attributes may get different results on QGIS 4. | M | No | **Answered 2026-11-29 (DEC-12): the recommendation was accepted.** Recommendation was: keep the pure-Qt example and add a short box: "with QGIS data, use `QgsVariantUtils::isNull()`; it works the same on 3.44 and 4". **Reason:** one shared code path, no version split. Evidence: the comment in `/usr/include/qgis/qgsvariantutils.h` (3.44.16); the function is exported by QGIS 4.4.0's `libqgis_core`. | ANSWERED |
| D-15 | **How to build the plugin skeleton** (Ch. 12, EX-12-03…05). Today it is written to be built *inside* the QGIS source tree. | An in-tree build needs a full QGIS source build for **each** target version (hours of work, many GB). An out-of-tree build against the installed QGIS development packages would be much simpler. For 3.44, `qgisplugin.h`, `qgisinterface.h` and `libqgis_gui.so` are installed here. | M (structure of Ch. 12) | No | **Answered 2026-11-29 (DEC-13): the recommendation was accepted.** Recommendation was: change the skeleton to an **out-of-tree** plugin that builds against installed QGIS (3.44 now, 4.x once D-12 exists), and keep the in-tree build only as a short overview. **Reason:** readers can actually build it, and it can be verified on both versions. This changes Chapter 12's structure, so it is your decision. | ANSWERED |
| D-16 | **Which C++ standard does the book use? (new, important)** The book says C++17. But **QGIS 4.4's own header files do not compile with C++17**: they use a C++20 feature (`qgsselectivemaskingsource.h`). The Chapter 12 program built and gave the correct result on QGIS 4.4 only after switching to C++20. | Every QGIS 4 build instruction and CMake file depends on it, and so does the "C++17" statement in Chapter 01 and the front matter. | M — **BLOCKS PUBLICATION** | No | **Recommendation:** compile **everything with C++20** on both versions, and keep teaching the language at the C++17 level unless you want to add C++20 topics. **Reason:** tested: the Chapter 12 program builds without warnings with C++20 on QGIS 3.44 too, and all 19 examples of Chapters 02–09 pass with C++20. So one setting works everywhere and no version-specific code is needed. Alternative: C++17 for 3.44 and C++20 for 4. That works too, but means two settings to explain and maintain. **Answered 2026-11-29 (DEC-09): C++20 for all code.** | ANSWERED |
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

1. **D-04** final verification run once the manuscript is frozen (answered 2026-11-29: D-11, D-13, D-14, D-15, D-16).
   Answered in this update: A-01 (working title), A-03, A-08, D-01; partly A-04 (planned 2027), A-07 (8 × 10 in proposal).
2. **A-06** license · **E-02** publisher · **B-07** contact.
3. **C-04** chapter list · **C-07** build pipeline · **C-09** preface approval.
4. Everything else.

---
lang: en
part: front-matter
status: DRAFT
note: "{{meta.*}} values are substituted from publishing/metadata.yml; [AUTHOR INPUT …] items must be supplied by the author."
---

<!-- ============================================================ -->
<!-- 1. Half-title page                                           -->
<!-- ============================================================ -->

# {{meta.short_title.en}} {#half-title .unnumbered .page-half-title}

<!-- Short title only. No visible page number. -->

<!-- ============================================================ -->
<!-- 2. Full title page                                           -->
<!-- ============================================================ -->

# {{meta.title.en}} {#title-page .unnumbered .page-title}

## {{meta.subtitle.en}}

[AUTHOR INPUT: author name as it should be printed — A-03]

[AUTHOR INPUT: edition — A-08]

[AUTHOR INPUT: publisher — E-02]

[AUTHOR INPUT: place — E-03] · [AUTHOR INPUT: year of publication — A-04]

<!-- The working title and subtitle await the author's approval (A-01, A-02). -->

<!-- ============================================================ -->
<!-- 3. Copyright and publication information                     -->
<!-- ============================================================ -->

# Copyright and Publication Information {#copyright .unnumbered .page-copyright}

**{{meta.title.en}}: {{meta.subtitle.en}}**

© [AUTHOR INPUT: year of publication — A-04] [AUTHOR INPUT: copyright owner — A-05]. All rights reserved, except for uses permitted by the license stated below.

| | |
|---|---|
| Edition | [AUTHOR INPUT: edition — A-08] |
| Publisher | [AUTHOR INPUT: publisher — E-02] |
| Place of publication | [AUTHOR INPUT: place — E-03] |
| ISBN-10 | [AUTHOR INPUT: ISBN-10 — E-01] |
| ISBN-13 | [AUTHOR INPUT: ISBN-13 — E-01] |
| License of the text | [AUTHOR INPUT: license — A-06] |
| License of the code examples | [AUTHOR INPUT: license — A-06] |
| Contact | [AUTHOR INPUT: contact address — B-07] |
| Companion website | {{meta.website.final_url}} |

**Data.** The practical examples use an extract of OpenStreetMap data (file `data/imereti_sample.gpkg`). © OpenStreetMap contributors. The data are distributed under the Open Database License (ODbL) 1.0, independently of the license of the book's text and code. See https://www.openstreetmap.org/copyright.

**Trademarks.** QGIS, Qt, C++ and other names appearing in this book may be trademarks of their respective owners. They are used solely to identify the corresponding software. This book is not an official publication of the QGIS project, OSGeo or The Qt Company, nor is it endorsed by them.

**Disclaimer.** Care has been taken to ensure the accuracy of this material; however, software versions, APIs and working environments change over time. The author and the publisher accept no liability for damage arising from the use of the code or instructions in this book. The verification status of each code example is given in the Code Example Index.

**Note on licensing.** Information in this book about the GNU GPL does not constitute legal advice.

<!-- ============================================================ -->
<!-- 4. AI transparency statement                                 -->
<!-- ============================================================ -->

# AI-Assisted Development and Editorial Transparency {#ai-transparency .unnumbered}

This book was prepared with the assistance of **Claude Code**, an AI software assistant developed by Anthropic. This section informs the reader which work the assistant performed, which decisions the author made, and how the technical content was checked. AI involvement is not concealed: it is also recorded in the project's Git history, where every relevant change carries a `Co-Authored-By: Claude` entry.

## 1. Human conception and direction

The idea, purpose and target audience of the book belong to the author. The idea arose from university teaching practice (see the Preface). The author defined the direction of the course — from PyQGIS to the C++ core of QGIS —, the list of topics, the technical depth, and the requirements the book must meet. Every stage of the work was started at the author's instruction.

## 2. AI-assisted work

According to the project's Git history and the working records of this edition, the following was carried out with the assistance of Claude Code:

- **Structure and curriculum planning:** planning the chapters and grouping them into parts, within the topics defined by the author;
- **Drafting and editing:** preparing first drafts of chapters, revising them for first-time readers (definitions of terms, line-by-line explanations, comparisons with Python), and drafting introductory and concluding sections;
- **Technical research assistance:** comparing API signatures with `api.qgis.org`, studying the structure of an existing plugin in the QGIS source code (`src/plugins/topology`), and correcting technical notes (area calculation with respect to the CRS and `QgsDistanceArea`, ownership and type-conversion issues, version notes);
- **Code example preparation:** writing the C++ examples, creating the runnable Chapter 12 project (`examples/ch12-district-area`), and fixing a crash caused by the order of object destruction;
- **Sample data:** preparing the OpenStreetMap extract for Imereti (`data/imereti_sample.gpkg`) and documenting its license;
- **Automated checking tools:** the scripts `tools/verify_examples.py` (compiles the examples and compares their output) and `tools/extract_examples.py`;
- **Documentation organization:** the repository structure, these technical reports, and the list of open questions for the author;
- **Website development:** online slides, table of contents, presenter view and theme switch;
- **PDF and print layout development:** the build script `build.mjs`, page styles and cover variants;
- **Translation assistance:** preparing the English version of this edition from the Georgian text.

## 3. The author's editorial decisions

Every text prepared by the assistant is treated as a proposal. The author decides which version enters the book and what is changed or removed. Subject to the author's decision are: the title and subtitle, the selection and order of chapters, terminology, technical depth, the Preface, and all personal and publication data. Anything the author has not yet approved is recorded in a separate list and marked in this edition with a placeholder.

## 4. Technical verification

Verification was performed by actual execution, not by assumption. [AUTHOR INPUT: date and environment of the final verification of the final manuscript — D-04]

- On 28 November 2026, on Linux Mint 22.3 (GCC 13.3.0, C++17, CMake 3.28.3, QGIS 3.44.16, Qt 5.15.13), the 19 self-contained examples of Chapters 02–09 were compiled and run; the output of all 19 matched the output printed in the book.
- In the same environment, the Chapter 12 project was built and run; its output (`Features: 12`, `Planar sum: 0.696446`, `Ellipsoidal sum: 6391.6 km2`) matched the book.
- The examples of Chapter 01, the multi-file example of Chapter 03 and the Qt examples of Chapter 10 were also checked.
- **Not verified:** the C++ plugin skeleton of Chapter 12 (building it requires a complete QGIS source tree), and any example on Windows/MSVC, macOS or QGIS 4 / Qt 6.

The status of each example is given in the Code Example Index. The book does not claim that every example has been tested in every environment.

## 5. Final responsibility

An AI system is not an author and cannot take responsibility for published material. Full responsibility for the content of the book, its accuracy and the final published edition rests with the author, who reviews and approves the entire text before publication. If you find an error, see the section "Errata and Updates".

<!-- ============================================================ -->
<!-- 5. Preface → see preface.md                                  -->
<!-- ============================================================ -->

<!-- include: preface.md -->

<!-- ============================================================ -->
<!-- 6. Acknowledgements                                          -->
<!-- ============================================================ -->

# Acknowledgements {#acknowledgements .unnumbered}

<!-- To be completed by the author. No names, organizations or contributions have been invented. — B-06 -->

[AUTHOR INPUT: general thanks — e.g. to the students whose questions led to the idea of this book — B-06]

[AUTHOR INPUT: colleagues and reviewers: name, position/organization, specific contribution — B-06]

[AUTHOR INPUT: educational institution(s), if the author wishes to name them — B-06]

This book builds on many years of community work in the QGIS open-source project, on the Qt documentation, and on data collected by OpenStreetMap volunteers.

<!-- ============================================================ -->
<!-- 7. How to use this book                                      -->
<!-- ============================================================ -->

# How to Use This Book {#how-to-use .unnumbered}

## Organization of the book

The book is sequential: each chapter builds on concepts introduced in earlier chapters. In the first edition the chapters were grouped into three parts; the final composition of the new edition is subject to the author's approval. [AUTHOR INPUT: chapter list of the new edition — C-04]

| Part | Chapters | Content |
|---|---|---|
| I. Foundations | 01–03 | Overview of programming with QGIS, types and variables, functions and namespaces |
| II. Memory and Objects | 04–08 | Pointers, references and `const`, classes, inheritance and polymorphism, memory management |
| III. Libraries and Practice | 09–12 | The STL, Qt essentials, reading the QGIS C++ API documentation, capstone project |

C++ concepts (Parts I–II) are always presented through a task related to QGIS: coordinates, layers, geographic features, areas. Part III moves on to real libraries and ends with a program that uses the `qgis_core` library.

## Chapter structure

Every chapter follows the same pattern:

1. **Title and list of topics**, with the English equivalent in the Georgian edition;
2. **Main text** — explanation of the concept, often with an analogy;
3. **Code examples** and their output;
4. **Line-by-line tables** — an explanation of each line of new code;
5. **Comparison with Python** (optional) — for readers who know PyQGIS;
6. **Exercises** and a **summary** at the end of the chapter.

## Code examples

- A complete example is labelled with a file name (e.g. `main.cpp`) so that it can be saved as a separate file and compiled.
- The expected program output appears in a separate block headed "Output". This output was obtained by actually running the program.
- Output containing a memory address (e.g. `0x7ffd…`) differs on every run; this is not an error.
- The example sources, data and the automated checking script are in the companion repository.
- The chapter, file, dependencies and verification status of each example are listed in the Code Example Index at the end of the book.

## Exercises

Exercises are placed at the end of each chapter. They require modifying existing code or writing a small new program. Where possible, the expected result is given so that readers can check their own answers. Typing the code by hand, rather than copying and pasting it, is recommended.

## Diagrams and tables

Tables serve two purposes: comparing concepts (e.g. `dynamic_cast` and `qobject_cast`) and describing typical errors ("error — cause — what to do"). Diagrams show the architecture of QGIS, class hierarchies and the layout of objects in memory. Class hierarchies are simplified; the exact hierarchy should always be checked on the relevant `api.qgis.org` page (Inheritance diagram). [AUTHOR INPUT: list of diagrams planned for the new edition — C-05]

## Technical notes and warnings

The text uses the following boxes:

| Box | Purpose |
|---|---|
| **Note** | Additional technical information that refines the main explanation |
| **Remember** | A short rule frequently applied in practice |
| **Warning** | A situation that may cause a crash, wrong results, data loss or a legal problem |
| **Analogy** | Explanation of a concept through an everyday example |
| **Exercise** / **Summary** | Concluding part of a chapter |

## References

Sources named in the text — the QGIS C++ API documentation, the QGIS source code, the official Qt and C++ references — are collected in the Bibliography with links and access dates. For API signatures, the documentation version against which they were checked is stated.

## Online companion materials

The book is accompanied by a website and a Git repository:

- Website: {{meta.website.final_url}} (current address: https://gis-edu-georgia.github.io/cpp-qgis-course/)
- Repository: https://github.com/GIS-Edu-Georgia/cpp-qgis-course

The repository contains the example code, sample data, the checking script and the online slides. The errata list and updates are published on the website (see "Errata and Updates").

<!-- ============================================================ -->
<!-- 8. Prerequisites                                             -->
<!-- ============================================================ -->

# Prerequisites {#prerequisites .unnumbered}

The book starts from elementary programming concepts, so little prior knowledge is required. The lists below distinguish **required** from **recommended** knowledge.

## Required

| Area | What is meant |
|---|---|
| Basic computer literacy | Managing files and folders, installing software, working with a text editor, typing commands in a terminal (all commands are given verbatim in the book) |
| Introductory GIS concepts | What a layer, a geographic feature, an attribute, a coordinate and a coordinate reference system (CRS) are |
| Basic use of QGIS | Opening a layer in QGIS, viewing the attribute table, identifying a layer's CRS |

## Recommended

| Area | Why it helps | If you do not have it |
|---|---|---|
| Basic programming concepts (variable, condition, loop, function) in any language | Chapters 02–03 will go faster | The concepts are explained in the book; plan more time for the exercises |
| Python and PyQGIS | The Python comparisons become more informative; PyQGIS class names are the same in C++ | The comparisons can be skipped — they are optional |
| Introductory C++ | Chapters 02–09 serve as revision and attention shifts to QGIS specifics | Not needed: C++ is explained from the beginning |
| Reading technical English | The official QGIS and Qt documentation is in English (Chapter 11) | Chapter 11 explains the structure of a documentation page step by step |
| Linux terminal | The Chapter 12 project was verified on Linux | Windows instructions are included in the book but have not been verified for this edition |

## What the book does not require

The book does not require prior knowledge of C++, a university degree in computer science, or experience in building QGIS from source.

<!-- ============================================================ -->
<!-- 9. Technical environment and compatibility                   -->
<!-- ============================================================ -->

# Technical Environment and Compatibility {#technical-environment .unnumbered}

The QGIS C++ API changes from version to version, so whether the book's code applies depends on the specific environment. The following are given separately: the **official target version** (the author's decision), the **documentation baseline** against which API signatures were checked, and the **environment in which the examples were actually verified**.

## Official target version

| Component | Version |
|---|---|
| QGIS | [TO VERIFY: officially selected version — D-01] |
| Qt | [TO VERIFY: depends on the selected QGIS version (QGIS 3.x — Qt 5; QGIS 4 — Qt 6) — D-01] |
| C++ standard | C++17 |

## Documentation baseline

API signatures were checked against the **4.3.0-Master** (Qt 6) documentation on `api.qgis.org`. Some signatures may differ in QGIS 3.x; in that case, select the appropriate version on the documentation page.

## Verified environment

The environment below was taken from automatically generated records (CMake cache, `qgsconfig.h`, package manager), not from assumptions:

| Component | Version / value |
|---|---|
| Operating system | Linux Mint 22.3 (Zena), x86_64 |
| QGIS | 3.44.16 (Solothurn), system packages (`libqgis-dev`) |
| Qt | 5.15.13 |
| C++ standard | C++17 (`-std=c++17`, CMake `CMAKE_CXX_STANDARD 17`) |
| Compiler | GCC (g++) 13.3.0 |
| CMake | 3.28.3 (generator: Unix Makefiles) |
| Date of verification | 2026-11-28 |

## Dependencies

| Chapters | Required components |
|---|---|
| 01–09 | Only a compiler supporting C++17 (GCC, Clang or MSVC) |
| 10 | Qt Core module (QGIS not required) |
| 11 | A web browser for `api.qgis.org` |
| 12, stage 1 | CMake ≥ 3.16, QGIS development packages (`qgis_core`), Qt Core, Gui, Xml and Widgets modules |
| 12, stages 2–3 | The QGIS source code and its complete build dependencies (GDAL, GEOS, PROJ and others; see QGIS `INSTALL.md`), Ninja (recommended) |

On Ubuntu/Debian/Linux Mint, the stage-1 dependencies are installed with:

```bash
sudo apt install build-essential cmake libqgis-dev qtbase5-dev
```

## Operating systems and development environment

| Platform | Status |
|---|---|
| Linux (Ubuntu / Debian / Linux Mint), GCC | **Verified** (see above) |
| Windows, MSVC (`cl.exe`) / OSGeo4W | Instructions included in the book; **not verified** for this edition — D-02 |
| macOS | **Not verified**; support is for the author to decide — D-02 |
| QGIS 4 / Qt 6 | Replacing `Qt5` with `Qt6` in CMake is described; build **not verified** — D-03 |
| QGIS installed via Flatpak | **Not usable** for C++ builds (headers and libraries are sandboxed); system packages must be installed in addition |

Any text editor and a terminal are sufficient as a development environment. [AUTHOR INPUT: recommended IDE, if the author wishes to name one — D-05]

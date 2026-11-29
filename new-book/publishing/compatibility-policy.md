# QGIS 3.44 LTR / QGIS 4 Compatibility Policy

Status: **MANDATORY.** This policy was set by the author on 2026-11-28 (decision DEC-04 in `reports/decisions.md`).
It applies to every C++ example, script, plugin skeleton, reusable template, CMake file, build instruction,
IDE instruction and Qt/QGIS API example in the new edition, in both languages.

## 1. Targets

| Target | Qt generation | C++ standard | Reference API documentation |
|---|---|---|---|
| QGIS 3.44 LTR | Qt 5 | **C++20** (DEC-09) | https://api.qgis.org/api/3.44/ |
| QGIS 4.x series (DEC-10; verified on the current 4.x release, today 4.4.0) | Qt 6 | **C++20** (DEC-09; required by the QGIS 4.4 headers) | https://api.qgis.org/api/ (current 4.x) |

Release facts on 2026-11-28 (qgis.org roadmap): current LTR **3.44.16**, latest release **4.4.0**.

The author named "QGIS 4.0" in DEC-04; DEC-10 (2026-11-29) states that this means the 4.x series. Before printing,
check again which release is the LTR and which 4.x release is current.

Code written for Qt 5 is **not assumed** to work unchanged with Qt 6, and the reverse.

## 2. Required record for every code item

Each entry in `manuscript/shared/code-examples.md` (and each new template) records:

1. Target QGIS version(s).
2. Qt major version(s).
3. C++ standard.
4. Compiler and build environment requirements (CMake minimum, packages).
5. Known differences between the targets: API, includes, CMake, Qt, build system.
6. Whether one shared implementation is used or separate variants exist, and why.
7. Verification status per target (labels in §4).

## 3. One implementation or two

- **Prefer one implementation** when it genuinely compiles and behaves the same on both targets. The
  manuscript then says so in one sentence, and the claim is backed by a build on both targets (or the
  example is labeled PARTIALLY VERIFIED until it is).
- **Use separate variants** only where an API, include, CMake or behavior difference requires it. Keep the
  difference as small as possible (e.g. one CMake option instead of two complete files), and explain it
  briefly in the text.
- **VERSION-SPECIFIC** code is allowed only when it deliberately demonstrates one version; the text must say so.
- Whether a particular template gets separate variants is an **author decision**: the question is added to
  `reports/author-input-required.md` (section D) with a recommendation, and the author is notified.

## 4. Verification labels

| Label | Meaning |
|---|---|
| **VERIFIED** | Compiled (and, where it produces output, run and compared with the book) in every environment the item claims to support. |
| **PARTIALLY VERIFIED** | Some parts tested, or tested on only one of the two targets. The record says which. |
| **NOT VERIFIED** | Not tested in the intended environment. The record says what remains. |
| **VERSION-SPECIFIC** | Intentionally applies to one QGIS/Qt version only. Combined with one of the labels above for that version. |

Examples that use **no Qt or QGIS code** (Chapters 01–09: standard C++ only, compiled as C++20) do not depend on the QGIS/Qt
version. They are labeled by their C++ verification alone and marked "version-independent".

For every verification run, record: QGIS version, Qt version, compiler and version, CMake version, operating
system, and date (`reports/technical-verification.md`).

## 5. Known Qt 5 → Qt 6 / QGIS 3 → 4 points relevant to this book

Found while reviewing the existing manuscript on 2026-11-28. Items marked with a D-number need an author decision.

| Area | Point | Where | Evidence |
|---|---|---|---|
| C++ standard | QGIS 4.4 headers fail with `-std=c++17` (`qgsselectivemaskingsource.h`: defaulted `operator==`/`operator!=`, C++20). C++20 works on both 3.44 and 4.4 | All code | Builds of 2026-11-28/29 (`reports/technical-verification.md` §6.4–6.5). **Decided: C++20 for all code (DEC-09)** |
| CMake | `find_package(Qt5 …)` and `Qt5::` targets must become `Qt6` for QGIS 4 | Ch. 12 `CMakeLists.txt` | Existing file hard-codes Qt5. A one-file candidate with a `QT_MAJOR` switch built on both targets. **Decided: one file, `-DQT_MAJOR=5|6`, default 5 (DEC-11).** Applied in Ch. 12 (KA), verified on both targets 2026-11-29 |
| `QVariant` NULL | `QVariant::isNull()` behaves differently in Qt 6 for some typed values. QGIS provides `QgsVariantUtils::isNull()` (since QGIS 3.28) | Ch. 10, attribute handling | `/usr/include/qgis/qgsvariantutils.h` (3.44.16) comment; symbol exported by `libqgis_core.so.4.4.0`. **Decided: keep the Qt example, add a box recommending `QgsVariantUtils::isNull()` for QGIS data (DEC-12).** Applied in Ch. 10 (KA) with `nullcheck.cpp`; difference confirmed: Qt 6.10.2 `QVariant(QDateTime()).isNull()` = false |
| `QAction` | Qt Widgets module in Qt 5, Qt Gui module in Qt 6 | Ch. 12 plugin | Recorded in `manuscript/shared/api-index.md` |
| Plugin build | The plugin skeleton is written for an in-tree build. An out-of-tree build against the installed headers looks possible for 3.44 (`qgisplugin.h`, `qgisinterface.h`, `libqgis_gui.so` are installed) | Ch. 12 stage 2 | **Decided: out-of-tree plugin; in-tree build only as an overview (DEC-13).** Applied in Ch. 12 (KA); built and loaded in QGIS 3.44.16 and 4.4.0 |
| Prefix path | `QgsApplication::setPrefixPath("/usr", …)` depends on how QGIS is installed (e.g. `/app` inside Flatpak) | Ch. 12 stage 1 | Installation-specific, not version-specific |
| Container behavior | `QList` storage changed in Qt 6 | Ch. 10 (already discussed in the text) | Existing manuscript |

## 6. Process when a decision is needed

1. Do not make an irreversible choice silently.
2. Add a short question with a recommendation and reason to `reports/author-input-required.md`.
3. Tell the author in the next response, in plain language.
4. Continue with work that does not depend on the decision.

## 7. Verification environments

| Target | Environment |
|---|---|
| QGIS 3.44 / Qt 5 | Host: Linux Mint 22.3, system packages `libqgis-dev` 3.44.16, Qt 5.15.13, GCC 13.3.0, CMake 3.28.3 |
| QGIS 4.x / Qt 6 (today 4.4.0) | Docker image built from `tools/qgis4-dev/Dockerfile` (base `qgis/qgis:4.4.0`): Ubuntu 26.04.1, QGIS 4.4.0, Qt 6.10.2, GCC 15.2.0, CMake 4.2.3 |

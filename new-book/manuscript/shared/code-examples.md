<!--
Shared, language-neutral data. Included by manuscript/ka/back-matter.md and manuscript/en/back-matter.md.
Source: every labelled code block (```cpp <file> / ```cmake <file>) in ../../../content/*.md (first edition).
Unlabelled fragments (snippets without a file name, e.g. the Python/C++ comparisons) are not indexed.
Verification run: 2026-11-28, Linux Mint 22.3, GCC 13.3.0 (-std=c++17), CMake 3.28.3, QGIS 3.44.16, Qt 5.15.13.
Status labels revised 2026-11-28 for the two-target policy (QGIS 3.44 LTR + QGIS 4.0), then updated after builds against QGIS 4.4.0 / Qt 6.10.2 the same day.
Details and commands: ../../reports/technical-verification.md.
IDs are stable: EX-<chapter>-<nn>. Titles are given in English; the Georgian edition shows the section heading of the source chapter.

Status legend (compatibility policy: ../../publishing/compatibility-policy.md §4)
  VERIFIED            compiled (and run, where it prints output) in every environment the entry claims
  PARTIALLY VERIFIED  only some parts, or only one of the two targets (QGIS 3.44 / Qt 5, QGIS 4 / Qt 6), were tested
  NOT VERIFIED        not tested in the intended environment
  VERSION-SPECIFIC    intentionally applies to one QGIS/Qt version only (combined with one of the labels above)
  Notes kept from the first check: "no ref" = the book prints no output to compare with;
  "addr" = output identical except a memory address; "demo" = intentionally erroneous code, compiled to confirm the warning.

Target column: "Std. C++ only" = standard library only, no Qt or QGIS code, independent of the QGIS/Qt version.
Compile standard for all code: C++20 (DEC-09, 2026-11-29). The C++17 results of 2026-11-28 are kept as history.
Columns "3.44 / Qt 5" and "4.x / Qt 6" give the result per target; "—" = not applicable.
QGIS 4 / Qt 6 builds: Docker image built from ../../tools/qgis4-dev/Dockerfile (Ubuntu 26.04.1, QGIS 4.4.0, Qt 6.10.2, GCC 15.2.0, CMake 4.2.3), 2026-11-28.
Important: QGIS 4.4 headers require C++20, which the book now uses for all code (DEC-09).
-->

| ID | Example / მაგალითი | Topic / თემა | Ch. | Source file | Dependencies | Target | 3.44 / Qt 5 | 4.x / Qt 6 | Status |
|---|---|---|---|---|---|---|---|---|---|
| EX-01-01 | Hello, Georgia — first program | Compilation, `main`, output | 01 | `main.cpp` | C++ compiler | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-02-01 | Coordinates and basic types | `int`, `double`, `bool`, output with `std::cout` | 02 | `coords.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-02-02 | Integer division | Integer vs. floating-point division | 02 | `division.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-02-03 | Floating-point precision | `0.1 + 0.2 == 0.3`, tolerance comparison | 02 | `precision.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-03-01 | Namespaces | `namespace`, `::` | 03 | `area.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-03-02 | Function overloading | Overload resolution | 03 | `overload.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-03-03 | Default arguments | Unit conversion with default factor | 03 | `units.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-03-04 | Distance between two points | Euclidean distance, planar coordinates | 03 | `distance.cpp` | C++ std. library (`<cmath>`) | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-03-05 | Several functions in one file | Parcel helper functions | 03 | `parcel_tools.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-03-06 | Header / source separation | `.h` + `.cpp`, `#pragma once`, multi-file build | 03 | `gis_utils.h`, `gis_utils.cpp`, `main.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) (no ref; prints `5`) |
| EX-04-01 | First pointer | `&`, `*`, addresses | 04 | `ptr.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) (addr) |
| EX-04-02 | Pointer to an object, `->` | `struct`, member access through pointer | 04 | `layer_ptr.cpp` | C++ std. library (model classes, no QGIS) | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-04-03 | `nullptr` check | "No layer selected" | 04 | `nullptr.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-04-04 | Dangling pointer | Returning the address of a local variable | 04 | `dangling.cpp` | — (fragment, no `main`) | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) (addr) |
| EX-05-01 | Reference as alias | `int &ref` | 05 | `alias.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-05-02 | Pass by value vs. by reference | Copy vs. original | 05 | `byref.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-05-03 | `const &` parameters | Perimeter without copying | 05 | `perimeter.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-06-01 | Parcel class | Class, constructor, `const` methods, `private` | 06 | `parcel.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-07-01 | Layer hierarchy | `virtual`, `override`, base-class pointer | 07 | `layers.cpp` | C++ std. library (model classes, no QGIS) | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-08-01 | `unique_ptr` | Single ownership, automatic deletion | 08 | `unique.cpp` | C++ std. library (`<memory>`) | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-08-02 | `shared_ptr` | Shared ownership, reference count | 08 | `shared.cpp` | C++ std. library (`<memory>`) | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-09-01 | `std::map` | Key → value lookup | 09 | `map.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-09-02 | STL algorithms | `sort`, `count_if`, `accumulate`, lambdas | 09 | `algo.cpp` | C++ std. library | Std. C++ only | — | — | VERIFIED — version-independent; C++20 on GCC 13.3.0 and 15.2.0 (also C++17 on 13.3.0) |
| EX-10-01 | `QVariant` | Typed access, NULL value | 10 | `variant.cpp` | Qt Core | Shared code (both targets) | Built and run, output = book (Qt 5.15.13, C++17 and C++20) | Built and run, output = book (Qt 6.10.2, GCC 15.2.0, C++17 and C++20) | VERIFIED — same code on both targets; NULL box with `QgsVariantUtils::isNull()` to be added (DEC-12) |
| EX-10-02 | Attribute row as `QList<QVariant>` | Model of `QgsAttributes`, NULL handling | 10 | `attrs.cpp` | Qt Core | Shared code (both targets) | Built and run, output = book (Qt 5.15.13, C++17 and C++20) | Built and run, output = book (Qt 6.10.2, GCC 15.2.0, C++17 and C++20) | VERIFIED — same code on both targets; NULL box with `QgsVariantUtils::isNull()` to be added (DEC-12) |
| EX-12-01 | District area — stand-alone `qgis_core` application | Layer loading, iteration, planar vs. ellipsoidal area, `QgsDistanceArea` | 12 | `main.cpp` (also `../examples/ch12-district-area/main.cpp`) | QGIS `qgis_core`, Qt Core/Gui/Xml/Widgets, `data/imereti_sample.gpkg` | Shared code (both targets) intended | Built and run, output = book (3.44.16, `QT_QPA_PLATFORM=offscreen`): `Features: 12`, `Planar sum: 0.696446 (CRS units^2)`, `Ellipsoidal sum: 6391.6 km2` | Built and run, output = book (QGIS 4.4.0, Qt 6.10.2, GCC 15.2.0) — **only with C++20**; with C++17 the QGIS 4.4 headers do not compile | VERIFIED — `main.cpp` unchanged on both targets; build setting differs only in the Qt major version (C++20 on both, DEC-09): `QT_MAJOR` switch, DEC-11 |
| EX-12-02 | CMake project for EX-12-01 | `find_package`, `find_path`, `find_library`, linking | 12 | `CMakeLists.txt` (also `../examples/ch12-district-area/CMakeLists.txt`) | CMake ≥ 3.16 | QGIS 3.44 / Qt 5 only (hard-coded `Qt5`) | Configured and built, CMake 3.28.3 | Printed file cannot build for QGIS 4 (hard-codes `Qt5` and C++17). A proposed shared variant (`QT_MAJOR` switch + C++20) built and ran on both targets in a scratch test | VERSION-SPECIFIC (Qt 5, C++17) + VERIFIED for 3.44; to be replaced by one two-target file with `-DQT_MAJOR=5|6` (default 5) and C++20 (DEC-11, DEC-09); not yet written into the manuscript |
| EX-12-03 | C++ plugin skeleton — header | `QgisPlugin`, `Q_OBJECT`, slots | 12 | `mytool.h` | QGIS source tree (`src/plugins/`), `qgis_gui`, Qt | Both targets intended (in-tree build) | Not built | Not built | NOT VERIFIED — to be rewritten as an out-of-tree plugin (DEC-13), C++20 (DEC-09); not yet written or built |
| EX-12-04 | C++ plugin skeleton — implementation | `QgisInterface`, `QAction`, `qobject_cast`, `QGISEXTERN` exports | 12 | `mytool.cpp` | as EX-12-03 | Both targets intended (in-tree build) | Not built | Not built | NOT VERIFIED — to be rewritten as an out-of-tree plugin (DEC-13), C++20 (DEC-09); not yet written or built |
| EX-12-05 | CMake for the plugin | `add_library(... MODULE ...)`, install to `QGIS_PLUGIN_DIR` | 12 | `CMakeLists.txt` (plugin) | QGIS source tree build system | Both targets intended (in-tree build) | Not built | Not built | NOT VERIFIED — to be rewritten as an out-of-tree plugin (DEC-13), C++20 (DEC-09); not yet written or built |
| EX-12-06 | Building QGIS from source | `git clone`, `cmake -G Ninja`, `ninja` | 12 | shell commands | Git, CMake, Ninja, all QGIS build dependencies | Both targets intended | Not built | Not built | NOT VERIFIED — full QGIS build not performed (D-06) |

Not tested on: Windows/MSVC, macOS, Clang (D-02). C++20 runs: Chapters 02–09 (19 examples) via a C++20 copy of `tools/verify_examples.py`, and EX-01-01, EX-03-06, EX-04-01, EX-04-04, EX-10-01, EX-10-02 by hand, on GCC 13.3.0 (host, Qt 5.15.13) and GCC 15.2.0 (container, Qt 6.10.2).

Summary: 23 version-independent entries VERIFIED (C++20 on GCC 13.3.0 and 15.2.0); 3 QGIS/Qt entries VERIFIED on both targets with C++20 (EX-10-01, EX-10-02, EX-12-01); 1 VERSION-SPECIFIC (printed Qt 5 / C++17 CMake, to be replaced); 4 NOT VERIFIED (plugin, QGIS source build).

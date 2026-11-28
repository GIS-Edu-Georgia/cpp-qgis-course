<!--
Shared, language-neutral data. Included by manuscript/ka/back-matter.md and manuscript/en/back-matter.md.
Source: every labelled code block (```cpp <file> / ```cmake <file>) in ../../../content/*.md (first edition).
Unlabelled fragments (snippets without a file name, e.g. the Python/C++ comparisons) are not indexed.
Verification run: 2026-11-28, Linux Mint 22.3, GCC 13.3.0 (-std=c++17), CMake 3.28.3, QGIS 3.44.16, Qt 5.15.13.
Details and commands: ../../reports/technical-verification.md.
IDs are stable: EX-<chapter>-<nn>. Titles are given in English; the Georgian edition shows the section heading of the source chapter.

Status legend
  VERIFIED          compiled, ran, output identical to the output block printed in the book
  VERIFIED (no ref) compiled and ran; the book prints no output block to compare with
  VERIFIED (addr)   compiled and ran; output identical except the memory address, which differs on every run by design
  COMPILES (demo)   intentionally erroneous demonstration code; compiled to confirm the compiler warning it is meant to illustrate
  NOT VERIFIED      not built in this check (reason given)
-->

| ID | Example / მაგალითი | Topic / თემა | Ch. | Source file | Dependencies | Verification |
|---|---|---|---|---|---|---|
| EX-01-01 | Hello, Georgia — first program | Compilation, `main`, output | 01 | `main.cpp` | C++ compiler | VERIFIED |
| EX-02-01 | Coordinates and basic types | `int`, `double`, `bool`, output with `std::cout` | 02 | `coords.cpp` | C++17 std. library | VERIFIED |
| EX-02-02 | Integer division | Integer vs. floating-point division | 02 | `division.cpp` | C++17 std. library | VERIFIED |
| EX-02-03 | Floating-point precision | `0.1 + 0.2 == 0.3`, tolerance comparison | 02 | `precision.cpp` | C++17 std. library | VERIFIED |
| EX-03-01 | Namespaces | `namespace`, `::` | 03 | `area.cpp` | C++17 std. library | VERIFIED |
| EX-03-02 | Function overloading | Overload resolution | 03 | `overload.cpp` | C++17 std. library | VERIFIED |
| EX-03-03 | Default arguments | Unit conversion with default factor | 03 | `units.cpp` | C++17 std. library | VERIFIED |
| EX-03-04 | Distance between two points | Euclidean distance, planar coordinates | 03 | `distance.cpp` | C++17 std. library (`<cmath>`) | VERIFIED |
| EX-03-05 | Several functions in one file | Parcel helper functions | 03 | `parcel_tools.cpp` | C++17 std. library | VERIFIED |
| EX-03-06 | Header / source separation | `.h` + `.cpp`, `#pragma once`, multi-file build | 03 | `gis_utils.h`, `gis_utils.cpp`, `main.cpp` | C++17 std. library | VERIFIED (no ref) — prints `5` |
| EX-04-01 | First pointer | `&`, `*`, addresses | 04 | `ptr.cpp` | C++17 std. library | VERIFIED (addr) |
| EX-04-02 | Pointer to an object, `->` | `struct`, member access through pointer | 04 | `layer_ptr.cpp` | C++17 std. library (model classes, no QGIS) | VERIFIED |
| EX-04-03 | `nullptr` check | "No layer selected" | 04 | `nullptr.cpp` | C++17 std. library | VERIFIED |
| EX-04-04 | Dangling pointer | Returning the address of a local variable | 04 | `dangling.cpp` | — (fragment, no `main`) | COMPILES (demo) — GCC emits `-Wreturn-local-addr` as intended |
| EX-05-01 | Reference as alias | `int &ref` | 05 | `alias.cpp` | C++17 std. library | VERIFIED |
| EX-05-02 | Pass by value vs. by reference | Copy vs. original | 05 | `byref.cpp` | C++17 std. library | VERIFIED |
| EX-05-03 | `const &` parameters | Perimeter without copying | 05 | `perimeter.cpp` | C++17 std. library | VERIFIED |
| EX-06-01 | Parcel class | Class, constructor, `const` methods, `private` | 06 | `parcel.cpp` | C++17 std. library | VERIFIED |
| EX-07-01 | Layer hierarchy | `virtual`, `override`, base-class pointer | 07 | `layers.cpp` | C++17 std. library (model classes, no QGIS) | VERIFIED |
| EX-08-01 | `unique_ptr` | Single ownership, automatic deletion | 08 | `unique.cpp` | C++17 std. library (`<memory>`) | VERIFIED |
| EX-08-02 | `shared_ptr` | Shared ownership, reference count | 08 | `shared.cpp` | C++17 std. library (`<memory>`) | VERIFIED |
| EX-09-01 | `std::map` | Key → value lookup | 09 | `map.cpp` | C++17 std. library | VERIFIED |
| EX-09-02 | STL algorithms | `sort`, `count_if`, `accumulate`, lambdas | 09 | `algo.cpp` | C++17 std. library | VERIFIED |
| EX-10-01 | `QVariant` | Typed access, NULL value | 10 | `variant.cpp` | Qt Core (verified with Qt 5.15.13) | VERIFIED |
| EX-10-02 | Attribute row as `QList<QVariant>` | Model of `QgsAttributes`, NULL handling | 10 | `attrs.cpp` | Qt Core (verified with Qt 5.15.13) | VERIFIED |
| EX-12-01 | District area — stand-alone `qgis_core` application | Layer loading, iteration, planar vs. ellipsoidal area, `QgsDistanceArea` | 12 | `main.cpp` (also `../examples/ch12-district-area/main.cpp`) | QGIS `qgis_core`, Qt 5 Core/Gui/Xml/Widgets, `data/imereti_sample.gpkg` | VERIFIED — QGIS 3.44.16, run with `QT_QPA_PLATFORM=offscreen`; output `Features: 12`, `Planar sum: 0.696446 (CRS units^2)`, `Ellipsoidal sum: 6391.6 km2` |
| EX-12-02 | CMake project for EX-12-01 | `find_package`, `find_path`, `find_library`, linking | 12 | `CMakeLists.txt` (also `../examples/ch12-district-area/CMakeLists.txt`) | CMake ≥ 3.16 | VERIFIED — configured and built with CMake 3.28.3 |
| EX-12-03 | C++ plugin skeleton — header | `QgisPlugin`, `Q_OBJECT`, slots | 12 | `mytool.h` | QGIS source tree (`src/plugins/`), `qgis_gui`, Qt | NOT VERIFIED — requires building inside a full QGIS source tree (D-06) |
| EX-12-04 | C++ plugin skeleton — implementation | `QgisInterface`, `QAction`, `qobject_cast`, `QGISEXTERN` exports | 12 | `mytool.cpp` | as EX-12-03 | NOT VERIFIED — as EX-12-03 (D-06) |
| EX-12-05 | CMake for the plugin | `add_library(... MODULE ...)`, install to `QGIS_PLUGIN_DIR` | 12 | `CMakeLists.txt` (plugin) | QGIS source tree build system | NOT VERIFIED — as EX-12-03 (D-06) |
| EX-12-06 | Building QGIS from source | `git clone`, `cmake -G Ninja`, `ninja` | 12 | shell commands | Git, CMake, Ninja, all QGIS build dependencies | NOT VERIFIED — full QGIS build not performed (D-06) |

Not tested on: Windows/MSVC, macOS, Clang, QGIS 4 / Qt 6 (see D-02, D-03).

# Technical Verification Report

Date: **2026-11-28** · Performed by: Claude Code at the author's request · Machine: the author's Linux workstation.
Scope: facts used in the front and back matter of the new edition, and the code examples of the existing manuscript
(`../content/*.md`), which is the source text for the new edition. **No file outside `new-book/` was modified**;
all builds ran in a temporary scratch directory.

**Update 2026-11-28/29 (second pass):** the author set two target versions, QGIS 3.44 LTR and QGIS 4.0 (`publishing/compatibility-policy.md`). Section 6 records what was checked for that. The static checks in §6.1 were done first. After the author approved a QGIS 4 build environment, the examples were built and run against **QGIS 4.4.0 / Qt 6.10.2** (§6.4).

## 1. Environment (read from the system, not assumed)

| Item | Value | Source of the fact |
|---|---|---|
| OS | Linux Mint 22.3 (Zena), x86_64, kernel 7.0.0 | `/etc/os-release`, `CMakeSystem.cmake` |
| QGIS | 3.44.16-Solothurn (`_QGIS_VERSION_INT 34416`) | `/usr/include/qgis/qgsconfig.h`, `qgis --version` |
| QGIS packages | `libqgis-core3.44.16 1:3.44.16+40noble` (an older 3.44.15 runtime package is also installed) | `dpkg -l` |
| Qt | 5.15.13 (`libqt5core5t64 5.15.13+dfsg-1ubuntu1`) | `dpkg -l`; `Qt5_DIR=/usr/lib/x86_64-linux-gnu/cmake/Qt5` |
| Compiler | GCC 13.3.0 (`g++ (Ubuntu 13.3.0-6ubuntu2~24.04.1)`) | `g++ --version`, `CMakeCXXCompiler.cmake` |
| CMake | 3.28.3, generator Unix Makefiles | `cmake --version`, `CMakeCache.txt` |
| C++ standard | C++17 | `CMakeLists.txt` (`CMAKE_CXX_STANDARD 17`), `verify_examples.py` (`-std=c++17`) |
| Node.js | 24.22.0 (used by the first-edition build) | `node --version` |
| Georgian fonts installed | Noto Serif Georgian, Noto Sans Georgian; **Sylfaen not installed** | `fc-list :lang=ka` |
| QGIS 4 (second pass) | 4.4.0 from Flathub (`org.qgis.qgis`, runtime `org.kde.Platform` 6.11 with Qt 6.11.3). **Application only: no `include/` directory, SDK `org.kde.Sdk` not installed.** | `flatpak info org.qgis.qgis`, `flatpak list --runtime`, directory listing of the app |
| Qt 6 (system) | Runtime libraries 6.4.2 only; **no Qt 6 development headers** (`qt6-base-dev` not installed) | `dpkg -l`, `/usr/include/x86_64-linux-gnu/qt6` absent |
| Docker | 29.10.1 | `docker --version` |
| QGIS 4 build environment | Docker image `cpp-qgis-course/qgis4-dev:4.4.0`, built from `tools/qgis4-dev/Dockerfile`: Ubuntu 26.04.1 LTS, QGIS **4.4.0-Auckland** (`_QGIS_VERSION_INT 40400`, `libqgis-dev 1:4.4.0+44resolute`), Qt **6.10.2**, GCC **15.2.0**, CMake **4.2.3** | inside the container: `/etc/os-release`, `qgsconfig.h`, `pkg-config --modversion Qt6Core`, `g++ --version`, `cmake --version` |

## 2. Code examples

| Check | Command (summary) | Result |
|---|---|---|
| Chapters 02–09, 19 self-contained examples | `python3 tools/verify_examples.py` (existing script; compiles with `g++ -std=c++17 -Wall`, runs, diffs output with the book) | **19/19 OK** |
| Chapter 12 stage 1 (EX-12-01/02) | `cmake -S examples/ch12-district-area -B <scratch>` → `cmake --build` → `QT_QPA_PLATFORM=offscreen <scratch>/district_area` (run from repository root) | Built; output `Features: 12` / `Planar sum: 0.696446 (CRS units^2)` / `Ellipsoidal sum: 6391.6 km2` — **identical to the book** |
| Chapter 01 `main.cpp` | extracted from the book, `g++ -std=c++17` | Output `Hello, Georgia!` — identical |
| Chapter 03 multi-file example | `g++ main.cpp gis_utils.cpp` | Builds, prints `5` (book prints no output block) |
| Chapter 04 `ptr.cpp` | `g++ -std=c++17` | Identical except the address (expected) |
| Chapter 04 `dangling.cpp` | `g++ -Wall -c` | Emits `-Wreturn-local-addr`, as the text intends |
| Chapter 10 `variant.cpp`, `attrs.cpp` | `g++ -std=c++17 -fPIC … $(pkg-config --cflags --libs Qt5Core)` | Both outputs identical to the book |
| Chapter 12 plugin (EX-12-03…05) | — | **Not verified**: requires a full QGIS source tree (D-06) |
| QGIS build from source (EX-12-06) | — | **Not verified** (D-06) |
| Windows / MSVC, macOS, Clang, QGIS 4 / Qt 6 | — | **Not verified** (D-02, D-03) |

## 3. Data and exercise answers (Chapter 12)

Checked independently with GDAL/OGR (`ogrinfo`, SQLite dialect, `ST_Area(geom, 1)` = ellipsoidal):

| Claim in the book | Result |
|---|---|
| `places`: 518 features, 11 `town` + 1 `city` | 1 city + 11 town + 506 village = **518** ✔ |
| Largest municipality Kharagauli ≈ 905 km² | 905.2 km² ✔ |
| Smallest: Kutaisi ≈ 59 km² | 58.8 km² ✔ |
| `municipalities`: 12 polygons | 12 ✔ |

## 4. API facts and links

**API elements** listed in `manuscript/shared/api-index.md`: all 19 QGIS headers exist in `/usr/include/qgis` (3.44.16).
Spot-checked declarations: `QgsMapLayer::isValid() const`, `QgsVectorLayer::featureCount() const` (returns `long long`),
`QgsGeometry::area() const`, `static QgsGeometry::fromPointXY(const QgsPointXY &)`, `QgisInterface::activeLayer()`,
`addPluginToMenu`, `removePluginMenu`. `QGISEXTERN` is defined in **`qgis.h`**, not in `qgisplugin.h` (see §5, F-07).

**QGIS license.** QGIS `README.md`: "QGIS is released under the GNU Public License (GPL) Version 2 or any later version"; `COPYING` = GPL v2.

**Repository settings** (GitHub API): public; issues enabled; GitHub Pages enabled; homepage
`https://gis-edu-georgia.github.io/cpp-qgis-course/`; **no license detected**.

**URLs** — HTTP status with redirects followed (`curl -L`), 2026-11-28: all 35 distinct URLs cited in `publishing/bibliography.md`
and in the roadmap were checked; 33 returned **200**; the exceptions are `https://download.geofabrik.de/…` (connection failed, twice) and
`https://www.iso.org/standard/68564.html` (403 — the site blocks automated requests). Both are flagged as D-10.
A 200 status confirms the page exists; it does not confirm that its content is unchanged since the manuscript was written.

## 5. Findings in the existing (first-edition) book — recorded, not fixed

The existing book was left untouched as instructed. These items should be corrected when the chapters are migrated to the new edition (D-07):

| ID | Location | Finding | Proposed action |
|---|---|---|---|
| F-01 | `examples/ch12-district-area/README.md` | All Georgian characters are stored as `?` (encoding loss; the committed file is already damaged, it is not a display problem) | Regenerate the README in UTF-8 **Applied in the new edition (2026-11-29):** `examples/README.md` written in UTF-8. |
| F-02 | `content/12-project.md`, lines 205 and 209 | The run instructions mention `districts.geojson`, but the program reads `data/imereti_sample.gpkg` | Replace with the actual file and working directory **Applied:** new-edition Ch. 12 names `data/imereti_sample.gpkg` and the working directory. |
| F-03 | `content/12-project.md`, line 168 | Prose begins on the same line as the closing `:::` of the Flatpak warning box; the Qt6 sentence may be swallowed or mis-rendered | Put `:::` on its own line **Applied:** new-edition Ch. 12 closes the box on its own line. |
| F-04 | `content/12-project.md`, lines 373–374 | Final exercise list numbers item 4 twice | Renumber 4–6 **Applied:** new-edition Ch. 12 exercises numbered 1–7. |
| F-05 | `content/01-map.md` and `11-api-docs.md` vs. verification | Signatures stated as checked against 4.3.0-Master (Qt6), but the runnable example targets QGIS 3.x / Qt5 and was verified on 3.44.16 | Resolve via D-01 and state one baseline consistently **Applied 2026-11-29:** new-edition Ch. 01 and 11 name both targets; Ch. 11 signatures checked against the installed headers of both versions (§6.7). |
| F-06 | `build.mjs` | Chrome path hard-coded to `C:/Program Files/…`; fonts Sylfaen / Segoe UI / Cascadia Mono are Windows-only, so the PDF cannot be rebuilt identically on Linux | New pipeline (C-07, C-08, D-08) |
| F-07 | `content/12-project.md`, plugin section | Text says the mandatory plugin parts come "from `qgisplugin.h`" and lists `QGISEXTERN` among them; in QGIS 3.44 `QGISEXTERN` is defined in `qgis.h` | Clarify the header in the new edition **Applied:** new-edition Ch. 12 says `QGISEXTERN` is defined in `qgis.h`; `mytool.cpp` includes it. |
| F-08 | `tools/verify_examples.py` | Covers only chapters 02–09; chapters 01, 03 (multi-file), 10 and 12 are checked manually | Extend the script (Qt/QGIS-aware) for the new edition **For the new edition:** replaced by `tools/verify/verify_chapters.py` (Ch. 01–09, incl. multi-file Ch. 03, both languages) and `tools/verify/run.sh` (Ch. 10, 12, both targets). The first-edition script is unchanged. |
| F-09 | repository root | `examples/ch12-district-area/build/` is untracked and not in `.gitignore`; no `LICENSE` file | Add `build/` to `.gitignore`; add license after A-06 |
| F-10 | `content/12-project.md` line 168, `../examples/ch12-district-area/CMakeLists.txt` comment | Both tell the reader that QGIS 4 needs only replacing `Qt5` with `Qt6`. With QGIS 4.4 that is not enough: the QGIS headers also require C++20 (§6.4) | State both changes (Qt 6 and C++20, DEC-09) in the one-file template chosen in DEC-11 **Applied:** new-edition Ch. 12 states both changes (Qt 6, C++20) and uses the DEC-11 file. |
| F-11 | `content/01-map.md` line 15; `tools/verify_examples.py` (`-std=c++17`, `/std:c++17`); `examples/ch12-district-area/CMakeLists.txt` (`CMAKE_CXX_STANDARD 17`) | All state or use C++17. The book now uses C++20 (DEC-09) | Change to C++20 when the chapters and tools are migrated **Partly applied:** Ch. 10 and 12 of the new edition use C++20; `content/01-map.md` (Ch. 1 not yet migrated) and `tools/verify_examples.py` still say C++17. **Update 2026-11-29:** new-edition Ch. 01 now says C++20 and uses `-std=c++20` / `/std:c++20`. Only the first-edition `tools/verify_examples.py` (not used for the new edition) still says C++17. |
| F-12 | `content/03-functions.md` line 158 | Prose begins on the same line as the closing `:::` of the "only for flat coordinates" box (same kind of bug as F-03) | **Applied in the new edition:** `:::` on its own line |
| F-13 | `content/08-memory.md`, warning box after the QGIS ownership table | Says `takeOwnership` is the **second** parameter of `QgsProject::addMapLayer`; in QGIS 3.44.16 and 4.4.0 it is the **third** (`addMapLayer(QgsMapLayer *mapLayer, bool addToLegend = true, bool takeOwnership = true)`, checked in `qgsproject.h`) | **Applied in the new edition** |
| F-14 | `content/09-stl.md` line 15 | `std::vector<double>` is described as "a list of big numbers"; `double` is a decimal (floating-point) type | **Applied in the new edition:** "a list of decimal numbers" |

**Note added in the second pass (F-05):** the author's decision DEC-04 (target both 3.44 LTR and 4.0) settles the policy question. The finding stays open for the manuscript: the chapters must still be revised to name both targets consistently.

## 6. Two-target compatibility check (second pass, 2026-11-28)

### 6.1 What was done

| Check | Method | Result |
|---|---|---|
| Current QGIS releases | `https://qgis.org/resources/roadmap/` (retrieved 2026-11-28) | LTR **3.44.16**; latest release **4.4.0**; development 4.3. (`https://version.qgis.org/version.txt` still reported 4.2.3, so it lags the roadmap page.) |
| Can C++ be built against QGIS 4 here? | Inspection of the Flatpak install and the system packages | **Not on the host.** QGIS 4.4.0 ships no headers; no Qt 6 development files on the system; Flatpak SDK not installed. Solved with a Docker environment (§6.4) |
| Do the QGIS functions used by EX-12-01 exist in QGIS 4.4.0? | `nm -D -C --defined-only libqgis_core.so.4.4.0` (Flatpak), searched for each function called in `main.cpp` | All present with the signatures used. `QgsApplication(int&, char**, bool, const QString&, const QString&)` has two extra parameters, which have default values in 3.44 and are presumably defaulted in 4.4 too (not checked without headers). Other functions found: `setPrefixPath`, `initQgis`, `exitQgis`, `QgsVectorLayer(const QString&, const QString&, const QString&, const LayerOptions&)`, `QgsMapLayer::isValid`, `featureCount`, `getFeatures(const QgsFeatureRequest&)`, `QgsDistanceArea::setSourceCrs/setEllipsoid/measureArea`, `QgsProject::instance/transformContext`, `QgsGeometry::area`. **This is a static check, not a build. It does not make EX-12-01 verified for QGIS 4.** |
| NULL handling across Qt 5/6 | `/usr/include/qgis/qgsvariantutils.h` (3.44.16); symbol `QgsVariantUtils::isNull(const QVariant&, bool)` in `libqgis_core.so.4.4.0` | The header documents that `QVariant::isNull()` returns false on newer Qt versions for values such as `QVariant(QDateTime())`, and offers `QgsVariantUtils::isNull()` (since QGIS 3.28). It is available in both targets → D-14 |
| Out-of-tree plugin build feasibility (3.44) | `ls /usr/include/qgis`, `dpkg -L libqgis-dev` | `qgisplugin.h`, `qgisinterface.h`, `qgis.h`, `/usr/lib/libqgis_gui.so`, `/usr/share/qgis/FindQGIS.cmake` are installed → D-15. Not built. |
| Existing CMake (EX-12-02) | Reading `../examples/ch12-district-area/CMakeLists.txt` | Hard-codes `find_package(Qt5 …)` and `Qt5::` targets; a comment tells the reader to replace Qt5 with Qt6 manually → D-13 |

### 6.2 Status per target (summary of `manuscript/shared/code-examples.md`)

| Group | QGIS 3.44 / Qt 5 | QGIS 4.4 / Qt 6 | Label |
|---|---|---|---|
| 23 C++17-only examples (Ch. 01–09) | — (version-independent) | — | VERIFIED (GCC 13.3.0, Linux). Ch. 02–09 also pass with C++20 (§6.4) |
| EX-10-01, EX-10-02 (Qt Core) | Built and run, output = book (Qt 5.15.13) | Built and run, output = book (Qt 6.10.2) | VERIFIED |
| EX-10-03 `nullcheck.cpp` (new, DEC-12) | Built and run (§6.6) | Built and run (§6.6); `QVariant(QDateTime()).isNull()` differs from Qt 5, as the chapter states | VERIFIED |
| EX-12-01 (stand-alone `qgis_core` program) | Built and run, output = book (3.44.16, C++17 and C++20) | Built and run, output = book (4.4.0), **C++20 only** | VERIFIED (same `main.cpp`) |
| EX-12-02 (first-edition CMake, as printed) | Built (CMake 3.28.3) | Cannot be used (Qt5 and C++17 hard-coded) | Replaced in the new edition by the DEC-11 file (next row) |
| EX-12-02 (new edition, one file, `QT_MAJOR`) | Built (§6.6) | Built (§6.6) | VERIFIED |
| EX-12-03 … 05 (out-of-tree plugin, DEC-13) | Built, loaded in QGIS 3.44.16, action run (§6.6) | Built, loaded in QGIS 4.4.0, action run (§6.6) | VERIFIED |
| EX-12-06 (QGIS build, overview) | Not built | Not built | NOT VERIFIED |

### 6.3 What remains to be tested

1. The author decided the Qt 6 target is the 4.x series (DEC-10). Only **4.4.0** was tested. The final run must use the 4.x release that is current when the manuscript is frozen (D-04).
2. ~~The CMake template (DEC-11)~~ done 2026-11-29 (§6.6).
3. ~~The out-of-tree plugin (DEC-13)~~ done 2026-11-29 (§6.6). Not done: clicking the GUI steps by hand (the profile settings were pre-written).
4. API signatures in the chapters against both `api.qgis.org/api/3.44/` and the 4.x documentation (D-04).
5. Chapter 01, Chapter 03 (multi-file) and Chapter 04 extra examples under C++20 (not run; they were only run under C++17 on the host).

### 6.4 Builds against QGIS 4.4 / Qt 6 (2026-11-28)

Environment: see §1, row "QGIS 4 build environment". The container ran on the Linux Mint 22.3 host. Sources were copied to a scratch directory. **No file in `../examples/` or `../content/` was changed.**

| Item | Command (summary) | Result |
|---|---|---|
| EX-10-01 `variant.cpp`, EX-10-02 `attrs.cpp` (extracted from `../content/10-qt.md`) | `g++ -std=c++17 -Wall -fPIC … $(pkg-config --cflags --libs Qt6Core)` | Built without warnings. Output **identical** to the book |
| EX-12-01 with the printed C++17 setting, Qt 6 | `cmake -DQT_MAJOR=6` (shared CMake candidate, C++17) → `cmake --build` | **Build fails.** `qgsselectivemaskingsource.h:126/128` uses defaulted `operator==`/`operator!=`, which the compiler accepts only with `-std=c++20`. The header is pulled in through the QGIS headers the example includes. |
| EX-12-01 with C++20, Qt 6 | same, `CMAKE_CXX_STANDARD 20` | Built. Warnings come only from QGIS headers (`QVariant::Type` deprecated in `qgsvariantutils.h`, `qgsvectordataprovider.h`). Run with `QT_QPA_PLATFORM=offscreen`: `Features: 12` / `Planar sum: 0.696446 (CRS units^2)` / `Ellipsoidal sum: 6391.6 km2` — **identical to the book**. Qt printed a notice that the container locale is not UTF-8 and switched to C.UTF-8 (environment only). |
| EX-12-01 with C++20 on QGIS 3.44 (host) | same candidate, `-DQT_MAJOR=5`, C++20, GCC 13.3.0 | Built with 0 warnings. Output identical to the book |
| Shared CMake candidate (`QT_MAJOR` cache variable, one file) | built on both targets above | Works on both: `-DQT_MAJOR=5` on the host, `-DQT_MAJOR=6` in the container. Chosen by the author (DEC-11); not yet in the manuscript |
| Chapters 02–09, 19 examples | `tools/verify_examples.py` copy with `-std=c++20`: host (GCC 13.3.0) and container (GCC 15.2.0); also `-std=c++17` in the container | **19/19 OK** in all three runs |

**Main finding:** the book's stated standard, C++17, is **not sufficient for QGIS 4.4**. Code that includes QGIS 4.4 headers must be compiled as C++20. Whether this is also true for QGIS 4.0 was not tested. The author decided on 2026-11-29 to use **C++20 for all code** (DEC-09).

### 6.5 C++20 runs of the remaining examples (2026-11-29)

After DEC-09, the examples that had been checked only with C++17 were compiled with `-std=c++20 -Wall` (sources extracted from `../content/` to a scratch directory):

| Example | Host: GCC 13.3.0, Qt 5.15.13 | Container: GCC 15.2.0, Qt 6.10.2 |
|---|---|---|
| EX-01-01 `main.cpp` | `Hello, Georgia!` — identical | identical |
| EX-03-06 multi-file (`main.cpp` + `gis_utils.cpp`) | prints `5` | prints `5` |
| EX-04-01 `ptr.cpp` | identical except the address | identical except the address |
| EX-04-04 `dangling.cpp` (compile only) | emits `-Wreturn-local-addr`, as the text intends | same |
| EX-10-01 `variant.cpp`, EX-10-02 `attrs.cpp` | identical, 0 warnings | identical, 0 warnings |

Together with §6.4, **every example of Chapters 01–10 and the Chapter 12 program now builds as C++20 on both targets, with output identical to the book.** The plugin skeleton and the QGIS source build remain unverified.

### 6.6 New-edition Chapters 10 and 12 on both targets (2026-11-29)

The chapters were rewritten in `manuscript/ka/chapters/` (DEC-11 … DEC-13). Their code lives in `examples/`; every printed listing
was compared with the file (identical). Script: `tools/verify/run.sh <5|6> <data dir>` (host and container). Full output:
`reports/logs/2026-11-29-ch10-ch12-qgis-3.44.16.txt` and `reports/logs/2026-11-29-ch10-ch12-qgis-4.4.0.txt`.

| Item | QGIS 3.44.16 / Qt 5.15.13 / GCC 13.3.0 / CMake 3.28.3 (Linux Mint 22.3) | QGIS 4.4.0 / Qt 6.10.2 / GCC 15.2.0 / CMake 4.2.3 (Ubuntu 26.04.1 container) |
|---|---|---|
| `ch10/variant.cpp`, `attrs.cpp` (C++20) | Output = book, 0 warnings | Output = book, 0 warnings |
| `ch10/nullcheck.cpp` (new) | `QVariant(QDateTime())`: `isNull()` true, `QgsVariantUtils::isNull()` true; 0 warnings | `isNull()` **false**, `QgsVariantUtils::isNull()` true; 3 warnings, all from QGIS header `qgsvariantutils.h` (`QVariant::Type` deprecated) |
| `ch12-district-area` with the new `CMakeLists.txt` | Built (default `QT_MAJOR=5`), 0 warnings; output = book | Built (`-DQT_MAJOR=6`), 4 warnings, all from QGIS headers; output = book |
| Wrong `QT_MAJOR` | `-DQT_MAJOR=6` stops: `This QGIS (34416) uses Qt 5: run cmake with -DQT_MAJOR=5` | `-DQT_MAJOR=5` stops: `This QGIS (40400) uses Qt 6: run cmake with -DQT_MAJOR=6` |
| `ch12-plugin` build | `libplugin_mytool.so`, 0 warnings | `libplugin_mytool.so`, 4 warnings, all from QGIS headers |
| Plugin library check (`tools/verify/plugin_check.cpp`: `dlopen`, the 8 entry points, `classFactory(nullptr)` + `unload`) | All 8 found; name/description/category/version/type as in the code; OK | Same |
| Plugin inside QGIS (`qgis --profiles-path … --code tools/verify/plugin_load_test.py`, offscreen) | Fresh profile with `plugins/searchPathsForPlugins` = build folder and `Plugins/libplugin_mytool=true`: menu **Plugins › My Tools › Feature Counter** present; action on `municipalities` → message `Features: 12` | Same result. QGIS 4.4 refuses to start without `DISPLAY`/`WAYLAND_DISPLAY` even with `QT_QPA_PLATFORM=offscreen`; the script sets `DISPLAY=:99` |

How the plugin settings were found: the key `plugins/searchPathsForPlugins` appears in `libqgis_app` of both versions; the
**Plugin Paths**, **Manage and Install Plugins** and **Installed** labels the chapter names appear in both libraries. The
**Settings › Options › System** location of the Plugin Paths field was not opened in the GUI.

Not covered: clicking the GUI steps by hand; other 4.x releases; Windows/macOS; the QGIS source build (EX-12-06).

**English edition (same day).** The English chapters print copies of the code with translated comments (`examples/en/`,
generated by `tools/verify/make_en_examples.py`, which stops if anything other than a comment changes). These copies were
built and run with the same script (`EXAMPLES=examples/en`) on both targets. Apart from the header line, the output is
identical to the Georgian run (`reports/logs/2026-11-29-ch10-ch12-en-qgis-3.44.16.txt`, `…-en-qgis-4.4.0.txt`). Every
printed listing in both languages was compared with its file: identical.

### 6.7 New-edition Chapters 01–09 and 11, both languages (2026-11-29)

Chapters 01–09 and 11 were moved to `manuscript/ka/chapters/` (with the changes listed in `content-status.md`) and translated
into `manuscript/en/chapters/`. Script: `tools/verify/verify_chapters.py` — it extracts every labelled ```` ```cpp <file> ````
block from the chapter files, builds it as C++20 (multi-file programs together, e.g. Ch. 03 `main.cpp` + `gis_utils.cpp`),
runs it, and compares the output with the ```` ```output ```` block (memory addresses masked). With `--compare` it also checks
that every English listing has the same code as the Georgian one once comments and string literals are removed. A negative
test (one changed number in an English listing) was reported as both a comparison failure and an output mismatch.

| Run | Georgian chapters | English chapters (+ comparison) |
|---|---|---|
| Host, GCC 13.3.0 | 23/23 OK | 23/23 OK |
| QGIS 4.4 container, GCC 15.2.0 | 23/23 OK | 23/23 OK |

The 23 items: 20 programs whose output matched the book, 2 programs without an output block in the book (Ch. 01 `main.cpp`,
Ch. 03 multi-file `main.cpp`; built and run), and Ch. 04 `dangling.cpp` (no `main`; compiled, warning `-Wreturn-local-addr`
as the chapter intends). Logs: `reports/logs/2026-11-29-ch01-09-host-gcc13.txt`, `…-container-gcc15.txt`.

**Chapter 11 signatures.** Every signature in the chapter's table was compared with the installed headers of QGIS 3.44.16
and 4.4.0 (`qgsfeature.h`, `qgsvectorlayer.h`, `qgsgeometry.h`, `qgsproject.h`): identical in both versions (apart from
`FINAL`/`final` and SIP macros). The parameter of `mapLayersByName` is named `layerName` in both (the first edition wrote
`name`; corrected). `QgsGeometry::buffer(double, int)` gains `QgsFeedback *feedback = nullptr` in 4.4; a small program calling
`buffer(10.0, 8)` was built and run on both versions. `QgsAttributes` derives from `QVector<QVariant>` in both.

Not covered: MSVC/Clang, macOS; the unlabelled C++ fragments (they use QGIS objects such as `iface` and are not complete programs).

## 7. What this report does not cover

- Correctness of explanatory prose in chapters 01–12 beyond the items above (no full technical review of the body text was in scope).
- Page numbers (none exist for the new edition yet).
- Anything about the author's biography, institutions or publication details.

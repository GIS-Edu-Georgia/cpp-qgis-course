# Technical Verification Report

Date: **2026-11-28** · Performed by: Claude Code at the author's request · Machine: the author's Linux workstation.
Scope: facts used in the front and back matter of the new edition, and the code examples of the existing manuscript
(`../content/*.md`), which is the source text for the new edition. **No file outside `new-book/` was modified**;
all builds ran in a temporary scratch directory.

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
| F-01 | `examples/ch12-district-area/README.md` | All Georgian characters are stored as `?` (encoding loss; the committed file is already damaged, it is not a display problem) | Regenerate the README in UTF-8 |
| F-02 | `content/12-project.md`, lines 205 and 209 | The run instructions mention `districts.geojson`, but the program reads `data/imereti_sample.gpkg` | Replace with the actual file and working directory |
| F-03 | `content/12-project.md`, line 168 | Prose begins on the same line as the closing `:::` of the Flatpak warning box; the Qt6 sentence may be swallowed or mis-rendered | Put `:::` on its own line |
| F-04 | `content/12-project.md`, lines 373–374 | Final exercise list numbers item 4 twice | Renumber 4–6 |
| F-05 | `content/01-map.md` and `11-api-docs.md` vs. verification | Signatures stated as checked against 4.3.0-Master (Qt6), but the runnable example targets QGIS 3.x / Qt5 and was verified on 3.44.16 | Resolve via D-01 and state one baseline consistently |
| F-06 | `build.mjs` | Chrome path hard-coded to `C:/Program Files/…`; fonts Sylfaen / Segoe UI / Cascadia Mono are Windows-only, so the PDF cannot be rebuilt identically on Linux | New pipeline (C-07, C-08, D-08) |
| F-07 | `content/12-project.md`, plugin section | Text says the mandatory plugin parts come "from `qgisplugin.h`" and lists `QGISEXTERN` among them; in QGIS 3.44 `QGISEXTERN` is defined in `qgis.h` | Clarify the header in the new edition |
| F-08 | `tools/verify_examples.py` | Covers only chapters 02–09; chapters 01, 03 (multi-file), 10 and 12 are checked manually | Extend the script (Qt/QGIS-aware) for the new edition |
| F-09 | repository root | `examples/ch12-district-area/build/` is untracked and not in `.gitignore`; no `LICENSE` file | Add `build/` to `.gitignore`; add license after A-06 |

## 6. What this report does not cover

- Correctness of explanatory prose in chapters 01–12 beyond the items above (no full technical review of the body text was in scope).
- Page numbers (none exist for the new edition yet).
- Anything about the author's biography, institutions or publication details.

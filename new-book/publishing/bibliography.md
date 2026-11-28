# Bibliography and References / ბიბლიოგრაფია და წყაროები

Canonical file. Included by `manuscript/ka/back-matter.md` and `manuscript/en/back-matter.md`.

**Format.** Adapted APA-style for online documentation: *Organization. (year or "n.d."). Title [version]. URL (accessed YYYY-MM-DD).*
Living documentation has no fixed publication date; the version and access date are given instead.
**Access check.** Every URL in Parts A and B returned HTTP 200 on **2026-11-28** (automated check; see
`reports/technical-verification.md`, §4). Exceptions are marked.

---

## Part A — Sources actually used in the manuscript / ნაშრომში გამოყენებული წყაროები

These are cited in the existing chapters (`../content/*.md`) or were used to verify their content.

### A.1 QGIS

1. QGIS Development Team. (n.d.). *QGIS C++ API Documentation* [4.3.0-Master, Qt6 — version against which the manuscript's signatures were checked, per Chapters 01 and 11]. https://api.qgis.org/api/ (accessed 2026-11-28).
2. QGIS Development Team. (n.d.). *QGIS C++ API Documentation* [3.44]. https://api.qgis.org/api/3.44/ (accessed 2026-11-28). — Version installed on the verification machine.
3. QGIS Development Team. (n.d.). *QGIS source code repository*. GitHub. https://github.com/qgis/QGIS (accessed 2026-11-28). — Cited in Chapter 12 (cloning and building).
4. QGIS Development Team. (n.d.). *INSTALL.md — Building QGIS from source*. https://github.com/qgis/QGIS/blob/master/INSTALL.md (accessed 2026-11-28). — Cited in Chapter 12.
5. QGIS Development Team. (n.d.). *Topology Checker plugin source* (`src/plugins/topology`). https://github.com/qgis/QGIS/tree/master/src/plugins/topology (accessed 2026-11-28). — Model for the C++ plugin skeleton in Chapter 12.
6. Free Software Foundation. (1991). *GNU General Public License, version 2*. https://www.gnu.org/licenses/old-licenses/gpl-2.0.html (accessed 2026-11-28). — License of QGIS, discussed in Chapter 12. The QGIS repository `README.md` states: "QGIS is released under the GNU Public License (GPL) Version 2 or any later version"; `COPYING` contains GPL v2 (both checked 2026-11-28).

### A.2 Data

7. OpenStreetMap contributors. (2026). *OpenStreetMap data, Georgia extract, data state 2026-10-19*, distributed by Geofabrik GmbH (file `georgia-261019-free.shp`). https://download.geofabrik.de/europe/georgia.html — [URL not reachable during the automated check (timeout); re-check before publication — D-10]. Derived sample: `data/imereti_sample.gpkg`.
8. OpenStreetMap Foundation. (n.d.). *Copyright and License*. https://www.openstreetmap.org/copyright (accessed 2026-11-28).
9. Open Data Commons. (n.d.). *Open Database License (ODbL) v1.0*. https://opendatacommons.org/licenses/odbl/1-0/ (accessed 2026-11-28).

### A.3 Qt

10. The Qt Company. (n.d.). *Qt 5 Documentation*. https://doc.qt.io/qt-5/ (accessed 2026-11-28). — Qt 5.15 is the Qt version of the verification machine.
11. The Qt Company. (n.d.). *Qt 6 Documentation*. https://doc.qt.io/qt-6/ (accessed 2026-11-28).
12. The Qt Company. (n.d.). *Signals & Slots*. https://doc.qt.io/qt-6/signalsandslots.html (accessed 2026-11-28). — Background for Chapter 10.
13. The Qt Company. (n.d.). *Object Trees & Ownership*. https://doc.qt.io/qt-6/objecttrees.html (accessed 2026-11-28). — Background for Chapters 08 and 10.

### A.4 C++ and build tools

14. cppreference.com. (n.d.). *C++ reference*. https://en.cppreference.com/w/cpp (accessed 2026-11-28). — Language and standard-library reference for Chapters 02–09.
15. Kitware. (n.d.). *CMake Documentation* [latest]. https://cmake.org/cmake/help/latest/ (accessed 2026-11-28). — Chapter 12; CMake 3.28.3 used for verification.

---

## Part B — Recommended further reading (official, online) / რეკომენდებული დამატებითი წყაროები (ოფიციალური)

Not cited in the current manuscript; listed in the learning roadmap.

16. QGIS Project. (n.d.). *QGIS Developers Guide*. https://docs.qgis.org/latest/en/docs/developers_guide/index.html (accessed 2026-11-28).
17. QGIS Project. (n.d.). *Coding Standards* (QGIS Developers Guide). https://docs.qgis.org/latest/en/docs/developers_guide/codingstandards.html (accessed 2026-11-28).
18. QGIS Project. (n.d.). *Unit Testing* (QGIS Developers Guide). https://docs.qgis.org/latest/en/docs/developers_guide/unittesting.html (accessed 2026-11-28).
19. QGIS Project. (n.d.). *PyQGIS Developer Cookbook*. https://docs.qgis.org/latest/en/docs/pyqgis_developer_cookbook/index.html (accessed 2026-11-28).
20. QGIS Project. (n.d.). *QGIS processing framework* (QGIS User Manual). https://docs.qgis.org/latest/en/docs/user_manual/processing/index.html (accessed 2026-11-28).
21. QGIS Development Team. (n.d.). *CONTRIBUTING.md*. https://github.com/qgis/QGIS/blob/master/CONTRIBUTING.md (accessed 2026-11-28).
22. QGIS Project. (n.d.). *QGIS Enhancement Proposals*. https://github.com/qgis/QGIS-Enhancement-Proposals (accessed 2026-11-28).
23. QGIS Project. (n.d.). *Get involved*. https://qgis.org/community/involve/ (accessed 2026-11-28).
24. OSGeo. (n.d.). *qgis-developer mailing list*. https://lists.osgeo.org/mailman/listinfo/qgis-developer (accessed 2026-11-28).
25. QGIS Project. (n.d.). *QGIS Python Plugins Repository*. https://plugins.qgis.org/ (accessed 2026-11-28).
26. Stroustrup, B., & Sutter, H. (Eds.). (n.d.). *C++ Core Guidelines*. https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines (accessed 2026-11-28).
27. Standard C++ Foundation. (n.d.). *isocpp.org*. https://isocpp.org/ (accessed 2026-11-28).
28. Kitware. (n.d.). *CMake Tutorial*. https://cmake.org/cmake/help/latest/guide/tutorial/index.html (accessed 2026-11-28).
29. Free Software Foundation. (n.d.). *GDB Documentation*. https://sourceware.org/gdb/documentation/ (accessed 2026-11-28).
30. Valgrind Developers. (n.d.). *Valgrind User Manual*. https://valgrind.org/docs/manual/manual.html (accessed 2026-11-28).
31. perf wiki. (n.d.). *perf: Linux profiling with performance counters*. https://perfwiki.github.io/main/ (accessed 2026-11-28).

## Part C — Standards / სტანდარტები

32. ISO/IEC. (2017). *ISO/IEC 14882:2017 — Programming languages — C++*. International Organization for Standardization. https://www.iso.org/standard/68564.html — [the ISO site refused the automated check (HTTP 403); verify manually — D-10]. The manuscript targets this standard (C++17).

## Part D — Books and academic publications / წიგნები და სამეცნიერო პუბლიკაციები

**None are cited in the current manuscript.** No book or paper has been added, because bibliographic details
(edition, year, publisher, pages) must be taken from a copy the author actually consulted. Candidates the
author may wish to evaluate are listed as question C-06 in `reports/author-input-required.md`; they will be
entered here, in the format above, only after the author confirms the edition used.

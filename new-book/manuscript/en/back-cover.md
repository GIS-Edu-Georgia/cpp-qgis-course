---
lang: en
part: cover
section: back-cover
status: DRAFT — awaiting the author's approval (E-06)
---

# {{meta.title.en}}
<!-- The subtitle is not printed until one is chosen (A-02). -->
## {{meta.subtitle.en}}

The core of QGIS is written in C++. PyQGIS makes the classes of that core available to Python and is entirely sufficient for many tasks. But when a script produces unexpected results, the application crashes, or a component close to the core must be developed, it becomes necessary to understand how QGIS is built from the inside.

This book grew out of university teaching practice. In the author's observation, most learning materials focus on PyQGIS, while a structured textbook on QGIS C++ development is difficult to find. The book aims to help close that gap.

**Who this book is for:** students of GIS, PyQGIS users and developers who want a deeper understanding of QGIS. No prior knowledge of C++ is required.

**What it covers:**

- C++ fundamentals through geographic tasks: types, functions, pointers and references, classes, inheritance, memory management, the STL;
- the part of Qt needed to read QGIS code: `QString`, `QVariant`, `QObject`, signals and slots;
- reading the QGIS C++ API documentation independently;
- a stand-alone program based on `qgis_core`, CMake, and the structure of a C++ plugin;
- the differences between the two target versions, QGIS 3.44 LTR (Qt 5) and QGIS 4.0 (Qt 6).

**Outcome:** readers will be able to read C++ code and the QGIS API documentation, build a simple program based on `qgis_core`, and continue learning independently through the official documentation and the source code.

The examples use open OpenStreetMap data. Code, data and updates are available on the companion website.

[ISBN barcode — E-01] · [Companion website / QR — E-07]

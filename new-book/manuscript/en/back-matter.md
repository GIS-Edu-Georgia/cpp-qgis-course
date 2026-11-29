---
lang: en
part: back-matter
status: DRAFT
---

<!-- ============================================================ -->
<!-- 1. Conclusion                                                -->
<!-- ============================================================ -->

# Conclusion {#conclusion .unnumbered}

## What the reader has covered

The book has followed two interrelated lines. The first was the C++ language: types and functions, pointers and references, classes, inheritance and polymorphism, memory management and the standard library. The second was QGIS: layers, geographic features, geometry, coordinate reference systems, and the classes through which these concepts are represented in the core. The two lines met in the capstone project — a program that uses the `qgis_core` library to load a layer, count its features and compute polygon areas in two ways: planar and ellipsoidal.

The outcome of that project is more than a working program. Building it exposed relationships that often remain unnoticed at the scripting level: why `QgsApplication` must be initialized before the library is used; why the layer must be destroyed before `exitQgis()` is called; why the result of `QgsGeometry::area()` in a geographic CRS is in square degrees rather than square meters; why compilation stops when an `#include` or a library link is missing.

## PyQGIS and C++: one core, two interfaces

Readers who worked with PyQGIS before this book already knew the names of most classes: `QgsVectorLayer`, `QgsFeature`, `QgsGeometry`, `QgsProject`. The difference lies not in the classes but in how much is visible. Python hides object ownership, type conversion and the release of memory; in C++ these issues are explicit and resolving them is the programmer's responsibility. C++ experience therefore pays off when working with PyQGIS as well: a signature such as `const QgsFeature &` or `QgsVectorLayer *` in the API documentation now conveys concrete information about who owns the object and whether it may be modified.

## Why understanding the architecture matters

QGIS is a layered system: the `qgis_core` library does not depend on the graphical user interface, `qgis_gui` is built on top of it, and the application, plugins and the Python interface use both. Knowing this structure determines which library a program must link against, where to look for the cause of an error, and at which level to solve a task — with a Python script, a plugin, a stand-alone application, or a change to QGIS itself. Without an understanding of the architecture, a developer can only repeat existing examples; with it, the developer can choose an appropriate solution for a new task.

## How to continue learning

The final chapters established a method that also works for classes not covered in the book: find the class on `api.qgis.org` starting from the task, read its signature, identify the required `#include` and library, and test it with a small program. In the next stage, the same method is applied to the QGIS source code: existing plugins and core classes are the most reliable learning examples, because they always match the version being read. Specific directions are given in the next section, "Further Development and Learning Roadmap".

## Towards real software projects

The path from a teaching example to a real software product starts with a small, clearly defined task. A sensible approach is to choose one recurring GIS operation from your own work, solve it first with PyQGIS, and then assess whether C++ is actually needed. If it is — for reasons of performance, integration or proximity to the core —, the sequence mirrors the capstone project: a stand-alone program on `qgis_core`, then a plugin, and finally, if necessary, a change to QGIS itself. At every stage, it is essential to pin the version, write tests, and consider the licensing of the code in advance.

<!-- ============================================================ -->
<!-- 2. Further development and learning roadmap                  -->
<!-- ============================================================ -->

# Further Development and Learning Roadmap {#roadmap .unnumbered}

The directions below are ordered roughly in the sequence in which they are recommended for study. All links point to official sources and were checked on 28 November 2026.

| # | Direction | What to study | Official source |
|---|---|---|---|
| 1 | QGIS C++ API documentation | The documentation for your QGIS version; class groups (core, gui, analysis); inheritance diagrams; deprecation notices | https://api.qgis.org/api/ |
| 2 | QGIS source code | Structure of `src/core`, `src/gui`, `src/plugins`; tests in `tests/src`; reading a class from its header to its `.cpp` implementation | https://github.com/qgis/QGIS · https://github.com/qgis/QGIS/blob/master/INSTALL.md |
| 3 | Qt Framework | The `QObject` model, signals and slots, the event loop, Qt containers, widgets; differences between Qt 5 and Qt 6 | https://doc.qt.io/qt-5/ · https://doc.qt.io/qt-6/ |
| 4 | CMake | Targets, `find_package`, linking libraries, build types (Debug/Release), installation | https://cmake.org/cmake/help/latest/ · https://cmake.org/cmake/help/latest/guide/tutorial/index.html |
| 5 | C++ software architecture | RAII, ownership semantics, separation of interface and implementation, the C++ Core Guidelines | https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines · https://en.cppreference.com/w/cpp |
| 6 | QGIS plugin development | Python plugins (the more common route) and C++ plugins (`QgisPlugin`, `QgisInterface`) | https://docs.qgis.org/latest/en/docs/pyqgis_developer_cookbook/index.html · https://github.com/qgis/QGIS/tree/master/src/plugins/topology |
| 7 | Processing Framework | Algorithms, parameters, providers; writing your own algorithm | https://docs.qgis.org/latest/en/docs/user_manual/processing/index.html · API: `QgsProcessingAlgorithm` (https://api.qgis.org/api/) |
| 8 | Testing and debugging | QGIS unit tests (QtTest), Debug builds, GDB, finding memory errors (Valgrind) | https://docs.qgis.org/latest/en/docs/developers_guide/unittesting.html · https://sourceware.org/gdb/documentation/ · https://valgrind.org/docs/manual/manual.html |
| 9 | Profiling and performance analysis | Measuring execution time, finding hot spots, avoiding unnecessary data retrieval with `QgsFeatureRequest` | https://perfwiki.github.io/main/ · https://valgrind.org/docs/manual/manual.html |
| 10 | Participation in the QGIS community | Coding standards, contribution guidelines, Enhancement Proposals, the developer mailing list | https://docs.qgis.org/latest/en/docs/developers_guide/index.html · https://github.com/qgis/QGIS/blob/master/CONTRIBUTING.md · https://github.com/qgis/QGIS-Enhancement-Proposals · https://lists.osgeo.org/mailman/listinfo/qgis-developer · https://qgis.org/community/involve/ |

**Practical advice.** One small, finished result in each direction is worth more than many unfinished ones. For example: (1) write a program that uses `QgsCoordinateTransform` to transform points from one CRS to another; (2) find that class in the source code and read its test; (3) package the same operation as a Processing algorithm.

<!-- ============================================================ -->
<!-- 3. Glossary                                                  -->
<!-- ============================================================ -->

# Glossary {#glossary .unnumbered}

Terms are sorted alphabetically by their English name, the form used in code and in the official documentation. The Georgian equivalent follows each term. The chapter in which the term is first discussed is given in parentheses.

**ABI (Application Binary Interface)** — ბინარული ინტერფეისი.
The conventions that govern how already compiled code interacts at the machine-code level: the size and memory layout of data types, the function calling convention, name mangling, and the layout of virtual-method tables. If two libraries are ABI-compatible, one works with the other without recompilation. An API may remain unchanged while the ABI changes (for example, when a data member is added to a class). A C++ plugin should therefore be built against the QGIS version in which it will be used, unless binary compatibility between versions is guaranteed by the documentation.

**API (Application Programming Interface)** — პროგრამული ინტერფეისი.
The set of classes, functions and types, together with the description of their behavior, through which one software component uses the capabilities of another without knowledge of its internal implementation. The QGIS C++ API is declared in header files and published at `api.qgis.org`; PyQGIS is the Python version of the same API. (Ch. 01)

**Build system** — აწყობის სისტემა.
A tool that manages the steps required to produce an executable program or library from source files: which file is compiled with which options, which libraries are linked, and in what order. CMake describes a project independently of the platform and generates files for a specific tool (Make, Ninja, Visual Studio). (Ch. 12)

**C++**.
A general-purpose, statically typed, compiled programming language standardized as ISO/IEC 14882. It combines procedural, object-oriented and generic programming and allows direct control of memory. The QGIS core is written in C++; this book uses the C++17 standard. (Ch. 01)

**CMake**.
An open-source, cross-platform build-system generator. A project is described in a `CMakeLists.txt` file; QGIS itself is built with CMake. (Ch. 12)

**Compiler** — კომპილატორი.
A program that translates source code into machine code (an object file) and, in doing so, checks the rules of the language — syntax, type compatibility, `const` correctness. Typical C++ compilers are GCC (`g++`), Clang (`clang++`) and MSVC (`cl`). A compiler error means that the program cannot be built at all. (Ch. 01)

**CRS (Coordinate Reference System)** — კოორდინატთა სისტემა.
A set of rules that relates the numeric values of coordinates to specific locations on the Earth's surface: it comprises a datum (ellipsoid), units of measurement and, where applicable, a map projection. The same numbers denote different locations in different CRSs. In QGIS it is represented by the class `QgsCoordinateReferenceSystem`. (Ch. 12)

**Dangling pointer** — ჩამოკიდებული მაჩვენებელი.
A pointer that still holds the address of an object that has already been destroyed. Using it results in undefined behavior: the program may appear to work, produce wrong results or crash. (Ch. 04)

**Ellipsoidal area** — ელიფსოიდური ფართობი.
An area computed on the surface of a model of the Earth (an ellipsoid) and expressed in units of area (e.g. square meters). In QGIS it is computed with `QgsDistanceArea`. It differs from the planar area, which is computed in the coordinates of the CRS. (Ch. 12)

**Feature** — (გეოგრაფიული) ობიექტი.
A single record of a vector layer: a unique identifier, a geometry and attribute values. Represented by the class `QgsFeature`; its attributes are stored in `QgsAttributes`. (Ch. 01, 10, 11)

**Geometry** — გეომეტრია.
The spatial description of a feature: a point, line, polygon or their multi-part forms, as sequences of coordinates. In QGIS, `QgsGeometry` is a container class that provides operations (area, buffer, intersection); internally it holds an object derived from `QgsAbstractGeometry`. (Ch. 11)

**Header file** — header ფაილი.
A file (usually `.h`) containing declarations of classes and functions — the interface — that is included in other files with the `#include` directive. The implementation resides in a `.cpp` file. The QGIS API documentation is generated from header files. (Ch. 03)

**Inheritance** — მემკვიდრეობა.
A relationship between classes in which a new (derived) class acquires the members of an existing (base) class and may extend them or override its virtual methods. A derived object can be used wherever an object of the base class is expected. For example, `QgsVectorLayer` and `QgsRasterLayer` derive from `QgsMapLayer`. (Ch. 07)

**Lambda** — ლამბდა გამოსახულება.
An unnamed function object written directly at the point of use, which can capture variables from the enclosing scope. Used with algorithms (`std::sort`, `std::count_if`) and with Qt's `connect`. (Ch. 09, 10)

**Linker** — ლინკერი (დამკავშირებელი).
A program that combines the object files produced by the compiler and the required libraries into one executable or library, resolving function calls to their definitions. The error `undefined reference` comes from the linker: the function is declared, but the library containing its definition has not been linked. (Ch. 01, 12)

**Memory management** — მეხსიერების მართვა.
The rules for allocating and releasing memory for objects, and the assignment of responsibility for following them. In C++, automatic (stack) objects are destroyed when their scope ends; destroying dynamic (heap) objects is the duty of their owner — directly (`delete`), through a smart pointer, through Qt's parent–child tree, or according to QGIS ownership rules (e.g. `QgsProject::addMapLayer`). (Ch. 08)

**Namespace** — სახელთა სივრცე.
A mechanism for grouping names that prevents conflicts between identical names; members are accessed with the `::` operator (e.g. `std::vector`). (Ch. 03)

**nullptr**.
The C++11 keyword denoting a pointer that points to no object. Many QGIS methods return `nullptr` when there is no result (e.g. when no layer is active), so the result must be checked before use. (Ch. 04)

**Ownership** — მფლობელობა.
Responsibility for destroying a dynamic object. At any time an object should have exactly one clearly defined owner (or, with `std::shared_ptr`, a group of owners). Unclear ownership leads to memory leaks or double deletion. (Ch. 08)

**Planar area** — გეგმური ფართობი.
An area computed directly in the coordinates of the CRS, as if they lay on a plane. In a geographic CRS (degrees) the result is in square degrees and is not a physical unit of area. This is what `QgsGeometry::area()` computes. (Ch. 11, 12)

**Plugin** — პლაგინი.
A separately developed component that an application loads at run time and that extends its functionality without rebuilding the application. QGIS supports Python plugins and C++ plugins; a C++ plugin is a dynamic library that implements the `QgisPlugin` interface and exports the required functions (`classFactory` and others). (Ch. 12)

**Pointer** — მაჩვენებელი.
A variable whose value is the memory address of another object. It may be `nullptr` and may be redirected to another object; the object is accessed through the `*` and `->` operators. The existence of a pointer neither guarantees that the object is alive nor determines who owns it. (Ch. 04)

**Polymorphism** — პოლიმორფიზმი.
The ability of a single call (e.g. through a base-class pointer) to be executed by the method corresponding to the object's actual type. In C++ this is achieved with `virtual` methods overridden (`override`) in derived classes; the method to call is determined at run time. (Ch. 07)

**PyQGIS**.
The Python interface to the QGIS C++ API. The C++ classes of QGIS are made available to Python with the SIP tool, so class and method names are largely the same in both languages, although exact signatures may differ. (Ch. 01)

**QObject**.
The Qt base class that provides the signal–slot mechanism, the parent–child object tree (deleting a parent deletes its children), run-time type information (`qobject_cast`) and the property system. To use these features a class contains the `Q_OBJECT` macro and is processed by Qt's Meta-Object Compiler (moc). Many QGIS classes, such as `QgsMapLayer` and `QgsProject`, derive from `QObject`. (Ch. 07, 10)

**Qt**.
A cross-platform C++ framework for application development: graphical user interface, containers, strings (`QString`), event handling, files, networking and more. QGIS is built on Qt: QGIS 3.x uses Qt 5, QGIS 4 uses Qt 6. (Ch. 10)

**QVariant**.
A Qt class that holds a single value of one of many possible types, or an empty (NULL) value. In QGIS each attribute value is a `QVariant`. (Ch. 10)

**Raster** — რასტრი.
A representation of spatial data as a regular grid of cells (pixels), each holding a numeric value in one or more bands (e.g. elevation, reflectance). In QGIS a raster layer is represented by the class `QgsRasterLayer`. (Ch. 07)

**Reference** — მითითება.
An alternative name (alias) for an existing object. It must be bound to an object when initialized, cannot later be rebound to another object, and cannot be "empty". As a function parameter, `const T &` passes an object without copying it and without permission to modify it. (Ch. 05)

**Signal and slot** — სიგნალი და სლოტი.
Qt's mechanism for communication between objects. An object emits a signal when its state changes (e.g. a layer is added to the project); `connect` links that signal to one or more slots — functions or lambdas executed in response. The sender does not know who the receivers are. (Ch. 10)

**Smart pointer** — ჭკვიანი მაჩვენებელი.
A standard-library class that owns a dynamic object and destroys it automatically at the appropriate time: `std::unique_ptr` — sole ownership; `std::shared_ptr` — shared ownership with reference counting. Placing an object that is already owned by a Qt object tree or by a QGIS project into a smart pointer leads to double deletion. (Ch. 08)

**STL (Standard Template Library)** — სტანდარტული შაბლონების ბიბლიოთეკა.
The part of the C++ standard library comprising containers (`std::vector`, `std::map`), iterators and algorithms (`std::sort`, `std::accumulate`). (Ch. 09)

**Vector layer** — ვექტორული ფენა.
A layer consisting of features, each with a geometry (point, line or polygon) and attributes following a common schema. In QGIS it is represented by the class `QgsVectorLayer`; access to the data is provided by a data provider (e.g. `ogr`). (Ch. 01, 11, 12)

<!-- ============================================================ -->
<!-- 4. Bibliography                                              -->
<!-- ============================================================ -->

# Bibliography and References {#bibliography .unnumbered}

The bibliography is divided into sources actually used in the manuscript and recommended further reading. For online documentation, the version and the date of access are given, because such documentation has no fixed publication date.

<!-- include: ../../publishing/bibliography.md -->

<!-- ============================================================ -->
<!-- 5. QGIS C++ API index                                        -->
<!-- ============================================================ -->

# QGIS C++ API Index {#api-index .unnumbered}

The index lists the QGIS and Qt classes, methods, macros and libraries discussed in the book, with chapter references. Page numbers will be added after the final layout of the new edition.

<!-- include: ../shared/api-index.md -->

<!-- ============================================================ -->
<!-- 6. Code example index                                        -->
<!-- ============================================================ -->

# Code Example Index {#code-index .unnumbered}

The index lists every significant code example in the book: title, topic, chapter, source file, required dependencies and verification status. "Verified" means that the example was compiled and run and that its output matched the output printed in the book in the stated environment — not in every possible environment.

<!-- include: ../shared/code-examples.md -->

<!-- ============================================================ -->
<!-- 7. Errata and updates                                        -->
<!-- ============================================================ -->

# Errata and Updates {#errata .unnumbered}

The text and code of the book continue to be checked after publication. Errors found and their corrections are published on the companion website and incorporated into the next printing.

## How to report an error

1. Check whether the error is already listed below or on the website.
2. Open an issue in the project repository: https://github.com/GIS-Edu-Georgia/cpp-qgis-course/issues — or write to the author: [AUTHOR INPUT: contact address — B-07].
3. Please state: edition and language, chapter and page, a description of the error, and a suggested correction; for code, also the operating system, compiler, QGIS and Qt versions, and the full error message.

## List of corrections

<!-- include: ../shared/errata.md -->

<!-- ============================================================ -->
<!-- 8. About the author                                          -->
<!-- ============================================================ -->

# About the Author {#about-author .unnumbered}

<!-- Biography template. No facts have been invented; everything must be supplied by the author — B-01…B-05, B-07. -->

**{{meta.author.name_en}}** is [AUTHOR INPUT: professional role / position — B-03].

[AUTHOR INPUT: academic background — degree, field, institution — B-02]

[AUTHOR INPUT: teaching experience — subjects taught and where — B-04]

[AUTHOR INPUT: experience in GIS — B-03]

[AUTHOR INPUT: programming experience — languages, technologies — B-03]

[AUTHOR INPUT: research interests — B-05]

[AUTHOR INPUT: relevant projects — B-05]

[AUTHOR INPUT: contact information or professional website — B-07]

<!-- ============================================================ -->
<!-- 9. Companion website                                         -->
<!-- ============================================================ -->

# Companion Website {#companion-website .unnumbered}

The book has a companion website that brings together material that can be updated after the printed edition.

**Address:** {{meta.website.final_url}}
(current address: https://gis-edu-georgia.github.io/cpp-qgis-course/ ; repository: https://github.com/GIS-Edu-Georgia/cpp-qgis-course)

| Content | Status |
|---|---|
| Georgian edition | PDF of the first edition available; new edition in preparation |
| English edition | Planned |
| Online chapters | Currently online slides in Georgian (lectures 01–12); full online text planned |
| PDF downloads | Currently the first-edition PDF; PDFs of the new edition planned |
| Source code examples | In the repository: Chapter 12 project, sample data, checking script |
| Updates | Planned |
| Errata | Planned |
| Additional resources | Planned |

**QR code.** [The QR code will be inserted after the final address is confirmed — E-07. File: `assets/qr/`]

<!-- ============================================================ -->
<!-- 10. Colophon                                                 -->
<!-- ============================================================ -->

# Colophon {#colophon .unnumbered}

<!-- Only technologies actually used are recorded. The build system of the new edition has not yet been chosen (C-07). -->

| | |
|---|---|
| Edition | {{meta.edition.en}} |
| Build date | [inserted by the build system] |
| Print format | [TBD — working proposal: 8 × 10 in (203.2 × 254 mm); not final until the printer's specifications are confirmed — A-07, E-04] |
| Digital format | A4 PDF |
| Body typeface | [TBD — C-08] |
| Georgian typeface | [TBD — C-08] |
| Monospaced typeface (code) | [TBD — C-08] |
| Layout engine | [TBD — C-07] |
| PDF generation | [TBD — C-07] |
| Syntax highlighting | [TBD — C-07] |
| Diagram tools | [TBD — C-05] |
| Website technology | [TBD — C-07] |
| Manuscript format | Markdown, version control with Git |

**First edition** (for the record): text — Markdown; conversion to HTML — markdown-it and markdown-it-container; syntax highlighting — highlight.js; PDF — Google Chrome in headless mode via playwright-core, post-processed with pypdf; page size — 170 × 240 mm; typefaces — Sylfaen and Georgia (text), Segoe UI (headings), Cascadia Mono and Consolas (code); website — static HTML on GitHub Pages.

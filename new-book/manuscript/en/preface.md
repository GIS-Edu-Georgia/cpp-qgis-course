---
lang: en
part: front-matter
section: preface
status: DRAFT — awaiting the author's approval (C-09)
source: "Key statements supplied by the author; meaning unchanged. English equivalent of ../ka/preface.md."
---

# Preface {#preface .unnumbered}

## Origin of the book

The idea for this book arose in a university teaching environment. While teaching basic PyQGIS scripting, we repeatedly encountered situations in which program behavior and execution results were not sufficiently transparent. Some scripts produced unexpected results, and identifying the cause of an error or an application crash required deeper investigation.

Working with C++ makes it possible to examine implementation details that are less visible at the scripting level: object structures, types, references, pointers and memory management mechanisms. This experience created the need to understand QGIS at a deeper, programming level.

## A shortage of learning materials

While searching for learning materials, the author observed that most of the available books, video tutorials and other educational resources focus primarily on PyQGIS. Comprehensive and structured learning materials dedicated specifically to QGIS C++ development proved difficult to find; in the author's observation, only a very small number of online courses address the subject. This reflects the author's experience and observations during that search, not a claim that no such resources exist.

## PyQGIS and C++

PyQGIS is an important programming interface to QGIS. It enables the automation of workflows, data processing and the development of full-featured plugins, and for many tasks it is the most appropriate choice. At the same time, the core of QGIS is written in C++, and PyQGIS makes the classes of that core available to Python. Understanding the underlying C++ architecture therefore provides a deeper view of the platform.

Knowledge of C++ helps developers to:

- understand QGIS **classes and objects** — how they are related through inheritance and what their signatures in the API documentation mean;
- reason about **memory management** — who owns an object, when it is destroyed, and why misunderstanding this can crash a program;
- explain **API behavior** — why a method returns a pointer, a reference or a copy, and what that means for the caller;
- take first steps towards **native development** — stand-alone programs based on the `qgis_core` library, C++ plugins, and study of the QGIS source code.

This book does not regard Python as less important than C++. The two technologies serve different purposes and complement each other: Python often offers a faster and more flexible way to solve a task, while C++ shows how the core that both interfaces rely on actually works.

## Why this book was written

The author wanted to systematize accumulated knowledge and make it available as a structured reference. Programming knowledge is difficult to memorize completely: developers frequently return to technical concepts, API behavior, implementation details and code examples. A structured book reduces the time spent on repeated searches and provides an educational resource that can be used again and again.

The book also makes it easier to explain these topics to students and other interested developers, without having to reconstruct the same material each time.

## What the reader will gain

After completing the book, the reader will have:

- a **foundational understanding** of programming paradigms;
- an understanding of the **fundamental programming concepts** used in both compiled and interpreted languages;
- the ability to **read and understand** basic software modules, classes, functions and scripts;
- an **introductory** understanding of the QGIS C++ architecture;
- the ability to **locate and use** relevant parts of the QGIS C++ API independently;
- a **foundation** for developing digital products, QGIS plugins, modules and specialized GIS applications;
- the ability to **continue learning independently** through the official documentation and the source code.

The book provides a foundation, not complete professional mastery. It does not attempt an exhaustive description of every QGIS component or every feature of C++. Its aim is to give readers solid initial knowledge and an approach with which they can continue to develop on their own.

[AUTHOR INPUT: optional — a specific example from teaching practice that led to the idea for the book — C-10]

{{meta.author.name_en}}

[AUTHOR INPUT: place and date — E-03, A-04]

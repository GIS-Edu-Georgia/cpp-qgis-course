---
n: 01
title: Introduction — what is programming inside QGIS
ka: შესავალი: რა არის QGIS-ის პროგრამირება
eyebrow: Introduction
topics: programming and the API · PyQGIS and C++ · QGIS architecture · compilation · the first C++ program
---

QGIS is not just a program for visualizing and processing geographic data. It is an extensible geospatial platform: data management, spatial analysis, automation and the creation of new tools are all among its capabilities.

With PyQGIS we can automate workflows in Python and build our own solutions on top of QGIS functionality. When the goal becomes understanding the internal mechanisms of QGIS, working with the C++ API or creating a component closer to the core, knowing PyQGIS alone may no longer be enough.

This book is a guide in that direction: from the basic concepts of C++ (types, pointers, classes) to reading the QGIS Core API and a first practical project. The aim is that the reader learns not only to write code, but also to understand how software components are organized and how they interact.

**Versions.** The book serves two QGIS versions: **QGIS 3.44 LTR** (built on Qt 5) and **QGIS 4.x** (Qt 6). All examples are built with the **C++20** standard, because the QGIS 4 headers no longer compile as C++17. The QGIS and Qt code of Chapters 10 and 12 was built and run on both versions (QGIS 3.44.16 and 4.4.0); where the versions differ, the text points it out. The API documentation is separate for each version: `api.qgis.org/api/3.44/` and `api.qgis.org/api/` (4.x).

All practical examples in this edition are based on geographic data and cover fundamental components such as spatial layers, geographic features, coordinates and spatial properties (for example, areas).

## Who this book is for and why

### Why you might need C++

Not every PyQGIS user needs C++. Python is entirely sufficient for many tasks and is often the best choice. Knowing C++ is useful in specific situations:

| Task | Is PyQGIS enough? |
|---|---|
| Automating repetitive work, processing layers, ordinary plugins | Yes |
| Understanding the QGIS C++ documentation (`api.qgis.org`), reading signatures | Knowing C++ helps a lot |
| A component close to the core, special performance, changing or contributing to QGIS | C++ is usually required |

### What you will learn

- The basic concepts of C++: types, functions, pointers and references, classes and inheritance, memory management, the STL;
- The part of Qt you need to read QGIS code;
- Reading the `api.qgis.org` documentation on your own;
- A first practical project: a program based on `qgis_core` and a C++ plugin that you enable in QGIS.

### Prerequisites and expected outcome

The book is written for readers who are meeting programming for the first time. All you need beforehand is basic GIS knowledge (layer, feature, coordinate). Knowing Python and PyQGIS is helpful but not required: every term is explained here. After finishing the book you will be able to read C++ code, understand the QGIS API pages and build a simple library-based program.

### How to use the book

The chapters are built in sequence: each new chapter relies on the concepts of the previous one, so beginners are best served by reading the book from the start, in order. The environment you need, by chapter:

| Chapters | What you need |
|---|---|
| 01–09 | Only a C++ compiler (or an online compiler) |
| 10 | Qt (most examples compile without QGIS too) |
| 11 | A browser for `api.qgis.org` |
| 12 | The QGIS development packages and Qt |

### Data and license

The practical examples use open **OpenStreetMap** data (an extract for Imereti, the file `data/imereti_sample.gpkg`, about 2 MB), so you will not need to search for or download anything. Data: © OpenStreetMap contributors, license ODbL 1.0 (`openstreetmap.org/copyright`); source: Geofabrik GmbH. The full description of the data and the license terms are in Chapter 12.

There are exercises at the end of each chapter. You can run the examples of Chapters 02–09 on their own, without QGIS, and the best way to learn is to type the code yourself and change it.

::: note What the book does not promise
This is not an exhaustive description of every QGIS component, nor a complete C++ course. It gives you a foundation and a first practical project from which you can continue on your own.
:::

::: speaker
Run a short poll: who has written Python? Who has seen `api.qgis.org`? Use the answers to decide how much detail the next slides need. Stress that not every PyQGIS user needs C++.
:::

## What programming is and what we are learning

A **program** is a sequence of instructions that a computer carries out. We write the instructions as text, in a special language. This text is called **source code**, and the language a **programming language**.

::: analogy A recipe
Source code is like a recipe: it says step by step what the cook should do. Here the cook is the computer, and it does exactly and only what is written; it guesses nothing "by itself".
:::

QGIS is a GIS program that we use to draw maps and for spatial analysis. It is itself a program, and its code is open. There are three levels at which you can work with it through code:

| Level | Language | What we can do |
|---|---|---|
| 1. The QGIS Python console and scripts | Python (PyQGIS) | Automate repetitive work: processing layers, export |
| 2. Plugins | Python | Add new buttons and tools |
| 3. The QGIS core | C++ | Change or extend the program itself, build fast or closed components |

This book leads us towards the third level: we learn C++ to the extent we need to understand the QGIS core.

### What an API is

An **API** (Application Programming Interface) is a "menu" for the programmer: a list of the functions and classes a library has and how to call them. The QGIS API is described on the website `api.qgis.org`. The main goal of this book is to understand these pages.

## PyQGIS and the C++ API: one core, two interfaces

**PyQGIS** is the way to use QGIS from Python. It is not a separate library. The QGIS core is written in C++, and the Python classes are mostly generated automatically (with SIP) from the same C++ classes. That is why the names and the logic are mostly the same: `QgsVectorLayer`, `QgsFeature`, `QgsGeometry`.

::: note To be precise
The two APIs mostly match, but they are not identical: some overloads, types or methods exist only in C++, and some appear in a different form in Python. So the last word always belongs to the documentation of the specific version.
:::

A **library** is a collection of ready-made code that we use in our own program so that we do not have to write everything from scratch. A **class** is a "blueprint" of some object (for example, a vector layer); we get to know classes in detail in Chapter 06.

### What is SIP?

**SIP (Python–C++ Binding Generator)** is a tool that makes classes and functions written in C++ usable from Python. In QGIS, SIP is used to generate the connecting code between the C++ classes and the Python interface.

The QGIS core is written in C++, and PyQGIS gives access to this core's functionality from Python. SIP creates a connecting layer through which Python code can use the QGIS C++ classes and methods.

For example, in PyQGIS we can use the following classes:

- `QgsVectorLayer` — represents and manages a vector layer;
- `QgsFeature` — represents a geographic feature;
- `QgsGeometry` — represents and processes geometric data.

These classes correspond to the QGIS C++ API, and they are used from Python through the connecting code generated by SIP.

**Important:** SIP itself is neither PyQGIS nor the QGIS core. It is one of the technologies through which the C++-based functionality of QGIS becomes available from Python.

::: analogy A guide in two languages
Imagine a map of Georgia in two languages. The towns and roads are the same; only the language of the labels differs. PyQGIS is the map "with Georgian labels", the C++ API is "the original".
:::

In the end, the main logic of QGIS (layer, feature, geometry) is the same in both languages. What is new in C++ is the **grammar**: types, pointers, compilation. That is exactly what we will study.

## QGIS architecture

The QGIS source code is divided into several libraries:

| Folder | Library | What it contains | Geo example |
|---|---|---|---|
| `src/core/` | `qgis_core` | Geometry, CRS, layers, attributes, rendering | `QgsGeometry`, `QgsCoordinateReferenceSystem` |
| `src/gui/` | `qgis_gui` | Widgets and dialogs | A layer selection combo box |
| `src/analysis/` | `qgis_analysis` | Geoprocessing and analysis | Buffer, intersection |
| `src/app/` | `qgis` | The desktop program itself | Menu, toolbar |

::: tip Remember
`core` does not know about the interface, while `gui` relies on `core`. That is why you can use `core` without windows, even on a server.
:::

### What `core` and `gui` mean

- `core` — the main functionality of QGIS: processing geographic data, spatial layers, geometries, coordinate reference systems and more.
- `gui` — functionality related to the graphical interface: the map window, dialogs, buttons and interaction with the user.

### What "`core` does not know about the interface, while `gui` relies on `core`" means

It means that the functionality of `core` does not depend on the graphical interface. It can process geographic data without any map window or other graphical elements existing on the screen at all.

On the other hand, `gui` uses the capabilities of `core` to present these data visually to the user and to provide interaction with them.

| Layer | What it contains | Direction |
|---|---|---|
| **GUI** | Map display, buttons, dialogs | Uses `core` ↓ |
| **Core** | Layers, geometries, spatial calculations | Does not know `gui` |

Direction of dependency: **GUI → Core**. `core` does not need the GUI.

### Why this matters

Imagine you need to process one million geographic features on a server, without opening a map window. Using `core` you can:

- read geographic layers;
- calculate areas and distances;
- filter geographic features;
- process data and save the results.

These tasks do not need a graphical interface. For example, in PyQGIS:

```python
from qgis.core import QgsApplication, QgsVectorLayer

# Initialize QGIS without a graphical interface
app = QgsApplication([], False)
app.initQgis()

# Create a vector layer
layer = QgsVectorLayer(
    "/data/roads.gpkg|layername=roads",
    "roads",
    "ogr"
)

if layer.isValid():
    print("Layer loaded successfully")
    print("Number of features:", layer.featureCount())

app.exitQgis()
```

Here `QgsApplication([], False)` indicates that QGIS works without a graphical interface. This is often called **headless** mode.

::: note Note
Working without a graphical interface does not mean that QGIS no longer needs to be initialized. The environment has to be prepared correctly, and specific operations may need additional dependencies.
:::

::: tip What to remember
- `qgis.core` contains the main functionality of QGIS.
- `qgis.gui` contains the functionality related to the graphical interface.
- `gui` uses `core`, but `core` does not depend on `gui`.
- That is why `core` can be used on a server and without a graphical interface, given proper initialization.
:::

The main idea: QGIS is not only a desktop application. Its core geospatial functionality can be used in server programs, automation scripts and data processing workflows.

## The same task in two languages

The task: print the name of every feature in a layer. First, the terms we will meet in the code:

| Term | What it means |
|---|---|
| Layer (`layer`) | One data set on the map, for example a layer of rivers |
| Feature (`feature`) | One record of a layer: geometry and attributes, for example one river |
| Attribute | One property of a feature, for example the `name` field |
| Iterator (`iterator`) | A "reporter" that hands us the features of a layer one by one |

Let us first see the logic in C++. Each line is explained separately:

```cpp
QgsVectorLayer *layer =
  qobject_cast<QgsVectorLayer *>(iface->activeLayer());   // 1
QgsFeatureIterator it = layer->getFeatures();            // 2
QgsFeature feature;                                       // 3
while (it.nextFeature(feature)) {                         // 4
  qDebug() << feature.attribute("name").toString();       // 5
}
```

1. We take the layer currently selected on the map and state that it is a vector layer (`*` and `qobject_cast` are explained in Chapters 04 and 07);
2. We ask the layer for an iterator over its features;
3. We create an empty feature into which each one will be written;
4. As long as there is a new feature (`nextFeature`), the loop repeats;
5. We print the feature's `name` attribute.

If you know Python, here is the same result for comparison:

::: compare
```python
layer = iface.activeLayer()
for feature in layer.getFeatures():
    print(feature["name"])
```

```cpp
QgsVectorLayer *layer =
  qobject_cast<QgsVectorLayer *>(iface->activeLayer());
QgsFeatureIterator it = layer->getFeatures();
QgsFeature feature;
while (it.nextFeature(feature)) {
  qDebug() << feature.attribute("name").toString();
}
```
:::

The names are the same in both (`getFeatures`, `attribute`). C++ adds types (`QgsVectorLayer`), the `*` sign, `;` at the end of every instruction, and the type conversion `qobject_cast`. We will go through each of them separately in this book.

## How compilation works

A computer cannot read text written by a human directly. It needs **machine code**, a sequence of zeros and ones.

A C++ program is **compiled**: a **compiler** turns the source code into a single file that the computer runs directly. This file is called an **executable**; on Windows it is an `.exe`.

```
source code (.cpp)  →  compiler  →  executable  →  run
```

::: analogy Translation
Imagine a book you wrote in Georgian. The compiler is a professional translator: it translates the whole book in advance and gives you back a finished English version. After that the reader reads the finished text. The translator is no longer needed.
:::

In reality building has two parts: **compilation** (each `.cpp` file is turned into machine code separately) and **linking**, when these parts and the libraries they need are joined into one executable. When it runs, the program may also need **dynamic libraries** (`.dll`, `.so`), which are stored as separate files and loaded at run time.

So the process has two stages: first **build**, then **run**. If the code contains an error, the compiler tells us during the build, and the program is not created at all. This is good: the error is visible before anyone uses the program.

::: note Interpreter
Python does not need to be translated before we run it: a program called an **interpreter** reads the code line by line and executes it immediately. This is convenient, but slower, and the text of the code stays with whoever runs it.
:::

## Setting up the environment

To write and run C++ code you need three things:

| What | For what | Example |
|---|---|---|
| **Editor** | Reading and writing code | Visual Studio Code, Qt Creator |
| **Compiler** | Translating the code | `g++` (GCC) |
| **Terminal** | Typing commands | PowerShell, a Linux terminal |

To install the compiler **on Linux** (Ubuntu/Debian) (C++20 needs GCC 10 or newer; the book was checked with GCC 13.3 and 15.2):

```bash
sudo apt install g++
g++ --version
```

**On Windows with Visual Studio (MSVC).** If you have Visual Studio (Community) with the "Desktop development with C++" component, you do not need a separate compiler. Open "Developer PowerShell for VS" (or run `vcvars64.bat` in an ordinary terminal) and build:

```bash
cl /nologo /std:c++20 /EHsc /utf-8 main.cpp
.\main.exe
```

`/std:c++20` enables C++20, `/EHsc` the standard handling of exceptions, and `/utf-8` makes sure Georgian text in the code is read correctly. In VS Code the "C/C++" and "CMake Tools" extensions use the same compiler. In the first version of the book the examples of Chapters 02–09 were tested this way with C++17. [TO VERIFY: not checked with C++20 on MSVC for this edition — D-02]

**On Windows with MSYS2** (the GCC compiler) the simplest route is msys2.org: install it and run `pacman -S mingw-w64-ucrt-x86_64-gcc` in its terminal. Then add `C:\msys64\ucrt64\bin` to the system `Path` and check `g++ --version` in a new terminal. If a version is printed, the environment is ready.

::: tip If you could not install it
To get started you can run code with an online compiler (for example, onlinegdb.com or godbolt.org); select C++20 there. Chapters 02–09 and most examples of Chapter 10 do not require QGIS to be installed.
:::

## The first C++ program

Create a file `main.cpp` and write:

```cpp main.cpp
#include <iostream>

int main() {
    std::cout << "Hello, Georgia!" << std::endl;
    return 0;
}
```

In a terminal, in the same folder:

```bash
g++ -std=c++20 main.cpp -o hello
./hello
```

The first command compiles `main.cpp` and creates the executable `hello` (`-std=c++20` selects the book's standard, `-o` means "name of the output file"). The second command runs it. (In Windows PowerShell, run `.\hello.exe`.)

```output
Hello, Georgia!
```

### Line by line

| Line | What it does |
|---|---|
| `#include <iostream>` | "Load the part of the standard library that prints text to the screen" |
| `int main() { ... }` | The program's entry point: execution starts here. `int` means the function returns an integer |
| `std::cout << "..."` | Prints text to the screen. `<<` "passes" the text into the output stream |
| `std::endl` | Moves to a new line |
| `return 0;` | The program finishes and reports that everything is fine (`0` = success) |
| `;` | The sign that ends every instruction |

::: warn Common mistakes
The program will not build if you missed a `;`, forgot a closing brace `}` or misspelled the name `main`. Always read the line number in the compiler's message: it shows you where to start looking.
:::

## Python vs C++ at a glance

A table for those who know Python. If you do not, just note what the C++ side is:

| | Python / PyQGIS | C++ / QGIS Core |
|---|---|---|
| Running | Interpreter, directly | Compile, then run |
| Types | Dynamic: `x = 5` | Static: `int x = 5;` |
| Memory | Automatic | Manual, or with smart pointers |
| Errors | At run time | Mostly at compile time |
| Speed | Often slow, convenient | Often high, but it depends on the code (C++ is not automatically fast) |
| Form of the code | `.py` is plain text | The result is binary; recovering the source code is hard, but not impossible |

## Exercises and summary

::: exercise Exercises
1. Open `api.qgis.org`, find the class `QgsFeature` and write down the names of three methods.
2. Install a compiler and run `g++ --version`. **Check:** the version should be 10 or newer (C++20).
3. Write and run the "Hello" program, but print the name of your town.
4. Add a second line: `Population: 1100000` (the approximate population of Tbilisi).
5. Delete one `;` on purpose and read the compiler's message.
:::

::: summary Summary
- A program = instructions; source code = the text of these instructions.
- An API is a library's "menu"; the QGIS API is described on `api.qgis.org`.
- PyQGIS and the C++ API are the same classes in different languages.
- `core` — logic, `gui` — interface, `app` — the program.
- C++ code is compiled: source code → compiler → executable.
:::

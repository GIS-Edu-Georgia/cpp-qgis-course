---
n: 03
title: Functions and namespaces
ka: ფუნქციები და namespace
eyebrow: Fundamentals
topics: what a function is · parameters and return values · overloads · default arguments · .h/.cpp split · namespace and ::
---

A program is large, and we use the same calculation in many places. If we write it again each time, the code grows and so do the errors. So we write the repeated part once and give it a name. Such a named part is called a **function**.

## What a function is

::: analogy A tool
A function is a tool that you hand something (input) and that gives you something back (output). You give an area tool a width and a length and get the area. How it works inside does not concern us when we call it.
:::

We write functions for two reasons: not to repeat the same code in many places, and to divide the program into easily understood parts. The `main()` we keep meeting is also a function, the program's main function.

## Anatomy of a function

```cpp
double calculateArea(double width, double height) {
    return width * height;
}
```

| Part | In the example | Meaning |
|---|---|---|
| Return type | `double` | What kind of value it gives back |
| Name | `calculateArea` | How we call it |
| Parameters | `double width, double height` | What we must pass (each has a type) |
| Body | `{ ... }` | What the function does |
| `return` | `return width * height;` | Returns the result to the caller and ends the function |

A call looks like this: `calculateArea(5.0, 10.0)`. The values passed in the parentheses are called **arguments**; in the function's signature they are called **parameters**. If a function returns nothing, its return type is `void` ("nothing").

::: warn A common mistake
When defining a function, do not put a `;` after the parentheses: `double f(double a); { ... }` is wrong. The `;` turns the function into a "declaration", and the braces no longer belong to the function.
:::

## namespace — a folder for names

Imagine a large project in which two different libraries both have a function `calculateArea`. How should the compiler tell them apart? A **namespace** solves this problem.

::: analogy Folders on a computer
Two folders (`ProjectA`, `ProjectB`) can each contain a file with the same name, `data.txt`. There is no conflict, because the address is different. A `namespace` is exactly such a folder for code.
:::

```cpp area.cpp
#include <iostream>

namespace GIS {
    double calculateArea(double width, double height) {
        return width * height;
    }
}

int main() {
    double area = GIS::calculateArea(5.0, 10.0);
    std::cout << "Area: " << area << std::endl;
    return 0;
}
```

```output
Area: 50
```

Here the function is placed in the `GIS` namespace. When calling it we write `GIS::calculateArea(...)`.

`::` is called the **scope resolution operator** and means "go into this namespace and take it from there". It is the same idea as in `std::cout`, which we have already been using: `std` is the name of the C++ standard library's namespace (standard), and `cout` is an object inside it.

::: tip In QGIS
`Qgis::WkbType`, `Qgis::DistanceUnit` — this is the `Qgis` namespace. Classes, on the other hand, have the `Qgs` prefix: `QgsFeature`, `QgsProject`. A prefix is also a kind of namespace, in the old style.
:::

## Overloads — one name, different parameters

In C++ several functions can share the same name if their parameters differ. This is called an **overload**. The compiler itself chooses the right one by the number and types of the arguments.

```cpp overload.cpp
#include <iostream>

namespace GIS {
    double calculateArea(double width, double height) {
        return width * height;                 // rectangle
    }
    double calculateArea(double radius) {
        return 3.14159 * radius * radius;      // circle
    }
}

int main() {
    std::cout << GIS::calculateArea(5.0, 10.0) << "\n";
    std::cout << GIS::calculateArea(10.0) << "\n";
    return 0;
}
```

```output
50
314.159
```

The first call has two arguments and takes the rectangle version, the second has one argument and takes the circle version. The QGIS API is full of such overloads: for example, a `QgsPointXY` can be created in several different ways.

## Default parameters

A parameter can have a default value. If we do not pass the argument, the default is used.

```cpp units.cpp
#include <iostream>

double toMeters(double value, double factor = 1.0) {
    return value * factor;
}

int main() {
    std::cout << toMeters(2.5, 1000.0) << "\n";   // kilometres -> metres
    std::cout << toMeters(7.0) << "\n";            // already in metres
    return 0;
}
```

```output
2500
7
```

In the first call we pass 2.5 km and a conversion factor of 1000. In the second we did not pass a factor, and `1.0` was used. Only the last parameters can have default values. This is very common in QGIS; for example, `getFeatures()` can also be called without a parameter.

## Distance between two points

```cpp distance.cpp
#include <iostream>
#include <cmath>

namespace GIS {
    double distance(double x1, double y1, double x2, double y2) {
        return std::hypot(x2 - x1, y2 - y1);
    }
}

int main() {
    std::cout << GIS::distance(0.0, 0.0, 3.0, 4.0) << "\n";
    return 0;
}
```

```output
5
```

`std::hypot(a, b)` is `√(a² + b²)`, i.e. Pythagoras' theorem: the distance in planar (Cartesian) coordinates.

::: warn Only for flat coordinates
This function is correct when the coordinates are on a flat plane (for example, in metres, in UTM). In geographic coordinates (latitude/longitude in degrees) such a Euclidean distance does not give the real distance, because a degree has a different length at different latitudes. In that case we use `QgsDistanceArea` in QGIS (Chapter 12).
:::

The points (0,0) and (3,4) are the sides 3 and 4 of a triangle, and the hypotenuse is 5. `<cmath>` is the library of mathematical functions.

## Several functions in one file

Now everything together: one namespace and three functions that concern one parcel.

```cpp parcel_tools.cpp
#include <cmath>
#include <iostream>

namespace GIS {
    double area(double width, double height) {
        return width * height;
    }
    double perimeter(double width, double height) {
        return 2.0 * (width + height);
    }
    double distance(double x1, double y1, double x2, double y2) {
        return std::hypot(x2 - x1, y2 - y1);
    }
}

int main() {
    std::cout << "Area: " << GIS::area(20.0, 15.0) << "\n";
    std::cout << "Perimeter: " << GIS::perimeter(20.0, 15.0) << "\n";
    std::cout << "Diagonal: " << GIS::distance(0.0, 0.0, 20.0, 15.0) << "\n";
    return 0;
}
```

```output
Area: 300
Perimeter: 70
Diagonal: 25
```

The diagonal of a 20 × 15 m parcel is √(20² + 15²) = √625 = 25 m.

## .h and .cpp files

In a large project, a function's **declaration** (what it is called, what goes in and what comes out) and its **definition** (how it works) are in separate files:

- **The `.h` (header) file** — the declaration, a kind of "table of contents"; it tells the compiler that such a function exists and what types it has; other files use it;
- **The `.cpp` file** — the definition, the code itself.

This split is not a mechanical division of files but a **separation of interface and implementation**: the caller needs only the interface (what it does); how it works inside is not the caller's business.

The whole QGIS source code is built this way, and `api.qgis.org` is generated precisely from the `.h` files. That is why you will often read these files.

```cpp gis_utils.h
#pragma once

namespace GIS {
    double distance(double x1, double y1, double x2, double y2);
}
```

```cpp gis_utils.cpp
#include "gis_utils.h"
#include <cmath>

double GIS::distance(double x1, double y1, double x2, double y2) {
    return std::hypot(x2 - x1, y2 - y1);
}
```

```cpp main.cpp
#include <iostream>
#include "gis_utils.h"

int main() {
    std::cout << GIS::distance(0.0, 0.0, 3.0, 4.0) << "\n";
}
```

Both `.cpp` files must be compiled together:

```bash
g++ -std=c++20 main.cpp gis_utils.cpp -o gis
```

::: note
`#include <...>` — a system library, `#include "..."` — your own file. `#pragma once` protects a header file from being included twice.
:::

## Exercises and summary

::: exercise Exercises
1. Write `GIS::perimeter(double width, double height)` (the perimeter of a rectangular parcel) and check it for 5 × 10 (you should get 30).
2. Add an overload for a square: `perimeter(double side)`.
3. Calculate the distance between the points (2, 3) and (6, 6) (you should get 5).
4. Move the functions into the files `gis_utils.h` / `gis_utils.cpp` and run the program.
:::

::: summary Summary
- A function = a named set of instructions written once; it takes arguments and returns a result.
- A function = return type + name + typed parameters.
- A `namespace` protects names from conflicts, and `::` goes into it.
- Overloads and default parameters are everywhere in the QGIS API.
- `.h` — declaration, `.cpp` — definition.
:::

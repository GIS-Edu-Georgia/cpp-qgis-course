---
n: 02
title: Types and variables
ka: ტიპები და ცვლადები
eyebrow: Fundamentals
topics: variable · int · double · bool · auto · const · type conversion · coordinates and precision
---

In this chapter we learn how a program stores data: coordinates, the number of features, the name of a layer. This is the basis of everything: every line of QGIS code stores or moves some piece of data.

## What a variable is

A **variable** is a place reserved in the computer's memory that has a name and in which we store data. By that name we later find and change the data.

::: analogy A box and a label
A variable is a labelled box. The label carries the name (`lat`), and inside the box there is a value (`41.7151`). The shape of the box determines what fits inside: one holds only a whole number, another a decimal, a third text.
:::

C++ is a **strongly typed** language: we write the shape of the box (the **type**) in advance. This way the compiler knows how much memory to give the variable and which operations are allowed. Without a type, no variable is created.

## Creating a variable

Creating a variable is called a **declaration**. The formula is simple:

```
type  name  =  initial_value;
```

```cpp
double lat = 41.7151;       // a decimal number
int vertexCount = 12;       // a whole number
bool isValid = true;        // true or false
```

- `double`, `int`, `bool` — types;
- `lat`, `vertexCount`, `isValid` — names we chose;
- `=` — "put this into the box" (assignment, not mathematical equality);
- `;` — the end of the instruction;
- `//` — a **comment**: text the compiler ignores and that is only for people.

::: note Naming rules
A name can contain letters, digits and `_`, but it does not start with a digit (`2lat` is invalid). Case matters: `Lat` and `lat` are different variables. In QGIS, names are written in "camel" style: `vertexCount`, `isValid`, i.e. the first word is lower case and each following word starts with a capital letter.
:::

If you know Python, for comparison:

::: compare
```python
lat = 41.7151
vertex_count = 12
is_valid = True
```

```cpp
double lat = 41.7151;
int vertexCount = 12;
bool isValid = true;
```
:::

## Basic types

| Type | What it stores | Geo example |
|---|---|---|
| `int` | A whole number | `int vertexCount = 12;` |
| `double` | A decimal number (high precision) | `double lat = 41.7151;` |
| `bool` | `true` or `false` | `bool isValid = true;` |
| `char` | One character | `char hemisphere = 'N';` |
| `std::string` | Text | `std::string city = "Batumi";` |
| `qint64` (a Qt type) | A very large whole number | Millions of features in a layer |

An `int` usually holds numbers up to about ±2 billion, so for very large counts (the number of features in a large layer) QGIS uses `qint64`. If a number exceeds the range of its type, the result will be wrong (**overflow**). The size of a container is returned as another type, `std::size_t` (or `size_t`): a non-negative whole number intended for sizes and indexes (you will meet it in Chapter 05). The text type that we actually meet in QGIS (`QString`) is introduced in Chapter 10.

::: tip For coordinates
We always store coordinates in a `double`. QGIS's `QgsPointXY` contains exactly two `double`s inside.
:::

## Code with output

Now we print variables to the screen. `std::cout` is the output stream (from section 1.8), and `<<` chains the parts to be printed together. `"\n"` means "new line".

```cpp coords.cpp
#include <iostream>

int main() {
    double lat = 41.7151;
    double lon = 44.8271;
    int vertexCount = 12;
    bool isValid = true;

    std::cout << "Tbilisi: " << lat << ", " << lon << "\n";
    std::cout << "Vertices: " << vertexCount << "\n";
    std::cout << std::boolalpha << "Valid: " << isValid << "\n";
    return 0;
}
```

```output
Tbilisi: 41.7151, 44.8271
Vertices: 12
Valid: true
```

`std::boolalpha` tells the computer: print a `bool` as a word (`true`/`false`). Without it, `1` or `0` would be printed.

## const and auto

`const` (constant) means that we will not change the value afterwards. `auto` tells the compiler to work out the type itself from the right-hand side.

```cpp
const double EARTH_RADIUS_KM = 6371.0;   // the Earth's radius, does not change
auto area = 50.0;                         // the compiler works out: double
auto count = 12;                          // the compiler works out: int
```

::: warn Warning
A `const` variable gets its value only when it is created. An attempt to change it later causes a compile error. This is good: the error is visible before the code runs. `const` appears very often in QGIS code (see Chapter 05).
:::

## Integer division

This is the first pitfall: when both numbers are `int`, the result of the division is also an `int`, and the fractional part is simply cut off.

```cpp division.cpp
#include <iostream>

int main() {
    int totalHectares = 7;
    int parcels = 2;

    std::cout << totalHectares / parcels << "\n";
    std::cout << totalHectares / 2.0 << "\n";
    return 0;
}
```

```output
3
3.5
```

First we divided 7 hectares among 2 parcels and got `3` (not `3.5`), because both numbers are whole. In the second line `2.0` is a decimal, so the whole calculation is done in decimals and the result is `3.5`.

::: tip Rule
When calculating an average or an area, make sure at least one value is a `double`, or the result will be "cut off".
:::

## Precision and conversion

The computer stores decimals in the binary system and cannot represent some numbers exactly. It is the same problem as 1/3 = 0.3333… in the decimal system: it is infinite and has to stop somewhere. That is why comparing two decimals with `==` is not reliable.

```cpp precision.cpp
#include <iostream>
#include <cmath>

int main() {
    double a = 0.1 + 0.2;
    std::cout << std::boolalpha;
    std::cout << (a == 0.3) << "\n";
    std::cout << (std::abs(a - 0.3) < 1e-9) << "\n";

    int whole = static_cast<int>(3.99);
    std::cout << whole << "\n";
    return 0;
}
```

```output
false
true
3
```

Explanation:
- `a == 0.3` rightly answers `false`, because `0.1 + 0.2` is not exactly `0.3` in the computer;
- `std::abs(a - 0.3) < 1e-9` checks whether the difference between them is less than 0.000000001 (`std::abs` is the absolute value, and `1e-9` is 10⁻⁹), and the answer is `true`;
- `static_cast<int>(3.99)` is an **explicit conversion** from a decimal to a whole number, and the fractional part is simply cut off: `3`.

::: tip Rule
Compare decimals with a tolerance (`abs(a - b) < epsilon`). Make conversions explicit, with `static_cast<...>(...)`, so that everyone can see where information is lost.
:::

::: note `1e-9` is not universal
The threshold depends on the task. For coordinates in degrees, `1e-9` is very strict (about a hundredth of a millimetre), while values of thousands of metres given in metres need a different precision. Choose the threshold according to the precision that makes sense for your data.
:::

Tell apart three kinds of conversion: (1) an **explicit conversion** (`static_cast`), where you declare that the type changes; (2) **loss of precision**, where the fractional part is cut off or a large number fits into a smaller type only approximately (`double` → `int`, `double` → `float`); (3) **out of range**, where the value does not fit into the type at all.

## Exercises and summary

::: exercise Exercises
1. Declare variables for Batumi: latitude `41.6168`, longitude `41.6367`, population as an `int` (approximately 170000). Print them.
2. Imagine 5 parcels with a total area of 12 hectares. Calculate the average area correctly (`double`) and incorrectly (with `int`s). Compare.
3. What does `static_cast<int>(-2.7)` print? Guess first, then check.
4. Try to change `const double PI = 3.14;` later and read the compiler's message.
:::

::: summary Summary
- A variable = a named box in memory; the type = the shape of the box.
- Basic types: `int`, `double`, `bool`, `char`, `std::string`.
- Coordinates — `double`, counts — `int` or `qint64`.
- `int / int` gives an `int`.
- Decimals are compared with a threshold, not with `==`.
- `const` = does not change; `auto` = works out the type itself.
:::

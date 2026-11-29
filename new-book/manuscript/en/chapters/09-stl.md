---
n: 09
title: The Standard Template Library
ka: STL: კონტეინერები და ალგორითმები
eyebrow: Data structures
topics: vector · map · range-for · lambda · sort · count_if · accumulate
---

When working with geodata we have a lot of uniform data: the vertices of a polygon, the features of a layer, the population of regions. To store them we need a **container**: an object that holds many values. And to perform operations on it (sorting, searching, summing) there are **algorithms**.

The **STL** (Standard Template Library) is the C++ standard library for exactly these containers and algorithms. QGIS mostly uses Qt's containers (Chapter 10), but knowing the STL is still essential: the logic of both is the same, and many QGIS functions return STL types.

## vector — a dynamic array

`std::vector<T>` is a list: elements placed next to each other, reached by numbers (indexes, from 0), that grows as needed. The type of the elements is written in the angle brackets `<double>`: `std::vector<double>` is "a list of decimal numbers", `std::vector<Point>` "a list of points". All elements of one list have the same type.

If you know Python, it is the equivalent of `list`:

::: compare
```python
areas = [12.5, 7.0, 30.5, 4.0]
areas.append(9.0)
print(len(areas))
for a in areas:
    print(a)
```

```cpp
std::vector<double> areas = {12.5, 7.0, 30.5, 4.0};
areas.push_back(9.0);
std::cout << areas.size() << "\n";
for (double a : areas) {
  std::cout << a << "\n";
}
```
:::

| Operation | Python | C++ |
|---|---|---|
| Add | `append(x)` | `push_back(x)` |
| Size | `len(a)` | `a.size()` |
| Element | `a[0]` | `a[0]` |
| Last | `a[-1]` | `a.back()` |
| Clear | `a.clear()` | `a.clear()` |

::: tip Rule
In a loop over large elements, use `const auto &`: `for (const auto &feature : features)`. This way the element is not copied (Chapter 05).
:::

## map — key → value

`std::map<K, V>` stores "key → value" pairs, for example "town → population". We find a value quickly by its key, and the container automatically keeps the keys sorted in ascending order (similar to Python's `dict`). There are two types in the angle brackets: the key's and the value's.

```cpp map.cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> population = {
        {"Tbilisi", 1200000},
        {"Batumi", 170000},
        {"Kutaisi", 147000},
    };

    population["Rustavi"] = 125000;

    for (const auto &[city, people] : population) {
        std::cout << city << ": " << people << "\n";
    }
    return 0;
}
```

```output
Batumi: 170000
Kutaisi: 147000
Rustavi: 125000
Tbilisi: 1200000
```

`std::map` keeps its keys **sorted**. If you do not need sorting and only care about fast lookup, there is `std::unordered_map`: the order of its elements is not defined in advance.

Explanation: `population["Rustavi"] = 125000;` adds a new pair. In the loop `for (const auto &[city, people] : population)` we take both parts of each pair separately (`city` and `people`); this notation was new in C++17 and is called a **structured binding**. `const auto &` means "work out the type yourself, do not copy and do not change" (Chapter 05).

::: note
The population figures here are approximate and illustrative; the aim is to show the container.
:::

::: warn
`population["Poti"]` — if the key does not exist, the `map` silently creates a new entry with a zero value. To check whether a key exists, use `population.find("Poti") != population.end()` or `population.count("Poti")`.
:::

## Algorithms

`<algorithm>` and `<numeric>` give us ready-made operations: sorting, counting, summing.

```cpp algo.cpp
#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<double> areas = {12.5, 7.0, 30.5, 4.0};

    std::sort(areas.begin(), areas.end(),
              [](double a, double b) { return a > b; });

    for (double a : areas) std::cout << a << " ";
    std::cout << "\n";

    double total = std::accumulate(areas.begin(), areas.end(), 0.0);
    std::cout << "Total: " << total << "\n";
    std::cout << "Average: " << total / areas.size() << "\n";

    auto big = std::count_if(areas.begin(), areas.end(),
                             [](double a) { return a > 10.0; });
    std::cout << "Parcels > 10 ha: " << big << "\n";
    return 0;
}
```

```output
30.5 12.5 7 4 
Total: 54
Average: 13.5
Parcels > 10 ha: 2
```

Explanation: algorithms take a list in the form of a **range**: `areas.begin()` is the start, `areas.end()` is "one past the end". `std::sort` sorts; the third argument says how to compare two elements (here "the larger one goes first", so the order is descending). `std::accumulate` sums (starting from `0.0`). `std::count_if` counts how many elements satisfy a condition.

## lambda — a function without a name

`[](double a, double b) { return a > b; }` is a lambda: a small function written in place that needs no name. `[]` is the start, then come the parameters, then the function's body. (In Python it resembles `lambda a, b: a > b`.) Outside variables can be "captured" in the square brackets `[]`:

```cpp
double limit = 10.0;
auto isBig = [limit](double a) { return a > limit; };
```

In QGIS, lambdas are often used to connect to signals (Chapter 10).

## Searching

```cpp
auto it = std::find_if(areas.begin(), areas.end(),
                       [](double a) { return a > 20.0; });
if (it != areas.end()) {
    std::cout << "First > 20: " << *it << "\n";
}
```

`find_if` returns an **iterator**: something that points to an element (an object similar to a pointer). If no element was found, the result equals `areas.end()`, so we must always check this before using `*it` (as with a `nullptr` pointer). The same applies to `std::max_element`: on an empty list it returns `end()`. `*it` takes the value.

::: warn An empty container
On an empty list `std::accumulate` returns the initial value (`0.0`), while calculating the average with `total / areas.size()` would be a division by zero. So always check `if (!areas.empty())` before dividing.
:::

::: note QgsFeatureIterator is not an STL container
In QGIS, `QgsFeatureIterator` is built on the same idea (it hands us features one by one), but it is not an STL container: the features are not stored in memory in advance; they come from the data provider (a file or a database), and we go through them only once. That is why it usually has no `begin()`/`end()` and no STL algorithms; a `nextFeature(...)` loop is used instead.
:::

## Exercises and summary

::: exercise Exercises
1. Write a `std::vector<Point>` with five points and sort it by x with `std::sort`.
2. Create a `std::map<std::string, double>`: river → length in km (`{"Mtkvari", 1364}`, `{"Rioni", 327}`, `{"Alazani", 407}`). Find the longest one (consult the documentation for `std::max_element`).
3. Use `count_if` to count the rivers longer than 400 km.
:::

::: summary Summary
- `vector` = list, `map` = dict; both are typed.
- Algorithms take a `begin()`–`end()` range and a lambda.
- An iterator — a pointer-like object for moving through a container.
:::

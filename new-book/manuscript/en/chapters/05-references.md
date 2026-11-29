---
n: 05
title: References and const
ka: მითითებები (References) და const
eyebrow: Memory
topics: & as an alias · passing by value and by reference · const & · reading QGIS signatures
---

In the previous chapter we understood pointers. Alongside them, `&` appears everywhere in the QGIS API: `const QgsFeature &feature`. After this chapter you will read this entry without thinking.

First an important concept: a **copy**. When we give a function an object, C++ by default creates a copy of the object, and the function works on the copy. The original does not change, but creating the copy is slow and memory-hungry for a large layer. A reference spares us both problems.

## An alias

A reference is an **alias** for a variable: one object, two names.

```cpp alias.cpp
#include <iostream>

int main() {
    int featureCount = 100;
    int &ref = featureCount;     // ref is an alias for featureCount

    ref = 300;
    std::cout << featureCount << "\n";
    return 0;
}
```

```output
300
```

`int &ref = featureCount;` means: "`ref` is a second name for `featureCount`". Then `ref = 300` actually changes `featureCount`. Here the `&` is written next to the type and means "reference"; in the previous chapter `&x` (in front of a variable) meant "address". Both are the same symbol, but the meaning is determined by the position.

::: analogy A personal bank assistant
A personal service assistant is assigned to you once and for all. They do not change at every visit, and the post is never empty. A reference is exactly like that: it is born bound to a specific object, it cannot be re-bound to another, and it cannot be `nullptr`.
:::

## Pointer or reference?

| | Pointer `*` | Reference `&` |
|---|---|---|
| Can be empty | Yes, `nullptr` | No |
| Can be re-bound to another object | Yes | No |
| Reaching a member | `p->name` | `r.name` |
| When | The object may not exist | The object certainly exists |

::: tip In short
A pointer — when the object may not exist or may change. A reference — when the object certainly exists.
:::

## Passing to a function: a copy or the original

```cpp byref.cpp
#include <iostream>
#include <string>

struct Layer {
    std::string name;
    int featureCount;
};

void addByValue(Layer layer, int n) {
    layer.featureCount += n;          // changes the copy
}

void addByRef(Layer &layer, int n) {
    layer.featureCount += n;          // changes the original
}

int main() {
    Layer roads{"Roads", 100};

    addByValue(roads, 25);
    std::cout << "After value: " << roads.featureCount << "\n";

    addByRef(roads, 25);
    std::cout << "After ref: " << roads.featureCount << "\n";
    return 0;
}
```

```output
After value: 100
After ref: 125
```

In the first case the function received a **copy** of the object, and the original did not change. In the second, because of the `&`, it worked on the original itself. The terms: the first is called **pass by value**, the second **pass by reference**.

## const & — looking safely

If a function needs an object only for reading, we write `const T &`. No copy is made, and the function has no right to change the object through this reference.

::: note Two clarifications
(1) `const` restricts changes only **through this reference**; it does not mean the object is unchangeable for everyone: from another place, through another (non-`const`) reference, it can be changed. (2) `const &` does not always give a faster program: for small types (`int`, `double`) passing by value is usually just as good. The main benefit is avoiding an unnecessary copy of a large object and a clear intention for the reader of the code: "in this function I only read the object".
:::

```cpp perimeter.cpp
#include <iostream>
#include <vector>
#include <cmath>

struct Point {
    double x;
    double y;
};

double perimeter(const std::vector<Point> &ring) {
    double total = 0.0;
    for (size_t i = 0; i < ring.size(); ++i) {
        const Point &a = ring[i];
        const Point &b = ring[(i + 1) % ring.size()];
        total += std::hypot(b.x - a.x, b.y - a.y);
    }
    return total;
}

int main() {
    std::vector<Point> parcel = {{0, 0}, {10, 0}, {10, 10}, {0, 10}};
    std::cout << "Perimeter: " << perimeter(parcel) << "\n";
    return 0;
}
```

```output
Perimeter: 40
```

What this code does, line by line:

- `struct Point` — a point with two coordinates (as in the previous chapter);
- `std::vector<Point>` — a **list** (vector): many `Point`s together; we get to know lists in detail in Chapter 09. Here it represents the outline of a parcel, a sequence of vertices;
- `for (size_t i = 0; i < ring.size(); ++i)` — a **loop**: `i` starts at 0 and increases (`++i` means "add 1") until it equals the number of points. At each step we run the `{ ... }` block. `size_t` is a type used for counts;
- `ring[i]` — the `i`-th element of the list (counting starts at 0);
- `a` and `b` — two neighbouring points, i.e. one side of the outline;
- `std::hypot(...)` — the distance between `a` and `b` (Chapter 03);
- `total += ...` — the lengths of the sides are summed.

::: note
`(i + 1) % ring.size()` connects the last point to the first, i.e. it closes the outline (`%` is the remainder of a division). If `std::vector<Point> ring` were passed (without `&`), the whole list of points would be copied at every call.
:::

::: warn
Violating `const` is a compile error. `ring[0].x = 5;` will not compile in this function.
:::

## Reading QGIS signatures

Now these entries from the `api.qgis.org` pages are easy to read:

| Entry | How to read it |
|---|---|
| `QgsVectorLayer *layer` | The address of a layer; it may be `nullptr`, so check |
| `const QgsFeature &feature` | The object certainly exists; I read it, do not change it and do not copy it |
| `QgsGeometry &geometry` | The object exists, and the function has the right to change it |
| `const QString &name` | Text without a copy, for reading only |
| `QgsFeature feature` | A copy is received |

If you know Python, the same function in both languages:

::: compare
```python
def count_features(layer):
    return layer.featureCount()
```

```cpp
qint64 countFeatures(const QgsVectorLayer *layer) {
  return layer->featureCount();
}
```
:::

## Exercises and summary

::: exercise Exercises
1. Write `void expand(Parcel &p, double extra)`, which increases the area of a parcel. Check it in `main`.
2. Write `void printParcel(const Parcel &p)`. Try to change the area inside it and look at the compiler's error.
3. Write `double area(const std::vector<Point> &ring)` (the shoelace formula: `0.5 * |Σ (xᵢ·yᵢ₊₁ − xᵢ₊₁·yᵢ)|`). For the square parcel (0,0), (10,0), (10,10), (0,10) you should get 100.
:::

::: summary Summary
- `T &` — an alias; the object certainly exists.
- We pass an object to a function as the original with `&`, and for reading with `const &`.
- `T *` — a pointer, with a check for `nullptr`.
- Now you fully understand `const QgsFeature &feature`.
:::

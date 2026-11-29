---
n: 04
title: Pointers
ka: მაჩვენებლები (Pointers)
eyebrow: Memory
topics: memory and addresses · struct · & and * · -> · nullptr · dangling pointers
---

This is the most important topic. In the QGIS API, every second function has a `*` or a `->`: `QgsMapLayer *layer`, `layer->name()`. After this chapter they will make sense.

## Memory and addresses

When we create a variable, the computer prepares a place for it in memory (RAM). Imagine memory as a huge warehouse with countless boxes, each with an **address** (a number). The value of a variable lies in one of these boxes.

Until now we referred to a variable only by its name (`layerCount`). C++ can also tell us its **address**, and that is what a **pointer** is built on: a variable that stores not a value but the address of another variable.

::: analogy A courier
A courier has received a heavy parcel. Instead of carrying it to the recipient, the courier says: "the parcel is at this address in this warehouse". A pointer is exactly that **address**, not the parcel itself. Passing an address is much cheaper than copying a layer with millions of points.
:::

This is essential for QGIS: a layer can be huge, so we often pass functions not the layer itself but its address.

Two symbols:

| Symbol | Name | What it does |
|---|---|---|
| `&x` | address-of | Returns the address of `x` |
| `*p` | dereference | Goes to the address and reads the value |

A `*` next to a type means "this is a pointer": `int *ptr` means "a pointer to an `int`".

::: speaker
The courier analogy is central here: the address ≠ the parcel. Before moving to the code, ask the audience to explain why we do not want to copy a layer with millions of points.
:::

## The first pointer

```cpp ptr.cpp
#include <iostream>

int main() {
    int layerCount = 5;
    int *ptr = &layerCount;

    std::cout << "Layer count: " << layerCount << "\n";
    std::cout << "Address: " << ptr << "\n";
    std::cout << "Value at address: " << *ptr << "\n";
    return 0;
}
```

```output
Layer count: 5
Address: 0x7ffd5c3a1a24
Value at address: 5
```

Let us go through it:
- `int layerCount = 5;` — an ordinary variable;
- `int *ptr = &layerCount;` — `ptr` is a pointer, and the address of `layerCount` was written into it;
- `ptr` prints the address, while `*ptr` "goes to this address and takes out the value", i.e. `5`.

::: note
The address is different on every run and on every computer (on Windows it looks like this: `000000BF7C3BF970`). The value, however, is the same.
:::

Three lines = three facts: **what is there** (`5`), **where it is** (the address), **what we find there** (`*ptr`).

## struct — a type of your own

Many things do not fit into one variable. A layer has both a name and a number of features. In such a case we create a **struct**: a type that combines several variables.

```cpp
struct Layer {
    std::string name;      // the layer's name (text)
    int featureCount;      // the number of features
};

Layer rivers{"Rivers", 42};    // a new variable: name Rivers, 42 features
std::cout << rivers.name;      // we reach the members with a dot
```

`name` and `featureCount` are **members** of `Layer`. We reach a member of an object with a dot: `rivers.name`. We meet the more powerful version of a struct (a **class**) in Chapter 06.

## A pointer to an object: the arrow

A pointer often points to a whole object. Then, to reach a member, we use `->` (the arrow) instead of a dot.

```cpp layer_ptr.cpp
#include <iostream>
#include <string>

struct Layer {
    std::string name;
    int featureCount;
};

int main() {
    Layer rivers{"Rivers", 42};
    Layer *ptr = &rivers;

    std::cout << ptr->name << ": " << ptr->featureCount << "\n";

    ptr->featureCount += 8;                       // the same as (*ptr).featureCount += 8
    std::cout << rivers.featureCount << "\n";
    return 0;
}
```

```output
Rivers: 42
50
```

See? The change through `ptr` affected `rivers` directly, because both refer to the same object; no copy was made. `+=` means "add": `featureCount += 8` is the same as `featureCount = featureCount + 8`.

::: tip Rule
On an object — `.` (`rivers.name`); through a pointer — `->` (`ptr->name`). That is exactly why we have `layer->featureCount()` in QGIS.
:::

## nullptr — "no layer selected"

A pointer can point to nothing. This is called `nullptr` and means "an empty address".

```cpp nullptr.cpp
#include <iostream>
#include <string>

struct Layer {
    std::string name;
    int featureCount;
};

int main() {
    Layer *activeLayer = nullptr;

    if (activeLayer == nullptr) {
        std::cout << "No active layer\n";
    } else {
        std::cout << activeLayer->name << "\n";
    }
    return 0;
}
```

```output
No active layer
```

This is an everyday situation in QGIS: the function `iface->activeLayer()` returns `nullptr` if no layer is selected. `if (...) {...} else {...}` checks a condition: if the condition holds, the first block runs; otherwise the second.

If you know Python, `nullptr` is the equivalent of its `None`:

::: compare
```python
layer = iface.activeLayer()
if layer is None:
    print("No active layer")
```

```cpp
QgsMapLayer *layer = iface->activeLayer();
if (layer == nullptr) {
  qDebug() << "No active layer";
}
```
:::

::: warn A common mistake
Calling `->` on a `nullptr` crashes the program (segmentation fault / crash). Always check a pointer for `nullptr` before using it.
:::

::: note Two different checks
`ptr != nullptr` only means that the pointer holds some address. It does **not guarantee** that an object still exists at that address (see the dangling pointer below). These two things differ: "the pointer is not empty" and "the object is alive". Only the rules of the object's lifetime and ownership determine the second (Chapter 08).
:::

In QGIS, `qobject_cast` is used to find out the type of a layer: a safe conversion intended for Qt objects, which returns `nullptr` if the object is not of the requested type. We compare it with `dynamic_cast` in Chapter 07.

## Dangling pointers

::: warn A dangerous spot
If the object no longer exists, the pointer still keeps the old address. It is like a courier going to an address where the house has already been demolished.
:::

```cpp dangling.cpp
int *makeCounter() {
    int count = 10;
    return &count;      // error: count is destroyed when the function ends
}
```

`count` is a **local variable**: it exists only inside the function and is destroyed when the function ends. The returned address no longer belongs to anyone. Such a pointer is called dangling. A pointer is safe to use only while the object is alive; that is, the object's **lifetime** and **ownership** (who is responsible for deleting it) determine when a pointer may be used. Chapter 08 is devoted to this question.

## Exercises and summary

::: exercise Exercises
1. Create `struct Parcel { std::string owner; double area; };`. Make a pointer and print the owner and the area with `->`.
2. Increase the area by 100 m² through the pointer and check it in the original object.
3. Create `Parcel *p = nullptr;` and add a check so that the program does not crash.
:::

::: summary Summary
- Every place in memory has an address.
- A pointer stores an **address**; `&` takes the address, `*` reads the value.
- A `struct` combines several variables into one type; we reach its members with a dot.
- Through a pointer to an object we use `->`.
- `nullptr` = "points to nothing"; always check before use.
- The address of a local variable is not returned from a function.
:::

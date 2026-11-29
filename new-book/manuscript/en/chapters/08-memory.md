---
n: 08
title: Memory management and smart pointers
ka: მეხსიერების მართვა და smart pointers
eyebrow: Memory
topics: stack and heap · new/delete · memory leaks · unique_ptr · shared_ptr · QGIS ownership rules
---

While it runs, a program takes up memory: for variables, layers, geometries. When something is no longer needed, this memory must be released, or the program gradually fills up and may stop. In some languages (Python, for example) a so-called garbage collector does this automatically. In C++ it is our responsibility. The good news is that in modern C++ **smart pointers** do it.

## Three concepts: ownership, access, transfer

To manage memory safely we must tell these three concepts apart:

| Concept | Question | Example |
|---|---|---|
| **Ownership** | Who is responsible for the object's lifetime, i.e. who will delete it | `unique_ptr`, the project (`QgsProject`), a parent `QObject` |
| **Access** | How we refer to an object that is not ours | A `T *` or `T &` pointer/reference (Chapters 04–05) |
| **Transfer** | When the owner changes and what happens to the old pointer | `std::move`, `addMapLayer` (the project takes the layer) |

Ordinary `T *` and `T &` **do not own** the object: they only give access. Ownership is determined elsewhere, and we must know it before we use a pointer.

## Stack and heap

| | stack | heap |
|---|---|---|
| What is stored | Local variables | Objects created with `new` |
| Who cleans up | Automatically, at the end of the scope | The programmer (or a smart pointer) |
| Speed | Very fast | Slow |
| Size | Limited | Large |

::: analogy A hotel and a home of your own
The stack is a hotel: the room is freed automatically when you leave. The heap is your own flat: you are obliged to give it back or sell it in time, or it stays occupied forever (a memory leak).
:::

## new and delete

```cpp
Polygon *p = new Polygon("Parcel-1");   // created on the heap
// ... we use it ...
delete p;                                // we must delete it by hand
```

If you forget `delete`, memory leaks. If you delete twice or use the object after deleting it, the program crashes. Manual `new`/`delete` is hardly written in modern code any more.

## unique_ptr: the only owner

A **smart pointer** is an object that behaves like a pointer but takes care of releasing the memory itself. `std::unique_ptr` owns an object and deletes it automatically at the end of the **scope** (the block enclosed in braces).

```cpp unique.cpp
#include <iostream>
#include <memory>
#include <string>
#include <utility>

struct Polygon {
    std::string name;
    explicit Polygon(std::string n) : name(std::move(n)) {
        std::cout << "created " << name << "\n";
    }
    ~Polygon() { std::cout << "destroyed " << name << "\n"; }
};

int main() {
    {
        auto p = std::make_unique<Polygon>("Parcel-1");
        std::cout << "using " << p->name << "\n";
    }
    std::cout << "after scope\n";
    return 0;
}
```

```output
created Parcel-1
using Parcel-1
destroyed Parcel-1
after scope
```

Let us go through it:
- `Polygon` is a struct with a **constructor** (prints "created") and a **destructor** `~Polygon()` (prints "destroyed"). The destructor runs automatically when the object disappears;
- `std::make_unique<Polygon>("Parcel-1")` creates a `Polygon` on the heap and returns a `unique_ptr`. The angle brackets give the type: what it is a pointer to;
- `p->name` — reaching a member, as with an ordinary pointer;
- The block `{ ... }` is created only so that its end is "visible": `p` disappears there, and the object is deleted immediately.

We wrote `delete` nowhere, but the object was destroyed exactly at the end of the block. This principle is called RAII: a resource is tied to the lifetime of an object.

## Transferring ownership: std::move

A `unique_ptr` cannot be copied, because there is only one owner. It can only be **transferred**. `std::move` does this: "hand over the ownership" (the `std::move(name)` written in many places earlier works the same way: it moves the text to a new place without copying).

```cpp
auto a = std::make_unique<Polygon>("Parcel-2");
auto b = std::move(a);          // now b owns it, a is empty

if (a == nullptr) {
    std::cout << "a is empty\n";
}
```

```output
created Parcel-2
a is empty
destroyed Parcel-2
```

The last line appears when the program ends and `b` is deleted.

::: tip In QGIS
`std::unique_ptr<QgsAbstractGeometry>` is common: a function that creates a new geometry returns its ownership to us. An entry `std::unique_ptr<...>` in a signature means "this is yours, you must manage it".
:::

## shared_ptr: many owners

When several places use one object, `std::shared_ptr` is used. The object is deleted when the last owner disappears too (reference counting).

```cpp shared.cpp
#include <iostream>
#include <memory>
#include <string>
#include <utility>

struct Polygon {
    std::string name;
    explicit Polygon(std::string n) : name(std::move(n)) {
        std::cout << "created " << name << "\n";
    }
    ~Polygon() { std::cout << "destroyed " << name << "\n"; }
};

int main() {
    auto a = std::make_shared<Polygon>("Shared");
    std::cout << a.use_count() << "\n";
    {
        auto b = a;
        std::cout << a.use_count() << "\n";
    }
    std::cout << a.use_count() << "\n";
    return 0;
}
```

```output
created Shared
1
2
1
destroyed Shared
```

`use_count()` tells us how many owners the object currently has. `auto b = a;` creates a second owner, so the number becomes 2. At the end of the inner block `b` disappears, and the number is 1 again. The object is deleted only when the last owner goes too (at the end of `main`).

## What happens in QGIS

QGIS has its own ownership rules, and the documentation explains them:

| Situation | Rule |
|---|---|
| `QgsProject::addMapLayer(layer)` | The project takes ownership of the layer and deletes it itself |
| Qt's `QObject` tree | A parent deletes its children itself (see Chapter 10) |
| Returning `std::unique_ptr<T>` | The receiver is the owner |
| A `T *` pointer in a signature | Ownership usually does not pass |

::: warn Warning
If you create a layer with `new QgsVectorLayer(...)` and give it to the project, do not write `delete` yourself. The layer belongs to the project, and a double deletion will crash the program. (`addMapLayer` has a third parameter, `takeOwnership = true` (the second is `addToLegend`): by default the project owns the layer. This is the same in QGIS 3.44 and 4.4.)
:::

::: warn Not every QGIS object is managed with a smart pointer
This chapter teaches smart pointers, but that does not mean every QGIS object should be put into a `unique_ptr` or `shared_ptr`. Many QGIS classes are `QObject`s and settle ownership through the parent or project tree mechanism. Putting such an object into a `shared_ptr` can cause a double deletion, because two different mechanisms would destroy the same object. Always read the documentation: who owns the object when you pass it as a parameter or get it back.
:::

## Exercises and summary

::: exercise Exercises
1. Change the `Layer rivers{...}` example from Chapter 04 to `std::make_unique<Layer>(...)`.
2. Create a `std::vector<std::unique_ptr<Polygon>>` and add three polygons (`push_back(std::make_unique<...>(...))`). In which order are they deleted?
3. Try to copy a `unique_ptr` (`auto b = a;`) and read the error.
:::

::: summary Summary
- The stack is automatic; the heap is the owner's responsibility.
- Avoid manual `new`/`delete`; use `make_unique` / `make_shared`.
- `unique_ptr` = one owner, `shared_ptr` = many.
- In QGIS, always find out who owns the object.
:::

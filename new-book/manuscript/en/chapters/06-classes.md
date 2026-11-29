---
n: 06
title: Classes and objects
ka: კლასები და ობიექტები
eyebrow: OOP
topics: class and struct · public/private · constructors · const methods · QGIS naming rules
---

In QGIS almost everything is a class: `QgsPointXY`, `QgsFeature`, `QgsVectorLayer`. A class combines **data** (member variables) and **behavior** (methods).

In the previous chapter we met `struct`: it only combines data. A **class** adds functions that work on this data. A function placed inside a class is called a **method**. The idea of object-oriented programming (OOP) is that data and the actions related to it are kept together.

## Class and object

::: analogy Blueprint and house
A class is a blueprint, and an object is a house built from that blueprint. Many houses can be built from one blueprint: one class `Parcel`, many concrete parcels.
:::

Below is a simple class for a parcel. If you know Python, compare; if not, just look at the C++ side and read the detailed explanation below:

::: compare
```python
class Parcel:
    def __init__(self, owner, w, h):
        self.owner = owner
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h
```

```cpp
class Parcel {
public:
  Parcel(std::string owner, double w, double h);
  double area() const;
private:
  std::string mOwner;
  double mW, mH;
};
```
:::

## public and private

Everyone sees the `public` members; only the class's own methods see the `private` ones. Accessing `private` from outside is a compile error. This is how an object protects its state: outside code cannot put it into an invalid state (for example, it cannot write a negative width if a method checks for this).

::: tip The QGIS rule
Member variables have the `m` prefix (`mOwner`, `mWidth`), and methods have no `get`: `feature.id()`, not `feature.getId()`. For changing, `set` is used: `feature.setGeometry(...)`.
:::

## A complete example

```cpp parcel.cpp
#include <iostream>
#include <string>
#include <utility>

class Parcel {
public:
    Parcel(std::string owner, double width, double height)
        : mOwner(std::move(owner)), mWidth(width), mHeight(height) {}

    double area() const { return mWidth * mHeight; }
    const std::string &owner() const { return mOwner; }

    void resize(double width, double height) {
        mWidth = width;
        mHeight = height;
    }

private:
    std::string mOwner;
    double mWidth;
    double mHeight;
};

int main() {
    Parcel p("Nino", 20.0, 15.0);
    std::cout << p.owner() << ": " << p.area() << " m2\n";

    p.resize(25.0, 20.0);
    std::cout << p.owner() << ": " << p.area() << " m2\n";
    return 0;
}
```

```output
Nino: 300 m2
Nino: 500 m2
```

Two terms: a **member variable** is data stored inside the object (`mOwner`, `mWidth`); a **member function** is a function that works on this data (`area()`, `resize()`). When the object is created, the constructor prepares the member variables, and afterwards we call the methods on this very object.

Line by line:

| Code | What it does |
|---|---|
| `class Parcel {` | We create a new type `Parcel` |
| `public:` | Everything from here on is accessible from outside too |
| `Parcel(std::string owner, double width, double height)` | The **constructor**: runs when the object is created and assigns the initial values |
| `: mOwner(std::move(owner)), mWidth(width), ...` | The initial values of the members; `std::move` hands over the text without copying (we explain this in Chapter 08; for now copy it as written) |
| `double area() const { ... }` | A method that calculates the area; the `const` at the end means it does not change the object |
| `const std::string &owner() const` | Returns the owner's name without copying |
| `void resize(...)` | Changes the size |
| `private:` | The members placed here are visible only from inside the class |
| `std::string mOwner; double mWidth;...` | The object's data |
| `Parcel p("Nino", 20.0, 15.0);` | In `main` we create an object and send the values to the constructor |
| `p.area()` | We call the object's method with a dot |

## The constructor

A constructor is a special method that runs when an object is created. Its name is the class's name, and it has no return type. We initialize the members with the so-called **initializer list** (`: mOwner(...), mWidth(width)`); this is the accepted practice.

```cpp
Parcel p("Nino", 20.0, 15.0);          // the object is created
```

A QGIS example:

```cpp
QgsPointXY tbilisi(44.8271, 41.7151);   // x = longitude (lon), y = latitude (lat)
double x = tbilisi.x();
```

Here `tbilisi` is an object of the `QgsPointXY` class; we passed two coordinates to the constructor and then took the first with the method `x()`.

::: warn Keep in mind
In QGIS a point `(x, y)` = `(longitude, latitude)`, i.e. `(lon, lat)`. In many map APIs it is the other way round. This mistake is very common.
:::

## const methods

`double area() const` — the `const` at the end means that the method does not change the object. That is why it can be called on a `const Parcel &` as well. Remember `const QgsFeature &feature`: only `const` methods can be called on it.

| Method | `const`? | Why |
|---|---|---|
| `area()` | Yes | Only reads |
| `owner()` | Yes | Only reads |
| `resize(...)` | No | Changes the object |

## struct and class

In C++, `struct` and `class` are almost the same. The only difference: in a `struct` the members are `public` by default, in a `class` they are `private`. In practice we use `struct` for simple data (`Point`) and `class` for objects with behavior.

## Exercises and summary

::: exercise Exercises
1. Add a method `double perimeter() const` to `Parcel`.
2. Add `bool isLargerThan(const Parcel &other) const`.
3. Create a class `Region` that has a name and a population, and a method `density(double areaKm2) const`.
4. Try `p.mWidth = 5;` in `main` and read the compiler's message.
:::

::: summary Summary
- A class = data + methods; an object = a concrete instance of a class.
- `private` protects the state; `public` is the interface.
- QGIS: `mMember`, `name()`, `setName()`.
- A `const` method does not change the object.
:::

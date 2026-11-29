---
n: 07
title: Inheritance and polymorphism
ka: მემკვიდრეობა და პოლიმორფიზმი
eyebrow: OOP
topics: base and derived classes · virtual / override · dynamic_cast · qobject_cast
---

The layer hierarchy is the backbone of QGIS: `QgsMapLayer` is a general layer, and `QgsVectorLayer` and `QgsRasterLayer` are its concrete kinds. This chapter explains how such a structure works.

## Inheritance

::: analogy General and specific
"Transport" is a general concept, and "bus" and "train" are its kinds. Both have a speed and a route, but each also has its own properties. Layers are the same: all of them have a name and a CRS; a vector layer additionally has features, and a raster layer has bands.
:::

```
QgsMapLayer
 ├─ QgsVectorLayer   (features, attributes)
 └─ QgsRasterLayer   (pixels, bands)
```

The class we inherit from is the **base class** (the parent). The class that inherits is the **derived class** (the child). In C++, inheritance is written with `: public Base`. This matters so that we do not repeat code: the common properties (name, CRS) are written once in the base class.

## virtual and override

If a method is `virtual`, the call chooses the version of the **real** object, not that of the pointer's type. This is called polymorphism.

```cpp layers.cpp
#include <iostream>
#include <string>
#include <utility>
#include <vector>

class Layer {
public:
    explicit Layer(std::string name) : mName(std::move(name)) {}
    virtual ~Layer() = default;

    const std::string &name() const { return mName; }
    virtual std::string type() const { return "generic"; }

private:
    std::string mName;
};

class VectorLayer : public Layer {
public:
    VectorLayer(std::string name, int count)
        : Layer(std::move(name)), mCount(count) {}

    std::string type() const override { return "vector"; }
    int featureCount() const { return mCount; }

private:
    int mCount;
};

class RasterLayer : public Layer {
public:
    explicit RasterLayer(std::string name) : Layer(std::move(name)) {}
    std::string type() const override { return "raster"; }
};

int main() {
    VectorLayer rivers("Rivers", 42);
    RasterLayer dem("DEM");

    std::vector<Layer *> layers = {&rivers, &dem};
    for (Layer *layer : layers) {
        std::cout << layer->name() << " is " << layer->type() << "\n";
    }
    return 0;
}
```

```output
Rivers is vector
DEM is raster
```

Line-by-line explanation:

| Code | What it does |
|---|---|
| `class Layer { ... }` | The base class: the properties common to all layers |
| `explicit Layer(std::string name)` | The constructor (Chapter 06); `explicit` forbids accidental, unintended conversion |
| `virtual ~Layer() = default;` | The **destructor**: a special method that runs when the object is deleted. `virtual` is essential in a base class (see below) |
| `virtual std::string type() const` | A method that children may replace with their own version |
| `class VectorLayer : public Layer` | `VectorLayer` is derived from `Layer` |
| `Layer(std::move(name))` in the constructor's list | We pass the name to the parent's constructor |
| `... override` | "I replace the parent's method"; the compiler checks that such a method really exists |
| `std::vector<Layer *> layers = {&rivers, &dem};` | A list holding pointers to layers of different types; both are of type `Layer *` |
| `for (Layer *layer : layers)` | A loop over all elements of the list (Chapter 09) |
| `layer->type()` | A call through a pointer (`->`, Chapter 04) |

Both elements are `Layer *`, but `type()` returns its own answer for each. That is exactly why QGIS keeps all layers in one list, as `QgsMapLayer *`.

::: note
`override` is not mandatory, but it makes the compiler check: if you misspelled the method's name or a parameter, it gives you an error.

**The virtual destructor.** Imagine an object created as a `VectorLayer`, but the pointer to it is of type `Layer *`, and we delete the object through this pointer (`delete layer;`). If `~Layer()` is not `virtual`, only the base class's destructor runs, and the `VectorLayer` part is not cleaned up properly (a leak or undefined behavior). `virtual ~Layer()` ensures that the correct one, the derived class's destructor, runs too. The rule: if a class is used as a base and we work with it through pointers, the destructor must be `virtual`.
:::

## Type conversion: dynamic_cast

We have `Layer *` in the list. But only `VectorLayer` has `featureCount()`. How do we reach it? `dynamic_cast` checks the real type at run time.

```cpp
for (Layer *layer : layers) {
    if (auto *vec = dynamic_cast<VectorLayer *>(layer)) {
        std::cout << vec->name() << ": " << vec->featureCount() << " features\n";
    }
}
```

```output
Rivers: 42 features
```

If the object is not a vector layer, `dynamic_cast` returns `nullptr`. That is exactly why we check in the `if`: first we try the conversion and store it in `vec`; if `vec` is not `nullptr`, the `if` block runs. `auto *vec` means "work out the type yourself (`VectorLayer *`)". A **cast** means treating a pointer of one type as another type, when the object is of that type.

## qobject_cast in QGIS

QGIS classes derive from `QObject` (Qt's base class, Chapter 10), so a faster version of `dynamic_cast` is used there. It does the same thing, but with Qt's mechanism. If you know Python, it resembles `isinstance`:

::: compare
```python
layer = iface.activeLayer()
if isinstance(layer, QgsVectorLayer):
    print(layer.featureCount())
```

```cpp
auto *vec = qobject_cast<QgsVectorLayer *>(
              iface->activeLayer());
if (vec) {
  qDebug() << vec->featureCount();
}
```
:::

::: warn Warning
`qobject_cast` returns `nullptr` if the conversion is impossible, i.e. the active layer is a raster or none is selected at all. Always check the result for `nullptr`.
:::

| | `dynamic_cast` | `qobject_cast` |
|---|---|---|
| For which types | Any polymorphic class (with `virtual` methods) | Only classes derived from `QObject` (with the `Q_OBJECT` macro) |
| Where it comes from | The C++ standard | Qt |
| Cost | Relatively higher | Usually lower |
| What it returns if the type does not match | `nullptr` (for a pointer) | `nullptr` |
| How we check | `if (auto *p = dynamic_cast<T *>(x))` | `if (auto *p = qobject_cast<T *>(x))` |

::: note Check the hierarchy in the documentation
The `QgsMapLayer → QgsVectorLayer / QgsRasterLayer` hierarchy in this chapter is simplified. Always check it on the specific class's page (Inheritance diagram) on `api.qgis.org`: there you see exactly where the class comes from and which methods it inherits from its parent. Some versions also have additional layer types (e.g. mesh, point cloud, vector tile).
:::

## Exercises and summary

::: exercise Exercises
1. Add `bandCount()` to `RasterLayer` and print it with `dynamic_cast`.
2. Create a third kind, `MeshLayer`, and make `type()` return `"mesh"`.
3. Write a function `int totalFeatures(const std::vector<Layer *> &layers)` that counts the features of the vector layers only.
:::

::: summary Summary
- A derived class receives everything of the base class and adds its own.
- `virtual` + `override` = polymorphism.
- From the base type to the derived one: `dynamic_cast` (in QGIS `qobject_cast`); the result must be checked.
:::

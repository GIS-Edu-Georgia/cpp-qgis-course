---
n: 11
title: Reading the QGIS C++ API documentation
ka: api.qgis.org-ის კითხვა
eyebrow: Orientation
topics: structure of a class page · decoding signatures · useful classes · strategy
---

The documentation (api.qgis.org) looks confusing at first, because it is written for programmers and often does not explain its terms. You now have all the tools you need: types, pointers, references, classes, `QVariant`. In this chapter we learn to "read" the documentation systematically.

These pages are generated automatically from the code's header (`.h`) files by a tool called **Doxygen**, so the documentation is exactly what is in the code. A few useful terms: **enum** — a set of named values (for example, layer types: vector, raster); **typedef** — a second name for an existing type; a **static** method — a method we call directly on the class, without an object.

## Layout of a class page

The page `api.qgis.org/api/<version>/class<Name>.html` always has the same structure:

| Part | What you look for there |
|---|---|
| **Detailed Description** | What the class is for, examples; always read this first |
| **Inheritance diagram** | Where it comes from (see Chapter 07); inherited methods are on the parent's page |
| **Public Types** | Enums and typedefs; here you see what the class's names mean |
| **Public Member Functions** | The methods; the main work |
| **Static Public Member Functions** | Called on the class, without an object: `QgsProject::instance()` |
| **Signals / Slots** | Which events it sends |
| **Member Function Documentation** | Details of each method, `Since QGIS 3.x` marks |

::: tip Rule
Do not start at the bottom of the page the first time. Read the **Detailed Description**, then the list of methods, then the specific method.
:::

## Decoding a signature

Let us take a few real entries and read them the way the compiler reads them.

| Entry | Class | How to read it |
|---|---|---|
| `QgsGeometry geometry() const` | `QgsFeature` | The feature's geometry, as a copy; the method does not change the object |
| `void setGeometry(const QgsGeometry &geometry)` | `QgsFeature` | I set the geometry; no copy is made, and the original is not changed |
| `QVariant attribute(const QString &name) const` | `QgsFeature` | A field's value by name, as a `QVariant` |
| `QgsFeatureId id() const` | `QgsFeature` | The feature's unique number |
| `bool isValid() const` | `QgsFeature` | Whether the feature is valid |
| `QgsFeatureIterator getFeatures(const QgsFeatureRequest &request = QgsFeatureRequest()) const` | `QgsVectorLayer` | An iterator over the features; the parameter is optional (default) |
| `double area() const` | `QgsGeometry` | The planar area of the geometry (square of the coordinate unit) |
| `static QgsGeometry fromPointXY(const QgsPointXY &point)` | `QgsGeometry` | `static`: called as `QgsGeometry::fromPointXY(...)` |
| `QList<QgsMapLayer *> mapLayersByName(const QString &layerName) const` | `QgsProject` | A list of layers by name; the elements are pointers, so check whether it is empty |

## Macros you will meet

| Entry | Meaning |
|---|---|
| `SIP_SKIP`, `SIP_OUT`, `SIP_FACTORY` | Hints for the Python binding generator (SIP); you can ignore them in C++ |
| `Q_INVOKABLE` | The method can be called from Qt's meta-object system |
| `Q_DECL_DEPRECATED` | Deprecated; do not use it |
| `CORE_EXPORT` | The class is exported from the library; a technical detail |
| `Since QGIS 3.xx` | The method exists since this version |

## A live example: from task to method

The task: calculate the area of each feature in a layer.

1. Find the layer class: `QgsVectorLayer`.
2. There, look at `getFeatures()` → it returns a `QgsFeatureIterator`.
3. From the iterator you get a `QgsFeature`.
4. `QgsFeature::geometry()` → `QgsGeometry`.
5. `QgsGeometry::area()` → `double`.

```cpp
QgsFeatureIterator it = layer->getFeatures();
QgsFeature feature;
while (it.nextFeature(feature)) {
    double area = feature.geometry().area();
    qDebug() << feature.id() << area;
}
```

Line by line: `getFeatures()` gives an iterator (it hands us the features one by one); `QgsFeature feature;` is an empty feature into which a new one goes at each step; `while (it.nextFeature(feature))` repeats the loop while there are features; inside the loop, `feature.geometry().area()` first takes the geometry and then its area; `qDebug()` prints the result.

If you know Python, compare:

::: compare
```python
for f in layer.getFeatures():
    print(f.id(), f.geometry().area())
```

```cpp
QgsFeature f;
QgsFeatureIterator it = layer->getFeatures();
while (it.nextFeature(f)) {
  qDebug() << f.id() << f.geometry().area();
}
```
:::

::: warn Area and CRS
According to the documentation, `QgsGeometry::area()` is the planar area, calculated in the units of the coordinates. In a geographic CRS (degrees) it is in square degrees and is not converted to square metres. For a geodesic (ellipsoidal) calculation the documentation recommends `QgsDistanceArea` (see Chapter 12). Such details are often in the documentation's description, so read the description along with the signature.
:::

## Versions

The book serves two versions, so there are two sets of documentation too: `api.qgis.org/api/3.44/` for QGIS 3.44 LTR and `api.qgis.org/api/` for QGIS 4.x. Always open the documentation for your version.

Every signature in this chapter's table was checked against the installed QGIS header files of both versions (QGIS 3.44.16 and 4.4.0, 2026-11-29), and they are the same in both. A difference looks like this: `QgsGeometry::buffer`

| QGIS 3.44 | QGIS 4.4 |
|---|---|
| `QgsGeometry buffer(double distance, int segments) const` | `QgsGeometry buffer(double distance, int segments, QgsFeedback *feedback = nullptr) const` |

QGIS 4.4 adds a third parameter, `feedback`, which has a default value (`= nullptr`). So the call `geom.buffer(10.0, 8)` works in both versions, while passing `feedback` is possible only in QGIS 4.x. Both versions also have an extended variant with style parameters (`Qgis::EndCapStyle`, `Qgis::JoinStyle`, `miterLimit`).

## The path from documentation to code

Say we want the number of features in a layer. The steps:

1. Open the `QgsVectorLayer` page and search for "count". You find `long long featureCount() const`;
2. The top of the page shows the header: `#include <qgsvectorlayer.h>`;
3. This class is in the `qgis_core` library (see Chapter 01, the architecture table), so in CMake we must link `qgis_core`;
4. Use it: `long long n = layer->featureCount();` (`->` on a pointer, `.` on an object).

So for every new method we need three things: the **signature**, the **`#include`** and the **library** it lives in.

## The main classes in one table

| Class | What it does | PyQGIS equivalent |
|---|---|---|
| `QgsProject` | The project, owner of the layers | `QgsProject.instance()` |
| `QgsVectorLayer` | A vector layer | The same |
| `QgsRasterLayer` | A raster layer | The same |
| `QgsFeature` | A feature: ID, geometry, attributes | The same |
| `QgsGeometry` | Geometry and operations | The same |
| `QgsPointXY` | A 2D point | The same |
| `QgsCoordinateReferenceSystem` | A CRS | The same |
| `QgsCoordinateTransform` | Conversion between CRSs | The same |
| `QgsFeatureRequest` | A filter when selecting features | The same |

## Reading an error

A compiler error looks frightening at first, but often a single line tells you the main thing:

| Error | Usual cause |
|---|---|
| `'QgsFeature' was not declared` | You forgot the `#include <qgsfeature.h>` |
| `undefined reference to ...` | The library is not linked (`target_link_libraries`) |
| `passing 'const X' as 'this' discards qualifiers` | You called a non-`const` method on a `const` object |
| `cannot convert 'QString' to 'std::string'` | Use `.toStdString()` |

## Exercises and summary

::: exercise Exercises
1. Open the `QgsAttributes` page. Find its parent class and write down three methods.
2. Find the signature of `QgsGeometry::buffer` in the documentation of both versions (`api/3.44/` and `api/`). Which parameters does it have? What does it return? What differs?
3. Find which method you should use to count the selected features in a layer (search for "selected" on the `QgsVectorLayer` page).
4. Change the previous example so that it counts only the features whose area is greater than 1000.
:::

::: summary Summary
- First the **Detailed Description**, then the list of methods.
- A signature is read from the left: return type, name, parameters (`*`/`&`/`const`), the method's `const`.
- Knowing PyQGIS = knowing the documentation: the names are the same.
:::

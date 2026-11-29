---
n: 12
title: Capstone — your own tool inside QGIS
ka: პროექტი: საკუთარი ინსტრუმენტი QGIS-ში
eyebrow: Practice
topics: stand-alone C++ application · CRS and area · one CMake file for two QGIS versions · a C++ plugin without the QGIS source · building QGIS · license
---

The final goal: run your own C++ code together with QGIS. We build the path in three stages: first we work with the QGIS library in a stand-alone application, then we write a plugin that is added to an installed QGIS, and finally we take a brief look at how QGIS is built from source.

This chapter introduces new terms. A **plugin** is an add-on that QGIS connects to its menus and functions when it loads it; a C++ plugin is a **dynamic library** (`.dll` on Windows, `.so` on Linux) — a separate file that is not opened directly but loaded by another program (QGIS). **CMake** is the "build conductor": a text file (`CMakeLists.txt`) that tells it which files and libraries to compile and how to link them.

::: warn Know what is and is not verified
**Stage 1** (the stand-alone program) and **Stage 2** (the plugin) were built and run in two environments on 2026-11-29:

| | QGIS 3.44 LTR | QGIS 4.x |
|---|---|---|
| QGIS | 3.44.16 (`libqgis-dev`) | 4.4.0 (`libqgis-dev`, qgis.org) |
| Qt | 5.15.13 | 6.10.2 |
| Compiler, CMake | g++ 13.3.0, CMake 3.28.3 | g++ 15.2.0, CMake 4.2.3 |
| System | Linux Mint 22.3 | Ubuntu 26.04.1 (Docker container) |

On both, the program produced the numbers printed below, and QGIS loaded the plugin and its command showed the correct result. The plugin load was checked with a QGIS profile in which the plugin folder and the enabled state were written in advance; the menu buttons described below were not clicked by hand. **Stage 3** (building QGIS from source) is an overview only and was not tested. Windows and macOS were not tested. Adapt system paths and versions to your installation.
:::

## Plan

| Stage | Result | Difficulty |
|---|---|---|
| 1 | A console program that uses `qgis_core` and calculates the area of polygons | Low |
| 2 | A C++ plugin that is built without the QGIS source and enabled in an installed QGIS | Medium |
| 3 | Building QGIS from source (short overview, optional) | High |

The first two stages work **with the same code** on QGIS 3.44 LTR (Qt 5) and QGIS 4.x (Qt 6). Only one build parameter differs between the versions: `QT_MAJOR` (see "CMake: one file for two versions").

::: tip Tip
Many people jump straight to the third stage and get stuck in build details. The first two already give a clear result and teach you how libraries work together.
:::

## CRS and area: understand this first

Calculating an area is not just a formula. The **CRS** (coordinate reference system) defines what a coordinate number means: degrees or metres. `QgsGeometry::area()` calculates the **planar (Cartesian) area** in coordinate units. If the data are in a geographic CRS (for example, WGS 84, in degrees), the result is in **square degrees** and cannot be read as square metres.

| Method | When | Unit of the result |
|---|---|---|
| `geometry().area()` | The data are already in a projected CRS (in metres, e.g. UTM) | Square of the CRS unit |
| `QgsDistanceArea::measureArea(...)` | Exact ellipsoidal calculation, for any CRS | Depends on `areaUnits()` (square metres when an ellipsoid is used) |
| Reprojection with `QgsCoordinateTransform` | We need the geometry in another CRS | The unit of the new CRS |

::: analogy Map and scale
"5 centimetres" on a map means nothing until we know the scale. A coordinate number is the same: it gets its meaning only from the CRS.
:::

## Data: the Imereti sample (OpenStreetMap)

The repository contains ready-made open data for the book's examples: `data/imereti_sample.gpkg` (about 2 MB). It is an extract for Imereti from Geofabrik's Georgia dataset (2026-10-19), in EPSG:4326 coordinates.

| Layer | Geometry | Features | Content |
|---|---|---|---|
| `municipalities` | Polygon | 12 | Municipalities of Imereti and Kutaisi (`name`, `osm_id`) |
| `places` | Point | 518 | Towns and villages (`fclass`: `city`, `town`, `village`) |
| `roads` | Line | 1956 | Main roads (`fclass`: `motorway`, `trunk`, `primary`, `secondary`) |
| `rivers` | Line | 380 | Rivers |

::: note Data source and license
Data: © OpenStreetMap contributors, license **ODbL 1.0** (`openstreetmap.org/copyright`). Processing: Geofabrik GmbH; extract: the author of this book. ODbL requires attribution and that databases based on these data are distributed under the same license; that is why the `data/` folder has its own `NOTICE` file and is kept separate from the license of the book text. The full, daily updated dataset: `download.geofabrik.de/europe/georgia.html` (`georgia-latest-free.shp.zip`). Its numbers differ from our sample.
:::

## Stage 1: area of polygons with `qgis_core`

The task: load the layer of Imereti's municipalities, count the features, and sum their areas in two ways: planar and ellipsoidal.

```cpp main.cpp
#include <iomanip>
#include <iostream>

#include <qgsapplication.h>
#include <qgsdistancearea.h>
#include <qgsfeature.h>
#include <qgsgeometry.h>
#include <qgsproject.h>
#include <qgsvectorlayer.h>

// All the work is in a separate function, so the layer and the iterator are
// destroyed before QgsApplication::exitQgis() (see the explanation below)
static int measureDistricts() {
    QgsVectorLayer layer("data/imereti_sample.gpkg|layername=municipalities",
                         "municipalities", "ogr");
    if (!layer.isValid()) {
        std::cerr << "Layer failed to load\n";
        return 1;
    }

    // ellipsoidal area: source CRS + ellipsoid
    QgsDistanceArea da;
    da.setSourceCrs(layer.crs(), QgsProject::instance()->transformContext());
    da.setEllipsoid("WGS84");

    std::cout << "Features: " << layer.featureCount() << "\n";

    double planar = 0.0;      // square coordinate units
    double ellipsoidal = 0.0; // square metres
    QgsFeature feature;
    QgsFeatureIterator it = layer.getFeatures();
    while (it.nextFeature(feature)) {
        planar += feature.geometry().area();
        ellipsoidal += da.measureArea(feature.geometry());
    }
    std::cout << std::fixed << std::setprecision(6)
              << "Planar sum: " << planar << " (CRS units^2)\n";
    std::cout << std::setprecision(1)
              << "Ellipsoidal sum: " << ellipsoidal / 1e6 << " km2\n";
    return 0;
}

int main(int argc, char *argv[]) {
    QgsApplication app(argc, argv, false);     // false = no GUI needed
    QgsApplication::setPrefixPath("/usr", true); // QGIS installation folder
    QgsApplication::initQgis();

    const int rc = measureDistricts();

    QgsApplication::exitQgis();
    return rc;
}
```

Output for the Imereti sample (`data/imereti_sample.gpkg`):

```output
Features: 12
Planar sum: 0.696446 (CRS units^2)
Ellipsoidal sum: 6391.6 km2
```

The layer is in a geographic CRS (EPSG:4326), so the first number is in **square degrees** (0.696446) and is not converted to square metres, while the second is the real area computed on the ellipsoid: about 6392 km². That is exactly why we print both. In this case `da.areaUnits()` returns square metres (`Qgis::AreaUnit::SquareMeters`), so dividing by `1e6` gives square kilometres.

::: note How these numbers were verified
This program was built and run unchanged on QGIS 3.44.16 (Qt 5) and QGIS 4.4.0 (Qt 6), with C++20 in both cases, and both times it printed exactly these three lines. On your computer you should get the same three values: `12`, `0.696446`, `6391.6`.
:::

::: warn Two real pitfalls we found with this example
**1. Order of destruction.** At first the layer was declared in `main`, and `exitQgis()` was called in such a way that the layer was destroyed only at the end of `main` (**after** `exitQgis()`). It then met an already cleaned-up GDAL library, and the program crashed with `Segmentation fault` without printing anything (the output was still in the buffer). The fix: all the work is in a separate function (`measureDistricts`), so that the layer, the iterator and `QgsDistanceArea` are finished before `exitQgis()`. This is a concrete case of the rule from Chapter 08: object lifetime and the order of destruction.

**2. Running without a screen.** If you run the program without a graphical display (e.g. over SSH or on a server), Qt may print `could not connect to display`. Run it like this: `QT_QPA_PLATFORM=offscreen ./district_area`.
:::

::: warn On Windows
The standard Windows QGIS installer (e.g. QGIS 4.2.2) does not include the headers and `.lib` files for `qgis_core`: the `apps/qgis` folder has no `include` and `lib`. To build a C++ project on Windows you need the OSGeo4W development packages or a QGIS build from source. The simplest path is on Linux (`libqgis-dev`), which is why this chapter is written for such an environment. [TO VERIFY: contents of the Windows installer in QGIS 3.44 and 4.x — D-02]
:::

Line by line:

| Code | What it does |
|---|---|
| `#include <qgs...h>` | Includes the QGIS classes (header files, Chapter 03) |
| `int main(int argc, char *argv[])` | The version of `main` that receives command-line arguments (Qt asks for them) |
| `QgsApplication app(argc, argv, false);` | The QGIS "environment" object; `false` means we do not need a graphical interface (headless, section 1.4) |
| `QgsApplication::setPrefixPath("/usr", true);` | Tells QGIS where it is installed (plugins, resources); on Linux with a system installation this is usually `/usr` |
| `QgsApplication::initQgis();` | Initializes QGIS (a static method: called on the class); prepares data providers, the CRS database and more |
| `static int measureDistricts()` | All the work is in a separate function, so that objects are destroyed before `exitQgis()` |
| `QgsVectorLayer layer(path, name, "ogr");` | Creates a layer: file and layer name (`data/imereti_sample.gpkg` + `layername=municipalities`), the layer's display name, and the data provider (`ogr` reads many formats) |
| `if (!layer.isValid())` | If the layer failed to load, we print an error with `std::cerr` and end the program with code `1` |
| `QgsDistanceArea da; da.setSourceCrs(...); da.setEllipsoid("WGS84");` | An object for exact measurement: we give it the layer's CRS and the ellipsoid |
| `da.measureArea(geometry)` | The area of a geometry on the ellipsoid |
| `while (it.nextFeature(feature))` | A loop over the features (Chapter 11) |
| `QgsApplication::exitQgis();` | Ends the work properly and releases resources |

::: note
The `setPrefixPath` path depends on the system: usually `/usr` for a Linux package installation, the `--prefix` value for a manual build, and the QGIS folder on Windows (OSGeo4W). If the path is wrong, the layer returns `isValid() == false`.
:::

## CMake: one file for two versions

The example below is **for Ubuntu/Debian** (the same commands work on Linux Mint), where QGIS is installed from system packages.

::: warn A Flatpak QGIS will not do
If you installed QGIS with Flatpak, its headers and libraries are not available for C++ builds: Flatpak keeps the program in an isolated environment. For building, install the system packages (`libqgis-dev`, below); they do not conflict with Flatpak. Both can be installed at the same time. A Flatpak QGIS is still useful for checking the result graphically.
:::

Installing the dependencies:

```bash
# QGIS 3.44 LTR (Qt 5)
sudo apt install build-essential cmake qgis libqgis-dev qtbase5-dev

# QGIS 4.x (Qt 6), packages from the qgis.org repository
sudo apt install build-essential cmake qgis libqgis-dev qt6-base-dev
```

The QGIS 4.x command was checked on Ubuntu 26.04 with the qgis.org repository already enabled. Instructions for enabling the repository are on the qgis.org download page. On other systems the package names differ.

When moving from QGIS 3 to QGIS 4, two things change, and this file handles both:

1. **Qt 5 → Qt 6.** QGIS 4 is built on Qt 6, so the program must also be built with Qt 6.
2. **C++20.** The QGIS 4.4 headers do not compile as C++17 (for example, `qgsselectivemaskingsource.h` uses a C++20 feature: a defaulted `operator==`). That is why all code in this book is built as C++20. C++20 also works without problems on QGIS 3.44.

`CMakeLists.txt`:

```cmake CMakeLists.txt
cmake_minimum_required(VERSION 3.16)
project(district_area LANGUAGES CXX)

# C++20 for both versions: QGIS 3.44 and QGIS 4.x (the QGIS 4 headers need it)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# The only thing that differs between the two versions:
#   QGIS 3.44 LTR -> Qt 5 (default)      cmake -S . -B build
#   QGIS 4.x      -> Qt 6                cmake -S . -B build -DQT_MAJOR=6
set(QT_MAJOR 5 CACHE STRING "Qt major version of your QGIS: 5 = QGIS 3.44 LTR, 6 = QGIS 4.x")
set_property(CACHE QT_MAJOR PROPERTY STRINGS 5 6)
if(NOT QT_MAJOR MATCHES "^[56]$")
  message(FATAL_ERROR "QT_MAJOR must be 5 or 6 (got '${QT_MAJOR}')")
endif()

find_path(QGIS_INCLUDE_DIR qgsapplication.h PATH_SUFFIXES qgis)
if(NOT QGIS_INCLUDE_DIR)
  message(FATAL_ERROR "QGIS headers not found (install libqgis-dev)")
endif()

# Check (chooses nothing): stop if QT_MAJOR does not match the installed QGIS
file(STRINGS "${QGIS_INCLUDE_DIR}/qgsconfig.h" _qgis_ver REGEX "^#define _QGIS_VERSION_INT ")
string(REGEX REPLACE ".* ([0-9]+)$" "\\1" QGIS_VERSION_INT "${_qgis_ver}")
if(QGIS_VERSION_INT GREATER_EQUAL 40000)
  set(_qt_expected 6)
else()
  set(_qt_expected 5)
endif()
if(NOT QT_MAJOR EQUAL _qt_expected)
  message(FATAL_ERROR "This QGIS (${QGIS_VERSION_INT}) uses Qt ${_qt_expected}: run cmake with -DQT_MAJOR=${_qt_expected}")
endif()

find_package(Qt${QT_MAJOR} REQUIRED COMPONENTS Core Gui Xml Widgets)

find_library(QGIS_CORE_LIBRARY qgis_core)
if(NOT QGIS_CORE_LIBRARY)
  message(FATAL_ERROR "qgis_core not found (install libqgis-dev)")
endif()

add_executable(district_area main.cpp)
target_include_directories(district_area PRIVATE ${QGIS_INCLUDE_DIR})
target_link_libraries(district_area PRIVATE
    ${QGIS_CORE_LIBRARY}
    Qt${QT_MAJOR}::Core Qt${QT_MAJOR}::Gui Qt${QT_MAJOR}::Xml Qt${QT_MAJOR}::Widgets)
```

Parts of the file:

| Part | What it does |
|---|---|
| `set(CMAKE_CXX_STANDARD 20)` | Compile as C++20, for both versions |
| `set(QT_MAJOR 5 CACHE STRING ...)` | **The only switch.** `5` by default (QGIS 3.44 LTR). For QGIS 4.x, pass `-DQT_MAJOR=6` when building |
| `find_path(QGIS_INCLUDE_DIR ...)` | Finds the QGIS headers |
| `file(STRINGS ... qgsconfig.h ...)` and the `if` after it | Reads the version of the installed QGIS and stops the build with a clear message if `QT_MAJOR` does not match it. It chooses nothing by itself: if both Qt 5 and Qt 6 are installed on the computer, an automatic choice could silently turn out wrong |
| `find_package(Qt${QT_MAJOR} ...)` | Finds `Qt5` or `Qt6`, depending on `QT_MAJOR` |
| `find_library(QGIS_CORE_LIBRARY qgis_core)` | Finds the QGIS core library |
| `add_executable(district_area main.cpp)` | Builds a program from `main.cpp` |
| `target_link_libraries(...)` | Links it with QGIS and Qt (`Qt5::Core` or `Qt6::Core`, and so on) |

Building and running (`CMakeLists.txt` and `main.cpp` are in the folder `ch12-district-area`):

```bash
# QGIS 3.44 LTR
cmake -S ch12-district-area -B build
# or QGIS 4.x
cmake -S ch12-district-area -B build -DQT_MAJOR=6

cmake --build build
cd /path/to/book       # the folder that contains data/imereti_sample.gpkg
/path/to/build/district_area
```

The first command prepares the build in the `build` folder, `cmake --build` compiles and links (compile + link), and the last command runs the result. The program looks for the file at the path `data/imereti_sample.gpkg`, starting from the folder you run it from. So first change to the folder that contains `data/` (or put the full path in the code).

::: note If you change the QGIS version
`QT_MAJOR` is stored in CMake's cache. If you want to build with a different value in the same `build` folder, first delete the `build` folder or pass the new `-DQT_MAJOR=...`.
:::

### Typical errors and how to fix them

| Error | Cause | What to do |
|---|---|---|
| `QGIS headers not found (install libqgis-dev)` or `qgsapplication.h: No such file or directory` | The QGIS headers were not found | Install `libqgis-dev` and check `QGIS_INCLUDE_DIR` |
| `This QGIS (40400) uses Qt 6: run cmake with -DQT_MAJOR=6` | `QT_MAJOR` does not match the installed QGIS | Run `cmake` again with the correct `-DQT_MAJOR` |
| `Could not find a package configuration file provided by "Qt6"` (or `"Qt5"`) | The matching Qt development package is not installed | Install `qt6-base-dev` (QGIS 4.x) or `qtbase5-dev` (QGIS 3.44) |
| A compile error in `qgsselectivemaskingsource.h`, at `operator==` | The code is compiled without C++20 | Check that `CMakeLists.txt` contains `set(CMAKE_CXX_STANDARD 20)` |
| `undefined reference to QgsApplication::...` | `qgis_core` is not linked | Check `target_link_libraries` |
| `libqgis_core.so...: cannot open shared object file` | The library was not found at run time | Add its path to `LD_LIBRARY_PATH` or `RPATH` |
| `Layer failed to load` | Wrong file path or `setPrefixPath` | Check where you run the program from and the value of `setPrefixPath` |

::: note Warnings on QGIS 4.4
When building on QGIS 4.4 you may see warnings `'Type' is deprecated: Use QMetaType::Type instead`. They come from QGIS's own headers (`qgsvariantutils.h`, `qgsvectordataprovider.h`), not from your code. The program still builds and works correctly.
:::

## Stage 2: a C++ plugin without the QGIS source

A C++ plugin is a dynamic library that QGIS loads at startup. The QGIS repository already contains real C++ plugins (`src/plugins/topology`, `geometry_checker`, `offline_editing`), and our plugin follows their structure. But we build it **without the QGIS source** (*out-of-tree*): exactly like the Stage 1 program, with the headers and libraries of an installed QGIS (`libqgis-dev`). You do not need a full QGIS build.

**Mandatory parts of a plugin:**

1. A class that inherits from `QgisPlugin` (header `qgisplugin.h`) and implements the `initGui()` and `unload()` methods;
2. `extern "C"` functions: `classFactory`, `name`, `description`, `category`, `type`, `version`, `icon`, `unload`. QGIS looks them up by name in the plugin library, so they must be visible without C++ name mangling. The `QGISEXTERN` macro, defined in `qgis.h`, takes care of this;
3. A `CMakeLists.txt` that creates a library of type `MODULE`.

```cpp mytool.h
#ifndef MYTOOL_H
#define MYTOOL_H

#include <QObject>
#include <qgisplugin.h>   // installed QGIS header (libqgis-dev)

class QAction;
class QgisInterface;

class MyTool : public QObject, public QgisPlugin {
    Q_OBJECT
public:
    explicit MyTool(QgisInterface *iface);

public slots:
    void initGui() override;    // QGIS calls this when loading the plugin
    void unload() override;     // and when unloading it
    void run();                 // when the menu item is clicked

private:
    QgisInterface *mIface = nullptr;
    QAction *mAction = nullptr;
};

#endif
```

```cpp mytool.cpp
#include "mytool.h"

#include <qgis.h>            // QGISEXTERN
#include <qgisinterface.h>
#include <qgsvectorlayer.h>

#include <QAction>
#include <QMessageBox>
#include <QString>

static const QString sName = QObject::tr("Feature Counter");
static const QString sDescription = QObject::tr("Counts features of the active vector layer");
static const QString sCategory = QObject::tr("Vector");
static const QString sPluginVersion = QObject::tr("Version 0.1");
static const QgisPlugin::PluginType sPluginType = QgisPlugin::UI;
static const QString sPluginIcon = QString();

MyTool::MyTool(QgisInterface *iface)
    : QgisPlugin(sName, sDescription, sCategory, sPluginVersion, sPluginType),
      mIface(iface) {}

void MyTool::initGui() {
    delete mAction;
    mAction = new QAction(sName, this);
    connect(mAction, &QAction::triggered, this, &MyTool::run);
    mIface->addPluginToMenu(tr("&My Tools"), mAction);
}

void MyTool::unload() {
    mIface->removePluginMenu(tr("&My Tools"), mAction);
    delete mAction;
    mAction = nullptr;
}

void MyTool::run() {
    auto *layer = qobject_cast<QgsVectorLayer *>(mIface->activeLayer());
    if (!layer) {
        QMessageBox::warning(nullptr, tr("Error"), tr("Select a vector layer."));
        return;
    }
    QMessageBox::information(nullptr, tr("Result"),
        tr("Features: %1").arg(layer->featureCount()));
}

// ---- functions QGIS looks up by name in the library ----
QGISEXTERN QgisPlugin *classFactory(QgisInterface *iface) { return new MyTool(iface); }
QGISEXTERN const QString *name() { return &sName; }
QGISEXTERN const QString *description() { return &sDescription; }
QGISEXTERN int type() { return sPluginType; }
QGISEXTERN const QString *category() { return &sCategory; }
QGISEXTERN const QString *version() { return &sPluginVersion; }
QGISEXTERN const QString *icon() { return &sPluginIcon; }
QGISEXTERN void unload(QgisPlugin *plugin) { delete plugin; }
```

The `CMakeLists.txt` is almost the same as in Stage 1: the same C++20, the same `QT_MAJOR` switch and the same check. Only the end of the file differs (and the name `project(mytool_plugin ...)`):

```cmake CMakeLists.txt
set(CMAKE_AUTOMOC ON)   # Qt moc for the Q_OBJECT class
find_package(Qt${QT_MAJOR} REQUIRED COMPONENTS Core Gui Xml Widgets)

find_library(QGIS_CORE_LIBRARY qgis_core)
find_library(QGIS_GUI_LIBRARY qgis_gui)
if(NOT QGIS_CORE_LIBRARY OR NOT QGIS_GUI_LIBRARY)
  message(FATAL_ERROR "qgis_core/qgis_gui not found (install libqgis-dev)")
endif()

# MODULE = a library that QGIS loads at run time (it is not linked into a program).
# The file is named libplugin_mytool.so, like the QGIS plugins.
add_library(plugin_mytool MODULE mytool.h mytool.cpp)
target_include_directories(plugin_mytool PRIVATE ${QGIS_INCLUDE_DIR})
target_link_libraries(plugin_mytool PRIVATE
    ${QGIS_CORE_LIBRARY} ${QGIS_GUI_LIBRARY}
    Qt${QT_MAJOR}::Core Qt${QT_MAJOR}::Gui Qt${QT_MAJOR}::Xml Qt${QT_MAJOR}::Widgets)
```

| Line | Why |
|---|---|
| `set(CMAKE_AUTOMOC ON)` | A `Q_OBJECT` class needs extra Qt code (for signals and slots). Qt's tool `moc` generates it, and `AUTOMOC` tells CMake to do this by itself |
| `find_library(QGIS_GUI_LIBRARY qgis_gui)` | The plugin works with the QGIS window (`QgisInterface`), so besides `qgis_core` it also needs `qgis_gui` |
| `add_library(plugin_mytool MODULE ...)` | Creates the library `libplugin_mytool.so`, which QGIS loads at startup |

Line by line: `class MyTool : public QObject, public QgisPlugin` — inheritance from `QObject` (for signals and slots) and from `QgisPlugin` (the plugin interface). `Q_OBJECT` is a Qt macro that enables the signal/slot mechanism. QGIS calls `initGui()` when loading the plugin: here we create the menu item (`QAction`) and connect it to the `run()` method. `unload()` cleans up when the plugin is unloaded. `run()` is the tool's logic: it takes the active layer, checks that it is a vector layer, and shows the number of features in a message. `iface` (`QgisInterface`) is the entry point for interacting with the QGIS window. `tr("...")` marks text that can be translated in the future.

::: note Qt 5 and Qt 6 in the plugin
`QAction` is in the `QtWidgets` module in Qt 5 and moved to `QtGui` in Qt 6. This changes nothing in the code: `#include <QAction>` works in both, because `CMakeLists.txt` links both modules (`Gui` and `Widgets`).
:::

### Building and enabling in QGIS

```bash
# QGIS 3.44 LTR
cmake -S ch12-plugin -B build-plugin
# or QGIS 4.x
cmake -S ch12-plugin -B build-plugin -DQT_MAJOR=6

cmake --build build-plugin
```

The result is the file `build-plugin/libplugin_mytool.so`. For QGIS to find it:

1. In QGIS, open **Settings → Options → System** and add the full path of the `build-plugin` folder to **Plugin Paths**.
2. Restart QGIS: it reads the plugin folders only at startup.
3. In **Plugins → Manage and Install Plugins → Installed**, enable **Feature Counter**.
4. Load the `municipalities` layer from `data/imereti_sample.gpkg`, select it in the Layers panel and choose **Plugins → My Tools → Feature Counter**.

**Expected result:** a window with the text `Features: 12`.

::: note How this was verified
The plugin was built on QGIS 3.44.16 and QGIS 4.4.0. Each QGIS was then started with a clean profile in which steps 1 and 3 (the folder and enabling the plugin) were written directly into the settings file. In both versions the menu gained **Plugins → My Tools → Feature Counter**, and on the `municipalities` layer the command showed `Features: 12`. The steps were not performed by hand in the dialogs, so the exact button labels in your QGIS may differ slightly.
:::

### How the same is done in the QGIS source (overview)

QGIS's own plugins are built inside the QGIS source (*in-tree*): the files are in `src/plugins/<name>/`, the line `add_subdirectory(<name>)` is added to `src/plugins/CMakeLists.txt`, and the plugin is built together with QGIS (Stage 3). The parts of the plugin are the same (the class and the eight `QGISEXTERN` functions), but the build file uses the CMake variables of the QGIS source (for example, `QGIS_PLUGIN_DIR` for the installation folder), and the headers are included from the source folders. For the exact form, compare `src/plugins/topology` of your QGIS version. You need this path if you plan to contribute the plugin to the QGIS project. We do not cover its details here, and this path was not tested.

## Stage 3: building QGIS from source (advanced)

This stage is not required for the main result of the book: the Stage 2 plugin works without it. Building QGIS is a serious task: it requires dependencies (Qt, GDAL, GEOS, PROJ and others) and a significant amount of time and disk space. Start only when the first two stages already work.

```bash
git clone https://github.com/qgis/QGIS.git
cd QGIS
mkdir build && cd build
cmake -G Ninja -DCMAKE_BUILD_TYPE=Debug ..
ninja
```

| Step | What happens |
|---|---|
| `cmake` | Checks the dependencies and creates the build files; the full list of dependencies is in QGIS's `INSTALL.md` |
| `ninja` | Compiles; takes a long time the first time |
| Test | Run the built `qgis`; enable the plugin from **Plugins → Manage and Install Plugins** |

After a small change, `ninja` recompiles only the changed files.

::: warn License
QGIS is distributed under the GNU GPL license. The requirements of this license (including the obligation to provide source code) depend on **how and to whom** you distribute the program, and a specific case may depend on the circumstances. This text is not legal advice. If you plan to distribute your own code together with QGIS or built into it, read the terms of the license and consult a lawyer if needed. Keep in mind also that protection of compiled binary code is not absolute: reverse engineering it is difficult, but possible.
:::

## Exercises and summary

::: exercise Final assignment
1. Do Stage 1 with `data/imereti_sample.gpkg`. **Expected result:** `Features: 12`, `Planar sum: 0.696446`, `Ellipsoidal sum: 6391.6 km2`. If you have access to both QGIS versions, build it on both and compare: the result should be the same.
2. Print the area of each municipality in km². **Expected result:** the largest is Kharagauli (≈ 905 km²), the smallest Kutaisi (≈ 59 km²).
3. Open the same file in QGIS and compare your result with the expressions `$area` (on the ellipsoid) / `area($geometry)` (planar) in the attribute table.
4. Open the `places` layer and, with a `QgsFeatureRequest` filter, count only the towns (`"fclass" = 'town'`). **Expected result:** 11 towns and 1 `city` (Kutaisi); 518 features in total.
5. Build the Stage 2 plugin, enable it in QGIS and run it on the `municipalities` layer. **Expected result:** `Features: 12`. Then change `run()` so that it also shows the number of selected features (`layer->selectedFeatureCount()`).
6. Read `src/plugins/topology/topol.cpp` in the QGIS source and find all the `QGISEXTERN` functions in it. **Check:** write down all eight names and compare them with `mytool.cpp`.
7. Prepare a 5-line document: what you learned, what is unclear, what you want to do next.
:::

::: summary Course summary
- PyQGIS and the C++ API are two interfaces to one core; the names are mostly the same, but you should always check the exact signatures.
- `*` — can be `nullptr`, `&` — must exist, `const &` — safe reading.
- Smart pointers and the QObject tree manage memory by themselves, but QGIS has its own ownership rules.
- `QgsGeometry::area()` is planar; for geographic area use `QgsDistanceArea`.
- `api.qgis.org` can be read: description, types, signature.
- One code base for two versions: QGIS 3.44 LTR (Qt 5) and QGIS 4.x (Qt 6), C++20 and a single `QT_MAJOR` switch.
- The path: stand-alone application → a plugin built without the QGIS source → (if needed) building QGIS.
:::

## Instead of an ending

The path covered in this book, from the basic concepts of C++ to the QGIS Core API, gives you a foundation for understanding the QGIS software environment more deeply. But learning to program does not end with getting to know concepts and examples: knowledge becomes solid when you explore the documentation yourself, read existing code, try different approaches and turn your own problem into a software solution.

### How to continue on your own

1. **Work with `api.qgis.org`.** Take any class we did not cover in this book (e.g. `QgsCoordinateTransform`, `QgsFeatureRequest`) and read it with the method of Chapter 11: description, signatures, `#include`, library.
2. **Read real code.** The existing code in the QGIS source (`src/plugins/`, `src/core/`) is the best textbook. Start with a small plugin (`topology`) and compare its structure with your plugin.
3. **Start from a problem.** Choose a real, small GIS problem of your own and solve it with a program based on `qgis_core`, for example filtering the features of a layer and saving the result.
4. **Ask and share.** The QGIS developer community is open: you can look at the "good first issue" items on GitHub and gradually take part.

### Next steps

- Test and improve the Stage 1 program: add filters, CRS transformations, writing the result to a new file;
- Turn the Stage 2 plugin into a complete tool: a dialog, settings, progress display;
- Learn the QGIS processing framework and write your own algorithm;
- If needed, move on to more advanced topics: testing (unit tests), multi-threaded processing, other providers.

The aim of this book was not an exhaustive description of every QGIS component. Its aim was to offer the reader the knowledge and approach that will help them continue learning independently and developing in practice.

Every new software tool starts with a specific problem, and improving it starts with understanding how it works inside. I hope this book becomes the beginning of such work.

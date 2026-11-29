---
n: 12
title: პროექტი: საკუთარი ინსტრუმენტი QGIS-ში
en: Capstone — your own tool inside QGIS
eyebrow: პრაქტიკა
topics: დამოუკიდებელი C++ აპლიკაცია · CRS და ფართობი · ერთი CMake ორი QGIS ვერსიისთვის · C++ პლაგინი QGIS-ის წყაროს გარეშე · QGIS-ის აწყობა · ლიცენზია
---

საბოლოო მიზანი: საკუთარი C++ კოდი QGIS-თან ერთად გაუშვა. გზა სამ საფეხურად ვაგებთ: ჯერ ვმუშაობთ QGIS-ის ბიბლიოთეკასთან დამოუკიდებელ აპლიკაციაში, შემდეგ ვწერთ პლაგინს, რომელიც დაყენებულ QGIS-ს ემატება, ბოლოს მოკლედ ვნახავთ, როგორ იწყობა QGIS წყაროდან.

ამ თავში შემოდის ახალი ტერმინები: **პლაგინი** არის დამატება, რომელსაც QGIS ჩატვირთვისას აკავშირებს თავის მენიუსა და ფუნქციებთან; C++ პლაგინი არის **დინამიური ბიბლიოთეკა** (`.dll` Windows-ზე, `.so` Linux-ზე) — ცალკე ფაილი, რომელიც უშუალოდ კი არ იხსნება, არამედ სხვა პროგრამა (QGIS) ტვირთავს. **CMake** კი არის „აწყობის დირიჟორი“: ტექსტური ფაილი (`CMakeLists.txt`), რომელიც ეუბნება, რომელი ფაილები და ბიბლიოთეკები დააკომპილოს და როგორ დააკავშიროს.

::: warn გაიგე, რა არის და რა არ არის შემოწმებული
**საფეხური 1** (დამოუკიდებელი პროგრამა) და **საფეხური 2** (პლაგინი) აწყობილი და გაშვებულია ორ გარემოში, 2026-11-29:

| | QGIS 3.44 LTR | QGIS 4.x |
|---|---|---|
| QGIS | 3.44.16 (`libqgis-dev`) | 4.4.0 (`libqgis-dev`, qgis.org) |
| Qt | 5.15.13 | 6.10.2 |
| კომპილატორი, CMake | g++ 13.3.0, CMake 3.28.3 | g++ 15.2.0, CMake 4.2.3 |
| სისტემა | Linux Mint 22.3 | Ubuntu 26.04.1 (Docker კონტეინერი) |

ორივეზე პროგრამამ ქვემოთ დაბეჭდილი რიცხვები მოგვცა, პლაგინი კი QGIS-მა ჩატვირთა და მისმა ბრძანებამ სწორი შედეგი აჩვენა. პლაგინის ჩატვირთვა შემოწმდა QGIS-ის პროფილით, რომელშიც პლაგინების საქაღალდე და ჩართვა წინასწარ ჩავწერეთ; ქვემოთ აღწერილი მენიუს ღილაკები ხელით არ დაგვიჭერია. **საფეხური 3** (QGIS-ის აწყობა წყაროდან) მხოლოდ მიმოხილვაა და არ შემოწმებულა. Windows-ი და macOS-ი არ შემოწმებულა. სისტემის ბილიკები და ვერსიები მოარგე შენს ინსტალაციას.
:::

## გეგმა

| საფეხური | შედეგი | სირთულე |
|---|---|---|
| 1 | კონსოლური პროგრამა, რომელიც `qgis_core`-ს იყენებს და პოლიგონების ფართობს ითვლის | დაბალი |
| 2 | C++ პლაგინი, რომელიც QGIS-ის წყაროს გარეშე იწყობა და დაყენებულ QGIS-ში ერთვება | საშუალო |
| 3 | QGIS-ის აწყობა წყარო კოდიდან (მოკლე მიმოხილვა, არასავალდებულო) | მაღალი |

ორივე პირველი საფეხური **ერთი და იგივე კოდით** მუშაობს QGIS 3.44 LTR-სა (Qt 5) და QGIS 4.x-ზე (Qt 6). ვერსიებს შორის განსხვავდება მხოლოდ ერთი პარამეტრი აწყობისას: `QT_MAJOR` (იხ. „CMake: ერთი ფაილი ორი ვერსიისთვის“).

::: tip რჩევა
ბევრი პირდაპირ მესამე საფეხურზე ხტება და აწყობის დეტალებში იჭედება. პირველი ორი უკვე გასაგებ შედეგს იძლევა და გასწავლის ბიბლიოთეკების ერთად მუშაობას.
:::

## CRS და ფართობი: ჯერ ეს უნდა გავიგოთ

ფართობის გამოთვლა მხოლოდ ფორმულა არ არის. **CRS** (კოორდინატთა სისტემა) განსაზღვრავს, რას ნიშნავს კოორდინატის რიცხვი: გრადუსს თუ მეტრს. `QgsGeometry::area()` ითვლის **გეგმურ (დეკარტულ) ფართობს** კოორდინატების ერთეულებში. თუ მონაცემები გეოგრაფიულ CRS-შია (მაგალითად, WGS 84, გრადუსებში), შედეგი **კვადრატული გრადუსია** და კვადრატულ მეტრებად ვერ ჩაითვლება.

| გზა | როდის | შედეგის ერთეული |
|---|---|---|
| `geometry().area()` | მონაცემები უკვე საპროექციო CRS-შია (მეტრებში, მაგ. UTM) | CRS-ის ერთეულის კვადრატი |
| `QgsDistanceArea::measureArea(...)` | ზუსტი ელიფსოიდური გამოთვლა, ნებისმიერი CRS-ისთვის | დამოკიდებულია `areaUnits()`-ზე (ელიფსოიდის გამოყენებისას კვადრატული მეტრი) |
| გადაპროექტება `QgsCoordinateTransform`-ით | გვინდა გეომეტრია სხვა CRS-ში | ახალი CRS-ის ერთეული |

::: analogy რუკა და მასშტაბი
რუკაზე „5 სანტიმეტრი“ არაფერს ნიშნავს, სანამ მასშტაბი არ ვიცით. კოორდინატის რიცხვიც ასეა: მნიშვნელობა მხოლოდ CRS-ით მიიღება.
:::

## მონაცემები: იმერეთის ნიმუში (OpenStreetMap)

წიგნის მაგალითებისთვის მზა ღია მონაცემია `data/imereti_sample.gpkg` (დაახლოებით 2 MB) რეპოზიტორიაში. ეს OpenStreetMap-ის იმერეთის ამონარიდია Geofabrik-ის საქართველოს ნაკრებიდან (2026-10-19), EPSG:4326 კოორდინატებში.

| ფენა | გეომეტრია | ობიექტები | შინაარსი |
|---|---|---|---|
| `municipalities` | პოლიგონი | 12 | იმერეთის მუნიციპალიტეტები და ქუთაისი (`name`, `osm_id`) |
| `places` | წერტილი | 518 | ქალაქები და სოფლები (`fclass`: `city`, `town`, `village`) |
| `roads` | ხაზი | 1956 | მთავარი გზები (`fclass`: `motorway`, `trunk`, `primary`, `secondary`) |
| `rivers` | ხაზი | 380 | მდინარეები |

::: note მონაცემთა წყარო და ლიცენზია
მონაცემები: © OpenStreetMap contributors, ლიცენზია **ODbL 1.0** (`openstreetmap.org/copyright`). დამუშავება: Geofabrik GmbH, ამონარიდი: ამ წიგნის ავტორი. ODbL მოითხოვს წყაროს მითითებას და იმავე ლიცენზიით გავრცელებას ამ მონაცემებზე დაფუძნებული ბაზებისა; ამიტომ `data/` საქაღალდე ცალკე `NOTICE` ფაილითაა და წიგნის ტექსტის ლიცენზიისგან გამოყოფილია. სრული, ყოველდღე განახლებადი ნაკრები: `download.geofabrik.de/europe/georgia.html` (`georgia-latest-free.shp.zip`). მისი რიცხვები ჩვენი ნიმუშისგან განსხვავდება.
:::

## საფეხური 1: პოლიგონების ფართობი `qgis_core`-ზე

ამოცანა: იმერეთის მუნიციპალიტეტების ფენის ჩატვირთვა, ობიექტების დათვლა და ფართობების ჯამის გამოთვლა ორი გზით: გეგმურად და ელიფსოიდურად.

```cpp main.cpp
#include <iomanip>
#include <iostream>

#include <qgsapplication.h>
#include <qgsdistancearea.h>
#include <qgsfeature.h>
#include <qgsgeometry.h>
#include <qgsproject.h>
#include <qgsvectorlayer.h>

// მთელი სამუშაო ცალკე ფუნქციაშია, რომ ფენა და იტერატორი განადგურდეს
// QgsApplication::exitQgis()-მდე (იხ. ახსნა ქვემოთ)
static int measureDistricts() {
    QgsVectorLayer layer("data/imereti_sample.gpkg|layername=municipalities",
                         "municipalities", "ogr");
    if (!layer.isValid()) {
        std::cerr << "Layer failed to load\n";
        return 1;
    }

    // ელიფსოიდური ფართობი: წყარო CRS + ელიფსოიდი
    QgsDistanceArea da;
    da.setSourceCrs(layer.crs(), QgsProject::instance()->transformContext());
    da.setEllipsoid("WGS84");

    std::cout << "Features: " << layer.featureCount() << "\n";

    double planar = 0.0;      // კოორდინატების ერთეულის კვადრატი
    double ellipsoidal = 0.0; // კვადრატული მეტრი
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
    QgsApplication app(argc, argv, false);     // false = GUI არ გვჭირდება
    QgsApplication::setPrefixPath("/usr", true); // QGIS-ის ინსტალაციის საქაღალდე
    QgsApplication::initQgis();

    const int rc = measureDistricts();

    QgsApplication::exitQgis();
    return rc;
}
```

გამოსავალი იმერეთის ნიმუშზე (`data/imereti_sample.gpkg`):

```output
Features: 12
Planar sum: 0.696446 (CRS units^2)
Ellipsoidal sum: 6391.6 km2
```

ფენა გეოგრაფიულ CRS-შია (EPSG:4326), ამიტომ პირველი რიცხვი **კვადრატული გრადუსია** (0.696446) და კვადრატულ მეტრებად არ ითვლება, მეორე კი ელიფსოიდზე გამოთვლილი ნამდვილი ფართობია: დაახლოებით 6392 კმ². სწორედ ამიტომ ორივეს ერთად ვბეჭდავთ. `da.areaUnits()` ამ შემთხვევაში კვადრატულ მეტრს აბრუნებს (`Qgis::AreaUnit::SquareMeters`), ამიტომ `1e6`-ზე გაყოფა კვადრატულ კილომეტრს გვაძლევს.

::: note როგორ არის შემოწმებული ეს რიცხვები
ეს პროგრამა უცვლელად აიწყო და გაეშვა QGIS 3.44.16-ზე (Qt 5) და QGIS 4.4.0-ზე (Qt 6), ორივეგან C++20-ით, და ორივეგან ზუსტად ეს სამი სტრიქონი დაბეჭდა. შენს კომპიუტერზეც უნდა მიიღო იგივე სამი მნიშვნელობა: `12`, `0.696446`, `6391.6`.
:::

::: warn ორი რეალური ხაფანგი, რომელიც ამ მაგალითზე აღმოვაჩინეთ
**1. განადგურების თანმიმდევრობა.** თავიდან ფენა `main`-ში ეწერა და `exitQgis()` მის შემდეგ ისე გამოიძახებოდა, რომ ფენა მხოლოდ `main`-ის ბოლოს (`exitQgis()`-ის **შემდეგ**) განადგურდებოდა. მაშინ მას გასუფთავებული GDAL ბიბლიოთეკა დახვდებოდა და პროგრამა `Segmentation fault`-ით ჩამოვარდებოდა, ისე რომ ეკრანზე არაფერი დაიბეჭდებოდა (გამოსავალი ბუფერშივე რჩებოდა). გამოსავალი: მთელი სამუშაო ცალკე ფუნქციაშია (`measureDistricts`), რომ ფენა, იტერატორი და `QgsDistanceArea` დასრულდეს `exitQgis()`-მდე. ეს თავი 08-ის წესის კონკრეტული შემთხვევაა: ობიექტების სიცოცხლე და განადგურების თანმიმდევრობა.

**2. ეკრანის გარეშე გაშვება.** თუ პროგრამას გრაფიკული ეკრანის გარეშე (მაგ. SSH-ით ან სერვერზე) გაუშვებ, Qt შეიძლება დაგიბეჭდოს `could not connect to display`. გაუშვი ასე: `QT_QPA_PLATFORM=offscreen ./district_area`.
:::

::: warn Windows-ზე
Windows-ის სტანდარტულ QGIS ინსტალერში (მაგ. QGIS 4.2.2) `qgis_core`-ისთვის header-ები და `.lib` ფაილები არ შედის: საქაღალდეში `apps/qgis` არ არის `include` და `lib`. C++ პროექტის ასაწყობად Windows-ზე გჭირდება OSGeo4W-ის დეველოპერული პაკეტები ან QGIS-ის აწყობა წყაროდან. უმარტივესი გზა Linux-ზეა (`libqgis-dev`), ამიტომ ეს თავი ასეთ გარემოზეა დაწერილი. [TO VERIFY: Windows-ის ინსტალერის შიგთავსი QGIS 3.44-სა და 4.x-ში — D-02]
:::

ხაზ-ხაზ:

| კოდი | რას აკეთებს |
|---|---|
| `#include <qgs...h>` | ვრთავთ QGIS-ის კლასებს (header ფაილები, თავი 03) |
| `int main(int argc, char *argv[])` | `main`-ის ვერსია, რომელიც ბრძანების ხაზის არგუმენტებს იღებს (Qt მათ ითხოვს) |
| `QgsApplication app(argc, argv, false);` | QGIS-ის „გარემოს“ ობიექტი; `false` ნიშნავს, რომ გრაფიკული ინტერფეისი არ გვჭირდება (headless, ქვეთავი 1.4) |
| `QgsApplication::setPrefixPath("/usr", true);` | ვეუბნებით, სად დგას QGIS (პლაგინები, რესურსები); Linux-ზე სისტემური ინსტალაციისას ჩვეულებრივ `/usr` |
| `QgsApplication::initQgis();` | QGIS-ის ინიციალიზაცია (static მეთოდია: კლასიდან გამოიძახება); ამზადებს მონაცემთა პროვაიდერებს, CRS ბაზას და სხვას |
| `static int measureDistricts()` | მთელი სამუშაო ცალკე ფუნქციაშია, რომ ობიექტები `exitQgis()`-მდე განადგურდეს |
| `QgsVectorLayer layer(path, name, "ogr");` | ვქმნით ფენას: ფაილი და ფენის სახელი (`data/imereti_sample.gpkg` + `layername=municipalities`), ფენის დასახელება, მონაცემთა პროვაიდერი (`ogr` კითხულობს ბევრ ფორმატს) |
| `if (!layer.isValid())` | თუ ფენა ვერ ჩაიტვირთა, ვბეჭდავთ შეცდომას `std::cerr`-ით და ვასრულებთ პროგრამას კოდით `1` |
| `QgsDistanceArea da; da.setSourceCrs(...); da.setEllipsoid("WGS84");` | ზუსტი გაზომვის ობიექტი: ვუთითებთ ფენის CRS-ს და ელიფსოიდს |
| `da.measureArea(geometry)` | გეომეტრიის ფართობი ელიფსოიდზე |
| `while (it.nextFeature(feature))` | ციკლი ობიექტებზე (თავი 11) |
| `QgsApplication::exitQgis();` | გამართულად ვასრულებთ მუშაობას და ვათავისუფლებთ რესურსებს |

::: note
`setPrefixPath` ბილიკი სისტემაზეა დამოკიდებული: Linux-ის პაკეტიდან დაყენებისას ჩვეულებრივ `/usr`, ხელით აწყობისას — `--prefix`-ის მნიშვნელობა, Windows-ზე (OSGeo4W) — QGIS-ის საქაღალდე. თუ ბილიკი არასწორია, ფენა `isValid() == false` დაგიბრუნებს.
:::

## CMake: ერთი ფაილი ორი ვერსიისთვის

ქვემოთ მაგალითი **Ubuntu/Debian-ისთვისაა** (Linux Mint-ზეც იგივე ბრძანებები მუშაობს), სადაც QGIS სისტემური პაკეტებით დგას.

::: warn Flatpak QGIS არ გამოდგება
თუ QGIS Flatpak-ით გაქვს დაყენებული, მისი header-ები და ბიბლიოთეკები C++ აწყობისთვის მიუწვდომელია: Flatpak პროგრამას იზოლირებულ გარემოში ინახავს. აწყობისთვის დააყენე სისტემური პაკეტები (`libqgis-dev`, ქვემოთ), რომლებიც Flatpak-ს არ ეწინააღმდეგება. ორივე ერთად შეიძლება იდგეს. შედეგის გრაფიკულად შესამოწმებლად Flatpak QGIS ისევ გამოგადგება.
:::

დამოკიდებულებების დაყენება:

```bash
# QGIS 3.44 LTR (Qt 5)
sudo apt install build-essential cmake qgis libqgis-dev qtbase5-dev

# QGIS 4.x (Qt 6), პაკეტები qgis.org-ის რეპოზიტორიიდან
sudo apt install build-essential cmake qgis libqgis-dev qt6-base-dev
```

QGIS 4.x-ის ბრძანება შემოწმებულია Ubuntu 26.04-ზე, სადაც qgis.org-ის რეპოზიტორია უკვე ჩართული იყო. რეპოზიტორიის ჩართვის ინსტრუქცია qgis.org-ის ჩამოტვირთვის გვერდზეა. სხვა სისტემებზე პაკეტების სახელები განსხვავდება.

QGIS 3-იდან QGIS 4-ზე გადასვლისას ორი რამ იცვლება და ორივე ამ ფაილშია გათვალისწინებული:

1. **Qt 5 → Qt 6.** QGIS 4 Qt 6-ზეა აგებული, ამიტომ პროგრამაც Qt 6-ით უნდა აიწყოს.
2. **C++20.** QGIS 4.4-ის header-ები C++17-ით არ კომპილირდება (მაგალითად, `qgsselectivemaskingsource.h` იყენებს C++20-ის შესაძლებლობას: ავტომატურ `operator==`-ს). ამიტომ წიგნის მთელი კოდი C++20-ით იწყობა. QGIS 3.44-ზეც C++20 უპრობლემოდ მუშაობს.

`CMakeLists.txt`:

```cmake CMakeLists.txt
cmake_minimum_required(VERSION 3.16)
project(district_area LANGUAGES CXX)

# C++20 ორივე ვერსიისთვის: QGIS 3.44 და QGIS 4.x (QGIS 4-ის header-ებს სჭირდება)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# ერთადერთი, რაც ორ ვერსიას შორის განსხვავდება:
#   QGIS 3.44 LTR -> Qt 5 (ნაგულისხმევი) cmake -S . -B build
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

# შემოწმება (არაფერს ირჩევს): ვჩერდებით, თუ QT_MAJOR დაყენებულ QGIS-ს არ ემთხვევა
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

ფაილის ნაწილები:

| ნაწილი | რას აკეთებს |
|---|---|
| `set(CMAKE_CXX_STANDARD 20)` | კომპილაცია C++20-ით, ორივე ვერსიისთვის |
| `set(QT_MAJOR 5 CACHE STRING ...)` | **ერთადერთი გადამრთველი.** ნაგულისხმევად `5` (QGIS 3.44 LTR). QGIS 4.x-ისთვის აწყობისას გადაეცი `-DQT_MAJOR=6` |
| `find_path(QGIS_INCLUDE_DIR ...)` | ეძებს QGIS-ის header-ებს |
| `file(STRINGS ... qgsconfig.h ...)` და შემდეგი `if` | კითხულობს დაყენებული QGIS-ის ვერსიას და აჩერებს აწყობას გასაგები შეტყობინებით, თუ `QT_MAJOR` მას არ ემთხვევა. თავად არაფერს ირჩევს: თუ კომპიუტერზე Qt 5-იც და Qt 6-იც დგას, ავტომატური არჩევანი შეიძლება შეუმჩნევლად არასწორი აღმოჩნდეს |
| `find_package(Qt${QT_MAJOR} ...)` | იპოვის `Qt5`-ს ან `Qt6`-ს, `QT_MAJOR`-ის მიხედვით |
| `find_library(QGIS_CORE_LIBRARY qgis_core)` | ეძებს QGIS-ის ბირთვის ბიბლიოთეკას |
| `add_executable(district_area main.cpp)` | ვაწყობთ პროგრამას `main.cpp`-დან |
| `target_link_libraries(...)` | ვაკავშირებთ მას QGIS-სა და Qt-თან (`Qt5::Core` ან `Qt6::Core` და ა.შ.) |

აწყობა და გაშვება (`CMakeLists.txt` და `main.cpp` დევს საქაღალდეში `ch12-district-area`):

```bash
# QGIS 3.44 LTR
cmake -S ch12-district-area -B build
# ან QGIS 4.x
cmake -S ch12-district-area -B build -DQT_MAJOR=6

cmake --build build
cd /path/to/book       # საქაღალდე, რომელშიც data/imereti_sample.gpkg დევს
/path/to/build/district_area
```

პირველი ბრძანება ამზადებს აწყობას `build` საქაღალდეში, `cmake --build` აკომპილებს და აკავშირებს (compile + link), ბოლო ბრძანება უშვებს შედეგს. პროგრამა ფაილს ეძებს ბილიკით `data/imereti_sample.gpkg`, იმ საქაღალდიდან დაწყებული, საიდანაც გაუშვი. ამიტომ ჯერ გადადი იმ საქაღალდეში, რომელშიც `data/` დევს (ან კოდში მიუთითე სრული ბილიკი).

::: note თუ QGIS-ის ვერსია შეცვალე
`QT_MAJOR` CMake-ის cache-ში ინახება. თუ იმავე `build` საქაღალდეში სხვა მნიშვნელობით აწყობა გინდა, ჯერ წაშალე `build` საქაღალდე ან გადაეცი ახალი `-DQT_MAJOR=...`.
:::

### ტიპური შეცდომები და მათი გამოსწორება

| შეცდომა | მიზეზი | რა გააკეთო |
|---|---|---|
| `QGIS headers not found (install libqgis-dev)` ან `qgsapplication.h: No such file or directory` | QGIS-ის header-ები ვერ მოიძებნა | დააყენე `libqgis-dev` და შეამოწმე `QGIS_INCLUDE_DIR` |
| `This QGIS (40400) uses Qt 6: run cmake with -DQT_MAJOR=6` | `QT_MAJOR` დაყენებულ QGIS-ს არ ემთხვევა | გაიმეორე `cmake` სწორი `-DQT_MAJOR`-ით |
| `Could not find a package configuration file provided by "Qt6"` (ან `"Qt5"`) | შესაბამისი Qt-ის დეველოპერული პაკეტი არ დგას | დააყენე `qt6-base-dev` (QGIS 4.x) ან `qtbase5-dev` (QGIS 3.44) |
| კომპილაციის შეცდომა `qgsselectivemaskingsource.h`-ში, `operator==`-თან | კოდი C++20-ის გარეშე კომპილირდება | შეამოწმე, რომ `CMakeLists.txt`-ში წერია `set(CMAKE_CXX_STANDARD 20)` |
| `undefined reference to QgsApplication::...` | `qgis_core` არ არის მიბმული | შეამოწმე `target_link_libraries` |
| `libqgis_core.so...: cannot open shared object file` | გაშვებისას ბიბლიოთეკა ვერ მოიძებნა | დაამატე ბილიკი `LD_LIBRARY_PATH`-ში ან `RPATH`-ში |
| `Layer failed to load` | არასწორი ფაილის ბილიკი ან `setPrefixPath` | შეამოწმე, საიდან უშვებ პროგრამას, და `setPrefixPath`-ის მნიშვნელობა |

::: note გაფრთხილებები QGIS 4.4-ზე
QGIS 4.4-ზე აწყობისას შეიძლება დაინახო გაფრთხილებები `'Type' is deprecated: Use QMetaType::Type instead`. ისინი QGIS-ის საკუთარი header-ებიდან მოდის (`qgsvariantutils.h`, `qgsvectordataprovider.h`) და არა შენი კოდიდან. პროგრამა მაინც სწორად იწყობა და მუშაობს.
:::

## საფეხური 2: C++ პლაგინი QGIS-ის წყაროს გარეშე

C++ პლაგინი არის დინამიური ბიბლიოთეკა, რომელსაც QGIS გაშვებისას ტვირთავს. QGIS-ის რეპოზიტორიაში უკვე არსებობს რეალური C++ პლაგინები (`src/plugins/topology`, `geometry_checker`, `offline_editing`), და ჩვენი პლაგინის სტრუქტურა მათ მიჰყვება. მაგრამ ჩვენ მას **QGIS-ის წყაროს გარეშე** ვაწყობთ (ინგლისურად *out-of-tree*): ზუსტად ისე, როგორც საფეხური 1-ის პროგრამას, დაყენებული QGIS-ის header-ებითა და ბიბლიოთეკებით (`libqgis-dev`). QGIS-ის სრული აწყობა არ გჭირდება.

**პლაგინის სავალდებულო ნაწილები:**

1. კლასი, რომელიც მემკვიდრეობს `QgisPlugin`-იდან (header `qgisplugin.h`) და ახორციელებს `initGui()` და `unload()` მეთოდებს;
2. `extern "C"` ფუნქციები: `classFactory`, `name`, `description`, `category`, `type`, `version`, `icon`, `unload`. QGIS მათ პლაგინის ბიბლიოთეკაში სახელით ეძებს, ამიტომ ისინი C++-ის სახელების გადაკეთების (name mangling) გარეშე უნდა გამოჩნდეს. ამას მაკრო `QGISEXTERN` აკეთებს, რომელიც `qgis.h`-შია განსაზღვრული;
3. `CMakeLists.txt`, რომელიც `MODULE` ტიპის ბიბლიოთეკას ქმნის.

```cpp mytool.h
#ifndef MYTOOL_H
#define MYTOOL_H

#include <QObject>
#include <qgisplugin.h>   // დაყენებული QGIS-ის header (libqgis-dev)

class QAction;
class QgisInterface;

class MyTool : public QObject, public QgisPlugin {
    Q_OBJECT
public:
    explicit MyTool(QgisInterface *iface);

public slots:
    void initGui() override;    // QGIS გვიძახებს ჩატვირთვისას
    void unload() override;     // და გამორთვისას
    void run();                 // მენიუს პუნქტის დაჭერისას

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

// ---- ფუნქციები, რომლებსაც QGIS ბიბლიოთეკაში სახელით ეძებს ----
QGISEXTERN QgisPlugin *classFactory(QgisInterface *iface) { return new MyTool(iface); }
QGISEXTERN const QString *name() { return &sName; }
QGISEXTERN const QString *description() { return &sDescription; }
QGISEXTERN int type() { return sPluginType; }
QGISEXTERN const QString *category() { return &sCategory; }
QGISEXTERN const QString *version() { return &sPluginVersion; }
QGISEXTERN const QString *icon() { return &sPluginIcon; }
QGISEXTERN void unload(QgisPlugin *plugin) { delete plugin; }
```

`CMakeLists.txt` თითქმის იგივეა, რაც საფეხური 1-ში: იგივე C++20, იგივე `QT_MAJOR` გადამრთველი და იგივე შემოწმება. განსხვავდება მხოლოდ ფაილის ბოლო ნაწილი (და `project(mytool_plugin ...)` სახელი):

```cmake CMakeLists.txt
set(CMAKE_AUTOMOC ON)   # Qt-ის moc Q_OBJECT კლასისთვის
find_package(Qt${QT_MAJOR} REQUIRED COMPONENTS Core Gui Xml Widgets)

find_library(QGIS_CORE_LIBRARY qgis_core)
find_library(QGIS_GUI_LIBRARY qgis_gui)
if(NOT QGIS_CORE_LIBRARY OR NOT QGIS_GUI_LIBRARY)
  message(FATAL_ERROR "qgis_core/qgis_gui not found (install libqgis-dev)")
endif()

# MODULE = ბიბლიოთეკა, რომელსაც გაშვებისას QGIS ტვირთავს (პროგრამას არ ებმება).
# ფაილის სახელი იქნება libplugin_mytool.so, QGIS-ის პლაგინების სახელების მსგავსად.
add_library(plugin_mytool MODULE mytool.h mytool.cpp)
target_include_directories(plugin_mytool PRIVATE ${QGIS_INCLUDE_DIR})
target_link_libraries(plugin_mytool PRIVATE
    ${QGIS_CORE_LIBRARY} ${QGIS_GUI_LIBRARY}
    Qt${QT_MAJOR}::Core Qt${QT_MAJOR}::Gui Qt${QT_MAJOR}::Xml Qt${QT_MAJOR}::Widgets)
```

| ხაზი | რატომ |
|---|---|
| `set(CMAKE_AUTOMOC ON)` | `Q_OBJECT` კლასს Qt-ის დამატებითი კოდი სჭირდება (signal/slot-ისთვის). მას Qt-ის ხელსაწყო `moc` ქმნის, ხოლო `AUTOMOC` CMake-ს ავალებს, ეს თავად გააკეთოს |
| `find_library(QGIS_GUI_LIBRARY qgis_gui)` | პლაგინი QGIS-ის ფანჯარასთან მუშაობს (`QgisInterface`), ამიტომ `qgis_core`-ის გარდა `qgis_gui`-იც სჭირდება |
| `add_library(plugin_mytool MODULE ...)` | ვქმნით ბიბლიოთეკას `libplugin_mytool.so`, რომელსაც QGIS გაშვებისას ჩატვირთავს |

ხაზ-ხაზ: `class MyTool : public QObject, public QgisPlugin` — მემკვიდრეობა `QObject`-იდან (signal/slot-ისთვის) და `QgisPlugin`-იდან (პლაგინის ინტერფეისი). `Q_OBJECT` არის Qt-ის მაკრო, რომელიც signal/slot მექანიზმს რთავს. `initGui()` QGIS-ს ჩატვირთვისას ეძახის: აქ ვქმნით მენიუს პუნქტს (`QAction`) და ვაკავშირებთ `run()` მეთოდთან. `unload()` გამორთვისას ასუფთავებს. `run()` კი ინსტრუმენტის ლოგიკაა: იღებს აქტიურ ფენას, ამოწმებს, რომ ვექტორულია, და შეტყობინებით აჩვენებს ობიექტების რაოდენობას. `iface` (`QgisInterface`) QGIS-ის ფანჯარასთან ურთიერთობის შესასვლელია. `tr("...")` აღნიშნავს ტექსტს, რომლის თარგმნაც მომავალში იქნება შესაძლებელი.

::: note Qt 5 და Qt 6 პლაგინში
`QAction` Qt 5-ში `QtWidgets` მოდულშია, Qt 6-ში კი `QtGui`-ში გადავიდა. კოდში ეს არაფერს ცვლის: `#include <QAction>` ორივეგან მუშაობს, რადგან `CMakeLists.txt` ორივე მოდულს (`Gui` და `Widgets`) აკავშირებს.
:::

### აწყობა და QGIS-ში ჩართვა

```bash
# QGIS 3.44 LTR
cmake -S ch12-plugin -B build-plugin
# ან QGIS 4.x
cmake -S ch12-plugin -B build-plugin -DQT_MAJOR=6

cmake --build build-plugin
```

შედეგი არის ფაილი `build-plugin/libplugin_mytool.so`. QGIS-მა ის რომ იპოვოს:

1. QGIS-ში გახსენი **Settings → Options → System** და ველში **Plugin Paths** დაამატე `build-plugin` საქაღალდის სრული ბილიკი.
2. გადატვირთე QGIS: პლაგინების საქაღალდეებს ის მხოლოდ გაშვებისას კითხულობს.
3. **Plugins → Manage and Install Plugins → Installed**-ში ჩართე **Feature Counter**.
4. ჩატვირთე `data/imereti_sample.gpkg`-ის ფენა `municipalities`, მონიშნე ის ფენების პანელში და აირჩიე **Plugins → My Tools → Feature Counter**.

**მოსალოდნელი შედეგი:** ფანჯარა ტექსტით `Features: 12`.

::: note როგორ არის ეს შემოწმებული
პლაგინი აიწყო QGIS 3.44.16-სა და QGIS 4.4.0-ზე. შემდეგ თითოეული QGIS გაეშვა სუფთა პროფილით, რომელშიც პირველი და მესამე ნაბიჯი (საქაღალდე და ჩართვა) პირდაპირ პარამეტრების ფაილში იყო ჩაწერილი. ორივე ვერსიაში მენიუში გაჩნდა **Plugins → My Tools → Feature Counter**, ხოლო `municipalities` ფენაზე ბრძანებამ აჩვენა `Features: 12`. ნაბიჯები ფანჯრებში ხელით არ შესრულებულა, ამიტომ ღილაკების ზუსტი წარწერები შენს QGIS-ში შეიძლება ოდნავ განსხვავდებოდეს.
:::

### როგორ კეთდება იგივე QGIS-ის წყაროში (მიმოხილვა)

QGIS-ის საკუთარი პლაგინები QGIS-ის წყაროს შიგნით იწყობა (*in-tree*): ფაილები დევს `src/plugins/<სახელი>/`-ში, `src/plugins/CMakeLists.txt`-ში ემატება ხაზი `add_subdirectory(<სახელი>)`, და პლაგინი QGIS-თან ერთად იწყობა (საფეხური 3). პლაგინის ნაწილები იგივეა (კლასი და რვა `QGISEXTERN` ფუნქცია), მაგრამ აწყობის ფაილი QGIS-ის წყაროს CMake-ის ცვლადებს იყენებს (მაგალითად, `QGIS_PLUGIN_DIR` ინსტალაციის საქაღალდისთვის), header-ები კი წყაროს საქაღალდეებიდან ირთვება. ზუსტი ფორმისთვის შენი QGIS ვერსიის `src/plugins/topology` შეადარე. ეს გზა მაშინ გჭირდება, თუ პლაგინს QGIS-ის პროექტში შეტანას გეგმავ. მის დეტალებს აქ არ განვიხილავთ და ეს გზა არც შემოწმებულა.

## საფეხური 3: QGIS-ის აწყობა წყაროდან (გაფართოებული)

ეს საფეხური არ არის აუცილებელი წიგნის ძირითადი შედეგისთვის: საფეხური 2-ის პლაგინი მის გარეშე მუშაობს. QGIS-ის აწყობა სერიოზული ამოცანაა: მოითხოვს დამოკიდებულებებს (Qt, GDAL, GEOS, PROJ და სხვა), მნიშვნელოვან დროსა და ადგილს დისკზე. დაიწყე მხოლოდ მაშინ, როცა პირველი ორი საფეხური უკვე მუშაობს.

```bash
git clone https://github.com/qgis/QGIS.git
cd QGIS
mkdir build && cd build
cmake -G Ninja -DCMAKE_BUILD_TYPE=Debug ..
ninja
```

| ეტაპი | რა ხდება |
|---|---|
| `cmake` | ამოწმებს დამოკიდებულებებს და ქმნის build ფაილებს; დამოკიდებულებების სრული სია QGIS-ის `INSTALL.md`-შია |
| `ninja` | აკომპილებს; პირველად დიდ დროს მოითხოვს |
| ტესტი | გაუშვი აწყობილი `qgis`; პლაგინი ჩართე **Plugins → Manage and Install Plugins**-იდან |

მცირე ცვლილების შეტანის შემდეგ `ninja` მხოლოდ შეცვლილ ფაილებს აკომპილებს.

::: warn ლიცენზია
QGIS ვრცელდება GNU GPL ლიცენზიით. ამ ლიცენზიის მოთხოვნები (მათ შორის წყარო კოდის გადაცემის ვალდებულება) დამოკიდებულია იმაზე, **როგორ და ვისთვის** ავრცელებ პროგრამას, ხოლო კონკრეტული შემთხვევა შეიძლება გარემოებებზე იყოს დამოკიდებული. ეს ტექსტი იურიდიული რჩევა არ არის. თუ გეგმავ საკუთარი კოდის გავრცელებას QGIS-თან ერთად ან მასში ჩაშენებულს, წაიკითხე ლიცენზიის პირობები და საჭიროებისას მიმართე იურისტს. გაითვალისწინე ისიც, რომ კომპილირებული ბინარული კოდის დაცვა აბსოლუტური არ არის: მისი უკუინჟინერია რთულია, მაგრამ შესაძლებელია.
:::

## სავარჯიშო და შეჯამება

::: exercise საბოლოო დავალება
1. გააკეთე საფეხური 1 `data/imereti_sample.gpkg`-ზე. **მოსალოდნელი შედეგი:** `Features: 12`, `Planar sum: 0.696446`, `Ellipsoidal sum: 6391.6 km2`. თუ ორივე QGIS ვერსიაზე წვდომა გაქვს, ააწყე ორივეზე და შეადარე: შედეგი ერთნაირი უნდა იყოს.
2. გამოიტანე თითოეული მუნიციპალიტეტის ფართობი კმ²-ში. **მოსალოდნელი შედეგი:** ყველაზე დიდი ხარაგაულია (≈ 905 კმ²), ყველაზე პატარა ქუთაისი (≈ 59 კმ²).
3. გახსენი იგივე ფაილი QGIS-ში და შეადარე შენი შედეგი ატრიბუტთა ცხრილის გამოსახულებას `$area` (ელიფსოიდზე) / `area($geometry)` (გეგმური).
4. გახსენი ფენა `places` და `QgsFeatureRequest`-ის ფილტრით დათვალე მხოლოდ ქალაქები (`"fclass" = 'town'`). **მოსალოდნელი შედეგი:** 11 ქალაქი და 1 `city` (ქუთაისი); სულ 518 ობიექტი.
5. ააწყე საფეხური 2-ის პლაგინი, ჩართე QGIS-ში და გაუშვი `municipalities` ფენაზე. **მოსალოდნელი შედეგი:** `Features: 12`. შემდეგ შეცვალე `run()` ისე, რომ მონიშნული ობიექტების რაოდენობაც აჩვენოს (`layer->selectedFeatureCount()`).
6. წაიკითხე `src/plugins/topology/topol.cpp` QGIS-ის წყაროში და იპოვე იქ ყველა `QGISEXTERN` ფუნქცია. **შემოწმება:** ჩამოწერე რვავე სახელი და შეადარე `mytool.cpp`-ს.
7. მოამზადე 5-ხაზიანი დოკუმენტი: რა ისწავლე, რა გაუგებარია, რა გინდა შემდეგ ეტაპზე.
:::

::: summary კურსის შეჯამება
- PyQGIS და C++ API ერთი ბირთვის ორი ინტერფეისია; სახელები უმეტესად ერთია, ზუსტი ხელმოწერები კი ყოველთვის უნდა გადაამოწმო.
- `*` — შეიძლება `nullptr`, `&` — აუცილებლად არსებობს, `const &` — უსაფრთხო წაკითხვა.
- smart pointer-ები და QObject-ის ხე მეხსიერებას თავად მართავენ, მაგრამ QGIS-ს საკუთარი მფლობელობის წესები აქვს.
- `QgsGeometry::area()` გეგმურია; გეოგრაფიული ფართობისთვის `QgsDistanceArea`.
- `api.qgis.org` იკითხება: აღწერა, ტიპები, ხელმოწერა.
- ერთი კოდი ორ ვერსიაზე: QGIS 3.44 LTR (Qt 5) და QGIS 4.x (Qt 6), C++20 და ერთი `QT_MAJOR` გადამრთველი.
- გზა: დამოუკიდებელი აპლიკაცია → QGIS-ის წყაროს გარეშე აწყობილი პლაგინი → (საჭიროებისას) QGIS-ის აწყობა.
:::

## დასასრულის ნაცვლად

წიგნში გავლილი გზა C++-ის ძირითადი ცნებებიდან QGIS Core-ის API-მდე გაძლევს საფუძველს, რომ უფრო ღრმად გაიგო QGIS-ის პროგრამული გარემო. თუმცა პროგრამირების სწავლა მხოლოდ ცნებებისა და მაგალითების გაცნობით არ სრულდება: ცოდნა მაშინ მტკიცდება, როცა თავად იკვლევ დოკუმენტაციას, კითხულობ არსებულ კოდს, ცდი სხვადასხვა მიდგომას და საკუთარ ამოცანას პროგრამულ გადაწყვეტად აქცევ.

### როგორ გააგრძელო დამოუკიდებლად

1. **იმუშავე `api.qgis.org`-ზე.** აიღე ნებისმიერი კლასი, რომელიც ამ წიგნში არ გვქონია (მაგ. `QgsCoordinateTransform`, `QgsFeatureRequest`), და წაიკითხე ის თავი 11-ის მეთოდით: აღწერა, ხელმოწერები, `#include`, ბიბლიოთეკა.
2. **წაიკითხე რეალური კოდი.** QGIS-ის წყაროში (`src/plugins/`, `src/core/`) არსებული კოდი საუკეთესო სახელმძღვანელოა. დაიწყე პატარა პლაგინით (`topology`) და მისი სტრუქტურა შეადარე შენს პლაგინს.
3. **დაიწყე ამოცანიდან.** აირჩიე შენი რეალური, პატარა GIS ამოცანა და მოაგვარე ის `qgis_core`-ზე დაფუძნებული პროგრამით, მაგალითად ფენის ობიექტების გაფილტვრა და შედეგის შენახვა.
4. **იკითხე და გაიზიარე.** QGIS-ის დეველოპერთა საზოგადოება ღიაა: შეგიძლია მიაკითხო GitHub-ზე არსებულ „good first issue“-ებს და თანდათან მიიღო მონაწილეობა.

### შემდეგი ნაბიჯები

- გამოცადე და გააუმჯობესე საფეხური 1-ის პროგრამა: დაამატე ფილტრები, CRS-ების გადაყვანა, შედეგის ჩაწერა ახალ ფაილში;
- გადააქციე საფეხური 2-ის პლაგინი სრულფასოვან ინსტრუმენტად: დიალოგი, პარამეტრები, პროგრესის ჩვენება;
- შეისწავლე QGIS-ის პროცესინგის ჩარჩო (processing framework) და დაწერე საკუთარი ალგორითმი;
- თუ საჭიროა, გადადი უფრო რთულ თემებზე: ტესტირება (unit tests), მრავალნაკადიანი დამუშავება, სხვა პროვაიდერები.

ამ წიგნის მიზანი არ ყოფილა QGIS-ის ყველა კომპონენტის ამომწურავი აღწერა. მისი მიზანი იყო მკითხველისთვის იმ ცოდნისა და მიდგომის შეთავაზება, რომელიც დამოუკიდებელი შესწავლისა და პრაქტიკული განვითარების გაგრძელებაში დაეხმარება.

ყოველი ახალი პროგრამული ინსტრუმენტი იწყება კონკრეტული ამოცანით, ხოლო მისი გაუმჯობესება — იმის გააზრებით, თუ როგორ მუშაობს ის შიგნით. იმედი მაქვს, ეს წიგნი ასეთი მუშაობის დასაწყისი გახდება.

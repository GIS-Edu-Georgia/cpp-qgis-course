# წიგნის მაგალითები: თავები 10 და 12

| საქაღალდე | შიგთავსი |
|---|---|
| `ch10/` | `variant.cpp`, `attrs.cpp` (მხოლოდ Qt), `nullcheck.cpp` (Qt + `qgis_core`) |
| `ch12-district-area/` | საფეხური 1: დამოუკიდებელი პროგრამა `qgis_core`-ზე + `CMakeLists.txt` |
| `ch12-plugin/` | საფეხური 2: C++ პლაგინი, რომელიც QGIS-ის წყაროს გარეშე იწყობა |

ყველაფერი C++20-ით იწყობა. ორ QGIS ვერსიას შორის განსხვავდება მხოლოდ `QT_MAJOR`:

    cmake -S ch12-district-area -B build                 # QGIS 3.44 LTR (Qt 5)
    cmake -S ch12-district-area -B build -DQT_MAJOR=6    # QGIS 4.x (Qt 6)
    cmake --build build

`district_area` გაუშვი იმ საქაღალდიდან, რომელშიც `data/imereti_sample.gpkg` დევს. მოსალოდნელი შედეგი:

    Features: 12
    Planar sum: 0.696446 (CRS units^2)
    Ellipsoidal sum: 6391.6 km2

ეკრანის გარეშე (მაგ. SSH-ით): `QT_QPA_PLATFORM=offscreen ./build/district_area`

ინგლისური გამოცემის ასლები (კომენტარები ინგლისურად): `en/`, იქმნება `../tools/verify/make_en_examples.py`-ით.

შემოწმება ორივე ვერსიაზე: `../tools/verify/run.sh` (შედეგები: `../reports/logs/`).

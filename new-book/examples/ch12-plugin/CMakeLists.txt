cmake_minimum_required(VERSION 3.16)
project(mytool_plugin LANGUAGES CXX)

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

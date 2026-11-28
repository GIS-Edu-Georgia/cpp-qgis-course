<!--
Shared, language-neutral data. Included by manuscript/ka/back-matter.md and manuscript/en/back-matter.md.
Source: the existing manuscript ../../../content/*.md (first edition), scanned 2026-11-28 and spot-checked by hand.
Chapter numbers refer to that manuscript. They must be re-checked when the new edition's chapter list is final (C-04).
Page numbers: not available until the new edition is laid out (milestone M5). "—" means "not yet assigned", never "absent".
Only places where the identifier refers to the QGIS/Qt API are listed (e.g. a local variable named isValid in Ch. 02 is excluded).
-->

| API element / API ელემენტი | Kind / სახე | Header / library | Chapters / თავები | Pages / გვ. |
|---|---|---|---|---|
| **QGIS — application and project** | | | | |
| `QgsApplication` | class | `qgsapplication.h` · `qgis_core` | 01, 12 | — |
| `QgsApplication::initQgis()` | static method | | 12 | — |
| `QgsApplication::exitQgis()` | static method | | 12 | — |
| `QgsApplication::setPrefixPath()` | static method | | 12 | — |
| `QgsProject` | class | `qgsproject.h` · `qgis_core` | 08, 10, 11, 12 | — |
| `QgsProject::instance()` | static method | | 10, 11, 12 | — |
| `QgsProject::addMapLayer()` | method (takes ownership by default) | | 08 | — |
| `QgsProject::mapLayersByName()` | method | | 10, 11 | — |
| `QgsProject::layersAdded` | signal | | 10 | — |
| `QgsProject::transformContext()` | method | | 12 | — |
| **QGIS — layers** | | | | |
| `QgsMapLayer` | class (base of layer classes) | `qgsmaplayer.h` · `qgis_core` | 04, 07, 10, 11 | — |
| `QgsVectorLayer` | class | `qgsvectorlayer.h` · `qgis_core` | 01, 05, 06, 07, 08, 11, 12 | — |
| `QgsVectorLayer::featureCount()` | method | | 01, 07, 11, 12 | — |
| `QgsVectorLayer::getFeatures()` | method | | 01, 03, 11, 12 | — |
| `QgsMapLayer::isValid()` | method | | 01, 11, 12 | — |
| `QgsMapLayer::crs()` | method | | 12 | — |
| `QgsRasterLayer` | class | `qgsrasterlayer.h` · `qgis_core` | 07, 11 | — |
| **QGIS — features and attributes** | | | | |
| `QgsFeature` | class | `qgsfeature.h` · `qgis_core` | 01, 03, 05, 06, 09, 10, 11, 12 | — |
| `QgsFeature::geometry()` | method | | 11, 12 | — |
| `QgsFeature::attribute()` | method | | 01, 10, 11 | — |
| `QgsFeature::id()` | method | | 11 | — |
| `QgsFeatureId` | type alias | `qgsfeatureid.h` | 11 | — |
| `QgsFeatureIterator` | class | `qgsfeatureiterator.h` · `qgis_core` | 01, 09, 11, 12 | — |
| `QgsFeatureIterator::nextFeature()` | method | | 01, 09, 11, 12 | — |
| `QgsFeatureRequest` | class | `qgsfeaturerequest.h` · `qgis_core` | 11, 12 | — |
| `QgsAttributes` | class (sequence of `QVariant`) | `qgsattributes.h` · `qgis_core` | 10, 11 | — |
| **QGIS — geometry, CRS and measurement** | | | | |
| `QgsGeometry` | class | `qgsgeometry.h` · `qgis_core` | 01, 05, 11, 12 | — |
| `QgsGeometry::area()` | method (planar) | | 11, 12 | — |
| `QgsGeometry::buffer()` | method | | 11 | — |
| `QgsGeometry::fromPointXY()` | static method | | 11 | — |
| `QgsAbstractGeometry` | abstract class | `qgsabstractgeometry.h` · `qgis_core` | 08 | — |
| `QgsPointXY` | class | `qgspointxy.h` · `qgis_core` | 02, 03, 06, 11 | — |
| `QgsCoordinateReferenceSystem` | class | `qgscoordinatereferencesystem.h` · `qgis_core` | 01, 11 | — |
| `QgsCoordinateTransform` | class | `qgscoordinatetransform.h` · `qgis_core` | 11, 12 | — |
| `QgsDistanceArea` | class | `qgsdistancearea.h` · `qgis_core` | 03, 11, 12 | — |
| `QgsDistanceArea::setSourceCrs()` | method | | 12 | — |
| `QgsDistanceArea::setEllipsoid()` | method | | 12 | — |
| `QgsDistanceArea::measureArea()` | method (ellipsoidal) | | 12 | — |
| `QgsFeedback` | class | `qgsfeedback.h` · `qgis_core` | 11 | — |
| **QGIS — plugins (`qgis_gui`)** | | | | |
| `QgisPlugin` | class (plugin interface) | `qgisplugin.h` | 12 | — |
| `QgisInterface` | class | `qgisinterface.h` · `qgis_gui` | 12 | — |
| `QgisInterface::activeLayer()` | method | | 07, 12 | — |
| `QgisInterface::addPluginToMenu()` | method | | 12 | — |
| `QgisInterface::removePluginMenu()` | method | | 12 | — |
| `QGISEXTERN` | macro (`extern "C"` + export) | `qgis.h` (checked in 3.44; not declared in `qgisplugin.h`) | 12 | — |
| `classFactory`, `name`, `description`, `category`, `type`, `version`, `icon`, `unload` | exported plugin functions | | 12 | — |
| **QGIS — documentation macros** | | | | |
| `SIP_SKIP`, `SIP_OUT`, `SIP_FACTORY` | macros (Python binding hints) | | 11 | — |
| **Qt** | | | | |
| `QObject` | class | `<QObject>` · Qt Core | 07, 08, 10, 12 | — |
| `Q_OBJECT` | macro | | 07, 12 | — |
| `Q_INVOKABLE` | macro | | 11 | — |
| `qobject_cast<T>()` | function template | | 01, 07, 12 | — |
| `QObject::connect()` | static method | | 10, 12 | — |
| `QObject::tr()` | static method | | 12 | — |
| `QString` | class | `<QString>` · Qt Core | 02, 05, 10, 11, 12 | — |
| `QString::toStdString()` | method | | 10, 11 | — |
| `QVariant` | class | `<QVariant>` · Qt Core | 10, 11 | — |
| `QList<T>` | class template | `<QList>` · Qt Core | 10, 11 | — |
| `QMap<K, V>` | class template | `<QMap>` · Qt Core | 10 | — |
| `qDebug()` | function | `<QDebug>` · Qt Core | 01, 07, 10, 11 | — |
| `QAction` | class | `<QAction>` · Qt Widgets (Qt 5) / Qt Gui (Qt 6) | 12 | — |
| `QPushButton` | class | `<QPushButton>` · Qt Widgets | 10 | — |
| `QDialog` | class | `<QDialog>` · Qt Widgets | 10 | — |
| `QMessageBox` | class | `<QMessageBox>` · Qt Widgets | 12 | — |
| **Libraries / build** | | | | |
| `qgis_core` | library | | 01, 11, 12 | — |
| `qgis_gui` | library | | 01, 12 | — |
| `qgis_analysis` | library | | 01 | — |
| moc (`moc_*.cpp`) | Qt Meta-Object Compiler output | | 12 | — |

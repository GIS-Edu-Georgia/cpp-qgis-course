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

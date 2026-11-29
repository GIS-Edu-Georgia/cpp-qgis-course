# Run inside QGIS:  qgis --nologo --code plugin_load_test.py   (with the plugin enabled in the profile)
# Checks that QGIS loaded the C++ plugin, then runs its menu action on the sample layer.
import os
from qgis.PyQt.QtCore import QTimer
from qgis.PyQt.QtWidgets import QApplication
from qgis.core import QgsProject, QgsVectorLayer
from qgis.utils import iface

gpkg = os.environ["BOOK_DATA"] + "/imereti_sample.gpkg|layername=municipalities"

def report(msg):
    print("PLUGIN-TEST:", msg, flush=True)

def find_action():
    for menu_action in iface.mainWindow().menuBar().actions():
        menu = menu_action.menu()
        if not menu:
            continue
        for a in menu.actions():
            if a.menu():
                for sub in a.menu().actions():
                    if sub.text() == "Feature Counter":
                        return menu_action.text(), a.text(), sub
    return None

def close_box():
    w = QApplication.activeModalWidget()
    report("message box: " + (w.text() if w else "none"))
    if w:
        w.close()
    QTimer.singleShot(200, finish)

def finish():
    report("done")
    os._exit(0)

found = find_action()
if not found:
    report("menu action NOT found")
    os._exit(1)
report("menu action found: %s > %s > %s" % (found[0], found[1], found[2].text()))
layer = QgsVectorLayer(gpkg, "municipalities", "ogr")
QgsProject.instance().addMapLayer(layer)
iface.setActiveLayer(layer)
QTimer.singleShot(500, close_box)
found[2].trigger()

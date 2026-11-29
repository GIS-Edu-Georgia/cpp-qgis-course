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

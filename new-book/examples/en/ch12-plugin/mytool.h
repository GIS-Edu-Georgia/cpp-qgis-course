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

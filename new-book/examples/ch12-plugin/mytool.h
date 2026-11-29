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

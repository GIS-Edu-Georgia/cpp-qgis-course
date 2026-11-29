#include <QList>
#include <QString>
#include <QVariant>
#include <iostream>

int main() {
    // ველები: name, length_km, comment
    QList<QVariant> attrs = {
        QVariant(QString("Mtkvari")),
        QVariant(1364),
        QVariant(),
    };

    for (const QVariant &v : attrs) {
        std::cout << (v.isNull() ? "NULL" : v.toString().toStdString()) << "\n";
    }
    return 0;
}

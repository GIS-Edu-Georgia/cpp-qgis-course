#include <QDateTime>
#include <QString>
#include <QVariant>
#include <iostream>

#include <qgsvariantutils.h>

int main() {
    const QVariant empty;                         // ცარიელი QVariant
    const QVariant noDate = QVariant(QDateTime()); // ტიპი არის, მნიშვნელობა არა
    const QVariant text = QVariant(QString("Mtkvari"));

    std::cout << std::boolalpha;
    std::cout << "empty   QVariant::isNull: " << empty.isNull()
              << "  QgsVariantUtils::isNull: " << QgsVariantUtils::isNull(empty) << "\n";
    std::cout << "noDate  QVariant::isNull: " << noDate.isNull()
              << "  QgsVariantUtils::isNull: " << QgsVariantUtils::isNull(noDate) << "\n";
    std::cout << "text    QVariant::isNull: " << text.isNull()
              << "  QgsVariantUtils::isNull: " << QgsVariantUtils::isNull(text) << "\n";
    return 0;
}

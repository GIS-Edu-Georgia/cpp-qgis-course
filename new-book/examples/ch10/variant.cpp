#include <QString>
#include <QVariant>
#include <iostream>

int main() {
    QVariant population = 1200000;
    QVariant city = QString("Tbilisi");
    QVariant lat = 41.7151;
    QVariant unknown;                     // NULL

    std::cout << population.toInt() << "\n";
    std::cout << city.toString().toStdString() << "\n";
    std::cout << lat.toDouble() << "\n";
    std::cout << std::boolalpha << unknown.isNull() << "\n";
    return 0;
}

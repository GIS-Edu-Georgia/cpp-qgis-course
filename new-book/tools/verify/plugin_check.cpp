// Loads a QGIS C++ plugin library the way QGIS does (by symbol name) without starting QGIS.
// Usage: plugin_check /path/to/libplugin_mytool.so
#include <dlfcn.h>
#include <QString>
#include <iostream>

class QgisPlugin;
class QgisInterface;

int main(int argc, char *argv[]) {
    if (argc < 2) { std::cerr << "usage: plugin_check <lib>\n"; return 2; }
    void *lib = dlopen(argv[1], RTLD_NOW);
    if (!lib) { std::cerr << "dlopen failed: " << dlerror() << "\n"; return 1; }
    int missing = 0;
    for (const char *s : {"classFactory", "name", "description", "category", "type", "version", "icon", "unload"}) {
        if (!dlsym(lib, s)) { std::cout << "missing symbol: " << s << "\n"; ++missing; }
    }
    if (missing) return 1;
    using StrFn = const QString *(*)();
    auto str = [&](const char *s) { return reinterpret_cast<StrFn>(dlsym(lib, s))()->toStdString(); };
    std::cout << "name: " << str("name") << "\n"
              << "description: " << str("description") << "\n"
              << "category: " << str("category") << "\n"
              << "version: " << str("version") << "\n"
              << "type: " << reinterpret_cast<int (*)()>(dlsym(lib, "type"))() << "\n";
    auto factory = reinterpret_cast<QgisPlugin *(*)(QgisInterface *)>(dlsym(lib, "classFactory"));
    auto unload = reinterpret_cast<void (*)(QgisPlugin *)>(dlsym(lib, "unload"));
    QgisPlugin *p = factory(nullptr);   // constructor only; initGui() needs a running QGIS
    std::cout << "classFactory: " << (p ? "object created" : "nullptr") << "\n";
    unload(p);
    std::cout << "unload: ok\n";
    return 0;
}

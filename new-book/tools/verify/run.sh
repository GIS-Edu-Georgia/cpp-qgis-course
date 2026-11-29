#!/bin/bash
# Builds and runs the Chapter 10 and 12 examples of the new edition in ONE environment.
# Usage (from new-book/):  tools/verify/run.sh <QT_MAJOR 5|6> <data dir>
# Host (QGIS 3.44):  tools/verify/run.sh 5 ../data
# QGIS 4.x:          docker run --rm -v "$PWD/..":/repo -w /repo/new-book cpp-qgis-course/qgis4-dev:4.4.0 tools/verify/run.sh 6 /repo/data
set -u
QT=$1; DATA=$(cd "$2" && pwd); EX=${EXAMPLES:-$(pwd)/examples}; V=$(pwd)/tools/verify   # EXAMPLES=examples/en for the English copies
OUT=$(mktemp -d); export QT_QPA_PLATFORM=offscreen LANG=C.UTF-8
export DISPLAY=${DISPLAY:-:99}   # QGIS 4 refuses to start without DISPLAY/WAYLAND_DISPLAY, even offscreen
QTPC=Qt${QT}Core
echo "== $(. /etc/os-release; echo $PRETTY_NAME) | $(g++ --version | head -1) | $(cmake --version | head -1) | Qt $(pkg-config --modversion $QTPC) | QGIS $(grep '_QGIS_VERSION ' /usr/include/qgis/qgsconfig.h | cut -d'"' -f2) | $(date -I)"
for f in variant attrs; do
  g++ -std=c++20 -Wall -fPIC $EX/ch10/$f.cpp -o $OUT/$f $(pkg-config --cflags --libs $QTPC) 2>$OUT/$f.err \
    && echo "ch10 $f: $($OUT/$f | tr '\n' ' ')[warnings: $(grep -c 'warning:' $OUT/$f.err)]" || { echo "ch10 $f: BUILD FAILED"; cat $OUT/$f.err; }
done
g++ -std=c++20 -Wall -fPIC $EX/ch10/nullcheck.cpp -o $OUT/nullcheck -I/usr/include/qgis $(pkg-config --cflags --libs $QTPC) -lqgis_core 2>$OUT/n.err \
  && { echo "ch10 nullcheck [warnings: $(grep -c 'warning:' $OUT/n.err)]:"; $OUT/nullcheck; } || { echo "ch10 nullcheck: BUILD FAILED"; cat $OUT/n.err; }
for p in ch12-district-area ch12-plugin; do
  cmake -S $EX/$p -B $OUT/$p -DQT_MAJOR=$QT >$OUT/$p.cfg 2>&1 && cmake --build $OUT/$p >$OUT/$p.log 2>&1 \
    && echo "$p: built [warnings: $(grep -c 'warning:' $OUT/$p.log)]" || { echo "$p: BUILD FAILED"; tail -20 $OUT/$p.cfg $OUT/$p.log; }
done
WRONG=$([ "$QT" = 5 ] && echo 6 || echo 5)
cmake -S $EX/ch12-district-area -B $OUT/wrong -DQT_MAJOR=$WRONG >$OUT/wrong.log 2>&1 \
  && echo "wrong QT_MAJOR=$WRONG: NOT rejected" || echo "wrong QT_MAJOR=$WRONG: rejected -> $(grep -o 'This QGIS.*' $OUT/wrong.log || grep -m1 -i 'error' $OUT/wrong.log)"
(cd "$DATA/.." && echo "ch12 district_area:" && $OUT/ch12-district-area/district_area)
g++ -std=c++20 -fPIC $V/plugin_check.cpp -o $OUT/plugin_check $(pkg-config --cflags --libs $QTPC) -ldl && echo "ch12 plugin library check:" && $OUT/plugin_check $OUT/ch12-plugin/libplugin_mytool.so
# Real load in QGIS: a fresh profile that adds the build folder to the C++ plugin paths and enables the plugin
PROF=$OUT/profiles; INI=$PROF/profiles/default/QGIS/QGIS$( [ "$QT" = 5 ] && echo 3 || echo 4 ).ini
mkdir -p $(dirname $INI)
printf '[plugins]\nsearchPathsForPlugins=%s\n\n[Plugins]\nlibplugin_mytool=true\n' "$OUT/ch12-plugin" > $INI
echo "ch12 plugin inside QGIS (profile $(basename $INI)):"
BOOK_DATA=$DATA timeout 120 qgis --profiles-path $PROF --nologo --noversioncheck --code $V/plugin_load_test.py 2>&1 | grep 'PLUGIN-TEST' || echo "PLUGIN-TEST: no result (QGIS exited or timed out)"

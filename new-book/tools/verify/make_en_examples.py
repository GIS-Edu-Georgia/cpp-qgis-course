#!/usr/bin/env python3
"""Generate the English-edition copies of the example code (examples/en/) from examples/.

The Georgian files in examples/ are the source. Only comments are translated; the script
stops if a Georgian character is left or if anything other than a comment changed.
Run from new-book/:  python3 tools/verify/make_en_examples.py
"""
import pathlib, re, sys

SRC = pathlib.Path("examples")
DST = SRC / "en"
FILES = ["ch10/variant.cpp", "ch10/attrs.cpp", "ch10/nullcheck.cpp",
         "ch12-district-area/main.cpp", "ch12-district-area/CMakeLists.txt",
         "ch12-plugin/mytool.h", "ch12-plugin/mytool.cpp", "ch12-plugin/CMakeLists.txt"]
T = {
    "// ველები: name, length_km, comment": "// fields: name, length_km, comment",
    "// ცარიელი QVariant": "// empty QVariant",
    "// ტიპი არის, მნიშვნელობა არა": "// has a type, but no value",
    "// მთელი სამუშაო ცალკე ფუნქციაშია, რომ ფენა და იტერატორი განადგურდეს\n// QgsApplication::exitQgis()-მდე (იხ. ახსნა ქვემოთ)":
        "// All the work is in a separate function, so the layer and the iterator are\n// destroyed before QgsApplication::exitQgis() (see the explanation below)",
    "// ელიფსოიდური ფართობი: წყარო CRS + ელიფსოიდი": "// ellipsoidal area: source CRS + ellipsoid",
    "// კოორდინატების ერთეულის კვადრატი": "// square coordinate units",
    "// კვადრატული მეტრი": "// square metres",
    "// false = GUI არ გვჭირდება": "// false = no GUI needed",
    "// QGIS-ის ინსტალაციის საქაღალდე": "// QGIS installation folder",
    "# C++20 ორივე ვერსიისთვის: QGIS 3.44 და QGIS 4.x (QGIS 4-ის header-ებს სჭირდება)":
        "# C++20 for both versions: QGIS 3.44 and QGIS 4.x (the QGIS 4 headers need it)",
    "# ერთადერთი, რაც ორ ვერსიას შორის განსხვავდება:": "# The only thing that differs between the two versions:",
    "(ნაგულისხმევი) cmake": "(default)      cmake",
    "# შემოწმება (არაფერს ირჩევს): ვჩერდებით, თუ QT_MAJOR დაყენებულ QGIS-ს არ ემთხვევა":
        "# Check (chooses nothing): stop if QT_MAJOR does not match the installed QGIS",
    "# Qt-ის moc Q_OBJECT კლასისთვის": "# Qt moc for the Q_OBJECT class",
    "# MODULE = ბიბლიოთეკა, რომელსაც გაშვებისას QGIS ტვირთავს (პროგრამას არ ებმება).\n# ფაილის სახელი იქნება libplugin_mytool.so, QGIS-ის პლაგინების სახელების მსგავსად.":
        "# MODULE = a library that QGIS loads at run time (it is not linked into a program).\n# The file is named libplugin_mytool.so, like the QGIS plugins.",
    "// დაყენებული QGIS-ის header (libqgis-dev)": "// installed QGIS header (libqgis-dev)",
    "// QGIS გვიძახებს ჩატვირთვისას": "// QGIS calls this when loading the plugin",
    "// და გამორთვისას": "// and when unloading it",
    "// მენიუს პუნქტის დაჭერისას": "// when the menu item is clicked",
    "// ---- ფუნქციები, რომლებსაც QGIS ბიბლიოთეკაში სახელით ეძებს ----":
        "// ---- functions QGIS looks up by name in the library ----",
}

def strip_comments(text, cmake):
    pat = r"#[^\n]*" if cmake else r"//[^\n]*"
    return [l.rstrip() for l in re.sub(pat, "", text).splitlines()]

for rel in FILES:
    src = (SRC / rel).read_text(encoding="utf-8")
    out = src
    for ka, en in T.items():
        out = out.replace(ka, en)
    if re.search("[Ⴀ-ჿ]", out):
        sys.exit(f"{rel}: Georgian text left after translation")
    cm = rel.endswith("CMakeLists.txt")
    if strip_comments(src, cm) != strip_comments(out, cm):
        sys.exit(f"{rel}: something other than a comment changed")
    dst = DST / rel
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_text(out, encoding="utf-8")
    print("written", dst)

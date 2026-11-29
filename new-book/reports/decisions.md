# Decision Log

Author decisions that are recorded and applied in the project. Open questions are kept in
`author-input-required.md`. When a decision is changed later, a new entry is added; old entries are not deleted.

## Confirmed by the author (2026-11-28)

| ID | Decision | Answers | Applied in |
|---|---|---|---|
| DEC-01 | Working title. KA: **QGIS-ის გაფართოებული შესაძლებლობები C++-ით**. EN: **Extending QGIS with C++**. It is a working title. | A-01 | `publishing/metadata.yml` (`title`, `short_title`) |
| DEC-02 | Author name. KA: **გიორგი კაპანაძე**. EN: **Giorgi Kapanadze** | A-03 | `metadata.yml` (`author`), title page, about the author |
| DEC-03 | Edition: **First Edition / პირველი გამოცემა** | A-08 | `metadata.yml` (`edition`), title and copyright pages, colophon |
| DEC-04 | Target versions: **QGIS 3.44 LTR** (Qt 5) and **QGIS 4.0** (Qt 6), with a mandatory compatibility policy for all code | D-01 (replaced) | `publishing/compatibility-policy.md`; technical-environment pages |
| DEC-05 | Digital PDF format: **A4** | — | `metadata.yml` (`formats.digital`), `print-specifications.md` §1 |
| DEC-06 | Print trim size: **8 × 10 in**, as a working proposal only. No print-ready files until the printer's specifications are confirmed. | A-07 (partly) | `metadata.yml` (`formats.print`), `print-specifications.md` §2–3 |
| DEC-07 | Planned publication year: **2027**. This is planned, not a guaranteed date. | A-04 (partly) | `metadata.yml` (`publication_year.planned`) |
| DEC-08 | Approval to set up a QGIS 4 build environment with Docker (several-GB download) | D-12 | `tools/qgis4-dev/Dockerfile`; `technical-verification.md` §6.4 |
| DEC-09 | **C++20** is the compile standard for all of the book's code, on both target versions (2026-11-29). Reason: QGIS 4.4 headers do not compile as C++17, and C++20 works on both targets. Adding C++20-specific *teaching* topics is a separate question and has not been decided. | D-16 | `compatibility-policy.md`, `metadata.yml`, technical-environment pages, code index |

## Explicitly not decided (kept open by the author's instruction)

| Item | Instruction | ID |
|---|---|---|
| Subtitle | Do not invent one. The subtitle line is omitted while it is unset. | A-02 |
| License | No definitive license statement. Text and code may get different licenses. | A-06 |
| ISBN, publisher, copyright owner, contact, print company, final URL | Do not invent | E-01, E-02, A-05, B-07, E-04, E-07 |

## Effect on earlier recommendations

- The earlier recommendation of a 7.5 × 9.25 in trim size (`print-specifications.md` §2) is superseded by DEC-06. The comparison stays in the file for reference.
- The earlier recommendation "target 3.44 LTR only, with QGIS 4 notes" (old D-01) is superseded by DEC-04.
- The C++17 standard used by the first-edition manuscript and its verification script is superseded by DEC-09 (C++20). The C++17 runs stay recorded as history.
- The earlier proposed title and subtitle (*QGIS C++ Programming — From PyQGIS to the QGIS Core*) are withdrawn.

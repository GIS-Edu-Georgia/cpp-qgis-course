#!/usr/bin/env python3
"""Compile and run the labelled C++ examples of the new-edition chapters 01-09 and compare
each program's output with the ```output block printed after it.

Usage (from new-book/):
  python3 tools/verify/verify_chapters.py manuscript/ka/chapters [--std c++20]
  python3 tools/verify/verify_chapters.py manuscript/en/chapters --compare manuscript/ka/chapters
--compare: also check that every listing has the same code in the other language once comments
           and string literals are removed (translated comments/strings are allowed).
Memory addresses (0x...) in output are replaced by ADDR before comparing.
"""
import argparse, glob, os, re, subprocess, sys, tempfile

FENCE = re.compile(r'```cpp[ \t]+(\S+)\n(.*?)```(?:\s*\n```output\n(.*?)```)?', re.S)

def blocks(path):
    text = open(path, encoding='utf-8').read()
    return [(m.group(1), m.group(2), m.group(3)) for m in FENCE.finditer(text)]

def norm_out(s):
    return [re.sub(r'0x[0-9a-fA-F]+', 'ADDR', l.rstrip()) for l in s.replace('\r\n', '\n').rstrip().split('\n')]

def strip_code(code):
    code = re.sub(r'"(?:\\.|[^"\\])*"', '""', code)      # string literals
    code = re.sub(r"'(?:\\.|[^'\\])*'", "''", code)
    code = re.sub(r'//[^\n]*', '', code)
    return [l.rstrip() for l in code.splitlines() if l.strip()]

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('dir'); ap.add_argument('--std', default='c++20'); ap.add_argument('--compare')
    a = ap.parse_args()
    cxx = os.environ.get('CXX', 'g++')
    ver = subprocess.run([cxx, '--version'], capture_output=True, text=True).stdout.splitlines()[0]
    print(f'== {a.dir} | {ver} | -std={a.std}')
    work = tempfile.mkdtemp(prefix='chv_')
    total = bad = 0
    for path in sorted(glob.glob(os.path.join(a.dir, '0[1-9]-*.md'))):
        ch = os.path.basename(path)[:2]
        bl = blocks(path)
        d = os.path.join(work, ch); os.makedirs(d, exist_ok=True)
        for name, code, _ in bl:
            open(os.path.join(d, name), 'w', encoding='utf-8', newline='\n').write(code)
        if a.compare:
            other = glob.glob(os.path.join(a.compare, ch + '-*.md'))
            ob = blocks(other[0]) if other else []
            if [b[0] for b in ob] != [b[0] for b in bl]:
                print(f'COMPARE-FAIL {ch}: listing names differ {[b[0] for b in bl]} vs {[b[0] for b in ob]}'); bad += 1
            else:
                for (n1, c1, _), (_, c2, _) in zip(bl, ob):
                    if strip_code(c1) != strip_code(c2):
                        print(f'COMPARE-FAIL {ch}/{n1}: code differs beyond comments/strings'); bad += 1
        for name, code, expected in bl:
            if not name.endswith('.cpp'):
                continue
            tag = f'{ch}/{name}'
            src = os.path.join(d, name)
            if 'int main' not in code:
                if re.search(r'^\s*#include\s+"', code, re.M) or any('int main' in c and re.search(r'#include\s+"', c) for _, c, _ in bl):
                    continue  # part of a multi-file program, built with its main.cpp
                r = subprocess.run([cxx, f'-std={a.std}', '-Wall', '-c', src, '-o', os.devnull], capture_output=True, text=True, cwd=d)
                warns = sorted(set(re.findall(r'\[-W([a-z0-9-]+)\]', r.stderr)))
                print(f"{'compiled' if r.returncode == 0 else 'COMPILE-FAIL'} (no main) {tag}; warnings: {', '.join(warns) or 'none'}")
                total += 1; bad += r.returncode != 0
                continue
            srcs = [src]
            for inc in re.findall(r'#include\s+"([^"]+)\.h"', code):
                if os.path.exists(os.path.join(d, inc + '.cpp')):
                    srcs.append(os.path.join(d, inc + '.cpp'))
            exe = os.path.join(d, name + '.out')
            total += 1
            c = subprocess.run([cxx, f'-std={a.std}', '-Wall', *srcs, '-o', exe], capture_output=True, text=True, cwd=d)
            if c.returncode != 0:
                print('COMPILE-FAIL', tag); print(c.stderr[-800:]); bad += 1; continue
            nw = c.stderr.count('warning:')
            r = subprocess.run([exe], capture_output=True, text=True, timeout=20, cwd=d)
            label = f'{tag} ({len(srcs)} files)' if len(srcs) > 1 else tag
            if expected is None:
                print(f'ran, no output block in the book: {label}; warnings: {nw}')
            elif norm_out(r.stdout) != norm_out(expected):
                print('MISMATCH', label); print('  expected:', norm_out(expected)); print('  got:     ', norm_out(r.stdout)); bad += 1
            else:
                print(f'ok {label}; warnings: {nw}')
    print(f'\n{total - bad}/{total} OK' + (' (including the language comparison)' if a.compare else ''))
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    main()

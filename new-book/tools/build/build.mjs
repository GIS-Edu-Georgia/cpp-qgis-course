// Draft A4 PDF of the new edition, one per language.
//   cd new-book/tools/build && npm install && node build.mjs [ka] [en]
// Input:  new-book/manuscript/{ka,en}/ (front-matter.md, chapters/*.md, back-matter.md),
//         includes (<!-- include: file -->), values from publishing/metadata.yml ({{meta.*}}).
// Output: new-book/dist/<lang>/book-draft.pdf (+ book-draft.html).
// This is a WORKING DRAFT: placeholders stay visible, there is no cover, and nothing here is print-ready
// (print specifications are not confirmed: E-04, A-07).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import MarkdownIt from 'markdown-it';
import container from 'markdown-it-container';
import hljs from 'highlight.js';
import yaml from 'js-yaml';
import { chromium } from 'playwright-core';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const NB = path.resolve(HERE, '../..');
const META = yaml.load(fs.readFileSync(path.join(NB, 'publishing/metadata.yml'), 'utf8'));
const TODAY = new Date().toISOString().slice(0, 10);

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const base = path.join(os.homedir(), '.cache/ms-playwright');
  for (const d of fs.existsSync(base) ? fs.readdirSync(base).sort().reverse() : []) {
    const p = path.join(base, d, 'chrome-linux64/chrome');
    if (d.startsWith('chromium-') && fs.existsSync(p)) return p;
  }
  for (const p of ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']) if (fs.existsSync(p)) return p;
  throw new Error('No Chrome/Chromium found; set CHROME=/path/to/chrome');
}

const L10N = {
  ka: {
    boxes: { analogy: 'ანალოგია', tip: 'დაიმახსოვრე', warn: 'ყურადღება', note: 'შენიშვნა', exercise: 'სავარჯიშო', summary: 'შეჯამება', compare: '', speaker: 'ლექტორისთვის' },
    output: 'შედეგი', toc: 'სარჩევი', chapter: 'თავი', chapters: 'თავები',
    draft: `სამუშაო ვერსია ${TODAY} · არ არის საბეჭდად`,
  },
  en: {
    boxes: { analogy: 'Analogy', tip: 'Remember', warn: 'Warning', note: 'Note', exercise: 'Exercise', summary: 'Summary', compare: '', speaker: 'For the instructor' },
    output: 'Output', toc: 'Contents', chapter: 'Chapter', chapters: 'Chapters',
    draft: `Working draft ${TODAY} · not for print`,
  },
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- text preprocessing ----------
function stripFrontMatter(raw) {
  const m = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  return m ? { head: m[1], body: m[2] } : { head: '', body: raw.replace(/\r\n/g, '\n') };
}
function resolveIncludes(text, dir, depth = 0) {
  if (depth > 5) throw new Error('include depth');
  return text.replace(/<!--\s*include:\s*(\S+)\s*-->/g, (_, rel) => {
    const f = path.resolve(dir, rel);
    const { body } = stripFrontMatter(fs.readFileSync(f, 'utf8'));
    const inc = resolveIncludes(body, path.dirname(f), depth + 1);
    // shared files (../shared, ../../publishing) sit under a heading of the including file: demote their headings
    return rel.startsWith('../') ? demote(inc) : inc;
  });
}
function demote(text) {
  let fence = false;
  return text.split('\n').map(l => {
    if (/^(```|~~~)/.test(l)) fence = !fence;
    return !fence && /^#{1,5} /.test(l) ? '#' + l : l;
  }).join('\n');
}
const stripComments = t => t.replace(/<!--[\s\S]*?-->/g, '');
const metaGet = p => p.split('.').reduce((o, k) => (o == null ? undefined : o[k]), META);
function substituteMeta(text) {
  // a heading that consists only of a null value (e.g. the subtitle) is dropped
  text = text.replace(/^#+\s*\{\{meta\.([\w.]+)\}\}\s*$/gm, (line, p) => (metaGet(p) == null ? '' : line));
  return text.replace(/\{\{meta\.([\w.]+)\}\}/g, (_, p) => {
    const v = metaGet(p);
    if (v == null) return `[AUTHOR INPUT: ${p}]`;
    if (typeof v === 'object') return `[AUTHOR INPUT: ${p}]`;
    return String(v);
  });
}
function prepare(file) {
  const { head, body } = stripFrontMatter(fs.readFileSync(file, 'utf8'));
  return { head, text: substituteMeta(stripComments(resolveIncludes(body, path.dirname(file)))) };
}
// split markdown at level-1 (or level-2) headings, ignoring lines inside code fences
function splitAt(text, level) {
  const out = []; let cur = []; let fence = false;
  const re = new RegExp(`^${'#'.repeat(level)} `);
  for (const line of text.split('\n')) {
    if (/^(```|~~~)/.test(line)) fence = !fence;
    if (!fence && re.test(line) && cur.join('').trim()) { out.push(cur.join('\n')); cur = []; }
    cur.push(line);
  }
  if (cur.join('').trim()) out.push(cur.join('\n'));
  return out;
}

// ---------- markdown ----------
function makeMd(lang) {
  const t = L10N[lang];
  const md = new MarkdownIt({ html: false, typographer: false });
  md.renderer.rules.fence = (tokens, idx) => {
    const tok = tokens[idx];
    const [l = '', ...rest] = tok.info.trim().split(/\s+/);
    const label = rest.join(' ');
    const code = tok.content.replace(/\n$/, '');
    if (l === 'output') return `<figure class="code out"><figcaption><span>${esc(t.output)}</span></figcaption><pre><code>${esc(code)}</code></pre></figure>\n`;
    const hl = hljs.getLanguage(l) ? hljs.highlight(code, { language: l }).value : esc(code);
    const name = { cpp: 'C++', python: 'Python', cmake: 'CMake', bash: 'Shell' }[l] || l;
    return `<figure class="code ${esc(l)}">${name ? `<figcaption><span>${esc(name)}</span>${label ? `<em>${esc(label)}</em>` : ''}</figcaption>` : ''}<pre><code class="hljs">${hl}</code></pre></figure>\n`;
  };
  for (const [name, defTitle] of Object.entries(t.boxes)) {
    md.use(container, name, {
      validate: p => p.trim().split(/\s+/)[0] === name,
      render(tokens, idx) {
        const tok = tokens[idx];
        if (tok.nesting === 1) {
          const title = tok.info.trim().slice(name.length).trim() || defTitle;
          return `<div class="box ${name}">${title ? `<div class="box-title">${md.renderInline(title)}</div>` : ''}<div class="box-body">\n`;
        }
        return '</div></div>\n';
      },
    });
  }
  // pandoc-style heading attributes: "# Title {#id .class}"
  md.core.ruler.push('heading_attrs', state => {
    const toks = state.tokens;
    for (let i = 0; i < toks.length; i++) {
      if (toks[i].type !== 'heading_open') continue;
      const inline = toks[i + 1];
      const m = inline.content.match(/\s*\{([#.][^}]*)\}\s*$/);
      if (!m) continue;
      inline.content = inline.content.slice(0, m.index);
      const last = inline.children[inline.children.length - 1];
      if (last && last.type === 'text') last.content = last.content.replace(/\s*\{[#.][^}]*\}\s*$/, '');
      for (const part of m[1].trim().split(/\s+/)) {
        if (part.startsWith('#')) toks[i].attrSet('id', part.slice(1));
        else if (part.startsWith('.')) toks[i].attrJoin('class', part.slice(1));
      }
    }
  });
  return md;
}
// tables with many columns (e.g. the code example index) get a compact style
const markWideTables = html => html.replace(/<table>(\s*<thead>\s*<tr>[\s\S]*?<\/tr>)/g, (m, head) =>
  (head.match(/<th[\s>]/g) || []).length >= 7 ? m.replace('<table>', '<table class="wide">') : m);
const markPlaceholders = html => html.replace(/\[(AUTHOR INPUT|TO VERIFY)([^\]]*)\]/g, '<mark class="ph">[$1$2]</mark>');
const headingText = seg => (seg.match(/^#+ (.*)$/m) || [, ''])[1].replace(/\s*\{[#.][^}]*\}\s*$/, '').replace(/`/g, '').trim();
const headingAttrs = seg => ((seg.match(/^#+ .*\{([#.][^}]*)\}\s*$/m) || [, ''])[1]);

// ---------- book ----------
function buildHtml(lang, pages = {}) {
  const t = L10N[lang];
  const md = makeMd(lang);
  const dir = path.join(NB, 'manuscript', lang);
  const marker = id => `<span class="pm">@@PM${id}@@</span>`;
  const toc = [];
  const sections = [];

  // front matter: one page-starting section per level-1 heading; the contents go after the copyright page
  const fm = prepare(path.join(dir, 'front-matter.md')).text;
  let tocAt = 0;
  splitAt(fm, 1).forEach((seg, i) => {
    const attrs = headingAttrs(seg);
    const id = `fm${i}`;
    const cls = (attrs.match(/\.page-[\w-]+/g) || []).map(c => c.slice(1)).join(' ');
    const title = headingText(seg);
    if (!/page-(half-title|title)\b/.test(cls)) toc.push({ id, title, kind: 'fm' });
    if (/page-copyright/.test(cls)) tocAt = sections.length + 1;
    sections.push(`<section class="fm ${cls}">${marker(id)}${md.render(seg)}</section>`);
  });

  // chapters
  const chDir = path.join(dir, 'chapters');
  const chs = fs.readdirSync(chDir).filter(f => /^\d\d-.*\.md$/.test(f)).sort();
  for (const f of chs) {
    const { head, text } = prepare(path.join(chDir, f));
    const h = Object.fromEntries(head.split('\n').map(l => l.match(/^(\w+):\s*(.*)$/)).filter(Boolean).map(m => [m[1], m[2].replace(/^"(.*)"$/, '$1')]));
    const parts = splitAt(text, 2);
    const intro = parts[0] && !/^## /.test(parts[0]) ? parts.shift() : '';
    const id = `ch${h.n}`;
    toc.push({ id, title: h.title, kind: 'ch', n: h.n });
    const alt = lang === 'ka' ? h.en : '';
    const secs = parts.map((p, k) => {
      const nl = p.indexOf('\n');
      const st = p.slice(3, nl === -1 ? undefined : nl).trim();
      return `<section class="sec"><h2><span>${h.n}.${k + 1}</span> ${md.renderInline(st)}</h2>${md.render(nl === -1 ? '' : p.slice(nl + 1))}</section>`;
    }).join('\n');
    sections.push(`<section class="chapter">${marker(id)}<header class="opener"><div class="cno">${esc(t.chapter)} ${esc(h.n)}</div><div class="bignum">${esc(h.n)}</div><h1>${esc(h.title)}</h1>${alt ? `<div class="alt">${esc(alt)}</div>` : ''}<p class="topics">${esc(h.topics || '')}</p>${intro.trim() ? `<div class="intro">${md.render(intro)}</div>` : ''}</header>${secs}</section>`);
  }

  // back matter
  const bm = prepare(path.join(dir, 'back-matter.md')).text;
  splitAt(bm, 1).forEach((seg, i) => {
    const id = `bm${i}`;
    toc.push({ id, title: headingText(seg), kind: 'bm' });
    sections.push(`<section class="bm">${marker(id)}${md.render(seg)}</section>`);
  });

  const tocHtml = `<section class="toc"><h1>${esc(t.toc)}</h1><ol>${toc.map(e =>
    `<li class="${e.kind}"><span class="tn">${e.kind === 'ch' ? esc(e.n) : ''}</span><span class="tt">${esc(e.title)}</span><span class="tp">${pages[e.id] ?? '000'}</span></li>`).join('')}</ol></section>`;
  sections.splice(tocAt, 0, tocHtml);
  const title = META.title[lang];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>${fs.readFileSync(path.join(HERE, 'book.css'), 'utf8')}</style></head><body class="${lang}">
${markPlaceholders(markWideTables(sections.join('\n')))}
</body></html>`;
}

async function renderPdf(browser, html, htmlPath, pdfPath, lang) {
  fs.writeFileSync(htmlPath, html);
  const page = await browser.newPage();
  await page.goto(pathToFileURL(htmlPath).href);
  await page.evaluate(() => document.fonts.ready);
  const font = `font-family:'Noto Sans Georgian','Noto Sans',sans-serif`;
  await page.pdf({
    path: pdfPath, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true,
    headerTemplate: `<div style="width:100%;${font};font-size:7pt;color:#888;display:flex;justify-content:space-between;padding:6mm 20mm 0"><span>${esc(META.title[lang])}</span><span style="color:#b3412b">${esc(L10N[lang].draft)}</span></div>`,
    footerTemplate: `<div style="width:100%;${font};font-size:8pt;color:#444;text-align:center;padding-bottom:6mm"><span class="pageNumber"></span></div>`,
  });
  await page.close();
}

function findPages(pdfPath) {
  const pages = execFileSync('pdftotext', ['-enc', 'UTF-8', pdfPath, '-'], { encoding: 'utf8', maxBuffer: 1 << 28 }).split('\f');
  const found = {};
  pages.forEach((txt, i) => { for (const m of txt.matchAll(/@@PM(\w+)@@/g)) if (!(m[1] in found)) found[m[1]] = i + 1; });
  return found;
}

const langs = process.argv.slice(2).length ? process.argv.slice(2) : ['ka', 'en'];
const browser = await chromium.launch({ executablePath: findChrome() });
for (const lang of langs) {
  const out = path.join(NB, 'dist', lang);
  fs.mkdirSync(out, { recursive: true });
  const htmlPath = path.join(out, 'book-draft.html');
  const pdfPath = path.join(out, 'book-draft.pdf');
  await renderPdf(browser, buildHtml(lang), htmlPath, pdfPath, lang);
  const pages = findPages(pdfPath);
  await renderPdf(browser, buildHtml(lang, pages), htmlPath, pdfPath, lang);
  const check = findPages(pdfPath);
  const moved = Object.keys(pages).filter(k => pages[k] !== check[k]);
  const n = execFileSync('pdfinfo', [pdfPath], { encoding: 'utf8' }).match(/Pages:\s+(\d+)/)[1];
  console.log(`${lang}: ${pdfPath} — ${n} pages, ${Object.keys(pages).length} TOC entries${moved.length ? `, WARNING page numbers moved: ${moved}` : ''}`);
}
await browser.close();

#!/usr/bin/env node
// render-cv.mjs — fill the CV's local-only blanks and render a printable HTML CV.
//
// Usage: node scripts/render-cv.mjs
// Reads  resumes/cv-master.md
// Fills  {{phone}}, {{cloud}}, {{english}} (and any other {{key}}) from .cv-local.json
//        — a git-ignored file, so the phone number never returns to a tracked file.
//        A missing key stays as a visible {{key}} blank for review.
// Writes .cv-out/cv.html (git-ignored) — open it and print to PDF; it is styled
//        for exactly two A4 pages.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'resumes', 'cv-master.md'), 'utf8');

const localPath = path.join(root, '.cv-local.json');
const local = fs.existsSync(localPath)
  ? JSON.parse(fs.readFileSync(localPath, 'utf8'))
  : {};
if (!fs.existsSync(localPath)) {
  console.log('note: no .cv-local.json — placeholders stay visible as marked blanks');
}

const filled = source.replace(/\{\{(\w+)\}\}/g, (m, key) =>
  local[key] !== undefined ? String(local[key]) : m
);
const left = [...filled.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]);
if (left.length) console.log(`unfilled blanks (visible in the output): ${[...new Set(left)].join(', ')}`);

const esc = (s) => s
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');
const inline = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*(.+?)\*/g, '<em>$1</em>');

// minimal markdown subset: # / ## headings, - bullets, *italic* meta lines, paragraphs
const out = ['<main>'];
let inList = false;
const closeList = () => { if (inList) { out.push('</ul>'); inList = false; } };
for (const line of filled.split('\n')) {
  const t = line.trim();
  if (!t) { closeList(); continue; }
  if (t.startsWith('## ')) { closeList(); out.push(`<h2>${inline(t.slice(3))}</h2>`); continue; }
  if (t.startsWith('# ')) { closeList(); out.push(`<h1>${inline(t.slice(2))}</h1>`); continue; }
  if (t.startsWith('- ')) {
    if (!inList) { out.push('<ul>'); inList = true; }
    out.push(`<li>${inline(t.slice(2))}</li>`);
    continue;
  }
  if (/^\*[^*].*\*$/.test(t)) { closeList(); out.push(`<p class="meta">${inline(t)}</p>`); continue; }
  closeList();
  out.push(`<p>${inline(t)}</p>`);
}
closeList();
out.push('</main>');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Quang Vu Nguyen — CV</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font:10pt/1.42 Arial,Helvetica,sans-serif;color:#1c1a17;background:#eee}
  main{max-width:800px;margin:20px auto;padding:34px 44px;background:#fff;box-shadow:0 2px 18px #0002}
  h1{font:bold 15.5pt/1.15 Georgia,serif;margin:0 0 4pt;letter-spacing:-.2pt}
  h2{font:bold 11pt/1.2 Georgia,serif;margin:13pt 0 3pt;padding-bottom:2pt;border-bottom:1.2pt solid #1c1a17;break-after:avoid}
  p{margin:0 0 5pt}
  p.meta{color:#555;font-size:9pt;margin:0 0 4pt}
  ul{margin:0 0 6pt;padding-left:13pt}
  li{margin:0 0 3.5pt}
  strong{font-weight:bold}
  @media print{
    @page{size:A4;margin:12mm 14mm}
    body{background:#fff;font-size:9.5pt}
    main{max-width:none;margin:0;padding:0;box-shadow:none}
    li,p{break-inside:avoid}
    h2{break-after:avoid}
  }
</style>
</head>
<body>
${out.join('\n')}
</body>
</html>
`;

fs.mkdirSync(path.join(root, '.cv-out'), { recursive: true });
fs.writeFileSync(path.join(root, '.cv-out', 'cv.html'), html);
console.log(`.cv-out/cv.html written (${(html.length / 1024).toFixed(1)} KiB) — open it in a browser and print to PDF`);

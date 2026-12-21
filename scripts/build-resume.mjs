#!/usr/bin/env node
// build-resume.mjs — render resume.html from the SECTIONS array in index.html.
//
// The Room's panel copy lives in one place (index.html); this script reads it and
// writes a plain, printable page that works without JavaScript, so search engines
// and no-JS visitors see the full résumé. The deploy workflow regenerates this
// file on every build; commit it too so local serving works out of the box.

import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

// ---- extract the SECTIONS array (plain literals only — safe to evaluate) ----
const start = source.indexOf('const SECTIONS = [');
if (start === -1) throw new Error('SECTIONS array not found in index.html');
const open = source.indexOf('[', start);
const tail = '\n      ];';
const close = source.indexOf(tail, start);
if (open === -1 || close === -1) throw new Error('could not frame the SECTIONS array');
const sections = vm.runInNewContext(source.slice(open, close + tail.length));

const esc = (s) => String(s)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

const hrefFor = (h) => (h.startsWith('#') ? h : esc(h));
const anchor = (h) => h.replace(/^[^a-z]+/i, '').toLowerCase();

// one section's content as HTML, mirroring the panel's blocks
const renderSection = (s) => {
  const parts = [`<section id="${esc(s.id)}">`];
  parts.push(`<p class="kicker">${esc(s.kicker)}</p>`);
  parts.push(`<h2>${esc(s.title)}</h2>`);
  if (s.meta) parts.push(`<p class="meta">${esc(s.meta)}</p>`);
  (s.copy || []).forEach((p) => parts.push(`<p>${esc(p)}</p>`));
  if (s.bullets) {
    parts.push('<ul>');
    s.bullets.forEach((b) => parts.push(`<li>${esc(b)}</li>`));
    parts.push('</ul>');
  }
  if (s.stats) {
    parts.push('<dl class="stats">');
    s.stats.forEach(([b, t]) => parts.push(`<div><dt>${esc(b)}</dt><dd>${esc(t)}</dd></div>`));
    parts.push('</dl>');
  }
  if (s.groups) {
    parts.push('<div class="groups">');
    s.groups.forEach(([g, list]) => {
      parts.push(`<div><h3>${esc(g)}</h3><ul class="tags">`);
      list.forEach((t) => parts.push(`<li>${esc(t)}</li>`));
      parts.push('</ul></div>');
    });
    parts.push('</div>');
  }
  if (s.tags) {
    parts.push('<ul class="tags">');
    s.tags.forEach((t) => parts.push(`<li>${esc(t)}</li>`));
    parts.push('</ul>');
  }
  if (s.actions) {
    parts.push('<p class="links">');
    s.actions
      .filter(([h]) => h !== 'resume.html') // this page needs no link to itself
      .forEach(([h, l]) => {
        const ext = /^[a-z]+:/.test(h) || h.startsWith('//');
        parts.push(`<a href="${hrefFor(h)}"${ext && !h.startsWith('mailto:') ? ' target="_blank" rel="noreferrer"' : ''}>${esc(l)}</a>`);
      });
    parts.push('</p>');
  }
  parts.push('</section>');
  return parts.join('\n');
};

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Quang Vu Nguyen — Senior Software Engineer. Nine years of frontend platform work: the shared SDK and runtime behind NAB’s micro-frontend platform, React and TypeScript at scale, and an AI Code Review Assistant installed over ten thousand times.">
<title>Quang Vu Nguyen — Résumé</title>
<link rel="icon" type="image/svg+xml" href="icon.svg">
<style>
  *{box-sizing:border-box}
  :root{--paper:#f8ecdd;--ink:#24221e;--body:#584f48;--muted:#766a60;--line:#dfcbb6;--red:#b8432d}
  body{margin:0;color:var(--ink);font:15px/1.55 Arial,Helvetica,sans-serif;background:radial-gradient(ellipse at 50% 30%,#fff5e8 0,transparent 65%),var(--paper)}
  main{max-width:840px;margin:0 auto;padding:44px 24px 60px}
  header h1{font:700 34px/1.05 Georgia,serif;letter-spacing:-.5px;margin:0 0 4px}
  header p{margin:0 0 3px;color:var(--muted)}
  header .contact a{color:var(--red)}
  header{border-bottom:3px solid var(--ink);padding-bottom:16px;margin-bottom:26px}
  a{color:inherit}
  .kicker{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--red);font-weight:bold;margin:26px 0 2px}
  h2{font:700 25px/1.1 Georgia,serif;letter-spacing:-.5px;margin:0 0 6px}
  .meta{font-size:11.5px;letter-spacing:1.2px;text-transform:uppercase;color:var(--muted);margin:0 0 10px}
  p{margin:0 0 10px}
  ul{margin:0 0 12px;padding-left:0;list-style:none}
  li{position:relative;padding-left:20px;margin:0 0 7px;color:var(--body)}
  li:before{content:"✦";position:absolute;left:0;top:.1em;color:var(--red);font-size:11px}
  .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:14px 0 18px}
  .stats div{border:1px solid var(--line);border-radius:10px;padding:12px;background:#fffaf1}
  .stats dt{font:700 26px/1 Georgia,serif;color:var(--red)}
  .stats dd{margin:6px 0 0;font-size:12.5px;line-height:1.4;color:var(--muted)}
  .groups{display:grid;grid-template-columns:1fr 1fr;gap:14px 26px;margin:14px 0 18px}
  .groups h3{margin:0 0 8px;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:var(--muted)}
  .tags{display:flex;flex-wrap:wrap;gap:7px}
  .tags li{padding:6px 11px;border:1px solid var(--line);border-radius:999px;background:#fffaf1;color:var(--ink);font-size:12.5px;font-weight:bold;margin:0}
  .tags li:before{content:none;padding:0}
  .links a{display:inline-block;margin:0 12px 6px 0;padding:9px 16px;border:1px solid var(--line);border-radius:99px;background:#fffaf1;font-weight:bold;text-decoration:none}
  .back{margin-top:34px;font-size:13px}
  .back a{color:var(--red)}
  footer{margin-top:44px;padding-top:14px;border-top:1px solid var(--line);color:var(--muted);font-size:12px}
  @media(max-width:640px){.stats{grid-template-columns:1fr 1fr}.groups{grid-template-columns:1fr}main{padding:28px 16px 40px}}
  @media print{
    @page{margin:13mm}
    body{background:#fff;color:#000;font-size:11pt}
    main{max-width:none;padding:0}
    header{border-bottom:2px solid #000}
    .kicker{color:#000}
    h2{break-after:avoid}
    li,p,.stats div{break-inside:avoid}
    .stats dt{color:#000}
    a{color:#000;text-decoration:none}
    .back{display:none}
    footer{color:#444}
  }
</style>
</head>
<body>
<main>
<header>
  <h1>Quang Vu Nguyen</h1>
  <p>Senior Software Engineer · Frontend Platform · 9 years</p>
  <p>Ho Chi Minh City, Vietnam</p>
  <p class="contact"><a href="mailto:vuquangkhtn@gmail.com">vuquangkhtn@gmail.com</a> · <a href="https://vuquangkhtn.github.io/">vuquangkhtn.github.io</a> · <a href="https://github.com/vuquangkhtn/">github.com/vuquangkhtn</a> · <a href="https://www.linkedin.com/in/ngvuquang">linkedin.com/in/ngvuquang</a></p>
</header>
${sections.map(renderSection).join('\n')}
<p class="back">← <a href="./">Back to the workspace</a></p>
<footer>© Quang Nguyen · This page is generated from the portfolio’s content — the panels and this page always hold the same words.</footer>
</main>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'resume.html'), html);
console.log(`resume.html written: ${sections.length} sections, ${(html.length / 1024).toFixed(1)} KiB`);

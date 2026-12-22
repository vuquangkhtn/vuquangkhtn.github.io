#!/usr/bin/env node
// build-resume.mjs — render resume.html (standard CV) from resumes/cv-master.md.
//
// cv-master.md is the single source of truth for the résumé. This script renders
// the browsable/printable page, and the deploy workflow prints resume.pdf from
// it — both regenerated on every build, so the two artifacts can never drift.
// {{placeholders}} (e.g. {{phone}}) are stripped in scripts/resume-content.mjs
// and never reach the page. Highlights stays a LinkedIn pitch, not page content.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCv, splitBoldLead } from './resume-content.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cv = loadCv();

const esc = (s) => String(s)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

const hrefFor = (item) => {
  if (item.includes('@')) return `mailto:${item}`;
  if (item.startsWith('linkedin.com')) return `https://www.${item}`;
  return `https://${item}${item.endsWith('/') ? '' : '/'}`;
};

const labelForUrl = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

const jobHtml = (job) => {
  const parts = [`<div class="job">`];
  parts.push(`<div class="head"><h3>${esc(job.role)} — ${esc(job.company)}</h3><span class="dates">${esc(job.when)}</span></div>`);
  if (job.city) parts.push(`<p class="where">${esc(job.city)}</p>`);
  if (job.context) parts.push(`<p class="context">${esc(job.context)}</p>`);
  if (job.bullets.length) {
    parts.push('<ul>');
    job.bullets.forEach((b) => parts.push(`<li>${esc(b)}</li>`));
    parts.push('</ul>');
  }
  if (job.tech) parts.push(`<p class="tech"><strong>Tech:</strong> ${esc(job.tech)}</p>`);
  parts.push('</div>');
  return parts.join('\n');
};

const projectHtml = (proj) => {
  const facts = [proj.subtitle, proj.facts].filter(Boolean).join(' — ');
  const parts = [`<div class="proj">`];
  parts.push(`<p><span class="name">${esc(proj.name)}</span>${facts ? ` · <span class="facts">${esc(facts)}</span>` : ''}</p>`);
  if (proj.desc.length) {
    parts.push('<ul>');
    proj.desc.forEach((d) => parts.push(`<li>${esc(d)}</li>`));
    parts.push('</ul>');
  }
  if (proj.links.length) {
    parts.push(`<p class="links">${proj.links.map((l) => `<a href="${esc(l)}">${esc(labelForUrl(l))}</a>`).join(' · ')}</p>`);
  }
  parts.push('</div>');
  return parts.join('\n');
};

const boldLineHtml = (text) => {
  const [lead, rest] = splitBoldLead(text);
  return lead ? `<p><strong>${esc(lead)}:</strong> ${esc(rest)}</p>` : `<p>${esc(text)}</p>`;
};

const eduHtml = (text) => {
  const [lead, rest] = splitBoldLead(text);
  return lead ? `<p><strong>${esc(lead)}</strong> · ${esc(rest)}</p>` : `<p>${esc(text)}</p>`;
};

// Skills print as two explicitly assigned columns. CSS column-count would wrap
// the <h2> too, and Chrome's print fragmentation then starts the second
// column above the heading and splits items across columns — so the columns
// are fixed here. Left = what I build with, right = how I ship; the split
// also balances the line counts. Unknown labels fall to the right column.
const SKILLS_LEFT = new Set(['Languages', 'Frontend', 'Backend & data', 'AI']);

const skillColsHtml = (skills) => {
  const left = [];
  const right = [];
  skills.forEach((text) => {
    (SKILLS_LEFT.has(splitBoldLead(text)[0]) ? left : right).push(boldLineHtml(text));
  });
  return [
    '<div class="skill-cols">',
    `<div>\n${left.join('\n')}\n</div>`,
    `<div>\n${right.join('\n')}\n</div>`,
    '</div>',
  ].join('\n');
};

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Quang Vu Nguyen — Senior Software Engineer. Nine years of frontend platform work: the shared SDK and runtime behind NAB's micro-frontend platform, React and TypeScript at scale, and an AI Code Review Assistant installed over ten thousand times.">
<title>Quang Vu Nguyen — Résumé</title>
<link rel="icon" type="image/svg+xml" href="icon.svg">
<style>
  *{box-sizing:border-box}
  body{margin:0;color:#111;background:#fff;font:14px/1.45 Arial,Helvetica,sans-serif}
  main{max-width:820px;margin:0 auto;padding:40px 24px 56px}
  a{color:inherit;text-decoration:none}
  header{margin-bottom:22px}
  header h1{font-size:27px;line-height:1.1;margin:0 0 3px}
  header .role{font-weight:bold;margin:0 0 7px}
  header p{margin:0 0 2px;color:#333}
  .foot{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:34px}
  .foot .back{font-size:13px}
  .foot .dl{display:flex;gap:8px}
  .foot .dl a{display:inline-block;padding:7px 14px;border:1px solid #999;border-radius:4px;background:#f5f5f5;font-weight:bold;font-size:13px;color:#111}
  .foot .dl a:hover{background:#e8e8e8}
  h2{font-size:12px;text-transform:uppercase;letter-spacing:1.6px;border-bottom:1px solid #999;padding-bottom:3px;margin:26px 0 12px}
  h3{font-size:15.5px;margin:0}
  p{margin:0 0 10px}
  .job .head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:14px 0 1px}
  .job .head h3{margin:0}
  .job .head .dates{color:#444;white-space:nowrap;font-size:13.5px}
  .job .where{color:#333;font-size:13.5px;margin:1px 0 7px}
  .context{color:#333;font-size:13.5px;margin:0 0 8px}
  ul{margin:0 0 10px;padding-left:18px;list-style:disc}
  li{margin:0 0 5px}
  .tech{color:#444;font-size:13.5px;margin:0 0 10px}
  .proj{margin:0 0 12px}
  .proj .name{font-weight:bold}
  .proj .facts{color:#444}
  .proj .links{font-size:13.5px;margin:4px 0 0}
  .skills p{margin:0 0 6px}
  .edu p{margin:0}
  @media(max-width:640px){
    main{padding:28px 16px 40px}
    .job .head{flex-direction:column;align-items:flex-start;gap:1px}
  }
  @media print{
    @page{size:A4;margin:10mm}
    body{font-size:10pt;line-height:1.25}
    main{max-width:none;padding:0}
    header{margin-bottom:7pt}
    header h1{font-size:15pt;margin-bottom:1pt}
    header .role{font-size:10.5pt;margin-bottom:2pt}
    header .contact{font-size:9pt}
    h2{margin:8pt 0 4pt;font-size:10pt}
    h3{font-size:10.5pt}
    .job .head{margin:6pt 0 1pt}
    .job .where,.context,.tech,.proj .links,.job .head .dates{font-size:9pt}
    .proj .facts{font-size:9pt}
    li{margin:0 0 1.5pt}
    p{margin:0 0 3.5pt}
    ul{margin:0 0 3.5pt}
    .proj{margin:0 0 6pt}
    .skill-cols{display:flex;gap:16pt}
    .skill-cols>div{flex:1 1 0;min-width:0}
    .skills p{margin:0 0 2.5pt}
    .foot{display:none}
    h2,h3{break-after:avoid}
    li,p{break-inside:avoid}
  }
</style>
</head>
<body>
<main>
<header>
  <h1>${esc(cv.name)}</h1>
  <p class="role">${esc(cv.role)}</p>
  <p class="contact">${esc(cv.location)} · ${cv.contact.map((c) => `<a href="${esc(hrefFor(c))}">${esc(c)}</a>`).join(' · ')}</p>
</header>

<section id="summary">
<h2>Summary</h2>
<p>${esc(cv.summary)}</p>
</section>

<section id="experience">
<h2>Experience</h2>
${cv.jobs.map(jobHtml).join('\n')}
</section>

<section id="projects">
<h2>Projects</h2>
${cv.projects.map(projectHtml).join('\n')}
</section>

<section id="skills" class="skills">
<h2>Skills</h2>
${skillColsHtml(cv.skills)}
</section>

<section id="education" class="edu">
<h2>Education</h2>
${cv.education.map(eduHtml).join('\n')}
</section>

<p class="foot">
  <span class="back">← <a href="./">Back to the workspace</a></span>
  <span class="dl"><a href="resume.pdf" download>PDF</a></span>
</p>
</main>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'resume.html'), html);
console.log(`resume.html written from cv-master.md: ${cv.jobs.length} jobs, ${cv.projects.length} projects, ${(html.length / 1024).toFixed(1)} KiB`);

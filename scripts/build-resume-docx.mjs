#!/usr/bin/env node
// build-resume-docx.mjs — render resume.docx from resumes/cv-master.md.
//
// Companion to build-resume.mjs: same source (cv-master.md via
// scripts/resume-content.mjs), same content, rendered as a plain
// single-column Word document — real Heading styles, no tables, no
// text boxes, no colors — so ATS parsers and recruiters both read it.
// {{placeholders}} (e.g. {{phone}}) are stripped upstream and never land here.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, TabStopType, BorderStyle } from 'docx';
import { loadCv, splitBoldLead } from './resume-content.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cv = loadCv();

const MARGIN = 936; // 0.65" on A4 — one-page CV
const CONTENT_W = 11906 - MARGIN * 2;

const run = (text, opts = {}) => new TextRun({ text, ...opts });
const para = (children, extra = {}) =>
  new Paragraph({ spacing: { line: 240, after: 40 }, ...extra, children });
const bullet = (text) =>
  new Paragraph({ bullet: { level: 0 }, spacing: { line: 240, after: 20 }, children: [run(text, { size: 19 })] });

const heading = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  borders: { bottom: { style: BorderStyle.SINGLE, size: 6, color: '999999', space: 2 } },
  spacing: { before: 120, after: 60, line: 240 },
  children: [run(text.toUpperCase(), { bold: true, size: 22 })],
});

const jobBlocks = (job) => {
  const blocks = [new Paragraph({
    spacing: { before: 80, after: 20, line: 240 },
    tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W }],
    children: [
      run(`${job.role} — ${job.company}`, { bold: true, size: 20 }),
      run(`\t${job.when}`, { size: 18, color: '444444' }),
    ],
  })];
  if (job.city) blocks.push(para([run(job.city, { size: 18, color: '444444' })], { spacing: { line: 240, after: 20 } }));
  if (job.context) blocks.push(para([run(job.context, { size: 19 })], { spacing: { line: 240, after: 40 } }));
  job.bullets.forEach((b) => blocks.push(bullet(b)));
  if (job.tech) {
    blocks.push(para([
      run('Tech: ', { bold: true, size: 18, color: '444444' }),
      run(job.tech, { size: 18, color: '444444' }),
    ], { spacing: { line: 240, after: 40 } }));
  }
  return blocks;
};

const projectBlocks = (proj) => {
  const facts = [proj.subtitle, proj.facts].filter(Boolean).join(' — ');
  const blocks = [para([
    run(proj.name, { bold: true, size: 20 }),
    ...(facts ? [run(` · ${facts}`, { size: 18, color: '444444' })] : []),
  ], { spacing: { before: 80, after: 20, line: 240 } })];
  proj.desc.forEach((d) => blocks.push(bullet(d)));
  if (proj.links.length) {
    blocks.push(para([run(proj.links.join(' · '), { size: 17, color: '444444' })], { spacing: { line: 240, after: 40 } }));
  }
  return blocks;
};

const skillLine = (text) => {
  const [lead, rest] = splitBoldLead(text);
  if (lead) return para([
    run(`${lead}: `, { bold: true, size: 19 }),
    run(rest, { size: 19 }),
  ], { spacing: { line: 240, after: 20 } });
  return para([run(text, { size: 19 })], { spacing: { line: 240, after: 20 } });
};

const eduLine = (text) => {
  const [lead, rest] = splitBoldLead(text);
  if (lead) return para([
    run(lead, { bold: true, size: 19 }),
    run(` · ${rest}`, { size: 19 }),
  ]);
  return para([run(text, { size: 19 })]);
};

const children = [
  para([run(cv.name, { bold: true, size: 38 })], { spacing: { line: 240, after: 20 } }),
  para([run(cv.role, { bold: true, size: 22 })], { spacing: { line: 240, after: 20 } }),
  para([
    run(`${cv.location} · `, { size: 20, color: '444444' }),
    run(cv.contact.join(' · '), { size: 20, color: '444444' }),
  ], { spacing: { line: 240, after: 60 } }),

  heading('Summary'),
  para([run(cv.summary, { size: 20 })], { spacing: { line: 240, after: 20 } }),

  heading('Experience'),
  ...cv.jobs.flatMap(jobBlocks),

  heading('Projects'),
  ...cv.projects.flatMap(projectBlocks),

  heading('Skills'),
  ...cv.skills.map(skillLine),

  heading('Education'),
  ...cv.education.map(eduLine),
];

const doc = new Document({
  creator: cv.name,
  title: `${cv.name} — Résumé`,
  description: `Résumé of ${cv.name}, ${cv.role}`,
  styles: {
    default: {
      document: {
        run: { font: 'Arial', size: 19, color: '000000' },
        paragraph: { spacing: { line: 240 } },
      },
      heading1: {
        run: { font: 'Arial', size: 22, bold: true, color: '000000' },
        paragraph: { spacing: { before: 120, after: 60 } },
      },
    },
  },
  sections: [{
    properties: { page: { margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN } } },
    children,
  }],
});

const out = path.join(root, 'resume.docx');
Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(out, buf);
  console.log(`resume.docx written from cv-master.md: ${cv.jobs.length} jobs, ${cv.projects.length} projects, ${(buf.length / 1024).toFixed(1)} KiB`);
});

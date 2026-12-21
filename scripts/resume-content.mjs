// resume-content.mjs — parse resumes/cv-master.md into a structured CV object.
//
// Single source of truth for the résumé: build-resume.mjs (resume.html) and
// build-resume-docx.mjs (resume.docx) both render from this. {{placeholders}}
// are stripped, so private slots like {{phone}} never reach a published artifact.
//
// cv-master.md contract:
//   # NAME — tagline
//   contact line (one line of " · "-separated items, {{...}} stripped)
//   ## Summary            → rendered as the summary section
//   ## Highlights         → short pitch for LinkedIn/profiles, NOT rendered
//   ## <Company> — <Role>  → a job (any section not named below)
//   ## Projects           → "### Name · facts" blocks
//   ## Education, ## Skills → bullet lines, "**Bold lead:** value" items

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MASTER = path.join(root, 'resumes', 'cv-master.md');

// mirrors the privacy gate in .github/workflows/deploy.yml
const PHONE = /38[ .-]?770[ .-]?8009/;

export function loadCv() {
  const lines = fs.readFileSync(MASTER, 'utf8').split('\n');

  const h1Index = lines.findIndex((l) => l.startsWith('# '));
  const h1 = lines[h1Index].slice(2).trim();
  const [name, ...roleParts] = h1.split(' — ');

  const contactLine = lines.slice(h1Index + 1)
    .find((l) => l.trim() && !l.startsWith('#') && !l.trim().startsWith('<!--'));
  const contact = contactLine
    .replace(/\{\{[^}]*\}\}/g, '·') // stripped slots become empty separators
    .split('·').map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);

  const sections = [];
  let cur = null;
  for (const line of lines.slice(h1Index + 1)) {
    const t = line.trim();
    if (t.startsWith('## ')) {
      cur = { title: t.slice(3).trim(), items: [] };
      sections.push(cur);
    } else if (!cur || !t || t.startsWith('<!--')) {
      continue;
    } else if (t.startsWith('### ')) {
      cur.items.push({ kind: 'proj', name: t.slice(4).trim(), bullets: [] });
    } else if (t.startsWith('- ')) {
      // inside a Projects section, bullets belong to the open "### " project
      const proj = [...cur.items].reverse().find((it) => it.kind === 'proj');
      if (proj) proj.bullets.push({ kind: 'text', text: t.slice(2).trim() });
      else cur.items.push({ kind: 'bullet', text: t.slice(2).trim() });
    } else {
      const italic = /^\*([^*].*)\*$/.exec(t);
      const text = italic ? italic[1].trim() : t;
      // italics and paragraphs attach to the open project, if any
      const proj = [...cur.items].reverse().find((it) => it.kind === 'proj');
      if (proj && !/^tech:/i.test(text)) proj.bullets.push({ kind: italic ? 'italic' : 'text', text });
      else cur.items.push({ kind: italic ? 'italic' : 'para', text });
    }
  }

  const find = (name2) => sections.find((s) => s.title.toLowerCase() === name2);
  const named = ['summary', 'highlights', 'projects', 'education', 'skills'];

  const cv = {
    name: name.trim(),
    role: roleParts.join(' — ').trim(),
    location: contact[0] || '',
    contact: contact.slice(1),
    summary: (find('summary')?.items || []).filter((it) => it.kind === 'para').map((it) => it.text).join(' '),
    jobs: sections
      .filter((s) => !named.includes(s.title.toLowerCase()))
      .map((s) => {
        const italics = s.items.filter((it) => it.kind === 'italic').map((it) => it.text);
        const [company, ...roleRest] = s.title.split(' — ');
        const [when, city] = (italics[0] || '').split(' · ');
        return {
          company: company.trim(),
          role: roleRest.join(' — ').trim() || 'Software Engineer',
          when: when || '',
          city: city || '',
          context: italics.find((t) => t !== italics[0] && !/^tech:/i.test(t)) || '',
          tech: (italics.find((t) => /^tech:/i.test(t)) || '').replace(/^tech:\s*/i, ''),
          bullets: s.items.filter((it) => it.kind === 'bullet').map((it) => it.text),
        };
      }),
    projects: (find('projects')?.items || [])
      .filter((it) => it.kind === 'proj')
      .map((p) => {
        const [projName, ...subtitleParts] = p.name.split(' · ');
        return {
          name: projName.trim(),
          subtitle: subtitleParts.join(' · '),
          facts: p.bullets.find((b) => b.kind === 'italic')?.text || '',
          desc: p.bullets.filter((b) => b.kind === 'text' && !/^https?:/.test(b.text)).map((b) => b.text),
          links: p.bullets.filter((b) => b.kind === 'text' && /^https?:/.test(b.text))
            .flatMap((b) => b.text.split(/\s*·\s*/)),
        };
      }),
    education: (find('education')?.items || []).filter((it) => it.kind === 'bullet').map((it) => it.text),
    skills: (find('skills')?.items || []).filter((it) => it.kind === 'bullet').map((it) => it.text),
  };

  // privacy guard — must stay in lockstep with the deploy gate
  if (PHONE.test(JSON.stringify(cv))) {
    throw new Error('cv-master.md appears to contain a real phone number — keep it as {{phone}} before publishing');
  }
  return cv;
}

// split "- **Label:** value" / "- **Lead** · rest" bullets into [lead, rest]
// (tolerates the colon inside or outside the bold markers)
export function splitBoldLead(text) {
  const m = text.match(/^\*\*(.+?)\*\*\s*(?:·\s*)?(.*)$/);
  if (m) return [m[1].replace(/[:：]\s*$/, ''), m[2].trim()];
  return [null, text];
}

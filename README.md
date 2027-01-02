# Quang Vu Nguyen — Portfolio

**Senior Software Engineer · Frontend Platform · 9 years — Ho Chi Minh City**

My personal portfolio site. `main` deploys straight to GitHub Pages:

- **`/`** — the Developer's Room: one full-screen scene where a seated character follows your pointer, and every object — five career cards, a pinboard, a monitor, a backpack, a visit card — opens one part of my résumé. The light follows the visitor's local time (`?hour=21` shows any hour), and “Walk through my career” has him look at each object in turn and open its story. The **Terminal** button (or the backtick key) opens a command line that controls the room: `light night`, `paint mint`, `weather snow`, `dance`. Type `help` for the full list, or start typing for suggestions. Visit: <https://vuquangkhtn.github.io>
- **`/resume.html`** — the same résumé as one plain, printable page that works without JavaScript, generated from the content in `index.html`.
- **`/docs/`** — working notes from the design process.

Elsewhere:

- **AI Code Review Assistant** — my VS Code extension for structured AI code reviews: paste a prompt into any AI chat, or run one-click CLI reviews through Codex, Claude Code, Copilot CLI or zcode. v1.0, 10.7K installs across the VS Code Marketplace and Open VSX. <https://vuquangkhtn.github.io/ai-code-review-assistant/>
- **Engineering knowledge base** — 150 pages of algorithm technique guides, interview answers and web fundamentals. <https://vuquangkhtn.github.io/problems-solving/>

## Local commands

| Do | Run |
|---|---|
| Build (bundle assets) | `npm run build` |
| Regenerate `resume.html` from `index.html` | `node scripts/build-resume.mjs` |
| Render the local-only CV (fills `{{phone}}` from `.cv-local.json`) | `node scripts/render-cv.mjs` |
| Serve locally | `npm run serve` |

## Repo notes

- `index.html` is the whole page and the single source of its wording; `scripts/build-resume.mjs` re-renders `resume.html` from it, and the deploy regenerates `resume.html` on every build.
- `resumes/` holds résumé sources with a `{{phone}}` placeholder — the folder is never deployed, and the deploy's privacy gate fails the run if personal data reaches the publish folder.
- **Every push to `main` goes live immediately.** Pull requests build but do not deploy.

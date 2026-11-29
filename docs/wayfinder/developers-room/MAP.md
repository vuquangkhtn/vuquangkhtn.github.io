# Map: The Developer's Room — résumé sections as clickable props around the pointer-gaze character

Label: `wayfinder:map` · Tracker: local-markdown (tickets in `t/`, findings in `findings/`, resolutions recorded in each ticket file)

## Destination

**The Developer's Room is the homepage.** `index.html` serves the full-frame white Room — the seated character at center, clickable Props around it in the `index.html` theme (each Prop stands for one résumé Section), and a Reveal that clears the stage while the Section's Panel shows beside the character. `character.html` is a hash-preserving redirect to it. The way there: grilling settled every decision, three prototype samples were built and The Cross-Section was picked, and the winning Room is built and user-approved. Merge to `main` deploys it live.

## Notes

- **Domain**: personal portfolio. `main` IS the live site, and `character.html` is already deployed and public, so nothing untested replaces it.
- **Skills every session consults**: `grilling`, `domain-modeling`, `prototype` (UI branch), `rea-miaai-hub` for design work. Glossary: `GLOSSARY.md` at repo root, section "Language — the Developer's Room" (Room, Prop, Section, Panel, Furniture, Idle, Reading, Reveal, Return).
- **Content source**: [the folio's fact-sheet](../journeyman-folio/fact-sheet.md) — Senior title, résumé dates, metrics; the phone number is excluded. Panel copy for now: today's homepage text with the mentoring bullet restored to NAB.
- **Skin**: `index.html` — paper `#f7efdc`, sheet `#fffaf0`, ink `#282633`, coral `#ed6a5a`, coral-deep `#b94339`, blue `#c9dfdf`, yellow `#f2dfa4`, rose `#f1c8bf`; 2–3px ink borders, hard offset shadows, blob shapes, sticky notes, uppercase kickers — on a pure-white wall.
- **Standing preferences (settled in charting rounds 1–2, 2026-11-28)**: indexed under Decisions so far; [Room grilling](t/g1-room-grilling.md) holds the full list of constants every sample shares.
- **Execution carried into this map by the user's request (2026-11-28)**: the charting session itself builds the three samples ([Room prototype](t/p1-room-prototype.md)) for the user to pick from; after the pick it splits board tickets, builds the winner, and merges only after the user's go.
- **Tracker conventions**: claim a ticket by setting `Assignee:` in its file before working it. Research findings are local files under `findings/`; the throwaway-branch mechanic is not used. `docs/` is published by the Pages deploy once committed to `main`.

## Decisions so far

- [Room location: `/character.html`, homepage unchanged for now](t/g1-room-grilling.md): the Room is a separate page; homepage revisit deferred until after the Room ships — round 1, amended round 2.
- [Sections and Props: nine, one per Section](t/g1-room-grilling.md): five books for chapters 01–05, sticky notes for outcomes, monitor for the AI project, backpack for skills, visit card for contact; cup, plant and lamp are Furniture — round 1.
- [Samples: The Cross-Section, The Float, The Desk](t/g1-room-grilling.md): one skin, three different structures and Reveal grammars — round 1.
- [Wall: pure white](t/g1-room-grilling.md): the frames are flattened on white; cream only becomes possible with a transparent re-export — round 1.
- [Opening: staged one-shot entrance](t/g1-room-grilling.md): the character appears first, then the room assembles over about 1.5 s; the prototype carries a replay control — round 1.
- [Character: the gaze always follows the pointer](t/g1-room-grilling.md): moving to the edge translates the seated figure without changing that — round 1.
- [Phones: restacked](t/g1-room-grilling.md): character top center, labeled prop shelf, Panel as a sheet — round 1.
- [Vocabulary](../../../GLOSSARY.md): Room, Prop, Section, Panel, Furniture, Idle, Reading, Reveal, Return — round 1.
- [Process](t/g1-room-grilling.md): review on localhost, `character.html` untouched and nothing committed until a sample is picked — round 1; after the pick, board tickets and a user-gated merge — round 2.
- [Nameplate](t/g1-room-grilling.md): desk nameplate Furniture, "Quang Nguyen · Senior Software Engineer" — round 2.
- [Panel mechanics](t/g1-room-grilling.md): ←/→ and arrows browse Sections while Reading; open Section in the URL hash; Esc, Close and Back all Return — round 2.
- [Frames: originals](t/g1-room-grilling.md): no conversion; the 28 MB weight stands for now and returns as a later decision — round 2, user override.
- [Panel copy](t/g1-room-grilling.md): homepage text + mentoring bullet restored to NAB — round 2.
- [Prop art: external family, eyes-on pick](t/r1-prop-image-sources.md): four families licence-verified inline (Phosphor MIT, IconPark Apache-2.0, unDraw no-attribution, Twemoji CC-BY credit); pick by eye during prototype review; deep pass optional after the usage-cap reset — round 2.
- [Structure pick: The Cross-Section (A)](t/p1-room-prototype.md): the user reviewed the three samples live and picked A; B and C recorded as alternates in the prototype file; prop art stays in swappable placeholder slots — prototype reaction, 2026-11-29.
- [Build flow](t/p1-room-prototype.md): one board ticket, built into `/character.html` in the card's worktree, human merge gate — the user reviews the built page and says go before anything merges; the file exceeds the 400-line auto-merge gate by nature.
- [Homepage swap](t/g1-room-grilling.md) — round 3 addendum: with the Room approved, the user invoked the deferred decision and `index.html` was replaced by the Room; `character.html` redirects preserving the hash; QA'd on the worktree server — 2026-11-29.

## Not yet specified

- Which prop-art family wins the slots (user pick; furniture pieces may stay ink-style SVG regardless; slots swap without structure changes).
- QA evidence pack for the board loop at merge time.
- Performance follow-up: the frame-weight and gaze-gap decisions the user deferred (round 2).
- Panel copy enrichment from the fact-sheet once the structure is picked.
- Whether Panels link Sections to each other beyond ←/→ (graduates only if the user asks).

## Out of scope

- ~~Replacing or linking the homepage~~ — **resolved 2026-11-29**: the Room replaced the homepage (see [Homepage swap](t/g1-room-grilling.md), round 3 addendum). The old scrolling homepage lives in git history.
- `resumes/` content: the resume files are sources, never edited by this effort.
- The `ai-code-review-assistant` sub-site: linked, never edited.
- The Journeyman's Folio map and its prototypes in `../journeyman-folio/`: left exactly as they are.

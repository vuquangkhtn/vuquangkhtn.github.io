# Room prototype: three samples — The Cross-Section, The Float, The Desk

Label: `wayfinder:prototype` (HITL) · Status: closed · Assignee: main-session · Blocked by: None.

## Question

Which structure should the Developer's Room have? Build three structurally different samples of `/character.html` in one prototype file — `character-room.prototype.html` at the repo root, variants `?variant=A|B|C`, a floating switcher, a replay-entrance control and the restacked phone layout — sharing the skin and the constants settled in [Room grilling](g1-room-grilling.md), so the user can pick one or combine parts.

## Build notes (2026-11-28)

- Prop art: placeholder ink-style SVGs in swappable slots (`<span class="prop-art">`); the switcher carries a prop-art note listing the verified external families (see [findings](../findings/r1-prop-image-sources.md)) for the user to pick by eye.
- Frames: the original 80 PNGs, unconverted (round 2).
- Panels: today's homepage copy, mentoring bullet restored to NAB (round 2).
- Mechanics: hash deep links (`#nab`), ←/→ browsing, Esc/Close/Back Return, arrows inside Panels (round 2).
- Character: gaze always follows the pointer; Reveal translates the seated figure to an edge; clickable Props avoid the lower-right gaze gap.

## Verification (2026-11-28, in-app browser)

- **A · The Cross-Section** — Idle and Reading verified visually at 1440×900: staged entrance, shelf with five spine-tagged books, desk cluster (monitor, card, cup, lamp, nameplate, backpack), pinboard, window, floor line; Reading unrolls the wall card on the prop's side while the character rolls to the bottom-center edge; hash, active-prop highlight and state chip all correct.
- **B · The Float** — Idle and Reading verified visually: floating labeled ring around the character with only non-clickables in the gaze-gap quadrant; Reading docks the prop to a centered panel while the character scoots off to the opposite edge.
- **C · The Desk** — Reading verified visually (full-height sheet slides from the prop's side, character shifts behind the desk to the opposite edge); Idle verified by geometry audit (books sit on the plank, prop/canvas overlaps are all intentional z-ordering: desk props draw over the character). Lamp and cup positions corrected after the visual pass.
- **Phone (390×844)** — Idle verified by metrics (character top-center 296px wide, prop shelf wraps with zero horizontal overflow, panel parked offscreen); Reading verified visually (bottom sheet, character raised, switcher compacted above the sheet after a fix).
- Known nits left for the pick reaction: B's visit-card chip sits close to the nameplate; shelf books nearly touch (intentional shelf density).
- Testing harness note: the in-app browser's screenshot path wedges nondeterministically (drop-shadow filters suspected); captures used `?still=1` plus injected filter-kills and fresh tabs, which does not affect the live page a human reviews.

## Resolution (2026-11-29)

The user reviewed the three samples live and picked **A · The Cross-Section**. B and C remain recorded as alternates inside `character-room.prototype.html` (left uncommitted at the repo root for reference). Prop art stays in placeholder ink-style slots — the external family pick is still open and swaps without touching structure. Build hand-off: board ticket + worktree build into `/character.html`, human merge gate after the user reviews the built page.

## Round-3 rebuild (2026-11-29)

Rebuilt `character.html` in the worktree to the accepted round-3 grilling: side-stage panel (~1030×738), cleared stage while Reading, "clear the stage" choreography with a paper-landing panel and building content, shared decoration kit, phone rule. Two bugs found in QA and fixed: a close/history race (Esc after ←/→ cycling re-opened a section; fixed with a flow token) and a collapsed phone sheet (the sheet itself scrolls now; close button pinned). Full evidence on board ticket #17. Merge still gated on the user's go.

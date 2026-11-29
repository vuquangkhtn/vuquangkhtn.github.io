# Room grilling: settle every Developer's Room decision with the user

Label: `wayfinder:grilling` (HITL) · Status: open · Assignee: main-session · Blocked by: None.

## Question

What exactly is the Developer's Room — destination, Sections and Props, the three prototype directions, art, opening, character behaviour, phones, process, vocabulary — and every decision hanging off those? Worked round by round with the user until the frontier is empty.

## Round 1 — settled 2026-11-28

- **Location**: the Room stays at `/character.html`; `index.html` remains the scrolling homepage.
- **Sections and Props** (nine, one per Section): chapters 01–05 are five books on the shelf (HCMUS, VNG, KMS, CodeLink, NAB); outcomes are sticky notes on a pinboard; the AI Code Review Assistant is the monitor; skills are the backpack (the homepage already calls skills "the backpack"); contact is the visit card. Cup, plant and lamp are Furniture, not clickable.
- **Samples**: A · The Cross-Section (a drawn room; on click the room pans to that side, the character rolls to the edge, and the far wall wipes clean as a paper card unrolls). B · The Float (no furniture; props float around the character as labeled blob stickers; the clicked prop flies to the middle and becomes its content while the character scoots to the edge). C · The Desk (the visitor sits across the desk from the developer; props lie on the desktop; the clicked prop is picked up and grows into a full-height sheet).
- **Constants shared by every sample**: a white full-frame Room with the character seated at center; the `index.html` skin on Props, Furniture and Panels; a visible short label on every Prop; clicking a Prop moves the character to an edge and shows the Section; Esc or a close button returns; entrances play once; Props are real buttons; reduced motion gets fades instead of moves.
- **Wall**: pure white, because the current frames are opaque white.
- **Opening**: a staged one-shot entrance — the character appears first, then furniture and props settle in over about 1.5 s.
- **Character**: the gaze always follows the pointer, in Idle and in Reading alike; moving to the edge is a translation of the seated figure. Clickable Props stay out of the lower-right quarter, where today's frames hold a single pose.
- **Phones**: one design that restacks — character top center, Props as a labeled shelf, Panel as a sheet sliding up.
- **Process**: a new map at `docs/wayfinder/developers-room/`; the samples in one file, `character-room.prototype.html` at the repo root, with `?variant=A|B|C` and a floating switcher; review on localhost; `character.html` untouched and nothing committed until a sample is picked.
- **Vocabulary**: written to `GLOSSARY.md`, section "Language — the Developer's Room".
- **Prop art**: the user asked for external image resources instead of hand-drawn SVG — handed to [Prop image sources](r1-prop-image-sources.md).

## Round 2 — settled 2026-11-28

- **Post-pick (Q11)**: the charting session splits the winner into board tickets, builds it into `character.html`, and merges only after the user has seen the built page and said go.
- **Homepage (Q12)**: no link now; the homepage question is deferred in the user's words — "replace index.html later when we complete the character.html". It reopens after the Room ships.
- **Nameplate (Q13)**: a desk nameplate as Furniture reading "Quang Nguyen · Senior Software Engineer".
- **Panel mechanics (Q14)**: previous/next arrows and the ← → keys move between Sections while Reading; the open Section lives in the URL (`/character.html#nab`); Esc, the close button and the browser Back button all Return.
- **Wall (Q15)**: white studio for this version — the floor is a thin line at most; a real floor waits for a transparent frame re-export.
- **Frames (Q16)**: the user overrode the recommendation — **do not convert; keep the original 80 PNG frames** for the samples and the first build. The ~28 MB page weight from the review stands for now; conversion returns as a later decision.
- **Panel copy (Q17)**: today's `index.html` text per Section, with the mentoring bullet restored to the NAB chapter; richer fact-sheet copy can follow after the structure is picked.
- **Credit line (Q18)**: credit-free family preferred; a small corner credit is acceptable for a clearly better set.
- **Prop art status**: the background research agent hit the 5-hour usage cap (~12:25) and died before writing; four families were verified inline instead (Phosphor MIT, IconPark Apache-2.0, unDraw no-attribution, Twemoji CC-BY credit) and are listed in the prototype's prop-art note for an eyes-on pick. Deep pass resumes after 13:40 if wanted.


## Round 3 — settled 2026-11-29 (reaction to the built Cross-Section)

The user reviewed the built page and asked for a bigger panel, a cleared stage, a cooler transition and themed panel decoration. All six recommendations accepted ("yes to all").

- **Panel size (Q19)**: side stage — the character takes a narrow column at one edge and the Panel fills the rest (about 1030 × 738 at 1440×900, 900 × 656 at 1280×800, 1240 × 886 at 1920×1080; close to three times the first build's area). Two columns inside: text left, the Section's decoration right.
- **Edge (Q20)**: the character rolls to the clicked Prop's side and stays there while ←/→ moves between Sections.
- **Stage while Reading (Q21)**: the character and the Panel only — all Props and all Furniture leave the stage and come back on Return. On phones the nameplate stays (the only place the name appears there).
- **Transition (Q22)**: "Clear the stage" — the clicked Prop pops once; every other Prop and piece of Furniture slides out to its nearest side with a 20 ms stagger; the character rolls to its edge with a lean and a spring settle, gaze still on the pointer; the Panel drops in like a sheet of paper landing (tilt settling level, hard shadow growing), then its content builds in (title rises, bullets pop one by one, decoration springs in); about 1.4 s. Return runs backwards and faster, and the Panel shrinks back into the Prop it came from. Defaults: ←/→ only slides the Panel content; a cold deep link skips the exit and shows only the Panel entrance. Rejected for now: "zoom in" and "page turn".
- **Panel decoration (Q23)**: one kit for all nine Panels from the homepage's own parts, in each Section's accent — round chapter-number badge, accent strip, blob with the Section's ink-line icon, one tilted sticky note carrying the Panel's best fact, two coral sparks, paper tone with faint grain. Content keeps its natural form (stat tiles, chips, tags + button, link rows).
- **Phones (Q24)**: bottom sheet unchanged; the prop shelf hides while it is open; the nameplate stays; simple fade and slide instead of the full choreography.

## Round 3 addendum — homepage swap (2026-11-29)

The user approved the built Room ("look good") and invoked the deferred round-2 decision: **replace `index.html` with the Room**. Executed in the worktree: `index.html` is now the Developer's Room (byte-identical to the approved build); `character.html` is a tiny hash-preserving redirect (`/character.html#kms` → `/#kms`) so existing links keep working. QA on the worktree server: `/` serves the Room (9 props, 80 frames), `/#nab` opens NAB directly, the redirect carries the hash, and the full Reveal/Esc regression passes. This resolves the "homepage doorway" question by making it moot — the Room is the front door.

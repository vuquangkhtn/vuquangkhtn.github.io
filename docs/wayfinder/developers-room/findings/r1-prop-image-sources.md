# Findings · Prop image sources (PARTIAL — lean pass)

Status: **partial**. The background research agent hit the plan's 5-hour usage cap on 2026-11-28 at ~12:25 and died before writing anything; the deep pass can resume after 13:40 the same day. What follows is a lean inline verification of four candidate families done in the main session (licences checked against their primary sources on 2026-11-28). Everything else below is **unverified** and marked so.

## The need (from Room grilling round 1–2)

One coherent external family covering nine clickable Props (book ×5, pinboard with sticky notes, monitor, backpack, visit card) plus Furniture (desk, shelf, plant, lamp, cup, window, nameplate), licence-clean for a public portfolio, vendorable (SVG or transparent PNG, never hotlinked), able to sit beside the soft-shaded chibi on a white wall inside the `index.html` palette. Credit-free preferred; a small corner credit is acceptable for a clearly better set (user, round 2).

## Verified candidates (licence checked 2026-11-28, main session)

| Family | Licence (primary source) | Attribution | Style | Fit for the Room |
|---|---|---|---|---|
| **Phosphor** (duotone/fill weights) | MIT — raw.githubusercontent.com/phosphor-icons/core/main/LICENSE | Keep the copyright + permission notice with copies (a vendored LICENSE file satisfies this; no visible credit needed) | Flat icon system, 6 weights incl. duotone/fill, single-colour `currentColor` → recolours to the palette trivially; npm `@phosphor-icons/core` ships raw SVGs | Strong for small Props (book, card, cup, plant, lamp); icon-scale only — no desk/shelf/pinboard scenes; duotone sits well next to soft shading |
| **IconPark** (filled/duotone) | Apache-2.0 — raw.githubusercontent.com/bytedance/IconPark/master/LICENSE | Keep licence/notices with distributions (vendored copy; no visible credit) | Stroke-and-fill icon system, ~4 colours per icon, themeable stroke width; `@icon-park/svg` npm | Similar coverage to Phosphor; slightly more illustrative; multi-colour fills land closer to the palette without edits |
| **unDraw** | undraw.co/license (verified) | **Not required**; commercial allowed | Flat vector illustrations, skin-tone + one accent recolourable at download | Coverage of desk/monitor/plant scenes is good, but the big multi-element illustration style can dwarf the chibi; "no redistributing in packs" means vendoring single chosen SVGs per the licence text is the path to check with the deep pass |
| **Twemoji** | CC-BY 4.0 — raw.githubusercontent.com/jdecked/twemoji/main/LICENSE-GRAPHICS | **Visible credit required** (creator, licence link, modifications) | Flat emoji objects; every object on the list exists as an emoji except desk/shelf/pinboard/window | Most consistent "one world" object set at prop scale; the credit line is the cost the user already accepted in principle |

## Unverified candidates for the deep pass

- **irasutoya** — soft cute Japanese illustrations, stylistically the closest to the chibi; terms and PNG transparency need checking (modification prohibited historically).
- **Kenney Furniture Kit / 2D packs** — CC0 per Kenney's site (verify); 3D-render style may clash with the 2D chibi.
- **SVG Repo with CC0/MIT filter**, **Openclipart**, **Open Doodles (CC0?)**, **ManyPixels**, **Storyset**, **Blush free collections**, **3dicons v1**, **Lucide/Tabler/Majesticons** — licence + coverage unverified.
- Furniture (desk, shelf, pinboard) is the predicted coverage gap for every icon system above; likely resolved by drawing those few pieces as ink-style SVG furniture around the chosen family's props.

## Decision shape

The pick is the user's, by eyes, from live style pages. The prototype carries this list in its prop-art note; prop art slots are swappable, so the family can be swapped without touching structure.

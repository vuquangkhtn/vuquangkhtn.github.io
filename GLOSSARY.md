# Portfolio regeneration

The shared language for regenerating this portfolio in the Claude Fable design language as a fusion of four storytelling styles, and for the Developer's Room on the homepage at `/`.

## Language — the Journeyman's Folio

**Era**:
One of the nine thematic slides staging the portfolio story in a computing-era aesthetic; eras are staging for the portfolio, never a history lesson — no history years are shown.
_Avoid_: act, section, chapter, page

**Style-unit**:
The fusion of one donor study's visual language with one era slide's aesthetic; the unit the deck's style system is built from, documented in style.md.
_Avoid_: style, theme, skin

**Donor study**:
A Claude Fable catalog study whose visual language an era borrows.
_Avoid_: reference study, template, source file

**Narrator line**:
The single continuous first-person voice carrying the story across all eras.
_Avoid_: tone, persona, copy

**Artifact text**:
Period-register text inside an era's props — labels, captions, fake documents; the layer where each era speaks its own language.
_Avoid_: narration, body copy

**Timeline rail**:
The bottom navigation strip naming the eras (no years); current era highlighted, every tick jumpable.
_Avoid_: progress bar, nav, spine

**Era transition**:
The era-appropriate choreographed hand-off between two adjacent slides (card feed, CRT power-on, flap flip).
_Avoid_: page change, scroll animation

**Cover**:
Slide zero — the folio cover that names the engineer and opens the story.
_Avoid_: hero, splash, overture

## Language — the Developer's Room

**Room**:
The white studio a visitor lands in at `/`: the seated character at the center with the Props and Furniture around it. A wide window shows it as one strip; a narrow one, or a browser without container units, stacks the character above a shelf of the Props.
_Avoid_: scene, stage, page

**Prop**:
A clickable object in the Room that stands for one Section. The character is the Prop for the introduction.
_Avoid_: component, object, item, hotspot

**Section**:
One part of the résumé — a career chapter, the outcomes, the featured project, skills, contact, or the short introduction.
_Avoid_: topic, block, card

**Panel**:
The content shown for one Section, in the page's dialog.
_Avoid_: modal, overlay, popup, drawer

**Furniture**:
A non-clickable piece of the Room, such as the desk, cabinet or plant, that makes it read as a room.
_Avoid_: decoration, background

**Idle**:
The state of the Room with no Panel open.

**Reading**:
The state of the Room with one Panel open. The character keeps looking at the Prop that was picked.

**Reveal**:
The move from Idle to Reading, begun by picking a Prop: the Prop pops, the character turns to it, the Panel opens.
_Avoid_: open animation, page change

**Return**:
The move from Reading back to Idle. The character looks forward again, then follows the pointer.
_Avoid_: close animation

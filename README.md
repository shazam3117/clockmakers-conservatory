# The Clockmaker's Conservatory

A cozy, family-friendly (ages 13+) **5-room multi-view escape puzzle game** built with crisp inline SVG scenes, Web Audio synthesized foley & ambient soundscapes, item flipping & combination, an automatic **Clue Journal**, and a progressive **3-tier contextual hint system**.

No backend, no installs, no external assets or CDN dependencies — runs 100% offline in any modern desktop or mobile browser.

---

## What's New in v3 — Director's Cut

- **Multi-View Camera System (`▲ Look Up`, `▼ Look Down`, `‹/› Pan`, Close-Ups):** Explore ceilings, skylights, rafters, under-bench drawers, floor hatches, inlaid compasses, and zoomed-in contraptions inside the 16:9 stage using on-screen chevrons or **Arrow / WASD / Esc** keys.
- **Zero Hand-Holding:** Removed the spoiler objective bar, item hint subtitles, wireframe hover boxes, and in-art text hints. Every deduction comes from genuine visual observation, audio pitch/resonance, and mechanical cause-and-effect.
- **Tactile Contraptions Across All 5 Rooms:**
  - **Live Candlelight Spotlight:** SVG `<mask>` beam inside Room 1's subfloor cavity.
  - **Interactive Item Flipping & Overlays:** Flip the Matchbox in your satchel, toggle the **Ruby Glass Loupe** over red ink, and place the **Perforated Brass Stencil** over the carved gate poem.
  - **Cistern Pipe Valves & Apothecary Beaker:** Reconnect rainwater pipes and precisely measure `2 Water · 1 Tonic · 1 Chalk`.
  - **Enclosed Chime Housings & 5-Peg Gear Train:** Four identical oak boxes (audio + resonance bars, no size giveaway) and a tapered 3-gear escapement (`Large → Drive → Small`).
  - **Dual-Beam Optical Splitter & Cobalt Filter:** Route split beams simultaneously through pillars — **Amber → Sun**, **Cobalt Blue → Moon** — with 4 moveable mirrors.
  - **Pan-and-Focus Telescope & False-Bottom Chest:** Sharpen the brass eyepiece lens, cross-reference the dusted floor compass, and pull the hidden velvet silk tab.

---

## Architecture (Modular SPA + Single-File Build)
- `index.html` — Shared HUD, 16:9 stage with diegetic camera chevrons, SVG filter defs, satchel dock, and modal shell
- `styles.css` — Responsive parchment-and-brass design system with pan/zoom camera transitions
- `js/audio.js` — Pure Web Audio API reverb bus, crossfading per-room procedural soundscapes, and acoustic foley (including camera pan, screw turn, shears snip, spring wind)
- `js/engine.js` — v3 multi-view state engine (`clockmakers_conservatory_v3`), interactive widget suite, item flip/overlay viewer, 3-tier hints, and ray-tracer / gear validators
- `levels/level1.js` … `levels/level5.js` — Self-contained room modules (26 camera views across 5 rooms)
- `scripts/build-single.mjs` — Zero-dependency bundler producing `dist/clockmakers-conservatory.html`
- `tests/verify-game.mjs` — Automated Node test covering all 26 views, anti-spoiler scans, validators, full playthrough, persistence, and bundle integrity

### Puzzle Overview

| Room | Title | Views | Key Mechanics |
| :--- | :--- | :--- | :--- |
| **1** | **The Entry Vestibule** | 6 | Coat pocket, matchbox flip, skylight (`III` + **Leaf**), rug & 2-bolt hatch, live-lit cavity, 3-crank Brass Wren (`2-4-1-3`) |
| **2** | **The Potting Gallery** | 7 | Glass roof (**Sun** + 2 bellflowers), under-bench drawer & chalk, ivy pruning, `352` cabinet, pipe valves, Ruby Loupe, beaker (`2-1-1`), Glassbud cog |
| **3** | **The Horology Workshop** | 6 | Rafters (**Acorn**), 2-screw wainscot plate, enclosed oak chimes (`IV→III→II→I`), analog watch (`4:45`) & dust-cover mirror rule, 5-peg gear train, `7:15` Regulator |
| **4** | **The Glass Dome Observatory** | 5 | Dome zenith (**Snowflake** + Cobalt Lens lanyard), dusted floor compass (`E→S→N`), focus telescope, false-bottom chest (`Leaf–Star–Crescent` + Brass Stencil), dual-beam splitter (**4 mirrors**) |
| **5** | **The Grand Garden Gate** | 2 | Stone plaque + Brass Stencil overlay, reverse seasons (`Snowflake→Acorn→Sun→Leaf`), rotating Sun & Moon crest, vault code **`3574`** |

---

## How to Play

1. **Move Your Camera:** Use the stage chevrons (`▲`, `▼`, `‹`, `›`) or **Arrow / WASD** keys to look at ceilings, floors, and side walls. Click objects to zoom into close-ups, and press **`↓ Step Back`** or **`Esc`** to pull back.
2. **Use & Combine Items:** Tap a satchel item to hold it, then tap a scene object — or tap a second item to combine them (either order).
3. **Inspect / Flip Items:** Tap the **`?`** button on a satchel item to examine it up close (some items can be flipped over!).
4. **Shortcuts:** `M` Map · `J` Journal · `H` Show Hotspots · `Esc` Back / Close Modal.
5. **3-Tier Contextual Hints:** Click **Hint** whenever stuck — clues reveal gradually (Nudge → Specific Clue → Walkthrough).

---

## Running Locally & Testing

- **Play online:** https://shazam3117.github.io/clockmakers-conservatory/
- **Play directly:** Open `index.html` or the portable single-file bundle `dist/clockmakers-conservatory.html`.
- **Rebuild bundle:** `node scripts/build-single.mjs`
- **Verify:** `node tests/verify-game.mjs`

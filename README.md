# The Clockmaker's Conservatory

A cozy, family-friendly (ages 13+) **5-room point-and-click escape puzzle game** built with crisp inline SVG scenes, Web Audio synthesized sound effects, item combination, an automatic **Clue Journal**, and a progressive **3-tier contextual hint system**.

No backend, no installs, no external assets or CDN dependencies — runs straight in any modern desktop or mobile browser.

---

## Design Overview

**Theme:** *Grandfather Aurelian's Clockmaker's Conservatory* — a warm, sunlit world of brass gears, botanical shelves, musical tuning bells, mirror optics, and twilight garden gates.

### Architecture (Modular SPA + Single-File Build)
- `index.html` — Shared HUD, stage, inventory dock, and modal shell
- `styles.css` — Responsive parchment-and-brass design system (desktop & mobile)
- `js/audio.js` — Pure Web Audio API acoustic foley & per-room ambient soundscape engine (hall reverb, rain on glass, escapement tick-tock, match strike, water pour, parchment rustle, brass ratchets, cast-bronze bells)
- `js/engine.js` — State engine, `localStorage` auto-save, item combining, 3-tier contextual hints, tactile FX ripples/sparkles, hover plaque, quick-nav room buttons, and 5 interactive puzzle widgets
- `levels/level1.js` … `levels/level5.js` — One self-contained file per room (layered SVG artwork with ambient life, hotspots, items, recipes, journal notes, and hints)
- `scripts/build-single.mjs` — Zero-dependency bundler producing a portable single-file HTML version (`dist/clockmakers-conservatory.html`)
- `tests/verify-game.mjs` — Automated Node playthrough, ray-tracer, anti-softlock, persistence, and bundle check

### Atmosphere & Tactile Feel (v2)
- **Visual Craft:** Per-room backdrop lighting moods, subtle paper-grain parchment panels, brass corner filigree, volumetric sunbeams with drifting dust motes/pollen, glass reflections & animated rain streaks, drifting clouds, swinging brass pendulum, compass-rose floor inlay, glowing lantern halos, twilight fireflies, and grounded contact shadows.
- **Tactile Feedback:** Floating hotspot hover plaque, on-scene `‹ Room / Room ›` quick-nav edge pills, expanding click ripples & sparkle bursts, gentle error shakes, item pop-in animations, mobile haptics, and `prefers-reduced-motion` support.
- **Acoustic Foley & Ambience:** Warm low-pass slapback reverb bus, crossfading per-room procedural soundscapes (hall tick-tock, rain patter + barrel drops, escapement clockwork, dome wind + crystal shimmer, twilight breeze), and bespoke interaction foley (paper rustle, match strike, water pour, gear ratchets, door creak, prism shimmer, muted wood knock on error, cast-bronze bells).

### Puzzle Dependency Table

| Room | Title | Inputs / Clues | Core Logic | Reward / Unlock |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **The Entry Vestibule** | Welcome Note (`Spring = Leaf`), Coat Rack, Lantern, Alcove, Birdcage | Light lantern with matches → illuminate dark alcove → wind mechanical wren (**3 chimes**) | Unlocks Room 2 + `j1_wren` (**3**) |
| **2** | **The Potting Gallery** | Seed Chart (`Summer = Sun`, order Terracotta → Gold → Teal), Flower Shelves (`3 / 5 / 2`), Rain Barrel | Enter `352` on Herbarium Cabinet → combine `Watering Can` + `Golden Plant Tonic` → water Glassbud Vine | Unlocks Room 3 + `Small Brass Cog` + **5** marigolds |
| **3** | **The Horology Workshop** | Blueprint (`Autumn = Acorn`), Pocket Watch (`1:45 + 5h 30m`), 4 Brass Bells | Strike bells smallest → largest (`II → IV → I → III`) → combine both cogs → install & set Regulator to **`7:15`** | Unlocks Room 4 + `Amber Prism` + hour **7** |
| **4** | **The Glass Dome Observatory** | Star Chart (`Winter = Snowflake`), Sun Projector, Telescope (`Crescent → Leaf → Star`) | Place `Amber Prism` → align **4 brass mirrors** (`\ \ / \`) to hit Crystal; set chest dials → combine Sun & Moon halves | Unlocks Room 5 + `Conservatory Crest` + **4** mirrors |
| **5** | **The Grand Garden Gate** | Final Gate Plaque + Clue Journal entries from Rooms 1–4 | Seat `Conservatory Crest` + Reverse Seasons (`Snowflake → Acorn → Sun → Leaf`) + Grand Code **`3574`** | Opens the gate & Victory Screen |

---

## How to Play

1. **Explore:** Click or tap objects in each room to inspect clues, pick up tools, or open locks.
2. **Use Items:** Tap an item in your **Satchel** to select it, then tap a scene object to use it.
3. **Combine Items:** Tap one item in your **Satchel**, then tap a second item to combine them (in either order!).
4. **Inspect Items:** Tap the small **`?`** corner button on any satchel item for a close-up description.
5. **Backtrack & Review:**
   - **Map (`M`):** Jump directly to any unlocked room at any time.
   - **Journal (`J`):** Automatically logs every important clue, symbol, and number discovered.
   - **Show (`H`):** Highlights all interactive objects in the room for accessibility.
   - **Auto-Save:** Progress saves automatically to `localStorage` so you can close and resume anytime.

### 3-Tier Contextual Hint System
Click **Hint** whenever you feel stuck. The engine automatically finds your next unsolved step (even if it's in an earlier unlocked room) and reveals clues **one tier at a time**:
1. **Tier 1 — Subtle Nudge:** Points toward the right area or object without spoiling the mechanic.
2. **Tier 2 — Specific Clue:** Explains the pattern, order, or item pairing to look for.
3. **Tier 3 — Step-by-Step Walkthrough:** Guides you through the solution clearly.

---

## Running Locally & Testing

- **Play directly:** Open `index.html` in any browser (uses standard `<script>` tags, no server required).
- **Single-file version:** Open `dist/clockmakers-conservatory.html` anywhere offline, or share it as a single file.
- **Rebuild the single-file bundle:**
  ```bash
  node scripts/build-single.mjs
  ```
- **Run automated verification:**
  ```bash
  node tests/verify-game.mjs
  ```
- **Host on GitHub Pages:** In your GitHub repo go to **Settings → Pages**, choose **Deploy from a branch**, select `main` / `/ (root)`, and save.

---

## Ideas for Easy Expansions
- **Add Room 6 (The Rooftop Belfry):** Drop in `levels/level6.js`, add its `<script>` tag to `index.html`, and rebuild `dist/clockmakers-conservatory.html`.
- **Bonus Collectible Stars:** Scatter 5 tiny golden star pins (one per room) for extra replayability.
- **New Theme Packs:** Keep `js/engine.js` and `js/audio.js` unchanged and author a fresh set of `levels/*.js` for an *Abandoned Library*, *Rainy Train Station*, or *Alchemist's Apothecary*.

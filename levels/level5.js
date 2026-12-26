/* Room 5: The Grand Garden Gate (v3 Finale — Zero Ugly Text Pills, 3 Iron Bolts, Perforated Stencil Overlay, Rotating Crest) */
(function (root) {
  'use strict';

  root.GAME_LEVELS = root.GAME_LEVELS || [];
  root.GAME_HINTS = root.GAME_HINTS || [];

  root.GAME_HINTS.push(
    {
      id: 'h5_stencil', roomId: 5, title: 'Inspect the Carved Stone Plaque',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r5_stencil_applied); },
      tiers: [
        'Use the left camera arrow to read the carved stone plaque beside the gate.',
        'The dense verse hides four exact apertures when viewed through the Perforated Brass Stencil from Room 4.',
        'Pan Left to the Plaque → click it → toggle Apply Brass Stencil (or use the stencil card directly on the stone).'
      ]
    },
    {
      id: 'h5_seasons', roomId: 5, title: 'Unlock the Four-Season Seal',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r5_seasons_solved); },
      tiers: [
        'Remember the unlabeled motifs hidden overhead in Rooms 1 through 4 (Look UP in each room!).',
        'Room 1: Leaf · Room 2: Sun · Room 3: Acorn · Room 4: Snowflake. The stone plaque asks for the reverse order.',
        'Set the left emblem ring to Snowflake → Acorn → Sun → Leaf.'
      ]
    },
    {
      id: 'h5_crest', roomId: 5, title: 'Seat & Align the Medallion',
      prereqsMet: function (s) { return Boolean(s.flags.r4_crest_combined); },
      isSolved: function (s) { return Boolean(s.flags.r5_crest_placed); },
      tiers: [
        'Place your joined Sun & Moon Crest into the center socket of the wrought-iron gates.',
        'After seating it, the medallion sits tilted sideways.',
        'Select Sun & Moon Crest → click the center medallion slot → click it again to rotate upright until the central bolt retracts.'
      ]
    },
    {
      id: 'h5_code', roomId: 5, title: 'Open the Four-Digit Brass Vault',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r5_code_solved); },
      tiers: [
        'Apply the Brass Stencil over the Stone Plaque to isolate each of the four conservatory figures.',
        'R1 Skylight numeral = 3 · R2 Open golden marigolds = 5 · R3 Mirrored Regulator hour = 7 · R4 Moveable mirrors placed = 4.',
        'Enter 3-5-7-4 on the right-hand brass digit tumbler to retract the final iron bolt.'
      ]
    }
  );

  function defs() {
    return `<defs>
      <linearGradient id="r5Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2b2e4d"/><stop offset="48%" stop-color="#8b5a69"/><stop offset="82%" stop-color="#e59e67"/><stop offset="100%" stop-color="#fae09f"/></linearGradient>
      <linearGradient id="r5Brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f2d694"/><stop offset="50%" stop-color="#c9933c"/><stop offset="100%" stop-color="#7d5318"/></linearGradient>
      <radialGradient id="r5Lantern" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffe09e" stop-opacity="0.62"/><stop offset="100%" stop-color="#ffe09e" stop-opacity="0"/></radialGradient>
      <radialGradient id="r5Vig" cx="50%" cy="46%" r="76%"><stop offset="58%" stop-color="#14111c" stop-opacity="0"/><stop offset="100%" stop-color="#14111c" stop-opacity="0.48"/></radialGradient>
    </defs>`;
  }

  function fullPoemSvg() {
    return `<svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg">
      <rect width="420" height="230" rx="10" fill="#6b685f" stroke="#3c3a34" stroke-width="4"/>
      <g font-family="Georgia,serif" font-size="13.5" fill="#2c2a26" text-anchor="middle">
        <text x="210" y="34">Beneath glass and oak the keeper walked slow,</text>
        <text x="210" y="58">Counting skylight numerals set high overhead (I),</text>
        <text x="210" y="82">Pausing by marigolds blooming in gold (II),</text>
        <text x="210" y="106">Setting the silent tower hour mirrored true (III),</text>
        <text x="210" y="130">And laying each mirror to brighten two stars (IV).</text>
        <text x="210" y="164" font-style="italic">Turn the four seals backward—</text>
        <text x="210" y="186" font-style="italic">from frost back down to spring’s first bud.</text>
        <text x="210" y="210" font-size="11.5" fill="#46443e">— Grandfather Aurelian</text>
      </g>
    </svg>`;
  }

  function stencilOverlaySvg() {
    return `<svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg">
      <rect width="420" height="230" rx="10" fill="#2b2113" stroke="#d9a756" stroke-width="5"/>
      <g fill="#6b685f" stroke="#d9a756" stroke-width="2">
        <rect x="28" y="24" width="168" height="38" rx="6"/>
        <rect x="224" y="24" width="168" height="38" rx="6"/>
        <rect x="28" y="82" width="168" height="38" rx="6"/>
        <rect x="224" y="82" width="168" height="38" rx="6"/>
        <rect x="44" y="150" width="332" height="46" rx="8"/>
      </g>
      <g font-family="Georgia,serif" font-size="12.5" font-weight="700" fill="#fff4cf" text-anchor="middle">
        <text x="112" y="48">1 · Skylight Numeral</text>
        <text x="308" y="48">2 · Open Gold Marigolds</text>
        <text x="112" y="106">3 · Mirrored Dial Hour</text>
        <text x="308" y="106">4 · Mirrors Placed</text>
        <text x="210" y="178">REVERSE ORDER: Frost → Autumn → Summer → Spring</text>
      </g>
    </svg>`;
  }

  root.GAME_LEVELS.push({
    id: 5,
    title: 'The Grand Garden Gate',
    mood: 'Golden twilight beyond three iron seals',
    mapNote: 'Grand iron gate with three seals & carved stone plaque',
    defaultView: 'main',
    enterMessage: 'Cool twilight air drifts through wrought-iron scrollwork overlooking the sunset meadow.',

    views: {
      /* === MAIN GATE === */
      main: {
        label: 'Grand Garden Gate',
        exits: { left: 'plaque_view' },
        renderSvg: function (state) {
          const f = state.flags;
          const s1 = Boolean(f.r5_seasons_solved);
          const s2 = Boolean(f.r5_crest_placed);
          const crestSeated = Boolean(f.r5_crest_seated);
          const crestRot = typeof f.r5_crest_rot === 'number' ? f.r5_crest_rot : 270;
          const s3 = Boolean(f.r5_code_solved);
          const open = Boolean(f.r5_gate_open);

          const ironShift = open ? 128 : 0;
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Grand Garden Gate">
            ${defs()}
            <!-- Twilight Sky & Meadow Beyond -->
            <rect width="960" height="416" fill="url(#r5Sky)"/>
            <circle cx="480" cy="242" r="78" fill="#fff0b5" opacity="0.46"/>
            <path d="M0 330 Q180 268 380 318 T760 302 T960 326 L960 440 L0 440 Z" fill="#465e4d"/>
            <path d="M0 368 Q240 316 480 362 T960 352 L960 440 L0 440 Z" fill="#2e4535"/>
            <!-- Cypress silhouettes -->
            <g fill="#223528" opacity="0.88">
              <ellipse cx="290" cy="296" rx="18" ry="62"/><ellipse cx="676" cy="288" rx="18" ry="66"/>
            </g>
            <!-- Flagstone Path -->
            <rect y="416" width="960" height="124" fill="#6b6355"/>
            <polygon points="354,416 606,416 742,540 218,540" fill="#a89878" opacity="0.72"/>

            <!-- Floating Golden Fireflies (nested anim wrappers) -->
            <g transform="translate(240,210)"><g class="anim-firefly"><circle r="3.5" fill="#fff0a6"/></g></g>
            <g transform="translate(720,180)"><g class="anim-firefly" style="animation-delay:1.8s"><circle r="3" fill="#fff0a6"/></g></g>
            <g transform="translate(480,126)"><g class="anim-firefly" style="animation-delay:3.2s"><circle r="2.8" fill="#ffe085"/></g></g>

            <!-- Stone Gate Piers & Lanterns -->
            <rect x="136" y="138" width="92" height="288" rx="4" fill="#5b5851" stroke="#36342f" stroke-width="4"/>
            <rect x="732" y="138" width="92" height="288" rx="4" fill="#5b5851" stroke="#36342f" stroke-width="4"/>
            <circle cx="182" cy="112" r="74" fill="url(#r5Lantern)" pointer-events="none"/>
            <circle cx="778" cy="112" r="74" fill="url(#r5Lantern)" pointer-events="none"/>
            <rect x="164" y="92" width="36" height="46" rx="6" fill="#2c3533" stroke="#d9a756" stroke-width="3"/>
            <circle cx="182" cy="115" r="9" fill="#ffebaa" class="anim-flicker"/>
            <rect x="760" y="92" width="36" height="46" rx="6" fill="#2c3533" stroke="#d9a756" stroke-width="3"/>
            <circle cx="778" cy="115" r="9" fill="#ffebaa" class="anim-flicker"/>

            <!-- Three Top Iron Locking Bolts (retract green when solved) -->
            <g pointer-events="none">
              <rect x="332" y="96" width="84" height="16" rx="8" fill="#1e2426" stroke="#6d787a" stroke-width="2"/>
              <rect x="${s1 ? 334 : 368}" y="98" width="46" height="12" rx="6" fill="${s1 ? '#6cd48c' : '#a3b0b2'}"/>
              <rect x="438" y="96" width="84" height="16" rx="8" fill="#1e2426" stroke="#6d787a" stroke-width="2"/>
              <rect x="${s2 ? 440 : 474}" y="98" width="46" height="12" rx="6" fill="${s2 ? '#6cd48c' : '#a3b0b2'}"/>
              <rect x="544" y="96" width="84" height="16" rx="8" fill="#1e2426" stroke="#6d787a" stroke-width="2"/>
              <rect x="${s3 ? 546 : 580}" y="98" width="46" height="12" rx="6" fill="${s3 ? '#6cd48c' : '#a3b0b2'}"/>
            </g>

            <!-- Wrought-Iron Gate Leaves -->
            <g stroke="#1b2224" stroke-width="8" fill="none">
              <!-- Left Leaf -->
              <g transform="translate(${-ironShift},0)">
                <rect x="228" y="148" width="250" height="268" fill="rgba(22,30,32,0.18)"/>
                <line x1="278" y1="148" x2="278" y2="416"/><line x1="328" y1="148" x2="328" y2="416"/>
                <line x1="378" y1="148" x2="378" y2="416"/><line x1="428" y1="148" x2="428" y2="416"/>
              </g>
              <!-- Right Leaf -->
              <g transform="translate(${ironShift},0)">
                <rect x="482" y="148" width="250" height="268" fill="rgba(22,30,32,0.18)"/>
                <line x1="532" y1="148" x2="532" y2="416"/><line x1="582" y1="148" x2="582" y2="416"/>
                <line x1="632" y1="148" x2="632" y2="416"/><line x1="682" y1="148" x2="682" y2="416"/>
              </g>
            </g>

            ${open ? `
              <!-- Open Path to Victory -->
              <g class="hotspot" data-hotspot="garden_gate" aria-label="Step into the meadow">
                <circle cx="480" cy="296" r="108" fill="#ffeaa3" opacity="0.28" class="anim-glow-pulse"/>
                <path d="M446 312 L480 264 L514 312" fill="none" stroke="#fff7cf" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
                <rect class="hit-area" x="358" y="176" width="244" height="240" rx="120"/>
              </g>
            ` : `
              <!-- Seal 1: Reverse Seasons Emblem Lock (left) -->
              <g class="hotspot" data-hotspot="seasons_lock" aria-label="Four-season emblem lock">
                <circle cx="312" cy="284" r="46" fill="#23312e" stroke="${s1 ? '#72d992' : 'url(#r5Brass)'}" stroke-width="6"/>
                <g stroke="${s1 ? '#72d992' : '#ebd08f'}" stroke-width="3" fill="none">
                  <circle cx="312" cy="284" r="24"/><line x1="312" y1="252" x2="312" y2="316"/><line x1="280" y1="284" x2="344" y2="284"/>
                </g>
                <rect class="hit-area" x="258" y="230" width="108" height="108" rx="54"/>
                <circle class="hotspot-pulse-ring" cx="312" cy="284" r="52"/>
              </g>

              <!-- Seal 2: Sun & Moon Crest Socket (center) -->
              <g class="hotspot" data-hotspot="gate_crest_slot" aria-label="Center medallion socket">
                <circle cx="480" cy="284" r="54" fill="#1d2624" stroke="${s2 ? '#72d992' : 'url(#r5Brass)'}" stroke-width="7"/>
                ${crestSeated ? `
                  <g transform="rotate(${crestRot} 480 284)">
                    <path d="M480 238 A46 46 0 0 0 480 330 Z" fill="#c7d8e8" stroke="#eef6ff" stroke-width="2"/>
                    <path d="M480 238 A46 46 0 0 1 480 330 Z" fill="#f2be5c" stroke="#fff7cf" stroke-width="2"/>
                    <circle cx="480" cy="284" r="10" fill="#fff7cf"/>
                  </g>
                ` : `<circle cx="480" cy="284" r="36" fill="none" stroke="#8f6422" stroke-width="2.5" stroke-dasharray="6 4"/>`}
                <rect class="hit-area" x="420" y="224" width="120" height="120" rx="60"/>
                <circle class="hotspot-pulse-ring" cx="480" cy="284" r="60"/>
              </g>

              <!-- Seal 3: 4-Digit Brass Vault Tumbler (right) -->
              <g class="hotspot" data-hotspot="grand_code_lock" aria-label="Four-digit brass vault">
                <rect x="602" y="242" width="96" height="84" rx="12" fill="#23312e" stroke="${s3 ? '#72d992' : 'url(#r5Brass)'}" stroke-width="6"/>
                <g fill="${s3 ? '#72d992' : '#d9a756'}">
                  <rect x="616" y="268" width="12" height="32" rx="3"/><rect x="634" y="268" width="12" height="32" rx="3"/>
                  <rect x="652" y="268" width="12" height="32" rx="3"/><rect x="670" y="268" width="12" height="32" rx="3"/>
                </g>
                <rect class="hit-area" x="594" y="234" width="112" height="100" rx="16"/>
                <circle class="hotspot-pulse-ring" cx="650" cy="284" r="54"/>
              </g>
            `}
            <rect width="960" height="540" fill="url(#r5Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'seasons_lock',
            onClick: function (state, _sel, api) {
              if (state.flags.r5_seasons_solved) {
                api.play('playClick');
                api.setMessage('The four-season bolt is already retracted.', 'info');
                return;
              }
              api.openSymbolLock({
                eyebrow: 'West Iron Seal',
                title: 'Four-Season Emblem Ring',
                symbols: ['leaf', 'sun', 'acorn', 'snowflake', 'crescent', 'star'],
                solution: ['snowflake', 'acorn', 'sun', 'leaf'],
                onSuccess: function () {
                  api.setFlag('r5_seasons_solved', true);
                  api.setMessage('The first iron bolt snaps clear!', 'success');
                  api.checkVictory();
                }
              });
            }
          },
          {
            id: 'gate_crest_slot',
            onClick: function (state, sel, api) {
              if (state.flags.r5_crest_placed) {
                api.play('playClick');
                api.setMessage('The Sun & Moon Crest gleams upright; the central bolt is clear.', 'info');
                return;
              }
              if (!state.flags.r5_crest_seated) {
                if (sel === 'full_crest') {
                  api.removeItem('full_crest');
                  api.setFlag('r5_crest_seated', true);
                  api.setFlag('r5_crest_rot', 270);
                  api.play('playUnlock');
                  api.setMessage('The crest catches inside the socket—tilted sideways! Click to rotate it upright.', 'success');
                } else {
                  api.play('playClick');
                  api.setMessage('A circular brass recess waits at the heart of the wrought-iron gates.', 'info');
                }
                return;
              }
              const nextRot = ((typeof state.flags.r5_crest_rot === 'number' ? state.flags.r5_crest_rot : 270) + 90) % 360;
              api.setFlag('r5_crest_rot', nextRot);
              api.play('playGearTurn');
              if (nextRot === 0) {
                api.setFlag('r5_crest_placed', true);
                api.play('playChime');
                api.setMessage('The Sun & Moon Crest clicks upright and retracts the center bolt!', 'success');
                api.checkVictory();
              } else {
                api.setMessage('The medallion clicks 90° clockwise.', 'info');
              }
            }
          },
          {
            id: 'grand_code_lock',
            onClick: function (state, _sel, api) {
              if (state.flags.r5_code_solved) {
                api.play('playClick');
                api.setMessage('The four-digit brass vault bolt is already retracted.', 'info');
                return;
              }
              api.openDigitLock({
                eyebrow: 'East Iron Seal',
                title: 'Grand Brass Vault',
                digitsCount: 4,
                solution: '3574',
                onSuccess: function () {
                  api.setFlag('r5_code_solved', true);
                  api.setMessage('The east iron bolt retracts cleanly!', 'success');
                  api.checkVictory();
                }
              });
            }
          },
          {
            id: 'garden_gate',
            onClick: function (state, _sel, api) {
              if (state.flags.r5_gate_open) {
                api.play('playVictory');
                api.openVictoryModal();
              }
            }
          }
        ]
      },

      /* === LEFT: CARVED STONE PLAQUE (Perforated Stencil Overlay) === */
      plaque_view: {
        label: 'Stone Plaque',
        exits: { right: 'main' },
        renderSvg: function (state) {
          const applied = Boolean(state.flags.r5_stencil_applied);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Carved Stone Gate Plaque">
            ${defs()}
            <rect width="960" height="540" fill="#2c292b"/>
            <g class="hotspot" data-hotspot="stone_plaque" aria-label="Carved stone plaque">
              <rect x="172" y="76" width="616" height="388" rx="18" fill="#6e6b62" stroke="#3c3a34" stroke-width="10"/>
              <rect x="200" y="104" width="560" height="332" rx="10" fill="#7c786e" stroke="#4f4c45" stroke-width="3"/>
              ${applied ? `
                <!-- Brass stencil visibly seated -->
                <rect x="218" y="122" width="524" height="296" rx="10" fill="rgba(184,132,53,0.42)" stroke="#ebd08f" stroke-width="5"/>
                <g fill="#615e56" stroke="#ebd08f" stroke-width="3">
                  <rect x="252" y="150" width="212" height="58" rx="8"/><rect x="496" y="150" width="212" height="58" rx="8"/>
                  <rect x="252" y="230" width="212" height="58" rx="8"/><rect x="496" y="230" width="212" height="58" rx="8"/>
                  <rect x="280" y="324" width="400" height="62" rx="8"/>
                </g>
                <g font-family="Georgia,serif" font-size="16" font-weight="700" fill="#fff4cf" text-anchor="middle">
                  <text x="358" y="185">Skylight Numeral</text>
                  <text x="602" y="185">Open Gold Marigolds</text>
                  <text x="358" y="265">Mirrored Dial Hour</text>
                  <text x="602" y="265">Mirrors Placed</text>
                  <text x="480" y="361">Frost → Autumn → Summer → Spring</text>
                </g>
              ` : `
                <g font-family="Georgia,serif" font-size="19" fill="#2c2924" text-anchor="middle">
                  <text x="480" y="168">Beneath glass and oak the keeper walked slow,</text>
                  <text x="480" y="206">Counting skylight numerals set high overhead,</text>
                  <text x="480" y="244">Pausing by marigolds blooming in gold,</text>
                  <text x="480" y="282">Setting the silent tower hour mirrored true,</text>
                  <text x="480" y="320">And laying each mirror to brighten two stars.</text>
                  <text x="480" y="368" font-style="italic">Turn the four seals backward—</text>
                  <text x="480" y="398" font-style="italic">from frost back down to spring’s first bud.</text>
                </g>
              `}
              <rect class="hit-area" x="166" y="70" width="628" height="400" rx="22"/>
              <circle class="hotspot-pulse-ring" cx="480" cy="270" r="102"/>
            </g>
            <rect width="960" height="540" fill="url(#r5Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'stone_plaque',
            onClick: function (state, sel, api) {
              if (sel === 'stencil_card') {
                api.setFlag('r5_stencil_applied', true);
                api.play('playPrismBeam');
                api.addJournal({
                  id: 'j5_stencil_revealed', roomId: 5, title: 'Brass Stencil Windows',
                  text: 'Code apertures: <strong>(1) R1 Skylight numeral · (2) R2 Open gold marigolds · (3) R3 Mirrored dial hour · (4) R4 Mirrors placed</strong>. Seasons reversed: <strong>Frost → Autumn → Summer → Spring</strong>.'
                });
                api.setMessage('The Perforated Brass Stencil aligns over the stone, isolating the four exact code windows!', 'success');
                return;
              }
              api.openInspect({
                eyebrow: 'Gatehouse Inscription',
                title: 'Carved Stone Plaque',
                svg: fullPoemSvg(),
                html: 'Seven lines of weathering verse are cut into the slate pier. Faint brass registration pins mark the four corners.',
                overlay: {
                  available: function (s) { return Boolean(api.hasItem('stencil_card') || s.flags.r5_stencil_applied); },
                  label: 'Apply Perforated Brass Stencil',
                  activeLabel: 'Lift Brass Stencil',
                  svg: stencilOverlaySvg(),
                  html: 'The brass stencil masks out every distractor word, leaving four bright apertures and the reverse-seasons order.',
                  onApply: function (_s, a) {
                    a.setFlag('r5_stencil_applied', true);
                    a.addJournal({
                      id: 'j5_stencil_revealed', roomId: 5, title: 'Brass Stencil Windows',
                      text: 'Code apertures: <strong>(1) R1 Skylight numeral · (2) R2 Open gold marigolds · (3) R3 Mirrored dial hour · (4) R4 Mirrors placed</strong>. Seasons reversed: <strong>Frost → Autumn → Summer → Spring</strong>.'
                    });
                  }
                }
              });
            }
          }
        ]
      }
    },

    renderSvg: function (state) { return this.views[state.currentView] ? this.views[state.currentView].renderSvg(state) : this.views.main.renderSvg(state); }
  });
})(typeof window !== 'undefined' ? window : globalThis);

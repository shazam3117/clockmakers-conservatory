/* Room 3: The Horology Workshop (v3 Multi-View, Enclosed Chimes, Watch Mirror, 5-Peg Gear Train, Zero Spoilers) */
(function (root) {
  'use strict';

  root.GAME_ITEMS = root.GAME_ITEMS || {};
  root.GAME_LEVELS = root.GAME_LEVELS || [];
  root.GAME_HINTS = root.GAME_HINTS || [];

  root.GAME_ITEMS.drive_cog = {
    id: 'drive_cog', name: 'Medium Drive Cog',
    description: 'A sturdy milled brass intermediate gear recovered beneath the wainscot plate.',
    iconInner: '<circle cx="24" cy="24" r="13" fill="#cfa052" stroke="#5c3b10" stroke-width="2"/><circle cx="24" cy="24" r="5" fill="#23382d"/><g fill="#cfa052"><rect x="21" y="6" width="6" height="6" rx="1"/><rect x="21" y="36" width="6" height="6" rx="1"/><rect x="6" y="21" width="6" height="6" rx="1"/><rect x="36" y="21" width="6" height="6" rx="1"/></g>'
  };
  root.GAME_ITEMS.large_cog = {
    id: 'large_cog', name: 'Large Brass Cog',
    description: 'A heavy broad-toothed brass wheel cushioned inside the chime rack drawer.',
    iconInner: '<circle cx="24" cy="24" r="16" fill="#d9a756" stroke="#5c3b10" stroke-width="2"/><circle cx="24" cy="24" r="6" fill="#23382d"/><g fill="#d9a756"><rect x="21" y="3" width="6" height="6" rx="1"/><rect x="21" y="39" width="6" height="6" rx="1"/><rect x="3" y="21" width="6" height="6" rx="1"/><rect x="39" y="21" width="6" height="6" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/><rect x="34" y="34" width="5" height="5" rx="1"/><rect x="34" y="9" width="5" height="5" rx="1"/><rect x="9" y="34" width="5" height="5" rx="1"/></g>'
  };
  root.GAME_ITEMS.amber_prism = {
    id: 'amber_prism', name: 'Amber Prism',
    description: 'A cut triangular glass prism that warms white sunlight into a clear golden beam.',
    iconInner: '<polygon points="24,8 40,36 8,36" fill="#f2d57c" stroke="#8f6422" stroke-width="2" stroke-linejoin="round"/><polygon points="24,8 30,36 18,36" fill="#fff7d6" opacity="0.58"/>'
  };

  root.GAME_HINTS.push(
    {
      id: 'h3_drive_cog', roomId: 3, title: 'Search Below the Wainscot',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r3_got_drive_cog); },
      tiers: [
        'Use the bottom camera arrow to inspect the floor and lower wainscot plate.',
        'Two slotted brass screws secure the loose panel. Bring the Watchmaker Driver from Room 2.',
        'Look Down → use Watchmaker Driver on both screws → open the wainscot plate → pick up the Medium Drive Cog.'
      ]
    },
    {
      id: 'h3_chime_rack', roomId: 3, title: 'Open the Enclosed Chime Drawer',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r3_got_large_cog); },
      tiers: [
        'The four oak chime housings answer a 4-note melody encoded in Room 1.',
        'Recall the Brass Wren cylinder pattern (2–4–1–3) from lowest pitch (1 bar) to highest pitch (4 bars).',
        'In the Chime Rack close-up, strike boxes IV → III → II → I, then take the Large Brass Cog from the velvet drawer.'
      ]
    },
    {
      id: 'h3_gears', roomId: 3, title: 'Bridge the Regulator Gear Train',
      prereqsMet: function (s) { return Boolean(s.flags.r3_got_drive_cog && s.flags.r3_got_large_cog && s.flags.r2_got_small_cog); },
      isSolved: function (s) { return Boolean(s.flags.r3_gears_installed); },
      tiers: [
        'Open the Grandfather Regulator close-up and tap the lower glass escapement bay.',
        'The cyanotype blueprint shows the gears tapering from largest on the Drive side to smallest by the Chime side.',
        'Place Large Cog on Peg 1, Drive Cog on Peg 2, and Small Cog on Peg 3.'
      ]
    },
    {
      id: 'h3_watch_clock', roomId: 3, title: 'Set the Grandfather Regulator',
      prereqsMet: function (s) { return Boolean(s.flags.r3_gears_installed); },
      isSolved: function (s) { return Boolean(s.flags.r3_clock_solved); },
      tiers: [
        'Inspect the Pocket Watch close-up closely—both its front face and its engraved underside.',
        'Flip the watch over and unscrew the dust cover with the Watchmaker Driver to see the 12–6 mirror rule.',
        'Mirror the analog watch time (4:45) vertically across 12–6 to get 7:15, then set the Regulator dial to 7:15.'
      ]
    },
    {
      id: 'h3_prism', roomId: 3, title: 'Take the Amber Prism',
      prereqsMet: function (s) { return Boolean(s.flags.r3_clock_solved); },
      isSolved: function (s) { return Boolean(s.flags.r3_got_prism); },
      tiers: [
        'Something fell into the lower weight compartment of the Grandfather Regulator.',
        'Revisit the Regulator close-up and inspect beneath the swinging brass pendulum.',
        'Click the Amber Prism inside the open weight bay to add it to your satchel, then step through the spiral gate to Room 4.'
      ]
    }
  );

  function defs() {
    return `<defs>
      <linearGradient id="r3Wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2c2017"/><stop offset="60%" stop-color="#3f2d1f"/><stop offset="100%" stop-color="#281c13"/></linearGradient>
      <linearGradient id="r3Wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6b4728"/><stop offset="55%" stop-color="#4e321a"/><stop offset="100%" stop-color="#331f0f"/></linearGradient>
      <linearGradient id="r3Brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f2d694"/><stop offset="50%" stop-color="#c9933c"/><stop offset="100%" stop-color="#7d5318"/></linearGradient>
      <radialGradient id="r3Sconce" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffdfa0" stop-opacity="0.52"/><stop offset="100%" stop-color="#ffdfa0" stop-opacity="0"/></radialGradient>
      <radialGradient id="r3Vig" cx="50%" cy="48%" r="74%"><stop offset="54%" stop-color="#120c08" stop-opacity="0"/><stop offset="100%" stop-color="#120c08" stop-opacity="0.55"/></radialGradient>
    </defs>`;
  }

  function gearShape(r, teeth, color) {
    let rects = '';
    for (let i = 0; i < teeth; i++) {
      const a = (i * 360) / teeth;
      rects += `<rect x="-4" y="${-r - 5}" width="8" height="10" rx="1.5" fill="${color}" transform="rotate(${a})"/>`;
    }
    return `${rects}<circle r="${r}" fill="${color}" stroke="#52350f" stroke-width="2"/><circle r="${Math.max(4, r * 0.34)}" fill="#231911" stroke="#ebd08f" stroke-width="1.5"/>`;
  }

  root.GAME_LEVELS.push({
    id: 3,
    title: 'The Horology Workshop',
    mood: 'Brass gears waiting in walnut silence',
    mapNote: 'Rafters frieze, wainscot plate, pocket watch, chimes & regulator',
    defaultView: 'main',
    enterMessage: 'Warm walnut paneling smells of cedar oil, beeswax, and old brass.',

    views: {
      /* === MAIN WORKSHOP === */
      main: {
        label: 'Horology Workshop',
        exits: { up: 'rafters_frieze', down: 'floor_panel' },
        renderSvg: function (state) {
          const f = state.flags;
          const chimeOpen = Boolean(f.r3_chime_solved);
          const gearsIn = Boolean(f.r3_gears_installed);
          const clockDone = Boolean(f.r3_clock_solved);
          const gotLarge = Boolean(f.r3_got_large_cog);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Horology Workshop Main">
            ${defs()}
            <rect width="960" height="412" fill="url(#r3Wall)"/>
            <!-- Wainscot Panelling -->
            <rect y="286" width="960" height="126" fill="#2b1e14" stroke="#18100a" stroke-width="2"/>
            <g fill="none" stroke="#4f3724" stroke-width="2" opacity="0.65">
              <rect x="28" y="302" width="128" height="92" rx="4"/><rect x="176" y="302" width="128" height="92" rx="4"/>
              <rect x="650" y="302" width="128" height="92" rx="4"/>
            </g>
            <!-- Parquet Floor -->
            <rect y="412" width="960" height="128" fill="#4f3622"/>
            <g stroke="#2a1b10" stroke-width="1.5" opacity="0.55">
              <line x1="0" y1="446" x2="960" y2="446"/><line x1="0" y1="486" x2="960" y2="486"/>
              <line x1="120" y1="412" x2="40" y2="540"/><line x1="340" y1="412" x2="290" y2="540"/>
              <line x1="560" y1="412" x2="590" y2="540"/><line x1="780" y1="412" x2="860" y2="540"/>
            </g>
            <rect y="412" width="960" height="14" fill="#120c08" opacity="0.34"/>
            <!-- Wall Sconce Glow -->
            <circle cx="192" cy="118" r="108" fill="url(#r3Sconce)" pointer-events="none"/>
            <circle cx="752" cy="118" r="96" fill="url(#r3Sconce)" pointer-events="none"/>
            <g pointer-events="none">
              <rect x="184" y="122" width="16" height="24" rx="3" fill="url(#r3Brass)"/>
              <ellipse cx="192" cy="110" rx="10" ry="15" fill="#fff0bc" opacity="0.88" class="anim-flicker"/>
            </g>

            <!-- Cyanotype Blueprint -->
            <g class="hotspot" data-hotspot="workshop_blueprint" aria-label="Cyanotype blueprint">
              <rect x="34" y="96" width="128" height="162" rx="5" fill="#23486e" stroke="#6f94b8" stroke-width="4"/>
              <rect x="44" y="106" width="108" height="142" fill="none" stroke="#c8e2f8" stroke-width="1.2" opacity="0.72"/>
              <circle cx="72" cy="162" r="18" fill="none" stroke="#d8ecff" stroke-width="1.8" stroke-dasharray="4 3"/>
              <circle cx="102" cy="162" r="13" fill="none" stroke="#d8ecff" stroke-width="1.8" stroke-dasharray="3 2"/>
              <circle cx="126" cy="162" r="9" fill="none" stroke="#d8ecff" stroke-width="1.8"/>
              <line x1="56" y1="210" x2="140" y2="210" stroke="#c8e2f8" stroke-width="1.4"/>
              <rect x="64" y="218" width="14" height="18" fill="none" stroke="#d8ecff" stroke-width="1.2"/>
              <rect x="84" y="218" width="14" height="18" fill="none" stroke="#d8ecff" stroke-width="1.2"/>
              <rect x="104" y="218" width="14" height="18" fill="none" stroke="#d8ecff" stroke-width="1.2"/>
              <rect x="124" y="218" width="14" height="18" fill="none" stroke="#d8ecff" stroke-width="1.2"/>
              <circle cx="48" cy="108" r="4" fill="#d9a756"/><circle cx="148" cy="108" r="4" fill="#d9a756"/>
              <rect class="hit-area" x="28" y="90" width="140" height="174" rx="8"/>
              <circle class="hotspot-pulse-ring" cx="98" cy="177" r="52"/>
            </g>

            <!-- Enclosed Oak Chime Rack (zooms to close-up) -->
            <g class="hotspot" data-hotspot="chime_rack" aria-label="Oak chime rack">
              <rect x="218" y="138" width="198" height="114" rx="6" fill="#2c1d11" stroke="#b88435" stroke-width="3"/>
              <g fill="#4f321c" stroke="#c9933c" stroke-width="2">
                <rect x="232" y="152" width="36" height="58" rx="4"/><rect x="277" y="152" width="36" height="58" rx="4"/>
                <rect x="322" y="152" width="36" height="58" rx="4"/><rect x="367" y="152" width="36" height="58" rx="4"/>
              </g>
              <g stroke="#1b1109" stroke-width="2.5">
                <line x1="250" y1="164" x2="250" y2="196"/><line x1="295" y1="164" x2="295" y2="196"/>
                <line x1="340" y1="164" x2="340" y2="196"/><line x1="385" y1="164" x2="385" y2="196"/>
              </g>
              <!-- Lower drawer -->
              <rect x="242" y="${chimeOpen ? 228 : 220}" width="150" height="24" rx="3" fill="${chimeOpen ? '#6d2f34' : '#3d2514'}" stroke="#b88435" stroke-width="2"/>
              ${chimeOpen && !gotLarge ? `<circle cx="317" cy="238" r="7" fill="url(#r3Brass)"/>` : `<circle cx="317" cy="${chimeOpen ? 240 : 232}" r="4" fill="#d9a756"/>`}
              <rect class="hit-area" x="210" y="130" width="214" height="132" rx="10"/>
              <circle class="hotspot-pulse-ring" cx="317" cy="196" r="58"/>
            </g>

            <!-- Worktable & Pocket Watch (zooms to close-up) -->
            <g pointer-events="none">
              <rect x="36" y="346" width="340" height="18" rx="3" fill="url(#r3Wood)" stroke="#241509" stroke-width="2"/>
              <rect x="58" y="364" width="22" height="92" fill="#3a2413"/><rect x="330" y="364" width="22" height="92" fill="#3a2413"/>
            </g>
            <g class="hotspot" data-hotspot="pocket_watch" aria-label="Gold pocket watch">
              <ellipse cx="212" cy="342" rx="44" ry="11" fill="#592229" stroke="#d9a756" stroke-width="1.5"/>
              <circle cx="212" cy="332" r="24" fill="url(#r3Brass)" stroke="#5c3b10" stroke-width="2.5"/>
              <circle cx="212" cy="332" r="18" fill="${f.r3_watch_lid_open ? '#fbf3df' : '#c9933c'}" stroke="#7d5318" stroke-width="1.5"/>
              ${f.r3_watch_lid_open ? `<line x1="212" y1="332" x2="219" y2="341" stroke="#241c15" stroke-width="2.2"/><line x1="212" y1="332" x2="198" y2="332" stroke="#934529" stroke-width="1.8"/>` : ''}
              <circle cx="212" cy="306" r="5" fill="none" stroke="#ebd08f" stroke-width="2.5"/>
              <rect class="hit-area" x="158" y="294" width="108" height="62" rx="14"/>
              <circle class="hotspot-pulse-ring" cx="212" cy="330" r="38"/>
            </g>

            <!-- Grandfather Regulator (zooms to close-up) -->
            <g class="hotspot" data-hotspot="grandfather_clock" aria-label="Grandfather regulator">
              <path d="M462 76 Q532 22 602 76 L608 446 L456 446 Z" fill="url(#r3Wood)" stroke="#241509" stroke-width="4"/>
              <circle cx="532" cy="144" r="52" fill="url(#r3Brass)" stroke="#5c3b10" stroke-width="3"/>
              <circle cx="532" cy="144" r="44" fill="#fbf4e4"/>
              <line x1="532" y1="144" x2="532" y2="118" stroke="#1f362b" stroke-width="4" stroke-linecap="round" transform="rotate(${clockDone ? 217.5 : 0} 532 144)"/>
              <line x1="532" y1="144" x2="532" y2="108" stroke="#934529" stroke-width="2.8" stroke-linecap="round" transform="rotate(${clockDone ? 90 : 0} 532 144)"/>
              <circle cx="532" cy="144" r="4" fill="#7d5318"/>
              <!-- Lower glass door -->
              <rect x="480" y="220" width="104" height="198" rx="6" fill="#1b140f" stroke="#b88435" stroke-width="3"/>
              <!-- Pendulum (nested anim wrapper) -->
              <g transform="translate(532,226)">
                <g class="${gearsIn ? 'anim-pendulum' : ''}" style="transform-origin:0px 0px;">
                  <line x1="0" y1="0" x2="0" y2="132" stroke="#d9a756" stroke-width="3.5"/>
                  <circle cx="0" cy="136" r="22" fill="url(#r3Brass)" stroke="#5c3b10" stroke-width="2"/>
                </g>
              </g>
              ${gearsIn ? `
                <g transform="translate(508,248)"><g class="anim-spin">${gearShape(12, 8, '#d9a756')}</g></g>
                <g transform="translate(552,248)"><g class="anim-spin-rev">${gearShape(10, 6, '#ebd08f')}</g></g>
              ` : ''}
              ${clockDone && !f.r3_got_prism ? `<polygon points="532,382 548,408 516,408" fill="#f2d57c" stroke="#fff7cf" stroke-width="1.5"/>` : ''}
              <rect class="hit-area" x="452" y="34" width="160" height="422" rx="14"/>
              <circle class="hotspot-pulse-ring" cx="532" cy="212" r="70"/>
            </g>

            <!-- Spiral Observatory Gate -->
            <g class="hotspot" data-hotspot="observatory_gate" aria-label="Observatory gate">
              <path d="M684 412 L684 190 Q778 86 872 190 L872 412 Z" fill="${clockDone ? '#48768c' : '#232829'}" stroke="#5b6668" stroke-width="6"/>
              ${clockDone ? `<circle cx="778" cy="222" r="56" fill="#9ed8ec" opacity="0.28"/>` : ''}
              <g stroke="#1b2122" stroke-width="6" fill="none" opacity="${clockDone ? '0.35' : '0.92'}">
                <line x1="718" y1="168" x2="718" y2="412"/><line x1="758" y1="142" x2="758" y2="412"/>
                <line x1="798" y1="142" x2="798" y2="412"/><line x1="838" y1="168" x2="838" y2="412"/>
              </g>
              ${clockDone ? `<path d="M744 374 Q778 338 812 374" fill="none" stroke="#fff4c4" stroke-width="3" opacity="0.8"/>` : `<circle cx="778" cy="284" r="14" fill="url(#r3Brass)" stroke="#3d2708" stroke-width="2"/>`}
              <rect class="hit-area" x="676" y="102" width="204" height="316" rx="16"/>
              <circle class="hotspot-pulse-ring" cx="778" cy="276" r="64"/>
            </g>

            <rect width="960" height="540" fill="url(#r3Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'workshop_blueprint',
            onClick: function (_state, _sel, api) {
              api.openInspect({
                eyebrow: 'Pinned Drafting Sheet',
                title: 'Horologist Cyanotype',
                svg: `<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg">
                  <rect width="360" height="190" fill="#20466b"/>
                  <g stroke="#b7daf7" stroke-width="1" opacity="0.25"><line x1="0" y1="95" x2="360" y2="95"/><line x1="180" y1="0" x2="180" y2="190"/></g>
                  <circle cx="96" cy="76" r="34" fill="none" stroke="#eaf6ff" stroke-width="3" stroke-dasharray="7 5"/>
                  <circle cx="176" cy="76" r="24" fill="none" stroke="#eaf6ff" stroke-width="3" stroke-dasharray="6 4"/>
                  <circle cx="242" cy="76" r="17" fill="none" stroke="#eaf6ff" stroke-width="3" stroke-dasharray="5 3"/>
                  <path d="M52 132 H308" stroke="#9fcdf5" stroke-width="1.5"/>
                  <text x="180" y="156" text-anchor="middle" font-family="monospace" font-size="11.5" fill="#eaf6ff">DRIVE ──► CHIME : TAPER LARGE TO SMALL</text>
                  <text x="180" y="174" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#b7daf7">HOUSED CHIMES ANSWER THE WREN (LOW 1 .. HIGH 4)</text>
                </svg>`,
                html: 'A crisp Prussian-blue schematic pinned above the workbench. It sketches a three-gear train tapering from <strong>large (Drive side)</strong> down to <strong>small (Chime side)</strong>, and notes that the four identical oak chime boxes answer the pinned melody of the brass songbird.',
                journal: {
                  id: 'j3_blueprint', roomId: 3, title: 'Horologist Cyanotype',
                  text: 'Three gears bridge Drive to Chime, tapering <strong>Large → Drive → Small</strong>. The enclosed chime housings answer the Brass Wren’s pitch sequence (low=1 to high=4).'
                }
              });
            }
          },
          { id: 'chime_rack', onClick: function (_s, _sel, api) { api.goToView('chime_closeup', 'in'); } },
          { id: 'pocket_watch', onClick: function (_s, _sel, api) { api.goToView('watch_closeup', 'in'); } },
          { id: 'grandfather_clock', onClick: function (_s, _sel, api) { api.goToView('regulator_closeup', 'in'); } },
          {
            id: 'observatory_gate',
            onClick: function (state, _sel, api) {
              if (state.flags.r3_clock_solved) {
                api.goToRoom(4);
              } else {
                api.play('playError');
                api.setMessage('The iron spiral gate stands bolted fast beneath the regulator’s counterweight chain.', 'info');
              }
            }
          }
        ]
      },

      /* === UP: RAFTERS FRIEZE (Carved Autumn Acorn Motif) === */
      rafters_frieze: {
        label: 'Timber Rafters',
        exits: { down: 'main' },
        renderSvg: function () {
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Workshop Rafters Frieze">
            ${defs()}
            <rect width="960" height="540" fill="#211710"/>
            <!-- Crossbeams -->
            <rect x="0" y="72" width="960" height="56" fill="#3d291a" stroke="#18100a" stroke-width="4"/>
            <rect x="0" y="388" width="960" height="62" fill="#3d291a" stroke="#18100a" stroke-width="4"/>
            <polygon points="180,128 242,128 190,388 128,388" fill="#322114"/>
            <polygon points="718,128 780,128 832,388 770,388" fill="#322114"/>
            <!-- Carved Oak Medallion with Unlabeled Acorn Relief -->
            <g class="hotspot" data-hotspot="acorn_relief" aria-label="Carved oak medallion">
              <circle cx="480" cy="256" r="118" fill="#3a2515" stroke="#b88435" stroke-width="6"/>
              <circle cx="480" cy="256" r="98" fill="#291a0f" stroke="#7d5318" stroke-width="3"/>
              <!-- Sculpted Acorn -->
              <g transform="translate(480,256)">
                <path d="M0 -62 V-44" stroke="#d9a756" stroke-width="8" stroke-linecap="round"/>
                <path d="M-46 -20 C-46 -48, 46 -48, 46 -20 Z" fill="#9c6a32" stroke="#5c3b10" stroke-width="4"/>
                <path d="M-38 -20 C-38 22, -16 56, 0 68 C16 56, 38 22, 38 -20 Z" fill="#d9a756" stroke="#5c3b10" stroke-width="4"/>
                <g stroke="#5c3b10" stroke-width="2" opacity="0.55">
                  <line x1="-26" y1="-34" x2="-10" y2="-20"/><line x1="-8" y1="-40" x2="8" y2="-20"/><line x1="12" y1="-38" x2="26" y2="-20"/>
                </g>
              </g>
              <rect class="hit-area" x="356" y="132" width="248" height="248" rx="124"/>
              <circle class="hotspot-pulse-ring" cx="480" cy="256" r="110"/>
            </g>
            <rect width="960" height="540" fill="url(#r3Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'acorn_relief',
            onClick: function (_s, _sel, api) {
              api.setFlag('r3_acorn_seen', true);
              api.openInspect({
                eyebrow: 'Overhead Carving',
                title: 'Gilded Timber Medallion',
                svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="150" fill="#291a0f"/><circle cx="110" cy="75" r="56" fill="#3a2515" stroke="#c9933c" stroke-width="4"/><path d="M110 38 V50" stroke="#ebd08f" stroke-width="5" stroke-linecap="round"/><path d="M84 64 C84 48, 136 48, 136 64 Z" fill="#9c6a32" stroke="#5c3b10" stroke-width="2.5"/><path d="M88 64 C88 88, 100 108, 110 116 C120 108, 132 88, 132 64 Z" fill="#d9a756" stroke="#5c3b10" stroke-width="2.5"/></svg>`,
                html: 'Carved deep into the dark walnut beam above the Horology Workshop is a single gilded <strong>acorn</strong>.',
                journal: {
                  id: 'j3_acorn_motif', roomId: 3, title: 'Workshop Rafter Carving',
                  text: 'A gilded <strong>acorn</strong> medallion overlooks the Horology Workshop from the ceiling rafters.'
                }
              });
            }
          }
        ]
      },

      /* === DOWN: FLOOR & WAINSCOT PLATE === */
      floor_panel: {
        label: 'Lower Wainscot',
        exits: { up: 'main' },
        renderSvg: function (state) {
          const f = state.flags;
          const s1 = Boolean(f.r3_screw1);
          const s2 = Boolean(f.r3_screw2);
          const open = Boolean(f.r3_panel_open);
          const gotCog = Boolean(f.r3_got_drive_cog);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Workshop Wainscot Plate">
            ${defs()}
            <rect width="960" height="330" fill="#2c1f14"/>
            <rect y="330" width="960" height="210" fill="#4f3521"/>
            <g stroke="#2a1b10" stroke-width="2" opacity="0.5">
              <line x1="0" y1="392" x2="960" y2="392"/><line x1="0" y1="458" x2="960" y2="458"/>
            </g>
            <!-- Wainscot recess -->
            <rect x="240" y="76" width="480" height="224" rx="10" fill="#17100b" stroke="#6f4d2c" stroke-width="6"/>
            ${open ? `
              <!-- Inside cavity -->
              <rect x="256" y="92" width="448" height="192" rx="6" fill="#21160e"/>
              ${!gotCog ? `
                <g class="hotspot" data-hotspot="drive_cog_pickup" aria-label="Medium Drive Cog">
                  <g transform="translate(480,188)">${gearShape(54, 10, '#cfa052')}</g>
                  <rect class="hit-area" x="406" y="114" width="148" height="148" rx="74"/>
                  <circle class="hotspot-pulse-ring" cx="480" cy="188" r="70"/>
                </g>
              ` : ''}
            ` : `
              <!-- Closed brass-bound plate -->
              <g class="hotspot" data-hotspot="wainscot_plate" aria-label="Loose wainscot plate">
                <rect x="254" y="90" width="452" height="196" rx="6" fill="#4d321c" stroke="#9e6d37" stroke-width="4"/>
                <rect x="276" y="112" width="408" height="152" fill="none" stroke="#311f10" stroke-width="3"/>
                <rect class="hit-area" x="330" y="96" width="300" height="184" rx="8"/>
              </g>
              ${!s1 ? `
                <g class="hotspot" data-hotspot="screw_left" aria-label="Left brass screw">
                  <circle cx="294" cy="188" r="18" fill="url(#r3Brass)" stroke="#3d2708" stroke-width="3"/>
                  <line x1="280" y1="188" x2="308" y2="188" stroke="#3d2708" stroke-width="4"/>
                  <rect class="hit-area" x="266" y="160" width="56" height="56" rx="28"/>
                  <circle class="hotspot-pulse-ring" cx="294" cy="188" r="24"/>
                </g>
              ` : `<circle cx="294" cy="188" r="8" fill="#17100b"/>`}
              ${!s2 ? `
                <g class="hotspot" data-hotspot="screw_right" aria-label="Right brass screw">
                  <circle cx="666" cy="188" r="18" fill="url(#r3Brass)" stroke="#3d2708" stroke-width="3"/>
                  <line x1="652" y1="188" x2="680" y2="188" stroke="#3d2708" stroke-width="4"/>
                  <rect class="hit-area" x="638" y="160" width="56" height="56" rx="28"/>
                  <circle class="hotspot-pulse-ring" cx="666" cy="188" r="24"/>
                </g>
              ` : `<circle cx="666" cy="188" r="8" fill="#17100b"/>`}
            `}
            <rect width="960" height="540" fill="url(#r3Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'screw_left',
            onClick: function (state, sel, api) {
              if (state.flags.r3_screw1) return;
              if (sel === 'screwdriver') {
                api.setFlag('r3_screw1', true);
                api.play('playScrewTurn');
                api.setMessage('The left slotted screw turns free and clinks onto the floorboards.', 'success');
              } else {
                api.play('playClick');
                api.setMessage('A tight slotted brass screw anchors the left side of the plate.', 'info');
              }
            }
          },
          {
            id: 'screw_right',
            onClick: function (state, sel, api) {
              if (state.flags.r3_screw2) return;
              if (sel === 'screwdriver') {
                api.setFlag('r3_screw2', true);
                api.play('playScrewTurn');
                api.setMessage('The right slotted screw spins free—the plate wobbles loose.', 'success');
              } else {
                api.play('playClick');
                api.setMessage('A tight slotted brass screw anchors the right side of the plate.', 'info');
              }
            }
          },
          {
            id: 'wainscot_plate',
            onClick: function (state, _sel, api) {
              if (state.flags.r3_panel_open) return;
              if (state.flags.r3_screw1 && state.flags.r3_screw2) {
                api.setFlag('r3_panel_open', true);
                api.play('playDoorCreak');
                api.setMessage('You lift away the wainscot cover. Something heavy gleams inside!', 'success');
              } else {
                api.play('playError');
                api.setMessage('The wainscot plate refuses to budge while brass screws hold it fast.', 'info');
              }
            }
          },
          {
            id: 'drive_cog_pickup',
            onClick: function (state, _sel, api) {
              if (!state.flags.r3_panel_open || state.flags.r3_got_drive_cog) return;
              api.setFlag('r3_got_drive_cog', true);
              api.addItem('drive_cog');
              api.setMessage('You lift out the Medium Drive Cog.', 'success');
            }
          }
        ]
      },

      /* === CLOSE-UP: POCKET WATCH (Analog 4:45 + Back Cover Mirror Rule) === */
      watch_closeup: {
        label: 'Pocket Watch',
        isCloseup: true,
        parentView: 'main',
        renderSvg: function (state) {
          const f = state.flags;
          const lidOpen = Boolean(f.r3_watch_lid_open);
          const flipped = Boolean(f.r3_watch_flipped);
          const backOpen = Boolean(f.r3_watch_back_open);
          const romans = ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
          let dialTicks = '';
          for (let i = 0; i < 12; i++) {
            const ang = (i * 30 * Math.PI) / 180;
            dialTicks += `<text x="${(480 + Math.sin(ang) * 96).toFixed(1)}" y="${(276 - Math.cos(ang) * 96 + 7).toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#241c15">${romans[i]}</text>`;
          }
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Pocket Watch Close-up">
            ${defs()}
            <rect width="960" height="540" fill="#261912"/>
            <ellipse cx="480" cy="276" rx="228" ry="184" fill="#4f1e24" stroke="#8f6422" stroke-width="5"/>
            <!-- Watch Body -->
            <g class="hotspot" data-hotspot="watch_body" aria-label="${flipped ? 'Pocket watch back' : (lidOpen ? 'Pocket watch dial' : 'Closed pocket watch')}">
              <rect x="462" y="90" width="36" height="32" rx="6" fill="url(#r3Brass)" stroke="#5c3b10" stroke-width="3"/>
              <circle cx="480" cy="276" r="154" fill="url(#r3Brass)" stroke="#5c3b10" stroke-width="6"/>
              ${!flipped ? (
                lidOpen ? `
                  <circle cx="480" cy="276" r="134" fill="#fcf4e0" stroke="#7d5318" stroke-width="3"/>
                  ${dialTicks}
                  <!-- Analog 4:45 (zero digital text!) -->
                  <line x1="480" y1="276" x2="480" y2="206" stroke="#1f362b" stroke-width="10" stroke-linecap="round" transform="rotate(142.5 480 276)"/>
                  <line x1="480" y1="276" x2="480" y2="174" stroke="#934529" stroke-width="6" stroke-linecap="round" transform="rotate(270 480 276)"/>
                  <circle cx="480" cy="276" r="10" fill="#b88435" stroke="#241c15" stroke-width="2"/>
                ` : `
                  <circle cx="480" cy="276" r="132" fill="#c9933c" stroke="#7d5318" stroke-width="4"/>
                  <circle cx="480" cy="276" r="96" fill="none" stroke="#f5dc9d" stroke-width="2.5"/>
                  <path d="M448 276 L480 232 L512 276 L480 320 Z" fill="none" stroke="#f5dc9d" stroke-width="3"/>
                `
              ) : (
                backOpen ? `
                  <circle cx="480" cy="276" r="134" fill="#efe2c2" stroke="#7d5318" stroke-width="4"/>
                  <line x1="480" y1="168" x2="480" y2="384" stroke="#8b3f2b" stroke-width="4" stroke-dasharray="10 7"/>
                  <text x="480" y="162" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#3a2717">XII</text>
                  <text x="480" y="402" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#3a2717">VI</text>
                  <path d="M424 276 L456 276 M446 266 L456 276 L446 286" stroke="#2a473a" stroke-width="4" fill="none"/>
                  <path d="M536 276 L504 276 M514 266 L504 276 L514 286" stroke="#2a473a" stroke-width="4" fill="none"/>
                  <text x="480" y="236" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-style="italic" fill="#3a2717">The Observatory wakes</text>
                  <text x="480" y="256" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-style="italic" fill="#3a2717">at the mirror hour.</text>
                ` : `
                  <circle cx="480" cy="276" r="134" fill="#b8883b" stroke="#5c3b10" stroke-width="4"/>
                  <circle cx="480" cy="276" r="108" fill="none" stroke="#5c3b10" stroke-width="2" stroke-dasharray="6 4"/>
                  <circle cx="480" cy="186" r="14" fill="#f0cf7d" stroke="#4f320d" stroke-width="2.5"/>
                  <line x1="470" y1="186" x2="490" y2="186" stroke="#4f320d" stroke-width="3.5"/>
                `
              )}
              <rect class="hit-area" x="322" y="102" width="316" height="332" rx="158"/>
            </g>

            <!-- Flip Watch Control -->
            <g class="hotspot" data-hotspot="watch_flip" aria-label="${flipped ? 'Flip to dial' : 'Flip watch over'}">
              <rect x="700" y="236" width="166" height="58" rx="29" fill="#2c3f34" stroke="#d9a756" stroke-width="3"/>
              <text x="783" y="271" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#f6e3a8">${flipped ? 'View Dial ↻' : 'Flip Over ↻'}</text>
              <rect class="hit-area" x="694" y="230" width="178" height="70" rx="34"/>
            </g>
            <rect width="960" height="540" fill="url(#r3Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'watch_body',
            onClick: function (state, sel, api) {
              const f = state.flags;
              if (!f.r3_watch_flipped) {
                if (!f.r3_watch_lid_open) {
                  api.setFlag('r3_watch_lid_open', true);
                  api.play('playUnlock');
                  api.setMessage('The gold lid springs open. Its stopped hands rest on the Roman dial.', 'success');
                } else {
                  api.play('playClick');
                  api.setMessage('The watch hands sit frozen in place. Notice the edge clasp if you want to turn it over.', 'info');
                }
                return;
              }
              if (!f.r3_watch_back_open) {
                if (sel === 'screwdriver') {
                  api.setFlag('r3_watch_back_open', true);
                  api.play('playScrewTurn');
                  api.addJournal({
                    id: 'j3_watch_mirror', roomId: 3, title: 'Pocket Watch Engraving',
                    text: 'Inside the watch dust cover is a vertical <strong>XII–VI mirror line</strong> reading: <em>“The Observatory wakes at the mirror hour.”</em>'
                  });
                  api.setMessage('The dust cover comes free, revealing an engraved XII–VI mirror inscription!', 'success');
                } else {
                  api.play('playClick');
                  api.setMessage('A small slotted screw fastens the brass dust cover on the back of the watch.', 'info');
                }
              } else {
                api.openInspect({
                  eyebrow: 'Inner Dust Cover',
                  title: 'The Mirror Hour',
                  html: 'A hairline vertical axis runs between <strong>XII</strong> and <strong>VI</strong>. Beneath it, Aurelian engraved: <em>“The Observatory wakes at the mirror hour.”</em>',
                  journal: {
                    id: 'j3_watch_mirror', roomId: 3, title: 'Pocket Watch Engraving',
                    text: 'Inside the watch dust cover is a vertical <strong>XII–VI mirror line</strong> reading: <em>“The Observatory wakes at the mirror hour.”</em>'
                  }
                });
              }
            }
          },
          {
            id: 'watch_flip',
            onClick: function (state, _sel, api) {
              api.setFlag('r3_watch_flipped', !state.flags.r3_watch_flipped);
              api.play('playClick');
            }
          }
        ]
      },

      /* === CLOSE-UP: ENCLOSED CHIME RACK === */
      chime_closeup: {
        label: 'Oak Chime Rack',
        isCloseup: true,
        parentView: 'main',
        renderSvg: function (state) {
          const open = Boolean(state.flags.r3_chime_solved);
          const gotCog = Boolean(state.flags.r3_got_large_cog);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Enclosed Chime Rack Close-up">
            ${defs()}
            <rect width="960" height="540" fill="#231710"/>
            <rect x="130" y="64" width="700" height="390" rx="14" fill="#3b2617" stroke="#c9933c" stroke-width="6"/>
            <!-- 4 identical oak chime boxes (zero visual size giveaway!) -->
            <g class="hotspot" data-hotspot="chime_boxes" aria-label="Test oak chime boxes">
              ${['I', 'II', 'III', 'IV'].map(function (lbl, i) {
                const bx = 186 + i * 156;
                return `<rect x="${bx}" y="106" width="120" height="174" rx="10" fill="#523520" stroke="#d9a756" stroke-width="4"/>
                  <line x1="${bx + 34}" y1="136" x2="${bx + 34}" y2="232" stroke="#1b1008" stroke-width="9"/>
                  <line x1="${bx + 60}" y1="136" x2="${bx + 60}" y2="232" stroke="#1b1008" stroke-width="9"/>
                  <line x1="${bx + 86}" y1="136" x2="${bx + 86}" y2="232" stroke="#1b1008" stroke-width="9"/>
                  <text x="${bx + 60}" y="264" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#ebd08f">${lbl}</text>`;
              }).join('')}
              <rect class="hit-area" x="174" y="96" width="612" height="196" rx="14"/>
              <circle class="hotspot-pulse-ring" cx="480" cy="194" r="96"/>
            </g>
            <!-- Lower Velvet Drawer -->
            <rect x="240" y="324" width="480" height="96" rx="8" fill="${open ? '#5c232a' : '#2e1d12'}" stroke="#c9933c" stroke-width="4"/>
            ${open ? (
              !gotCog ? `
                <g class="hotspot" data-hotspot="large_cog_pickup" aria-label="Large Brass Cog">
                  <g transform="translate(480,372)">${gearShape(38, 12, '#d9a756')}</g>
                  <rect class="hit-area" x="424" y="326" width="112" height="92" rx="46"/>
                  <circle class="hotspot-pulse-ring" cx="480" cy="372" r="46"/>
                </g>
              ` : ''
            ) : `<circle cx="480" cy="372" r="14" fill="url(#r3Brass)" stroke="#3d2708" stroke-width="3"/>`}
            <rect width="960" height="540" fill="url(#r3Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'chime_boxes',
            onClick: function (state, _sel, api) {
              if (state.flags.r3_chime_solved) {
                api.play('playBell', 0);
                api.setMessage('The chime latch is already open.', 'info');
                return;
              }
              api.openEnclosedChimeModal({
                onSuccess: function () {
                  api.setFlag('r3_chime_solved', true);
                  api.addJournal({
                    id: 'j3_chime', roomId: 3, title: 'Chime Drawer Unlatched',
                    text: 'Striking the enclosed oak boxes <strong>IV → III → II → I</strong> matched the Brass Wren melody and unlatched the velvet drawer.'
                  });
                  api.setMessage('The velvet drawer glides open, revealing a Large Brass Cog!', 'success');
                }
              });
            }
          },
          {
            id: 'large_cog_pickup',
            onClick: function (state, _sel, api) {
              if (!state.flags.r3_chime_solved || state.flags.r3_got_large_cog) return;
              api.setFlag('r3_got_large_cog', true);
              api.addItem('large_cog');
              api.setMessage('You lift the Large Brass Cog from the velvet cushion.', 'success');
            }
          }
        ]
      },

      /* === CLOSE-UP: GRANDFATHER REGULATOR (Gear Train + 7:15 Dial + Amber Prism) === */
      regulator_closeup: {
        label: 'Grandfather Regulator',
        isCloseup: true,
        parentView: 'main',
        renderSvg: function (state) {
          const f = state.flags;
          const gearsIn = Boolean(f.r3_gears_installed);
          const clockDone = Boolean(f.r3_clock_solved);
          const gotPrism = Boolean(f.r3_got_prism);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Grandfather Regulator Close-up">
            ${defs()}
            <rect width="960" height="540" fill="#1e150e"/>
            <rect x="260" y="18" width="440" height="504" rx="18" fill="url(#r3Wood)" stroke="#18100a" stroke-width="6"/>
            <!-- Upper Roman Dial -->
            <g class="hotspot" data-hotspot="regulator_dial" aria-label="Regulator dial">
              <circle cx="480" cy="148" r="106" fill="url(#r3Brass)" stroke="#5c3b10" stroke-width="6"/>
              <circle cx="480" cy="148" r="92" fill="#fbf4e4" stroke="#8f6422" stroke-width="2"/>
              ${[12,1,2,3,4,5,6,7,8,9,10,11].map(function (n, i) {
                const a = (i * 30 * Math.PI) / 180;
                return `<text x="${(480 + Math.sin(a) * 72).toFixed(1)}" y="${(148 - Math.cos(a) * 72 + 5).toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#241c15">${n}</text>`;
              }).join('')}
              <line x1="480" y1="148" x2="480" y2="96" stroke="#1f362b" stroke-width="8" stroke-linecap="round" transform="rotate(${clockDone ? 217.5 : 0} 480 148)"/>
              <line x1="480" y1="148" x2="480" y2="78" stroke="#934529" stroke-width="4.5" stroke-linecap="round" transform="rotate(${clockDone ? 90 : 0} 480 148)"/>
              <circle cx="480" cy="148" r="8" fill="#b88435"/>
              <rect class="hit-area" x="366" y="34" width="228" height="228" rx="114"/>
              <circle class="hotspot-pulse-ring" cx="480" cy="148" r="112"/>
            </g>

            <!-- Lower Escapement Bay -->
            <g class="hotspot" data-hotspot="escapement_bay" aria-label="Gear escapement bay">
              <rect x="308" y="280" width="344" height="122" rx="10" fill="#18120c" stroke="#c9933c" stroke-width="4"/>
              ${gearsIn ? `
                <g transform="translate(384,341)"><g class="anim-spin">${gearShape(28, 10, '#d9a756')}</g></g>
                <g transform="translate(460,341)"><g class="anim-spin-rev">${gearShape(24, 8, '#cfa052')}</g></g>
                <g transform="translate(524,341)"><g class="anim-spin">${gearShape(18, 6, '#ebd08f')}</g></g>
                <g transform="translate(580,341)"><g class="anim-spin-rev">${gearShape(22, 8, '#b88435')}</g></g>
              ` : `
                <circle cx="384" cy="341" r="8" fill="#6b5c48"/><circle cx="460" cy="341" r="8" fill="#6b5c48"/>
                <circle cx="536" cy="341" r="8" fill="#6b5c48"/>
                <circle cx="338" cy="341" r="18" fill="none" stroke="#b88435" stroke-width="5" stroke-dasharray="6 4"/>
                <circle cx="604" cy="341" r="18" fill="none" stroke="#b88435" stroke-width="5" stroke-dasharray="6 4"/>
              `}
              <rect class="hit-area" x="304" y="276" width="352" height="130" rx="12"/>
              <circle class="hotspot-pulse-ring" cx="480" cy="341" r="62"/>
            </g>

            <!-- Lower Weight Compartment (reveals Amber Prism after 7:15) -->
            <rect x="366" y="422" width="228" height="84" rx="8" fill="#140f0a" stroke="#7d5318" stroke-width="3"/>
            ${clockDone && !gotPrism ? `
              <g class="hotspot" data-hotspot="prism_pickup" aria-label="Amber Prism">
                <circle cx="480" cy="464" r="42" fill="#f7da74" opacity="0.22" class="anim-glow-pulse"/>
                <polygon points="480,432 510,486 450,486" fill="#f2d57c" stroke="#fff7cf" stroke-width="2.5"/>
                <polygon points="480,432 490,486 470,486" fill="#fff9df" opacity="0.62"/>
                <rect class="hit-area" x="430" y="424" width="100" height="80" rx="12"/>
                <circle class="hotspot-pulse-ring" cx="480" cy="464" r="44"/>
              </g>
            ` : ''}
            <rect width="960" height="540" fill="url(#r3Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'escapement_bay',
            onClick: function (state, _sel, api) {
              if (state.flags.r3_gears_installed) {
                api.play('playGearTurn');
                api.setMessage('All three brass cogs mesh smoothly, driving the regulator dial above.', 'info');
                return;
              }
              api.openGearTrainModal({
                onSuccess: function () {
                  api.setFlag('r3_gears_installed', true);
                  api.setMessage('Every tooth meshes! The pendulum awakens and the upper dial is live.', 'success');
                }
              });
            }
          },
          {
            id: 'regulator_dial',
            onClick: function (state, _sel, api) {
              if (!state.flags.r3_gears_installed) {
                api.play('playError');
                api.setMessage('The hands hang limp—the escapement bay below is missing its connecting gears.', 'info');
                return;
              }
              if (state.flags.r3_clock_solved) {
                api.play('playChime');
                api.setMessage('The regulator ticks calmly past seven-fifteen.', 'info');
                return;
              }
              api.openClockModal({
                onSuccess: function () {
                  api.setFlag('r3_clock_solved', true);
                  api.unlockRoom(4);
                  api.addJournal({
                    id: 'j3_clock_solved', roomId: 3, title: 'Regulator Set to 7:15',
                    text: 'Mirroring the pocket watch (4:45) across XII–VI gave <strong>7:15</strong>. Room 4 unlocked and an Amber Prism dropped into the weight bay.'
                  });
                  api.setMessage('The iron counterweight falls! Room 4 unlocks and an Amber Prism gleams below.', 'success');
                }
              });
            }
          },
          {
            id: 'prism_pickup',
            onClick: function (state, _sel, api) {
              if (!state.flags.r3_clock_solved || state.flags.r3_got_prism) return;
              api.setFlag('r3_got_prism', true);
              api.addItem('amber_prism');
              api.setMessage('You lift the warm Amber Prism from the weight compartment.', 'success');
            }
          }
        ]
      }
    },

    renderSvg: function (state) { return this.views[state.currentView] ? this.views[state.currentView].renderSvg(state) : this.views.main.renderSvg(state); }
  });
})(typeof window !== 'undefined' ? window : globalThis);

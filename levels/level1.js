/* Room 1: The Entry Vestibule (v3 Multi-View, Tactile Contraptions, Zero Spoilers) */
(function (root) {
  'use strict';

  root.GAME_ITEMS = root.GAME_ITEMS || {};
  root.GAME_LEVELS = root.GAME_LEVELS || [];
  root.GAME_HINTS = root.GAME_HINTS || [];

  root.GAME_ITEMS.matchbox = {
    id: 'matchbox',
    name: 'Brass Matchbox',
    description: 'A heavy pocket matchbox engraved with a tiny sun. Wax matches still rattle inside.',
    iconInner:
      '<rect x="9" y="14" width="30" height="20" rx="3" fill="#c9933b" stroke="#6d4815" stroke-width="2"/>' +
      '<rect x="13" y="18" width="22" height="12" rx="1.5" fill="#7c4a26"/>' +
      '<line x1="18" y1="24" x2="29" y2="24" stroke="#f3dcab" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="30" cy="24" r="3" fill="#d95b38"/>',
    backSvg:
      '<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="260" height="120" fill="#23382d"/>' +
      '<rect x="36" y="22" width="188" height="76" rx="6" fill="#d8be90" stroke="#7d5318" stroke-width="3"/>' +
      '<text x="130" y="54" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-style="italic" fill="#3a291a">beneath the rug\'s</text>' +
      '<text x="130" y="75" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-style="italic" fill="#3a291a">west fringe...</text>' +
      '</svg>',
    backHtml: 'Scratched lightly in pencil beneath the inner tray: <em>"beneath the rug\'s west fringe..."</em>',
    onFlip: function (_s, api) {
      api.addJournal({
        id: 'j1_matchbox_back', roomId: 1, title: 'Matchbox Underside', badge: 'Note',
        text: 'Pencil scratch on the bottom of the matchbox tray: <em>"beneath the rug\'s west fringe..."</em>'
      });
    }
  };

  root.GAME_ITEMS.lit_lantern = {
    id: 'lit_lantern',
    name: 'Lit Lantern',
    description: 'A warm flame dances behind closed brass-framed glass panes.',
    iconInner:
      '<path d="M18 11 C18 6, 30 6, 30 11" fill="none" stroke="#8f6422" stroke-width="2.5"/>' +
      '<rect x="15" y="13" width="18" height="23" rx="4" fill="#ffe79e" stroke="#8f6422" stroke-width="2.2"/>' +
      '<rect x="12" y="11" width="24" height="4" rx="2" fill="#b88435"/>' +
      '<rect x="12" y="34" width="24" height="5" rx="2" fill="#b88435"/>' +
      '<path d="M24 18 C28 24, 28 30, 24 31 C20 30, 20 24, 24 18 Z" fill="#f08c2e"/>' +
      '<path d="M24 22 C26 25.5, 26 29, 24 29.5 C22 29, 22 25.5, 24 22 Z" fill="#fff6c7"/>'
  };

  root.GAME_ITEMS.windup_key = {
    id: 'windup_key',
    name: 'Wind-Up Key',
    description: 'A butterfly-winged brass winding key machined for a delicate spring.',
    iconInner:
      '<circle cx="17" cy="18" r="6" fill="none" stroke="#d9a756" stroke-width="3.2"/>' +
      '<circle cx="31" cy="18" r="6" fill="none" stroke="#d9a756" stroke-width="3.2"/>' +
      '<rect x="22" y="18" width="4" height="20" rx="2" fill="#d9a756" stroke="#7d5318" stroke-width="1.2"/>' +
      '<rect x="19" y="34" width="10" height="4" rx="1.5" fill="#b88435"/>'
  };

  root.GAME_ITEMS.vestibule_key = {
    id: 'vestibule_key',
    name: 'Vestibule Key',
    description: 'An ornate oak-leaf brass key recovered from the gilded birdcage.',
    iconInner:
      '<circle cx="16" cy="24" r="7.5" fill="#e1b35f" stroke="#7d5318" stroke-width="2"/>' +
      '<circle cx="16" cy="24" r="3" fill="#23382d"/>' +
      '<rect x="23" y="22" width="17" height="4" rx="1.5" fill="#d9a756" stroke="#7d5318" stroke-width="1.2"/>' +
      '<rect x="31" y="26" width="3.5" height="6" fill="#d9a756"/>' +
      '<rect x="36" y="26" width="3.5" height="4.5" fill="#d9a756"/>'
  };

  root.GAME_HINTS.push(
    {
      id: 'h1_coat', roomId: 1, title: 'Search the Coat Rack',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r1_got_matchbox); },
      tiers: [
        'Inspect Grandfather\'s wool coat hanging on the left.',
        'The coat pocket is buttoned shut—unbutton it first, then look inside.',
        'Click the coat rack once to open the pocket flap, then click again to take the Brass Matchbox. (Try flipping items with ? in your satchel!)'
      ]
    },
    {
      id: 'h1_lantern', roomId: 1, title: 'Prepare the Oil Lantern',
      prereqsMet: function (s) { return Boolean(s.flags.r1_got_matchbox); },
      isSolved: function (s) { return Boolean(s.flags.r1_lantern_lit); },
      tiers: [
        'Step closer to the unlit brass lantern on the wooden side table.',
        'You cannot strike the wick through closed glass—raise the chimney latch first.',
        'Open the lantern close-up, click the chimney to raise it, select the Brass Matchbox and click the wick, then click the lantern to take the Lit Lantern.'
      ]
    },
    {
      id: 'h1_rug_hatch', roomId: 1, title: 'Look Beneath the Floor',
      prereqsMet: function (s) { return Boolean(s.flags.r1_lantern_lit); },
      isSolved: function (s) { return Boolean(s.flags.r1_hatch_open); },
      tiers: [
        'Use the bottom camera arrow to look down at the Persian runner rug.',
        'Peel back the west corner of the rug, then unfasten both sliding deadbolts on the brass hatch.',
        'Look Down → click the rug edge → slide both brass bolts open → click the hatch to peer inside the dark cavity.'
      ]
    },
    {
      id: 'h1_cavity', roomId: 1, title: 'Search the Floor Cavity',
      prereqsMet: function (s) { return Boolean(s.flags.r1_hatch_open); },
      isSolved: function (s) { return Boolean(s.flags.r1_got_windup_key); },
      tiers: [
        'It is too dark beneath the floorboards without a steady flame.',
        'Use the Lit Lantern inside the cavity, then sweep the pool of light across the brickwork.',
        'Select Lit Lantern and click the cavity. Move your cursor/finger to spotlight the Wind-Up Key, then click the key to take it.'
      ]
    },
    {
      id: 'h1_wren', roomId: 1, title: 'Wake the Brass Wren',
      prereqsMet: function (s) { return Boolean(s.flags.r1_got_windup_key); },
      isSolved: function (s) { return Boolean(s.flags.r1_got_vestibule_key); },
      tiers: [
        'Step up to the gilded birdcage hanging above the hall.',
        'Insert the Wind-Up Key and turn it repeatedly until the spring reaches full tension.',
        'In the Birdcage close-up, use Wind-Up Key on the wren, click the key 3 times to wind her, then click the dropped Vestibule Key on the tray.'
      ]
    },
    {
      id: 'h1_door', roomId: 1, title: 'Unlock the Archway Door',
      prereqsMet: function (s) { return Boolean(s.flags.r1_got_vestibule_key); },
      isSolved: function (s) { return s.unlockedRooms.indexOf(2) !== -1; },
      tiers: [
        'Use your newly acquired brass key on the arched oak door.',
        'Select Vestibule Key in your satchel and click the door lock.',
        'Click the unlocked door once more to enter Room 2: The Potting Gallery.'
      ]
    }
  );

  function defsBlock() {
    return `<defs>
      <linearGradient id="r1Wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#375445"/><stop offset="58%" stop-color="#294034"/><stop offset="100%" stop-color="#192820"/></linearGradient>
      <linearGradient id="r1Wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#875a35"/><stop offset="55%" stop-color="#694325"/><stop offset="100%" stop-color="#452a16"/></linearGradient>
      <linearGradient id="r1Brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f2d694"/><stop offset="50%" stop-color="#c9933c"/><stop offset="100%" stop-color="#7d5318"/></linearGradient>
      <linearGradient id="r1Sunbeam" x1="0.25" y1="0" x2="0.62" y2="1"><stop offset="0%" stop-color="#fff4c9" stop-opacity="0.34"/><stop offset="100%" stop-color="#ffeab0" stop-opacity="0"/></linearGradient>
      <radialGradient id="r1Glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff0b0" stop-opacity="0.95"/><stop offset="45%" stop-color="#eba03b" stop-opacity="0.44"/><stop offset="100%" stop-color="#d98229" stop-opacity="0"/></radialGradient>
      <radialGradient id="r1Vig" cx="50%" cy="46%" r="72%"><stop offset="54%" stop-color="#0b140f" stop-opacity="0"/><stop offset="100%" stop-color="#0b140f" stop-opacity="0.52"/></radialGradient>
      <pattern id="r1Tile" width="60" height="36" patternUnits="userSpaceOnUse"><rect width="30" height="18" fill="#ede0c6"/><rect x="30" width="30" height="18" fill="#536358"/><rect y="18" width="30" height="18" fill="#536358"/><rect x="30" y="18" width="30" height="18" fill="#ede0c6"/></pattern>
    </defs>`;
  }

  root.GAME_LEVELS.push({
    id: 1,
    title: 'The Entry Vestibule',
    mood: 'Quiet ticking behind sealed oak',
    mapNote: 'Skylight rafters, floor hatch & gilded birdcage',
    defaultView: 'main',
    enterMessage: 'Cool morning light spills from above. Search high, low, and up close.',

    views: {
      /* === VIEW 1: MAIN HALL === */
      main: {
        label: 'Main Hall',
        exits: { up: 'skylight', down: 'rug_floor' },
        renderSvg: function (state) {
          const f = state.flags;
          const doorOpen = state.unlockedRooms.indexOf(2) !== -1;
          const pocketOpen = Boolean(f.r1_pocket_open);
          const gotMatches = Boolean(f.r1_got_matchbox);
          const lanternTaken = Boolean(f.r1_lantern_taken);
          const wrenSung = Boolean(f.r1_wren_sung);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Entry Vestibule Main Hall">
            ${defsBlock()}
            <rect width="960" height="410" fill="url(#r1Wall)"/>
            <g stroke="#446352" stroke-width="18" opacity="0.1"><line x1="70" y1="0" x2="70" y2="285"/><line x1="190" y1="0" x2="190" y2="285"/><line x1="310" y1="0" x2="310" y2="285"/><line x1="650" y1="0" x2="650" y2="285"/><line x1="790" y1="0" x2="790" y2="285"/></g>
            <!-- Subtle perspective corner lines -->
            <line x1="48" y1="0" x2="112" y2="410" stroke="#16241d" stroke-width="2" opacity="0.45"/>
            <line x1="912" y1="0" x2="848" y2="410" stroke="#16241d" stroke-width="2" opacity="0.45"/>

            <rect y="286" width="960" height="124" fill="url(#r1Wood)"/>
            <rect y="278" width="960" height="10" fill="#a87547"/>
            <g stroke="#3d2412" stroke-width="2" opacity="0.58">
              <rect x="28" y="304" width="120" height="90" fill="rgba(0,0,0,0.08)"/>
              <rect x="176" y="304" width="136" height="90" fill="rgba(0,0,0,0.08)"/>
              <rect x="352" y="304" width="144" height="90" fill="rgba(0,0,0,0.08)"/>
              <rect x="530" y="304" width="134" height="90" fill="rgba(0,0,0,0.08)"/>
            </g>

            <!-- Volumetric light cone from overhead skylight -->
            <polygon points="348,0 612,0 740,470 220,470" fill="url(#r1Sunbeam)" pointer-events="none"/>
            <g pointer-events="none" fill="#fff2be">
              <g transform="translate(390,145)"><g class="anim-mote"><circle r="2.2"/></g></g>
              <g transform="translate(490,190)"><g class="anim-mote-alt" style="animation-delay:1.2s"><circle r="2.6"/></g></g>
              <g transform="translate(555,260)"><g class="anim-mote" style="animation-delay:2.1s"><circle r="2"/></g></g>
              <g transform="translate(430,310)"><g class="anim-mote-alt" style="animation-delay:0.8s"><circle r="2.3"/></g></g>
            </g>

            <!-- Checkered floor & runner edge -->
            <rect y="410" width="960" height="130" fill="url(#r1Tile)"/>
            <rect y="410" width="960" height="18" fill="#0d130f" opacity="0.32"/>
            <line x1="0" y1="410" x2="960" y2="410" stroke="#2c1d12" stroke-width="5"/>
            <polygon points="240,510 770,510 738,434 276,434" fill="#8f432f" stroke="#d9a756" stroke-width="3" pointer-events="none"/>
            <polygon points="266,500 744,500 722,442 292,442" fill="none" stroke="#f0d59c" stroke-width="1.5" stroke-dasharray="6 4" pointer-events="none"/>

            <!-- Grounded shadows -->
            <g fill="rgba(10,14,12,0.32)" pointer-events="none">
              <ellipse cx="96" cy="422" rx="54" ry="12"/><ellipse cx="480" cy="418" rx="54" ry="10"/><ellipse cx="220" cy="419" rx="34" ry="8"/>
            </g>

            <!-- Coat Rack (Hotspot — NO glow, NO spoiler label!) -->
            <g class="hotspot" data-hotspot="coat_rack" aria-label="Wool coat rack">
              <rect x="88" y="138" width="16" height="278" rx="5" fill="#633e22" stroke="#2d1a0d" stroke-width="2"/>
              <ellipse cx="96" cy="416" rx="44" ry="12" fill="#462b16" stroke="#2a190c" stroke-width="2"/>
              <path d="M96 152 L58 134 M96 152 L136 134" stroke="url(#r1Brass)" stroke-width="5" stroke-linecap="round"/>
              <path d="M128 140 Q138 198 126 246 Q118 252 116 242 Q122 196 120 144 Z" fill="#ad4f34" stroke="#682c1b" stroke-width="2"/>
              <path d="M58 140 Q44 212 48 300 Q72 308 86 296 Q84 218 72 148 Z" fill="#3a5948" stroke="#1b2d23" stroke-width="2"/>
              <!-- Coat pocket flap -->
              <rect x="56" y="218" width="22" height="18" rx="3" fill="#2c4537" stroke="#1b2d23" stroke-width="1.5"/>
              ${pocketOpen ? `
                <polygon points="56,218 78,218 72,208 62,208" fill="#466855" stroke="#1b2d23" stroke-width="1.2"/>
                ${!gotMatches ? `<rect x="59" y="214" width="16" height="12" rx="2" fill="#d9a756" stroke="#6f4812" stroke-width="1.5"/>` : ''}
              ` : `
                <polygon points="56,218 78,218 67,228" fill="#446653" stroke="#1b2d23" stroke-width="1.2"/>
                <circle cx="67" cy="224" r="2.2" fill="#d9a756"/>
              `}
              <rect class="hit-area" x="36" y="122" width="112" height="304" rx="10"/>
              <circle class="hotspot-pulse-ring" cx="84" cy="224" r="36"/>
            </g>

            <!-- Framed Welcome Note -->
            <g class="hotspot" data-hotspot="framed_note" aria-label="Framed parchment">
              <rect x="200" y="126" width="136" height="122" rx="8" fill="rgba(10,14,12,0.35)"/>
              <rect x="194" y="120" width="136" height="122" rx="8" fill="url(#r1Brass)" stroke="#4d3411" stroke-width="4"/>
              <rect x="206" y="132" width="112" height="98" rx="3" fill="#f9f1e0" stroke="#c8b289" stroke-width="1.5"/>
              <line x1="224" y1="158" x2="300" y2="158" stroke="#7d6245" stroke-width="2"/>
              <line x1="220" y1="176" x2="304" y2="176" stroke="#b9a078" stroke-width="1.6"/>
              <line x1="224" y1="192" x2="296" y2="192" stroke="#b9a078" stroke-width="1.6"/>
              <line x1="230" y1="208" x2="288" y2="208" stroke="#b9a078" stroke-width="1.6"/>
              <rect class="hit-area" x="186" y="112" width="152" height="138" rx="10"/>
              <circle class="hotspot-pulse-ring" cx="262" cy="181" r="46"/>
            </g>

            <!-- Side Table & Lantern (zooms to close-up) -->
            <g class="hotspot" data-hotspot="lantern" aria-label="Side table">
              <rect x="424" y="316" width="112" height="14" rx="3" fill="#916138" stroke="#3c2310" stroke-width="2"/>
              <rect x="438" y="330" width="12" height="84" fill="#684122"/>
              <rect x="510" y="330" width="12" height="84" fill="#684122"/>
              ${!lanternTaken ? `
                <g transform="translate(458, 250)">
                  <path d="M12 12 C12 0, 32 0, 32 12" fill="none" stroke="url(#r1Brass)" stroke-width="3.5"/>
                  <rect x="6" y="16" width="32" height="42" rx="6" fill="#a8bdb8" opacity="0.62" stroke="#8f6422" stroke-width="3"/>
                  <rect x="2" y="12" width="40" height="8" rx="3" fill="url(#r1Brass)" stroke="#6f4812" stroke-width="1.5"/>
                  <rect x="2" y="56" width="40" height="10" rx="3" fill="url(#r1Brass)" stroke="#6f4812" stroke-width="1.5"/>
                  <rect x="19" y="42" width="6" height="12" fill="#4f4134"/>
                </g>
              ` : ''}
              <rect class="hit-area" x="418" y="236" width="124" height="184" rx="10"/>
              ${!lanternTaken ? '<circle class="hotspot-pulse-ring" cx="480" cy="285" r="38"/>' : ''}
            </g>

            <!-- Gilded Birdcage (zooms to close-up) -->
            <g class="hotspot" data-hotspot="brass_birdcage" aria-label="Gilded birdcage">
              <line x1="636" y1="0" x2="636" y2="96" stroke="#c99742" stroke-width="4" stroke-dasharray="6 4"/>
              <path d="M580 206 Q636 222 692 206 L688 222 Q636 236 584 222 Z" fill="url(#r1Brass)" stroke="#6d4815" stroke-width="2"/>
              <path d="M586 206 L586 146 Q586 102 636 102 Q686 102 686 146 L686 206" fill="rgba(255,244,210,0.08)" stroke="#d9a756" stroke-width="4"/>
              <g stroke="#d9a756" stroke-width="2" opacity="0.8"><line x1="604" y1="112" x2="604" y2="210"/><line x1="620" y1="104" x2="620" y2="212"/><line x1="636" y1="102" x2="636" y2="214"/><line x1="652" y1="104" x2="652" y2="212"/><line x1="668" y1="112" x2="668" y2="210"/></g>
              <g transform="translate(618, 152)">
                <g ${wrenSung ? 'class="anim-bob"' : ''}>
                  <ellipse cx="18" cy="22" rx="14" ry="11" fill="url(#r1Brass)" stroke="#6d4815" stroke-width="1.8"/>
                  <circle cx="29" cy="14" r="8.5" fill="#ebd08f" stroke="#6d4815" stroke-width="1.8"/>
                  <polygon points="37,13 46,16 37,18" fill="#c97d32"/>
                  <circle cx="31" cy="12.5" r="2" fill="#1e221f"/>
                  <polygon points="4,22 -6,12 10,16" fill="#c9933b" stroke="#6d4815" stroke-width="1.5"/>
                </g>
              </g>
              <rect class="hit-area" x="576" y="92" width="120" height="148" rx="14"/>
              <circle class="hotspot-pulse-ring" cx="636" cy="162" r="56"/>
            </g>

            <!-- Arched Conservatory Door -->
            <g class="hotspot" data-hotspot="vestibule_door" aria-label="Arched oak door">
              <path d="M744 414 L744 166 Q830 98 916 166 L916 414 Z" fill="#8f6422" stroke="#452d0e" stroke-width="4"/>
              ${doorOpen ? `
                <path d="M758 414 L758 176 Q830 116 902 176 L902 414 Z" fill="#cde3cf"/>
                <circle cx="830" cy="242" r="58" fill="url(#r1Glow)" opacity="0.6" class="anim-glow-pulse"/>
                <path d="M758 414 L816 414 L816 196 L758 220 Z" fill="#5b381e" opacity="0.28"/>
                <path d="M800 326 Q830 280 860 326" fill="none" stroke="#4d7a5e" stroke-width="7"/>
              ` : `
                <path d="M758 414 L758 176 Q830 116 902 176 L902 414 Z" fill="#5b381e" stroke="#361f0f" stroke-width="3"/>
                <rect x="776" y="198" width="108" height="90" rx="4" fill="rgba(0,0,0,0.08)" stroke="#8b5c34" stroke-width="3"/>
                <rect x="776" y="304" width="108" height="86" rx="4" fill="rgba(0,0,0,0.08)" stroke="#8b5c34" stroke-width="3"/>
                <circle cx="830" cy="242" r="24" fill="#9bc2b8" opacity="0.72" stroke="url(#r1Brass)" stroke-width="4"/>
                <circle cx="776" cy="296" r="10" fill="url(#r1Brass)" stroke="#5b3a12" stroke-width="2"/>
                <rect x="774" y="310" width="4" height="10" rx="1" fill="#1f160d"/>
              `}
              <rect class="hit-area" x="740" y="114" width="180" height="302" rx="12"/>
              <circle class="hotspot-pulse-ring" cx="830" cy="290" r="56"/>
            </g>

            <!-- Potted Fern framing -->
            <g pointer-events="none">
              <path d="M190 416 L202 374 L238 374 L250 416 Z" fill="#b85d3b" stroke="#6f321c" stroke-width="2"/>
              <ellipse cx="220" cy="374" rx="20" ry="5" fill="#463122"/>
              <path d="M220 372 Q192 330 176 316 M220 372 Q218 318 220 290 M220 372 Q248 326 266 314" fill="none" stroke="#467557" stroke-width="7" stroke-linecap="round"/>
            </g>
            <!-- Foreground arch vignette -->
            <rect width="960" height="540" fill="url(#r1Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'coat_rack',
            onClick: function (state, _sel, api) {
              if (!state.flags.r1_pocket_open) {
                api.setFlag('r1_pocket_open', true);
                api.play('playPaper');
                api.setMessage('You unbutton the wool coat\'s brass-studded pocket flap.', 'info');
                return;
              }
              if (!state.flags.r1_got_matchbox) {
                api.setFlag('r1_got_matchbox', true);
                api.addItem('matchbox');
                api.setMessage('You slip a heavy Brass Matchbox from the coat pocket.', 'success');
                return;
              }
              api.play('playClick');
              api.setMessage('Only wool lining and a loose brass button remain.', 'info');
            }
          },
          {
            id: 'framed_note',
            onClick: function (_s, _sel, api) {
              api.setFlag('r1_note_read', true);
              api.openInspect({
                eyebrow: 'Framed Parchment', title: "Aurelian's Greeting",
                html: '"The conservatory answers those who look past a single wall.<br><br>Cast your gaze upward into the timbered glass, kneel beside the runner\'s fringe, and listen closely when brass begins to sing."',
                journal: {
                  id: 'j1_welcome', roomId: 1, title: "Aurelian's Greeting",
                  text: '"Look past a single wall. Cast your gaze upward into the timbered glass, kneel beside the runner\'s fringe, and listen closely when brass begins to sing."'
                }
              });
            }
          },
          {
            id: 'lantern',
            onClick: function (state, _sel, api) {
              if (state.flags.r1_lantern_taken) { api.play('playClick'); api.setMessage('Only a warm ring of oil remains on the tabletop.', 'info'); return; }
              api.goToView('lantern_closeup', 'in');
            }
          },
          {
            id: 'brass_birdcage',
            onClick: function (_s, _sel, api) { api.goToView('birdcage_closeup', 'in'); }
          },
          {
            id: 'vestibule_door',
            onClick: function (state, sel, api) {
              if (state.unlockedRooms.indexOf(2) !== -1) { api.goToRoom(2); return; }
              if (sel === 'vestibule_key') {
                api.removeItem('vestibule_key');
                api.unlockRoom(2);
                api.play('playDoorCreak');
                api.play('playUnlock');
                api.setMessage('The oak-leaf key turns with a deep resonant clunk.', 'success');
                return;
              }
              api.play('playError');
              api.setMessage('The heavy oak door stays bolted shut.', 'error');
            }
          }
        ]
      },

      /* === VIEW 2: LOOK UP — LEADED SKYLIGHT === */
      skylight: {
        label: 'Leaded Skylight',
        exits: { down: 'main' },
        renderSvg: function () {
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Vaulted Skylight Ceiling">
            ${defsBlock()}
            <rect width="960" height="540" fill="#23372d"/>
            <!-- Vaulted sky dome -->
            <ellipse cx="480" cy="260" rx="340" ry="200" fill="#9bc7cd"/>
            <g transform="translate(450, 210)" opacity="0.6"><g class="anim-cloud"><ellipse cx="0" cy="0" rx="85" ry="28" fill="#faf4e6"/><ellipse cx="64" cy="-10" rx="52" ry="20" fill="#faf4e6"/></g></g>
            <!-- Timber rafters & brass ribs -->
            <g stroke="#4f331c" stroke-width="26"><line x1="0" y1="60" x2="960" y2="460"/><line x1="960" y1="60" x2="0" y2="460"/></g>
            <ellipse cx="480" cy="260" rx="340" ry="200" fill="none" stroke="url(#r1Brass)" stroke-width="14"/>
            <ellipse cx="480" cy="260" rx="180" ry="105" fill="none" stroke="#c9933c" stroke-width="8"/>
            <line x1="480" y1="60" x2="480" y2="460" stroke="#c9933c" stroke-width="8"/>
            <line x1="140" y1="260" x2="820" y2="260" stroke="#c9933c" stroke-width="8"/>

            <!-- Subtle Brass Roman Numeral III in central sunbeam pane (Hotspot) -->
            <g class="hotspot" data-hotspot="skylight_numeral" aria-label="Leaded glass pane">
              <circle cx="480" cy="260" r="68" fill="#f7eed3" opacity="0.72" stroke="url(#r1Brass)" stroke-width="5"/>
              <text x="480" y="274" text-anchor="middle" font-family="Georgia,serif" font-size="46" font-weight="700" fill="#6f4812" letter-spacing="3">III</text>
              <rect class="hit-area" x="405" y="185" width="150" height="150" rx="75"/>
              <circle class="hotspot-pulse-ring" cx="480" cy="260" r="74"/>
            </g>

            <!-- Unlabeled carved 3-leaf botanical relief on upper timber arch -->
            <g class="hotspot" data-hotspot="leaf_relief" aria-label="Carved timber relief">
              <rect x="396" y="42" width="168" height="70" rx="16" fill="#4f321c" stroke="url(#r1Brass)" stroke-width="3"/>
              <g transform="translate(480, 77)">
                <path d="M-28 12 C-28 -10, -10 -18, 8 -18 C8 2, -8 12, -28 12 Z" fill="#82bd8f" stroke="#2f5b3c" stroke-width="2"/>
                <path d="M28 12 C28 -10, 10 -18, -8 -18 C-8 2, 8 12, 28 12 Z" fill="#6ba678" stroke="#2f5b3c" stroke-width="2"/>
                <path d="M-12 16 C-12 -8, 0 -24, 0 -24 C0 -24, 12 -8, 12 16 Z" fill="#9bd1a6" stroke="#2f5b3c" stroke-width="2"/>
              </g>
              <rect class="hit-area" x="390" y="38" width="180" height="80" rx="16"/>
              <circle class="hotspot-pulse-ring" cx="480" cy="77" r="46"/>
            </g>
            <rect width="960" height="540" fill="url(#r1Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'skylight_numeral',
            onClick: function (_s, _sel, api) {
              api.setFlag('r1_skylight_seen', true);
              api.openInspect({
                eyebrow: 'Overhead Skylight', title: 'Center Leaded Pane',
                html: 'Set in antique brass directly across the skylight center is a single Roman numeral: <strong>III</strong>.',
                journal: { id: 'j1_skylight_num', roomId: 1, title: 'Skylight Pane', text: 'The central brass pane of the Entry Vestibule skylight bears the Roman numeral <strong>III</strong>.' }
              });
            }
          },
          {
            id: 'leaf_relief',
            onClick: function (_s, _sel, api) {
              api.setFlag('r1_leaf_seen', true);
              api.openInspect({
                eyebrow: 'Timber Arch', title: 'Carved Sprig',
                html: 'Three young emerald leaves sprout upward from the south timber beam—first shoots of a waking year.',
                journal: { id: 'j1_leaf_motif', roomId: 1, title: 'Vestibule Timber Carving', text: 'Above the Entry Vestibule skylight, three young green <strong>leaves</strong> are carved into the beam.' }
              });
            }
          }
        ]
      },

      /* === VIEW 3: LOOK DOWN — RUG & FLOOR HATCH === */
      rug_floor: {
        label: 'Floor & Runner',
        exits: { up: 'main' },
        renderSvg: function (state) {
          const f = state.flags;
          const peeled = Boolean(f.r1_rug_peeled);
          const b1 = Boolean(f.r1_bolt1);
          const b2 = Boolean(f.r1_bolt2);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Floor Tiles and Persian Runner">
            ${defsBlock()}
            <rect width="960" height="540" fill="url(#r1Tile)"/>
            <rect width="960" height="540" fill="#18120c" opacity="0.22"/>
            <!-- Hatch under rug west corner -->
            ${peeled ? `
              <rect x="268" y="156" width="320" height="236" rx="10" fill="#3a2819" stroke="url(#r1Brass)" stroke-width="6"/>
              <rect x="284" y="172" width="288" height="204" rx="6" fill="#4f3622" stroke="#24150a" stroke-width="3"/>
              <!-- Two Sliding Deadbolts -->
              <g class="hotspot" data-hotspot="hatch_bolt_1" aria-label="Upper sliding bolt">
                <rect x="284" y="212" width="94" height="24" rx="6" fill="#2e2015"/>
                <rect x="${b1 ? 248 : 300}" y="206" width="84" height="36" rx="6" fill="url(#r1Brass)" stroke="#5b3a12" stroke-width="2.5"/>
                <circle cx="${b1 ? 268 : 362}" cy="224" r="7" fill="#fff2be"/>
                <rect class="hit-area" x="236" y="196" width="160" height="56" rx="8"/>
              </g>
              <g class="hotspot" data-hotspot="hatch_bolt_2" aria-label="Lower sliding bolt">
                <rect x="284" y="310" width="94" height="24" rx="6" fill="#2e2015"/>
                <rect x="${b2 ? 248 : 300}" y="304" width="84" height="36" rx="6" fill="url(#r1Brass)" stroke="#5b3a12" stroke-width="2.5"/>
                <circle cx="${b2 ? 268 : 362}" cy="322" r="7" fill="#fff2be"/>
                <rect class="hit-area" x="236" y="294" width="160" height="56" rx="8"/>
              </g>
              <!-- Hatch handle -->
              <g class="hotspot" data-hotspot="floor_hatch" aria-label="Brass floor hatch">
                <circle cx="480" cy="274" r="24" fill="none" stroke="url(#r1Brass)" stroke-width="7"/>
                <circle cx="480" cy="274" r="8" fill="#5b3a12"/>
                <rect class="hit-area" x="400" y="186" width="164" height="176" rx="12"/>
                <circle class="hotspot-pulse-ring" cx="480" cy="274" r="46"/>
              </g>
              <!-- Folded rug corner -->
              <polygon points="588,120 960,120 960,440 588,440" fill="#8f432f" stroke="#d9a756" stroke-width="4"/>
              <polygon points="588,120 656,120 588,240" fill="#6d2d1d" stroke="#d9a756" stroke-width="2"/>
            ` : `
              <g class="hotspot" data-hotspot="rug_corner" aria-label="Curled west edge of rug">
                <rect x="220" y="120" width="740" height="320" rx="6" fill="#8f432f" stroke="#d9a756" stroke-width="5"/>
                <rect x="252" y="148" width="676" height="264" fill="none" stroke="#f0d59c" stroke-width="2.5" stroke-dasharray="10 7"/>
                <polygon points="220,120 296,120 220,196" fill="#5c281b" stroke="#d9a756" stroke-width="2"/>
                <rect class="hit-area" x="206" y="106" width="190" height="240" rx="12"/>
                <circle class="hotspot-pulse-ring" cx="268" cy="176" r="44"/>
              </g>
            `}
            <rect width="960" height="540" fill="url(#r1Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'rug_corner',
            onClick: function (_s, _sel, api) {
              api.setFlag('r1_rug_peeled', true);
              api.play('playPaper');
              api.setMessage('You fold back the heavy runner. A bolted brass hatch sits flush in the tile.', 'success');
            }
          },
          {
            id: 'hatch_bolt_1',
            onClick: function (state, _sel, api) {
              const next = !state.flags.r1_bolt1;
              api.setFlag('r1_bolt1', next);
              api.play('playGearTurn');
              api.setMessage(next ? 'The upper deadbolt slides open.' : 'You slide the upper bolt shut.', 'info');
            }
          },
          {
            id: 'hatch_bolt_2',
            onClick: function (state, _sel, api) {
              const next = !state.flags.r1_bolt2;
              api.setFlag('r1_bolt2', next);
              api.play('playGearTurn');
              api.setMessage(next ? 'The lower deadbolt slides open.' : 'You slide the lower bolt shut.', 'info');
            }
          },
          {
            id: 'floor_hatch',
            onClick: function (state, _sel, api) {
              if (!state.flags.r1_bolt1 || !state.flags.r1_bolt2) {
                api.play('playError');
                api.setMessage('The hatch won\'t budge—both brass deadbolts still catch.', 'error');
                return;
              }
              api.setFlag('r1_hatch_open', true);
              api.play('playDoorCreak');
              api.goToView('cavity_closeup', 'in');
            }
          }
        ]
      },

      /* === CLOSE-UP 1: OIL LANTERN === */
      lantern_closeup: {
        label: 'Brass Oil Lantern',
        isCloseup: true,
        parentView: 'main',
        renderSvg: function (state) {
          const chOpen = Boolean(state.flags.r1_chimney_open);
          const lit = Boolean(state.flags.r1_lantern_lit);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Oil Lantern Close-up">
            ${defsBlock()}
            <rect width="960" height="540" fill="#203028"/>
            <rect y="396" width="960" height="144" fill="#684122"/>
            ${lit ? `<circle cx="480" cy="260" r="220" fill="url(#r1Glow)" class="anim-glow-pulse" pointer-events="none"/>` : ''}
            <g class="hotspot" data-hotspot="lantern_chimney" aria-label="Glass chimney latch">
              <path d="M402 104 C402 36, 558 36, 558 104" fill="none" stroke="url(#r1Brass)" stroke-width="14"/>
              <g transform="translate(0, ${chOpen ? -74 : 0})">
                <rect x="380" y="138" width="200" height="186" rx="22" fill="${lit ? 'rgba(255,232,160,0.4)' : 'rgba(180,206,200,0.34)'}" stroke="url(#r1Brass)" stroke-width="10"/>
                <rect x="358" y="114" width="244" height="32" rx="10" fill="url(#r1Brass)" stroke="#5b3a12" stroke-width="4"/>
              </g>
              <rect class="hit-area" x="350" y="42" width="260" height="218" rx="18"/>
            </g>
            <!-- Lantern Base & Wick -->
            <rect x="352" y="324" width="256" height="84" rx="18" fill="url(#r1Brass)" stroke="#5b3a12" stroke-width="5"/>
            <g class="hotspot" data-hotspot="lantern_wick" aria-label="Oil wick">
              <rect x="462" y="274" width="36" height="52" rx="6" fill="#3a2f27"/>
              ${lit ? `<path class="anim-flame" d="M480 188 C514 238, 514 276, 480 284 C446 276, 446 238, 480 188 Z" fill="#f08a24"/><path class="anim-flame" d="M480 218 C496 248, 496 272, 480 278 C464 272, 464 248, 480 218 Z" fill="#fff6c7"/>` : ''}
              <rect class="hit-area" x="424" y="220" width="112" height="110" rx="16"/>
            </g>
            <rect width="960" height="540" fill="url(#r1Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'lantern_chimney',
            onClick: function (state, _sel, api) {
              if (state.flags.r1_lantern_lit) {
                api.setFlag('r1_lantern_taken', true);
                api.addItem('lit_lantern');
                api.setMessage('You lower the glass dome and take the Lit Lantern.', 'success');
                api.stepBack();
                return;
              }
              const next = !state.flags.r1_chimney_open;
              api.setFlag('r1_chimney_open', next);
              api.play('playGearTurn');
              api.setMessage(next ? 'The brass catch lifts and the glass chimney rises clear of the wick.' : 'You lower the glass chimney.', 'info');
            }
          },
          {
            id: 'lantern_wick',
            onClick: function (state, sel, api) {
              if (state.flags.r1_lantern_lit) {
                api.setFlag('r1_lantern_taken', true);
                api.addItem('lit_lantern');
                api.setMessage('You lift the Lit Lantern from the table.', 'success');
                api.stepBack();
                return;
              }
              if (!state.flags.r1_chimney_open) {
                api.play('playError');
                api.setMessage('The glass chimney blocks access to the wick.', 'error');
                return;
              }
              if (sel === 'matchbox') {
                api.removeItem('matchbox');
                api.setFlag('r1_lantern_lit', true);
                api.setFlag('r1_chimney_open', false);
                api.play('playMatchStrike');
                api.setMessage('The wax match catches! Warm candlelight fills the lantern—click it to take.', 'success');
                return;
              }
              api.play('playClick');
              api.setMessage('The dry cotton wick smells faintly of cedar oil.', 'info');
            }
          }
        ]
      },

      /* === CLOSE-UP 2: DARK FLOOR CAVITY (Live SVG <mask> Candlelight Spotlight!) === */
      cavity_closeup: {
        label: 'Subfloor Cavity',
        isCloseup: true,
        parentView: 'rug_floor',
        renderSvg: function (state) {
          const lit = Boolean(state.flags.r1_cavity_lit);
          const gotKey = Boolean(state.flags.r1_got_windup_key);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Dark Cavity Beneath Floor">
            ${defsBlock()}
            <defs>
              <radialGradient id="spotGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#000000"/>
                <stop offset="72%" stop-color="#000000"/>
                <stop offset="100%" stop-color="#ffffff"/>
              </radialGradient>
              <mask id="lanternMask">
                <rect width="960" height="540" fill="white"/>
                <circle id="lantern-mask-spot" cx="480" cy="270" r="158" fill="url(#spotGrad)"/>
              </mask>
            </defs>
            <!-- Cavity Brick Interior -->
            <rect width="960" height="540" fill="#463325"/>
            <g stroke="#291c12" stroke-width="3" opacity="0.65">
              <line x1="0" y1="110" x2="960" y2="110"/><line x1="0" y1="220" x2="960" y2="220"/><line x1="0" y1="330" x2="960" y2="330"/><line x1="0" y1="440" x2="960" y2="440"/>
              <line x1="220" y1="0" x2="220" y2="110"/><line x1="560" y1="110" x2="560" y2="220"/><line x1="340" y1="220" x2="340" y2="330"/><line x1="680" y1="330" x2="680" y2="440"/>
            </g>
            <!-- Scratched Stone Tablet -->
            <g class="hotspot" data-hotspot="cavity_tablet" aria-label="Scratched slate tablet">
              <rect x="200" y="184" width="210" height="148" rx="8" fill="#5e5a50" stroke="#302d26" stroke-width="4"/>
              <text x="305" y="238" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-style="italic" fill="#dcd3bc">Look where eyes</text>
              <text x="305" y="262" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-style="italic" fill="#dcd3bc">rarely wander:</text>
              <text x="305" y="294" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#e8cfa0">rafters · glass · frieze · dome</text>
              <rect class="hit-area" x="192" y="176" width="226" height="164" rx="10"/>
            </g>
            <!-- Hidden Brass Wind-Up Key -->
            ${!gotKey ? `
              <g class="hotspot" data-hotspot="cavity_key" aria-label="Glinting brass object">
                <g transform="translate(620, 268) rotate(-28)">
                  <circle cx="0" cy="0" r="22" fill="none" stroke="url(#r1Brass)" stroke-width="11"/>
                  <circle cx="48" cy="0" r="22" fill="none" stroke="url(#r1Brass)" stroke-width="11"/>
                  <rect x="16" y="18" width="16" height="72" rx="6" fill="url(#r1Brass)" stroke="#5c3b10" stroke-width="3"/>
                  <rect x="6" y="76" width="36" height="14" rx="4" fill="#b88435"/>
                </g>
                <rect class="hit-area" x="580" y="230" width="150" height="140" rx="14"/>
              </g>
            ` : ''}
            ${lit ? `
              <!-- Live Candlelight Mask Overlay -->
              <rect width="960" height="540" fill="#060908" opacity="0.91" mask="url(#lanternMask)" pointer-events="none"/>
            ` : `
              <!-- Pitch dark clickable target to set lantern down -->
              <g class="hotspot" data-hotspot="cavity_darkness" aria-label="Pitch-black recess">
                <rect width="960" height="540" fill="#060a08" opacity="0.96"/>
                <circle cx="645" cy="290" r="3" fill="#ebd08f" opacity="0.35"/>
                <rect class="hit-area" x="0" y="0" width="960" height="540"/>
              </g>
            `}
          </svg>`;
        },
        mountInteractive: function (svgEl, state) {
          if (!state.flags.r1_cavity_lit) return null;
          const spot = svgEl.querySelector('#lantern-mask-spot');
          if (!spot) return null;
          function moveSpot(ev) {
            const pt = svgEl.createSVGPoint();
            pt.x = ev.clientX; pt.y = ev.clientY;
            const ctm = svgEl.getScreenCTM();
            if (!ctm) return;
            const local = pt.matrixTransform(ctm.inverse());
            spot.setAttribute('cx', String(Math.max(0, Math.min(960, local.x))));
            spot.setAttribute('cy', String(Math.max(0, Math.min(540, local.y))));
          }
          svgEl.addEventListener('pointermove', moveSpot);
          svgEl.addEventListener('pointerdown', moveSpot);
          return function () {
            svgEl.removeEventListener('pointermove', moveSpot);
            svgEl.removeEventListener('pointerdown', moveSpot);
          };
        },
        hotspots: [
          {
            id: 'cavity_darkness',
            onClick: function (_s, sel, api) {
              if (sel === 'lit_lantern') {
                api.removeItem('lit_lantern');
                api.setFlag('r1_cavity_lit', true);
                api.play('playUnlock');
                api.setMessage('Warm candlelight floods the cavity! Sweep your light across the bricks.', 'success');
                return;
              }
              api.play('playClick');
              api.setMessage('Only pitch blackness greets you beneath the floorboards.', 'info');
            }
          },
          {
            id: 'cavity_tablet',
            onClick: function (_s, _sel, api) {
              api.setFlag('r1_tablet_read', true);
              api.openInspect({
                eyebrow: 'Subfloor Slate', title: 'Carved Reminder',
                html: '<em>"Look where eyes rarely wander: rafters, glass, frieze, and dome."</em>',
                journal: { id: 'j1_tablet', roomId: 1, title: 'Subfloor Slate', text: '<em>"Look where eyes rarely wander: rafters, glass, frieze, and dome."</em>' }
              });
            }
          },
          {
            id: 'cavity_key',
            onClick: function (state, _sel, api) {
              if (!state.flags.r1_cavity_lit) return;
              api.setFlag('r1_got_windup_key', true);
              api.addItem('windup_key');
              api.setMessage('You lift the Brass Wind-Up Key from behind the loose brick!', 'success');
            }
          }
        ]
      },

      /* === CLOSE-UP 3: GILDED BIRDCAGE & 4-PIN MUSIC CYLINDER === */
      birdcage_closeup: {
        label: 'Gilded Birdcage',
        isCloseup: true,
        parentView: 'main',
        renderSvg: function (state) {
          const f = state.flags;
          const inserted = Boolean(f.r1_key_inserted);
          const cranks = Number(f.r1_cranks || 0);
          const sung = Boolean(f.r1_wren_sung);
          const gotKey = Boolean(f.r1_got_vestibule_key);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Gilded Birdcage Close-up">
            ${defsBlock()}
            <rect width="960" height="540" fill="#22352c"/>
            <path d="M270 436 Q480 480 690 436 L678 468 Q480 508 282 468 Z" fill="url(#r1Brass)" stroke="#5c3b10" stroke-width="5"/>
            <path d="M290 436 L290 198 Q290 70 480 70 Q670 70 670 198 L670 436" fill="rgba(255,244,210,0.06)" stroke="url(#r1Brass)" stroke-width="10"/>
            <g stroke="#d9a756" stroke-width="4" opacity="0.6"><line x1="350" y1="112" x2="350" y2="442"/><line x1="414" y1="80" x2="414" y2="452"/><line x1="546" y1="80" x2="546" y2="452"/><line x1="610" y1="112" x2="610" y2="442"/></g>

            <!-- Clockwork Wren Automaton -->
            <g class="hotspot" data-hotspot="wren_mech" aria-label="Clockwork Brass Wren">
              <g transform="translate(420, 210)">
                <g ${sung ? 'class="anim-bob"' : ''}>
                  <ellipse cx="64" cy="76" rx="58" ry="44" fill="url(#r1Brass)" stroke="#5c3b10" stroke-width="4"/>
                  <circle cx="106" cy="40" r="34" fill="#ebd08f" stroke="#5c3b10" stroke-width="4"/>
                  <polygon points="136,34 176,46 136,56" fill="#c97d32"/>
                  <circle cx="114" cy="34" r="7" fill="#1e221f"/>
                  <polygon points="12,78 -34,36 30,54" fill="#c9933b" stroke="#5c3b10" stroke-width="3"/>
                  ${sung ? `
                    <!-- Exposed 4-pin Music Cylinder -->
                    <rect x="26" y="54" width="66" height="44" rx="6" fill="#2c2219" stroke="#f0d59c" stroke-width="2.5"/>
                    <rect x="34" y="76" width="8" height="16" fill="#f5d382"/>
                    <rect x="48" y="60" width="8" height="32" fill="#f5d382"/>
                    <rect x="62" y="84" width="8" height="8" fill="#f5d382"/>
                    <rect x="76" y="68" width="8" height="24" fill="#f5d382"/>
                  ` : `
                    <!-- Brass Keyhole -->
                    <circle cx="62" cy="76" r="14" fill="#3a2713" stroke="#ebd08f" stroke-width="2.5"/>
                    <circle cx="62" cy="76" r="5" fill="#171009"/>
                    ${inserted ? `<g transform="translate(62, 76) rotate(${cranks * 60})"><rect x="-32" y="-5" width="64" height="10" rx="4" fill="#fff0b0" stroke="#7d5318" stroke-width="2"/></g>` : ''}
                  `}
                </g>
              </g>
              <rect class="hit-area" x="390" y="190" width="210" height="180" rx="20"/>
              <circle class="hotspot-pulse-ring" cx="486" cy="286" r="64"/>
            </g>

            <!-- Dropped Vestibule Key on cage tray -->
            ${sung && !gotKey ? `
              <g class="hotspot" data-hotspot="cage_key" aria-label="Dropped brass key">
                <g transform="translate(420, 412) rotate(-8)">
                  <circle cx="0" cy="0" r="16" fill="#ebd08f" stroke="#6d4815" stroke-width="3"/>
                  <circle cx="0" cy="0" r="6" fill="#3b2b18"/>
                  <rect x="16" y="-5" width="44" height="10" rx="3" fill="#d9a756" stroke="#6d4815" stroke-width="2"/>
                  <rect x="38" y="5" width="8" height="14" fill="#d9a756"/>
                  <rect x="50" y="5" width="8" height="10" fill="#d9a756"/>
                </g>
                <rect class="hit-area" x="392" y="384" width="110" height="62" rx="10"/>
              </g>
            ` : ''}

            ${sung ? `
              <g class="hotspot" data-hotspot="cylinder_inspect" aria-label="Music cylinder">
                <rect x="444" y="264" width="70" height="48" rx="6" fill="transparent"/>
              </g>
            ` : ''}
            <rect width="960" height="540" fill="url(#r1Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'wren_mech',
            onClick: function (state, sel, api) {
              if (state.flags.r1_wren_sung) {
                api.openInspect({
                  eyebrow: 'Music Cylinder', title: 'Four Pinned Notes',
                  svg: '<svg viewBox="0 0 280 110" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="110" fill="#23382d"/><rect x="40" y="18" width="200" height="74" rx="8" fill="#3b2c1d" stroke="#d9a756" stroke-width="3"/><rect x="66" y="56" width="20" height="24" rx="2" fill="#f5d382"/><rect x="108" y="32" width="20" height="48" rx="2" fill="#f5d382"/><rect x="150" y="68" width="20" height="12" rx="2" fill="#f5d382"/><rect x="192" y="44" width="20" height="36" rx="2" fill="#f5d382"/></svg>',
                  html: 'Four brass pins rise to different heights across the turning drum: <strong>2 — 4 — 1 — 3</strong>.',
                  journal: { id: 'j1_cylinder', roomId: 1, title: 'Wren Music Cylinder', badge: '2-4-1-3', text: 'Pin heights inside the Brass Wren\'s chest read left to right: <strong>2 — 4 — 1 — 3</strong>.' }
                });
                return;
              }
              if (!state.flags.r1_key_inserted) {
                if (sel === 'windup_key') {
                  api.removeItem('windup_key');
                  api.setFlag('r1_key_inserted', true);
                  api.setFlag('r1_cranks', 0);
                  api.play('playGearTurn');
                  api.setMessage('The Wind-Up Key seats firmly into the brass keyhole. Turn it to build tension.', 'info');
                  return;
                }
                api.play('playClick');
                api.setMessage('A silent clockwork wren rests on the perch with a small brass keyhole in her side.', 'info');
                return;
              }
              const next = (Number(state.flags.r1_cranks) || 0) + 1;
              api.setFlag('r1_cranks', next);
              api.play('playSpringWind', next);
              if (next >= 3) {
                api.setFlag('r1_wren_sung', true);
                api.play('playChime');
                api.addJournal({ id: 'j1_cylinder', roomId: 1, title: 'Wren Music Cylinder', badge: '2-4-1-3', text: 'Pin heights inside the Brass Wren\'s chest read left to right: <strong>2 — 4 — 1 — 3</strong>.' });
                api.setMessage('The wren sings four clear notes, opens her pinned chest plate, and drops a brass key onto the tray!', 'success');
              } else {
                api.setMessage('Click... the coiled spring winds tighter (' + next + '/3).', 'info');
              }
            }
          },
          {
            id: 'cylinder_inspect',
            onClick: function (_s, _sel, api) {
              api.openInspect({
                eyebrow: 'Music Cylinder', title: 'Four Pinned Notes',
                html: 'The rotating brass drum displays four pin heights: <strong>2 — 4 — 1 — 3</strong>.',
                journal: { id: 'j1_cylinder', roomId: 1, title: 'Wren Music Cylinder', badge: '2-4-1-3', text: 'Pin heights inside the Brass Wren\'s chest read left to right: <strong>2 — 4 — 1 — 3</strong>.' }
              });
            }
          },
          {
            id: 'cage_key',
            onClick: function (_s, _sel, api) {
              api.setFlag('r1_got_vestibule_key', true);
              api.addItem('vestibule_key');
              api.setMessage('You pick up the ornate Vestibule Key from the gilded tray.', 'success');
            }
          }
        ]
      }
    },

    renderSvg: function (state) { return this.views[state.currentView] ? this.views[state.currentView].renderSvg(state) : this.views.main.renderSvg(state); }
  });
})(typeof window !== 'undefined' ? window : globalThis);

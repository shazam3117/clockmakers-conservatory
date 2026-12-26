/* Room 1: The Entry Vestibule (Tutorial) */
(function (root) {
  'use strict';

  root.GAME_ITEMS = root.GAME_ITEMS || {};
  root.GAME_LEVELS = root.GAME_LEVELS || [];
  root.GAME_HINTS = root.GAME_HINTS || [];

  root.GAME_ITEMS.matchbox = {
    id: 'matchbox',
    name: 'Brass Matchbox',
    description: 'A polished pocket matchbox engraved with a tiny sun. Still holds plenty of dry wax matches.',
    hintNote: 'Useful for lighting an unlit oil lamp or lantern.',
    iconInner:
      '<rect x="9" y="14" width="30" height="20" rx="3" fill="#c9933b" stroke="#6d4815" stroke-width="2"/>' +
      '<rect x="13" y="18" width="22" height="12" rx="1.5" fill="#7c4a26"/>' +
      '<line x1="18" y1="24" x2="29" y2="24" stroke="#f3dcab" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="30" cy="24" r="3" fill="#d95b38"/>'
  };

  root.GAME_ITEMS.lit_lantern = {
    id: 'lit_lantern',
    name: 'Lit Lantern',
    description: 'A warm amber flame dances steadily behind curved glass panes.',
    hintNote: 'Bring this glow to a shadowed corner of the vestibule.',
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
    description: 'A delicate butterfly-winged brass winding key sized for a clockwork automaton.',
    hintNote: 'Look for a mechanical creature waiting to sing.',
    iconInner:
      '<circle cx="17" cy="18" r="6" fill="none" stroke="#d9a756" stroke-width="3.2"/>' +
      '<circle cx="31" cy="18" r="6" fill="none" stroke="#d9a756" stroke-width="3.2"/>' +
      '<rect x="22" y="18" width="4" height="20" rx="2" fill="#d9a756" stroke="#7d5318" stroke-width="1.2"/>' +
      '<rect x="19" y="34" width="10" height="4" rx="1.5" fill="#b88435"/>'
  };

  root.GAME_ITEMS.vestibule_key = {
    id: 'vestibule_key',
    name: 'Vestibule Key',
    description: 'An ornate oak-leaf brass key dropped by the singing wren.',
    hintNote: 'This fits the heavy conservatory door on the right.',
    iconInner:
      '<circle cx="16" cy="24" r="7.5" fill="#e1b35f" stroke="#7d5318" stroke-width="2"/>' +
      '<circle cx="16" cy="24" r="3" fill="#23382d"/>' +
      '<rect x="23" y="22" width="17" height="4" rx="1.5" fill="#d9a756" stroke="#7d5318" stroke-width="1.2"/>' +
      '<rect x="31" y="26" width="3.5" height="6" fill="#d9a756"/>' +
      '<rect x="36" y="26" width="3.5" height="4.5" fill="#d9a756"/>'
  };

  root.GAME_HINTS.push(
    {
      id: 'h1_note',
      roomId: 1,
      title: 'Read the Welcome Note',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r1_note_read); },
      tiers: [
        'Take a look at the framed parchment hanging on the left wall.',
        'Grandfather Aurelian left a welcome message next to the coat rack explaining how the vestibule works.',
        'Click the framed note on the wall to read it and record your first seasonal clue in the Clue Journal.'
      ]
    },
    {
      id: 'h1_matchbox',
      roomId: 1,
      title: 'Find a Way to Make Light',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r1_got_matchbox); },
      tiers: [
        'Something useful might still be tucked in the entryway coat area.',
        'Check the wooden coat rack and satchel hooks on the far left.',
        'Click the Brass Matchbox hanging on the coat rack to add it to your satchel.'
      ]
    },
    {
      id: 'h1_light_lantern',
      roomId: 1,
      title: 'Light the Oil Lantern',
      prereqsMet: function (s) { return Boolean(s.flags.r1_got_matchbox); },
      isSolved: function (s) { return Boolean(s.flags.r1_lantern_lit); },
      tiers: [
        'You have a source of sparks, and there is an unlit brass lamp resting on the small table.',
        'Select your Brass Matchbox from the satchel, then use it on the unlit lantern sitting on the side table.',
        'Click the Brass Matchbox in your satchel, then click the lantern on the wooden table to pick up the Lit Lantern.'
      ]
    },
    {
      id: 'h1_alcove',
      roomId: 1,
      title: 'Illuminate the Dark Alcove',
      prereqsMet: function (s) { return Boolean(s.flags.r1_lantern_lit); },
      isSolved: function (s) { return Boolean(s.flags.r1_got_windup_key); },
      tiers: [
        'One corner beneath the skylight arch is cast in deep shadow.',
        'Hang your Lit Lantern inside the shadowed alcove under the wall shelf to see what glints inside.',
        'Select the Lit Lantern in your satchel, then click the dark arched alcove near the center-left floor to reveal and take the Wind-Up Key.'
      ]
    },
    {
      id: 'h1_wren',
      roomId: 1,
      title: 'Wake the Brass Wren',
      prereqsMet: function (s) { return Boolean(s.flags.r1_got_windup_key); },
      isSolved: function (s) { return Boolean(s.flags.r1_wren_sung); },
      tiers: [
        'Look up toward the gilded birdcage standing beside the doorway.',
        'The mechanical wren inside the cage has a keyhole meant for a winding key.',
        'Select the Wind-Up Key from your satchel and click the gilded birdcage. The wren will sing 3 chimes and drop the Vestibule Key!'
      ]
    },
    {
      id: 'h1_door',
      roomId: 1,
      title: 'Unlock the Conservatory Door',
      prereqsMet: function (s) { return Boolean(s.flags.r1_wren_sung); },
      isSolved: function (s) { return s.unlockedRooms.indexOf(2) !== -1; },
      tiers: [
        'You now hold the key to leave the Entry Vestibule.',
        'Use the Vestibule Key on the heavy arched oak door on the right.',
        'Select the Vestibule Key in your satchel and click the Conservatory Door to unlock Room 2: The Potting Gallery.'
      ]
    }
  );

  root.GAME_LEVELS.push({
    id: 1,
    title: 'The Entry Vestibule',
    mapNote: 'Coat rack, lantern alcove & Brass Wren',
    enterMessage: 'Warm light pours through the arched skylight. Explore the vestibule to unlock the conservatory door.',

    getObjective: function (state) {
      if (state.unlockedRooms.indexOf(2) !== -1) {
        return 'Room 2 is unlocked! Step through the Conservatory Door on the right.';
      }
      if (state.flags.r1_wren_sung) {
        return 'Unlock the arched Conservatory Door with the Vestibule Key.';
      }
      if (state.flags.r1_got_windup_key) {
        return 'Wind the mechanical wren in the gilded birdcage.';
      }
      if (state.flags.r1_lantern_lit) {
        return 'Bring the Lit Lantern to the shadowed alcove beneath the shelf.';
      }
      return 'Explore the vestibule, light the brass lantern, and wake the sleeping wren.';
    },

    renderSvg: function (state) {
      const f = state.flags;
      const doorOpen = state.unlockedRooms.indexOf(2) !== -1;
      const hasMatches = Boolean(f.r1_got_matchbox);
      const lanternLit = Boolean(f.r1_lantern_lit);
      const alcoveLit = Boolean(f.r1_alcove_lit);
      const wrenSung = Boolean(f.r1_wren_sung);

      return `
      <svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="The Entry Vestibule">
        <defs>
          <linearGradient id="r1Wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#334c3f"/>
            <stop offset="68%" stop-color="#283d32"/>
            <stop offset="100%" stop-color="#1e2f26"/>
          </linearGradient>
          <linearGradient id="r1Sunbeam" x1="0.2" y1="0" x2="0.65" y2="1">
            <stop offset="0%" stop-color="#fff0c0" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#fff0c0" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="r1Wood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7c5230"/>
            <stop offset="100%" stop-color="#4e311b"/>
          </linearGradient>
          <radialGradient id="r1Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffe89d" stop-opacity="0.88"/>
            <stop offset="55%" stop-color="#e39d3d" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#e39d3d" stop-opacity="0"/>
          </radialGradient>
          <pattern id="r1Tile" width="60" height="36" patternUnits="userSpaceOnUse">
            <rect width="30" height="18" fill="#e9dcc2"/>
            <rect x="30" width="30" height="18" fill="#5e6d61"/>
            <rect y="18" width="30" height="18" fill="#5e6d61"/>
            <rect x="30" y="18" width="30" height="18" fill="#e9dcc2"/>
          </pattern>
        </defs>

        <!-- Wall & Wainscoting -->
        <rect width="960" height="410" fill="url(#r1Wall)"/>
        <rect y="286" width="960" height="124" fill="url(#r1Wood)"/>
        <rect y="280" width="960" height="10" fill="#9a6b41"/>
        <g stroke="#3d2412" stroke-width="2" opacity="0.55">
          <rect x="28" y="304" width="120" height="90" fill="none"/>
          <rect x="172" y="304" width="120" height="90" fill="none"/>
          <rect x="646" y="304" width="102" height="90" fill="none"/>
        </g>

        <!-- Arched Skylight Transom -->
        <path d="M350 0 L610 0 L610 56 Q480 128 350 56 Z" fill="#a8cfd0" opacity="0.8"/>
        <path d="M350 0 L610 0 L610 56 Q480 128 350 56 Z" fill="none" stroke="#d9a756" stroke-width="6"/>
        <line x1="480" y1="0" x2="480" y2="92" stroke="#d9a756" stroke-width="4"/>
        <polygon points="365,24 595,24 720,460 250,460" fill="url(#r1Sunbeam)" pointer-events="none"/>

        <!-- Checkered Conservatory Floor -->
        <rect y="410" width="960" height="130" fill="url(#r1Tile)"/>
        <rect y="410" width="960" height="130" fill="#231a12" opacity="0.16"/>
        <line x1="0" y1="410" x2="960" y2="410" stroke="#2c1d12" stroke-width="5"/>

        <!-- Runner Rug -->
        <polygon points="270,492 770,492 745,428 295,428" fill="#8f4632" stroke="#d9a756" stroke-width="3"/>
        <polygon points="294,484 746,484 728,436 312,436" fill="none" stroke="#ecd198" stroke-width="1.5" stroke-dasharray="6 4"/>

        <!-- Ceiling Lamp & Ivy -->
        <g opacity="0.9">
          <path d="M16 14 Q95 74 176 28 Q230 6 290 48" fill="none" stroke="#4d7a5e" stroke-width="4"/>
          <circle cx="62" cy="40" r="8" fill="#639673"/>
          <circle cx="110" cy="48" r="9" fill="#4f8261"/>
          <circle cx="164" cy="34" r="7" fill="#77a982"/>
          <circle cx="222" cy="22" r="8" fill="#5e8f6b"/>
        </g>

        <!-- Coat Rack (Hotspot: matchbox) -->
        <g class="hotspot" data-hotspot="coat_rack" aria-label="Coat rack with pocket matchbox">
          <rect x="74" y="138" width="16" height="278" rx="5" fill="#5d3a1f" stroke="#2d1a0d" stroke-width="2"/>
          <ellipse cx="82" cy="416" rx="44" ry="12" fill="#462b16" stroke="#2a190c" stroke-width="2"/>
          <path d="M82 152 L44 134 M82 152 L122 134 M82 164 L48 182" stroke="#b88435" stroke-width="5" stroke-linecap="round"/>
          <!-- Scarf -->
          <path d="M114 140 Q124 198 112 246 Q104 252 102 242 Q108 196 106 144 Z" fill="#a84e34" stroke="#682c1b" stroke-width="2"/>
          <rect x="98" y="236" width="18" height="10" rx="2" fill="#d9a756" opacity="0.7"/>
          <!-- Hanging coat -->
          <path d="M44 140 Q32 212 36 300 Q60 308 72 296 Q70 218 58 148 Z" fill="#3a5948" stroke="#1e3127" stroke-width="2"/>
          ${!hasMatches ? `
            <g transform="translate(50, 210)">
              <rect x="0" y="0" width="28" height="19" rx="3" fill="#e0ab50" stroke="#6f4812" stroke-width="2"/>
              <rect x="4" y="4" width="20" height="11" rx="1.5" fill="#7d4a23"/>
              <circle cx="22" cy="9.5" r="2.5" fill="#d95b38"/>
              <circle cx="14" cy="9.5" r="18" fill="url(#r1Glow)" opacity="0.45"/>
            </g>
          ` : ''}
          <rect class="hit-area" x="28" y="120" width="108" height="304" rx="10"/>
          <circle class="hotspot-pulse-ring" cx="76" cy="215" r="34"/>
        </g>

        <!-- Framed Welcome Note (Hotspot) -->
        <g class="hotspot" data-hotspot="framed_note" aria-label="Framed welcome note">
          <rect x="176" y="124" width="136" height="122" rx="8" fill="#8f6422" stroke="#4d3411" stroke-width="4"/>
          <rect x="188" y="136" width="112" height="98" rx="3" fill="#f7eedc" stroke="#c8b289" stroke-width="1.5"/>
          <circle cx="244" cy="148" r="7" fill="#77b085" stroke="#315e3d" stroke-width="1.5"/>
          <text x="244" y="170" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="#2b2016">Welcome,</text>
          <text x="244" y="185" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" fill="#4f3e2f">Apprentice!</text>
          <line x1="204" y1="196" x2="284" y2="196" stroke="#b9a078" stroke-width="1.5"/>
          <line x1="208" y1="207" x2="280" y2="207" stroke="#b9a078" stroke-width="1.5"/>
          <line x1="214" y1="218" x2="274" y2="218" stroke="#b9a078" stroke-width="1.5"/>
          <rect class="hit-area" x="168" y="116" width="152" height="138" rx="10"/>
          <circle class="hotspot-pulse-ring" cx="244" cy="185" r="46"/>
        </g>

        <!-- Shadowed Under-Shelf Alcove (Hotspot) -->
        <g class="hotspot" data-hotspot="alcove_shadow" aria-label="Dark alcove beneath the wall shelf">
          <!-- Wooden Arch Surround -->
          <path d="M350 412 L350 286 Q424 220 498 286 L498 412 Z" fill="#4e311b" stroke="#2d1b0d" stroke-width="4"/>
          <path d="M364 410 L364 294 Q424 240 484 294 L484 410 Z" fill="${alcoveLit ? '#6d4c2c' : '#0f1713'}"/>
          ${alcoveLit ? `
            <circle cx="424" cy="340" r="88" fill="url(#r1Glow)"/>
            <!-- Hanging Lit Lantern -->
            <g transform="translate(402, 286)">
              <rect x="8" y="10" width="28" height="36" rx="6" fill="#ffe9a6" stroke="#8f6422" stroke-width="2.5"/>
              <rect x="4" y="8" width="36" height="6" rx="2" fill="#b88435"/>
              <rect x="4" y="42" width="36" height="7" rx="2" fill="#b88435"/>
              <path class="anim-flame" d="M22 18 C28 28, 28 36, 22 38 C16 36, 16 28, 22 18 Z" fill="#f08c2e"/>
            </g>
            <text x="424" y="388" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#ebd08f" opacity="0.9">Illuminated</text>
          ` : `
            <circle cx="410" cy="364" r="3" fill="#b5a37e" opacity="0.28"/>
            <text x="424" y="346" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" fill="#7c8f83" opacity="0.72">Too dark to see</text>
          `}
          <rect class="hit-area" x="344" y="232" width="160" height="184" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="424" cy="340" r="52"/>
        </g>

        <!-- Small Side Table & Oil Lantern (Hotspot) -->
        <g class="hotspot" data-hotspot="lantern" aria-label="Brass oil lantern on side table">
          <!-- Table -->
          <rect x="526" y="316" width="102" height="14" rx="3" fill="#8b5c34" stroke="#3c2310" stroke-width="2"/>
          <rect x="538" y="330" width="12" height="84" fill="#684122"/>
          <rect x="604" y="330" width="12" height="84" fill="#684122"/>
          <rect x="546" y="376" width="62" height="8" fill="#523218"/>
          ${!lanternLit ? `
            <!-- Unlit Brass Lantern -->
            <g transform="translate(555, 250)">
              <path d="M12 12 C12 0, 32 0, 32 12" fill="none" stroke="#b88435" stroke-width="3.5"/>
              <rect x="6" y="16" width="32" height="42" rx="6" fill="#9fb0ad" opacity="0.58" stroke="#8f6422" stroke-width="3"/>
              <rect x="2" y="12" width="40" height="8" rx="3" fill="#b88435" stroke="#6f4812" stroke-width="1.5"/>
              <rect x="2" y="56" width="40" height="10" rx="3" fill="#b88435" stroke="#6f4812" stroke-width="1.5"/>
              <rect x="19" y="42" width="6" height="12" fill="#4f4134"/>
            </g>
          ` : `
            <text x="577" y="302" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#d9c7a8" opacity="0.65">Lantern taken</text>
          `}
          <rect class="hit-area" x="524" y="236" width="106" height="180" rx="10"/>
          <circle class="hotspot-pulse-ring" cx="577" cy="285" r="36"/>
        </g>

        <!-- Gilded Birdcage & Mechanical Brass Wren (Hotspot) -->
        <g class="hotspot" data-hotspot="brass_birdcage" aria-label="Gilded birdcage with mechanical wren">
          <!-- Hanging chain -->
          <line x1="654" y1="0" x2="654" y2="96" stroke="#c29242" stroke-width="4" stroke-dasharray="6 4"/>
          <circle cx="654" cy="96" r="7" fill="none" stroke="#d9a756" stroke-width="3"/>
          <!-- Pedestal base -->
          <path d="M598 206 Q654 222 710 206 L706 222 Q654 236 602 222 Z" fill="#b88435" stroke="#6d4815" stroke-width="2"/>
          <!-- Cage Dome -->
          <path d="M604 206 L604 146 Q604 102 654 102 Q704 102 704 146 L704 206" fill="rgba(255,244,210,0.08)" stroke="#d9a756" stroke-width="4"/>
          <g stroke="#d9a756" stroke-width="2" opacity="0.8">
            <line x1="622" y1="112" x2="622" y2="210"/>
            <line x1="638" y1="104" x2="638" y2="212"/>
            <line x1="654" y1="102" x2="654" y2="214"/>
            <line x1="670" y1="104" x2="670" y2="212"/>
            <line x1="686" y1="112" x2="686" y2="210"/>
          </g>
          <!-- Brass Wren -->
          <g transform="translate(636, 152)">
            <g ${wrenSung ? 'class="anim-bob"' : ''}>
              <ellipse cx="18" cy="22" rx="14" ry="11" fill="#e5b864" stroke="#6d4815" stroke-width="1.8"/>
              <circle cx="29" cy="14" r="8.5" fill="#ebd08f" stroke="#6d4815" stroke-width="1.8"/>
              <polygon points="37,13 46,16 37,18" fill="#c97d32"/>
              <circle cx="31" cy="12.5" r="2" fill="#1e221f"/>
              <polygon points="4,22 -6,12 10,16" fill="#c9933b" stroke="#6d4815" stroke-width="1.5"/>
            </g>
          </g>
          ${wrenSung ? `
            <g transform="translate(592, 232)">
              <rect x="0" y="0" width="124" height="32" rx="8" fill="#f7eedc" stroke="#b88435" stroke-width="2.5"/>
              <text x="62" y="21" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="#1f362b">♪ 3 CHIMES ♪</text>
            </g>
          ` : ''}
          <rect class="hit-area" x="594" y="92" width="120" height="174" rx="14"/>
          <circle class="hotspot-pulse-ring" cx="654" cy="162" r="56"/>
        </g>

        <!-- Conservatory Oak Door to Room 2 (Hotspot) -->
        <g class="hotspot" data-hotspot="vestibule_door" aria-label="Conservatory Door to Potting Gallery">
          <!-- Frame -->
          <path d="M744 414 L744 166 Q830 98 916 166 L916 414 Z" fill="#8f6422" stroke="#4d3411" stroke-width="4"/>
          ${doorOpen ? `
            <path d="M758 414 L758 176 Q830 116 902 176 L902 414 Z" fill="#cde3cf"/>
            <path d="M758 414 L824 414 L824 190 L758 214 Z" fill="#5b381e" opacity="0.24"/>
            <circle cx="830" cy="242" r="46" fill="#fff1bd" opacity="0.55"/>
            <path d="M800 320 Q830 278 860 320" fill="none" stroke="#4d7a5e" stroke-width="7"/>
            <text x="830" y="382" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#1f362b">ENTER →</text>
          ` : `
            <path d="M758 414 L758 176 Q830 116 902 176 L902 414 Z" fill="#5b381e" stroke="#361f0f" stroke-width="3"/>
            <rect x="776" y="198" width="108" height="90" rx="4" fill="none" stroke="#8b5c34" stroke-width="3"/>
            <rect x="776" y="304" width="108" height="86" rx="4" fill="none" stroke="#8b5c34" stroke-width="3"/>
            <circle cx="830" cy="242" r="24" fill="#9bc2b8" opacity="0.72" stroke="#d9a756" stroke-width="3"/>
            <!-- Lock & Knob -->
            <circle cx="776" cy="296" r="10" fill="#d9a756" stroke="#5b3a12" stroke-width="2"/>
            <rect x="774" y="310" width="4" height="10" rx="1" fill="#1f160d"/>
          `}
          <rect class="hit-area" x="740" y="114" width="180" height="302" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="830" cy="290" r="56"/>
        </g>

        <!-- Potted Fern for cozy framing -->
        <g pointer-events="none">
          <path d="M168 416 L180 374 L216 374 L228 416 Z" fill="#b85d3b" stroke="#6f321c" stroke-width="2"/>
          <ellipse cx="198" cy="374" rx="20" ry="6" fill="#463122"/>
          <path d="M198 372 Q170 330 154 316 M198 372 Q196 318 198 292 M198 372 Q226 326 244 314" fill="none" stroke="#4d7a5e" stroke-width="7" stroke-linecap="round"/>
          <path d="M198 372 Q180 336 168 332 M198 372 Q218 338 232 330" fill="none" stroke="#70a37c" stroke-width="5" stroke-linecap="round"/>
        </g>
      </svg>`;
    },

    hotspots: [
      {
        id: 'framed_note',
        onClick: function (_state, _selected, api) {
          api.setFlag('r1_note_read', true);
          api.openInspect({
            eyebrow: 'Room 1 · Framed Note',
            title: "Grandfather Aurelian's Welcome",
            badge: 'Spring = Leaf (1)',
            svg:
              '<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">' +
              '<rect width="360" height="120" fill="#23382d"/>' +
              '<rect x="112" y="18" width="136" height="84" rx="10" fill="#f7eedc" stroke="#d9a756" stroke-width="3"/>' +
              '<path d="M160 80 C160 50, 182 36, 206 34 C204 58, 190 80, 160 80 Z" fill="#77b085" stroke="#2f5b3c" stroke-width="2.5"/>' +
              '<line x1="162" y1="78" x2="194" y2="46" stroke="#2f5b3c" stroke-width="2.2" stroke-linecap="round"/>' +
              '<text x="180" y="96" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700" fill="#2f5b3c">SPRING (1) · LEAF</text>' +
              '</svg>',
            html:
              '"Welcome, apprentice! I have sealed the five halls of my conservatory as a gentle test of patience and curiosity.<br><br>' +
              'Begin by shedding warm light upon the shadowed corner. Then wake the Brass Wren—she keeps both the door key and a melody worth remembering.<br><br>' +
              '<strong>First Seasonal Emblem:</strong> Spring is represented by the <strong>Leaf</strong>."',
            journal: {
              id: 'j1_welcome',
              roomId: 1,
              title: 'Welcome Note & Spring Emblem',
              badge: 'Spring = Leaf',
              text: 'Bring warm light to the dark alcove and wake the Brass Wren. Seasonal Emblem #1: <strong>Spring = Leaf</strong>.'
            }
          });
        }
      },
      {
        id: 'coat_rack',
        onClick: function (state, _selected, api) {
          if (state.flags.r1_got_matchbox) {
            api.setMessage('Just Grandfather\'s wool coat and scarf remain on the rack.', 'info');
            api.play('playClick');
            return;
          }
          api.setFlag('r1_got_matchbox', true);
          api.addItem('matchbox');
          api.setMessage('You found a Brass Matchbox tucked inside the wool coat pocket!', 'success');
        }
      },
      {
        id: 'lantern',
        onClick: function (state, selected, api) {
          if (state.flags.r1_lantern_lit) {
            api.setMessage('The side table is bare now that you lit and took the lantern.', 'info');
            api.play('playClick');
            return;
          }
          if (selected === 'matchbox') {
            api.removeItem('matchbox');
            api.addItem('lit_lantern');
            api.setFlag('r1_lantern_lit', true);
            api.play('playUnlock');
            api.setMessage('You strike a match and light the brass lantern! A cozy glow fills your hand.', 'success');
            return;
          }
          api.play('playClick');
          api.setMessage('A handsome brass oil lantern, unlit and waiting for a match.', 'info');
        }
      },
      {
        id: 'alcove_shadow',
        onClick: function (state, selected, api) {
          if (state.flags.r1_got_windup_key) {
            api.setMessage('The Lit Lantern warmly brightens the alcove. Nothing else is hidden here.', 'info');
            api.play('playClick');
            return;
          }
          if (selected === 'lit_lantern') {
            api.removeItem('lit_lantern');
            api.setFlag('r1_alcove_lit', true);
            api.setFlag('r1_got_windup_key', true);
            api.addItem('windup_key');
            api.play('playUnlock');
            api.setMessage('You hang the Lit Lantern on the hook. Glinting on the floor is a Brass Wind-Up Key!', 'success');
            return;
          }
          api.play('playClick');
          api.setMessage('The arched alcove is far too dark to search. You need a steady light source.', 'info');
        }
      },
      {
        id: 'brass_birdcage',
        onClick: function (state, selected, api) {
          if (state.flags.r1_wren_sung) {
            api.openInspect({
              eyebrow: 'Room 1 · Brass Wren',
              title: 'The Singing Automaton',
              badge: '3 Chimes',
              html: 'The little mechanical wren hops cheerfully on her perch beside a tiny brass banner reading <strong>♪ 3 CHIMES ♪</strong>.',
            });
            return;
          }
          if (selected === 'windup_key') {
            api.removeItem('windup_key');
            api.setFlag('r1_wren_sung', true);
            api.addItem('vestibule_key');
            api.addJournal({
              id: 'j1_wren',
              roomId: 1,
              title: "Brass Wren's Song",
              badge: '3 Chimes',
              text: 'When wound, the Brass Wren sang <strong>3 chimes</strong> and dropped the Vestibule Key.'
            });
            api.play('playChime');
            api.setMessage('The Brass Wren sings 3 bright chimes and drops the Vestibule Key into your hand!', 'success');
            return;
          }
          api.play('playClick');
          api.setMessage('A clockwork Brass Wren sits silently inside the cage. There is a small winding keyhole on her base.', 'info');
        }
      },
      {
        id: 'vestibule_door',
        onClick: function (state, selected, api) {
          if (state.unlockedRooms.indexOf(2) !== -1) {
            api.goToRoom(2);
            return;
          }
          if (selected === 'vestibule_key') {
            api.removeItem('vestibule_key');
            api.unlockRoom(2);
            api.play('playUnlock');
            api.setMessage('The Vestibule Key turns smoothly! Click the open door to enter Room 2: The Potting Gallery.', 'success');
            return;
          }
          api.play('playError');
          api.setMessage('The arched Conservatory Door is locked. A brass keyhole gleams beside the handle.', 'info');
        }
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);

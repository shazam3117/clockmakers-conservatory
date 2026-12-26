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
            <stop offset="0%" stop-color="#375445"/>
            <stop offset="55%" stop-color="#294034"/>
            <stop offset="100%" stop-color="#192820"/>
          </linearGradient>
          <linearGradient id="r1Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9cc6cc"/>
            <stop offset="100%" stop-color="#f2e6c9"/>
          </linearGradient>
          <linearGradient id="r1Sunbeam" x1="0.25" y1="0" x2="0.62" y2="1">
            <stop offset="0%" stop-color="#fff4c9" stop-opacity="0.38"/>
            <stop offset="55%" stop-color="#ffeab0" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#ffeab0" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="r1Wood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#875a35"/>
            <stop offset="55%" stop-color="#694325"/>
            <stop offset="100%" stop-color="#452a16"/>
          </linearGradient>
          <linearGradient id="r1Brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f2d694"/>
            <stop offset="50%" stop-color="#c9933c"/>
            <stop offset="100%" stop-color="#7d5318"/>
          </linearGradient>
          <radialGradient id="r1Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff0b0" stop-opacity="0.95"/>
            <stop offset="42%" stop-color="#eba03b" stop-opacity="0.46"/>
            <stop offset="100%" stop-color="#d98229" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="r1Vignette" cx="50%" cy="46%" r="72%">
            <stop offset="55%" stop-color="#0d1712" stop-opacity="0"/>
            <stop offset="100%" stop-color="#0d1712" stop-opacity="0.48"/>
          </radialGradient>
          <pattern id="r1Tile" width="60" height="36" patternUnits="userSpaceOnUse">
            <rect width="30" height="18" fill="#ede0c6"/>
            <rect x="30" width="30" height="18" fill="#536358"/>
            <rect y="18" width="30" height="18" fill="#536358"/>
            <rect x="30" y="18" width="30" height="18" fill="#ede0c6"/>
          </pattern>
        </defs>

        <!-- Wall & Wainscoting -->
        <rect width="960" height="410" fill="url(#r1Wall)"/>
        <!-- Subtle vertical wallpaper stripes -->
        <g stroke="#446352" stroke-width="18" opacity="0.12">
          <line x1="60" y1="0" x2="60" y2="285"/>
          <line x1="150" y1="0" x2="150" y2="285"/>
          <line x1="240" y1="0" x2="240" y2="285"/>
          <line x1="330" y1="0" x2="330" y2="285"/>
          <line x1="630" y1="0" x2="630" y2="285"/>
          <line x1="720" y1="0" x2="720" y2="285"/>
          <line x1="810" y1="0" x2="810" y2="285"/>
          <line x1="900" y1="0" x2="900" y2="285"/>
        </g>
        <!-- Crown molding -->
        <rect width="960" height="12" fill="#1b2c23"/>
        <rect y="12" width="960" height="4" fill="#8f6422" opacity="0.5"/>

        <rect y="286" width="960" height="124" fill="url(#r1Wood)"/>
        <rect y="278" width="960" height="10" fill="#a87547"/>
        <rect y="288" width="960" height="3" fill="#3a2110" opacity="0.65"/>
        <g stroke="#3d2412" stroke-width="2" opacity="0.6">
          <rect x="28" y="304" width="120" height="90" rx="2" fill="rgba(0,0,0,0.08)"/>
          <rect x="34" y="310" width="108" height="78" fill="none" stroke="#9e6d42" stroke-width="1" opacity="0.4"/>
          <rect x="172" y="304" width="120" height="90" rx="2" fill="rgba(0,0,0,0.08)"/>
          <rect x="178" y="310" width="108" height="78" fill="none" stroke="#9e6d42" stroke-width="1" opacity="0.4"/>
          <rect x="646" y="304" width="92" height="90" rx="2" fill="rgba(0,0,0,0.08)"/>
          <rect x="652" y="310" width="80" height="78" fill="none" stroke="#9e6d42" stroke-width="1" opacity="0.4"/>
        </g>

        <!-- Leaded Arched Skylight Transom -->
        <path d="M338 0 L622 0 L622 60 Q480 138 338 60 Z" fill="#23372c"/>
        <path d="M350 0 L610 0 L610 56 Q480 128 350 56 Z" fill="url(#r1Sky)"/>
        <g transform="translate(455, 22)" opacity="0.6">
          <g class="anim-cloud">
            <ellipse cx="0" cy="0" rx="34" ry="12" fill="#fffaf0"/>
            <ellipse cx="26" cy="-4" rx="24" ry="10" fill="#fffaf0"/>
          </g>
        </g>
        <path d="M350 0 L610 0 L610 56 Q480 128 350 56 Z" fill="none" stroke="url(#r1Brass)" stroke-width="6"/>
        <g stroke="#c9933c" stroke-width="3.2">
          <line x1="480" y1="0" x2="480" y2="92"/>
          <line x1="415" y1="0" x2="415" y2="80"/>
          <line x1="545" y1="0" x2="545" y2="80"/>
          <path d="M368 42 Q480 94 592 42" fill="none" stroke-width="2.5"/>
        </g>
        <!-- Volumetric Sunlight Shaft -->
        <polygon points="362,24 598,24 736,466 234,466" fill="url(#r1Sunbeam)" pointer-events="none"/>

        <!-- Floating Golden Dust Motes inside sunbeam -->
        <g pointer-events="none" fill="#fff2be">
          <g transform="translate(410, 128)"><g class="anim-mote" style="animation-delay:0s"><circle r="2.2"/></g></g>
          <g transform="translate(495, 166)"><g class="anim-mote-alt" style="animation-delay:1.1s"><circle r="2.8"/></g></g>
          <g transform="translate(548, 214)"><g class="anim-mote" style="animation-delay:2.3s"><circle r="1.9"/></g></g>
          <g transform="translate(382, 230)"><g class="anim-mote-alt" style="animation-delay:0.6s"><circle r="2.1"/></g></g>
          <g transform="translate(464, 294)"><g class="anim-mote" style="animation-delay:3.2s"><circle r="2.5"/></g></g>
          <g transform="translate(524, 344)"><g class="anim-mote-alt" style="animation-delay:1.8s"><circle r="2.0"/></g></g>
        </g>

        <!-- Checkered Conservatory Floor -->
        <rect y="410" width="960" height="130" fill="url(#r1Tile)"/>
        <rect y="410" width="960" height="130" fill="#1e160f" opacity="0.16"/>
        <rect y="410" width="960" height="16" fill="#0d130f" opacity="0.28"/>
        <line x1="0" y1="410" x2="960" y2="410" stroke="#2c1d12" stroke-width="5"/>

        <!-- Fringed Persian Runner Rug -->
        <g pointer-events="none">
          <polygon points="266,496 774,496 746,426 294,426" fill="rgba(14,10,6,0.28)"/>
          <polygon points="270,492 770,492 745,428 295,428" fill="#8f432f" stroke="#d9a756" stroke-width="3"/>
          <polygon points="294,484 746,484 728,436 312,436" fill="none" stroke="#f0d59c" stroke-width="1.5" stroke-dasharray="6 4"/>
          <g fill="#6d2d1d" stroke="#d9a756" stroke-width="1.2" opacity="0.8">
            <polygon points="400,460 426,448 452,460 426,472"/>
            <polygon points="494,460 520,446 546,460 520,474"/>
            <polygon points="588,460 614,448 640,460 614,472"/>
          </g>
        </g>

        <!-- Trailing Ivy Garland -->
        <g opacity="0.92" pointer-events="none">
          <path d="M12 16 Q98 78 182 28 Q242 4 306 50" fill="none" stroke="#3c664b" stroke-width="4.5"/>
          <path d="M26 22 Q102 82 184 32" fill="none" stroke="#5d9470" stroke-width="2" opacity="0.7"/>
          <ellipse cx="56" cy="40" rx="10" ry="6" transform="rotate(-24 56 40)" fill="#5c916d"/>
          <ellipse cx="104" cy="49" rx="11" ry="6.5" transform="rotate(14 104 49)" fill="#4b7d5c"/>
          <ellipse cx="152" cy="38" rx="9" ry="5.5" transform="rotate(-18 152 38)" fill="#74ab80"/>
          <ellipse cx="206" cy="24" rx="10" ry="6" transform="rotate(20 206 24)" fill="#588a68"/>
          <ellipse cx="262" cy="26" rx="9" ry="5.5" transform="rotate(-12 262 26)" fill="#487558"/>
        </g>

        <!-- Brass Umbrella Stand (decorative foreground prop) -->
        <g pointer-events="none">
          <ellipse cx="136" cy="420" rx="20" ry="6" fill="rgba(10,14,12,0.34)"/>
          <line x1="128" y1="366" x2="122" y2="332" stroke="#6f3622" stroke-width="4" stroke-linecap="round"/>
          <path d="M122 332 Q115 322 108 330" fill="none" stroke="#c9933c" stroke-width="4" stroke-linecap="round"/>
          <path d="M120 366 L152 366 L148 418 Q136 423 124 418 Z" fill="url(#r1Brass)" stroke="#5c3b10" stroke-width="2"/>
          <line x1="122" y1="378" x2="150" y2="378" stroke="#6f4812" stroke-width="2"/>
        </g>

        <!-- Grounded Contact Shadows -->
        <g fill="rgba(10,14,12,0.32)" pointer-events="none">
          <ellipse cx="82" cy="420" rx="52" ry="12"/>
          <ellipse cx="198" cy="419" rx="34" ry="8"/>
          <ellipse cx="577" cy="416" rx="48" ry="9"/>
        </g>

        <!-- Coat Rack (Hotspot: matchbox) -->
        <g class="hotspot" data-hotspot="coat_rack" aria-label="Coat rack with pocket matchbox">
          <rect x="74" y="138" width="16" height="278" rx="5" fill="#633e22" stroke="#2d1a0d" stroke-width="2"/>
          <rect x="77" y="142" width="4" height="270" fill="#8f5f38" opacity="0.55"/>
          <ellipse cx="82" cy="416" rx="44" ry="12" fill="#462b16" stroke="#2a190c" stroke-width="2"/>
          <path d="M82 152 L44 134 M82 152 L122 134 M82 164 L48 182" stroke="url(#r1Brass)" stroke-width="5" stroke-linecap="round"/>
          <circle cx="44" cy="134" r="4" fill="#ebd08f"/>
          <circle cx="122" cy="134" r="4" fill="#ebd08f"/>
          <!-- Scarf -->
          <path d="M114 140 Q124 198 112 246 Q104 252 102 242 Q108 196 106 144 Z" fill="#ad4f34" stroke="#682c1b" stroke-width="2"/>
          <rect x="98" y="236" width="18" height="10" rx="2" fill="#d9a756" opacity="0.78"/>
          <!-- Hanging coat -->
          <path d="M44 140 Q32 212 36 300 Q60 308 72 296 Q70 218 58 148 Z" fill="#3a5948" stroke="#1b2d23" stroke-width="2"/>
          <path d="M51 154 L53 292" stroke="#263d30" stroke-width="2"/>
          ${!hasMatches ? `
            <g transform="translate(50, 210)">
              <circle cx="14" cy="9.5" r="22" fill="url(#r1Glow)" opacity="0.55" class="anim-glow-pulse"/>
              <rect x="0" y="0" width="28" height="19" rx="3" fill="#e5b052" stroke="#6f4812" stroke-width="2"/>
              <rect x="4" y="4" width="20" height="11" rx="1.5" fill="#7d4a23"/>
              <circle cx="22" cy="9.5" r="2.5" fill="#d95b38"/>
            </g>
          ` : ''}
          <rect class="hit-area" x="28" y="120" width="108" height="304" rx="10"/>
          <circle class="hotspot-pulse-ring" cx="76" cy="215" r="34"/>
        </g>

        <!-- Framed Welcome Note (Hotspot) -->
        <g class="hotspot" data-hotspot="framed_note" aria-label="Framed welcome note">
          <rect x="182" y="130" width="136" height="122" rx="8" fill="rgba(10,14,12,0.34)"/>
          <rect x="176" y="124" width="136" height="122" rx="8" fill="url(#r1Brass)" stroke="#4d3411" stroke-width="4"/>
          <rect x="188" y="136" width="112" height="98" rx="3" fill="#f9f1e0" stroke="#c8b289" stroke-width="1.5"/>
          <rect x="193" y="141" width="102" height="88" rx="2" fill="none" stroke="#dcc9a3" stroke-width="1"/>
          <circle cx="244" cy="149" r="7.5" fill="#77b085" stroke="#315e3d" stroke-width="1.5"/>
          <text x="244" y="171" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="#2b2016">Welcome,</text>
          <text x="244" y="186" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" fill="#4f3e2f">Apprentice!</text>
          <line x1="204" y1="197" x2="284" y2="197" stroke="#b9a078" stroke-width="1.5"/>
          <line x1="208" y1="208" x2="280" y2="208" stroke="#b9a078" stroke-width="1.5"/>
          <line x1="214" y1="219" x2="274" y2="219" stroke="#b9a078" stroke-width="1.5"/>
          <rect class="hit-area" x="168" y="116" width="152" height="138" rx="10"/>
          <circle class="hotspot-pulse-ring" cx="244" cy="185" r="46"/>
        </g>

        <!-- Shadowed Under-Shelf Alcove (Hotspot) -->
        <g class="hotspot" data-hotspot="alcove_shadow" aria-label="Dark alcove beneath the wall shelf">
          <path d="M348 412 L348 286 Q424 218 500 286 L500 412 Z" fill="#4e311b" stroke="#26160b" stroke-width="4"/>
          <path d="M356 410 L356 290 Q424 228 492 290 L492 410 Z" fill="none" stroke="#9e6d42" stroke-width="1.6" opacity="0.5"/>
          <path d="M364 410 L364 294 Q424 240 484 294 L484 410 Z" fill="${alcoveLit ? '#7a542f' : '#0e1612'}"/>
          ${alcoveLit ? `
            <circle cx="424" cy="340" r="106" fill="url(#r1Glow)" class="anim-glow-pulse"/>
            <g transform="translate(402, 286)">
              <rect x="8" y="10" width="28" height="36" rx="6" fill="#ffeca8" stroke="#8f6422" stroke-width="2.5"/>
              <rect x="4" y="8" width="36" height="6" rx="2" fill="url(#r1Brass)"/>
              <rect x="4" y="42" width="36" height="7" rx="2" fill="url(#r1Brass)"/>
              <path class="anim-flame" d="M22 17 C29 28, 29 36, 22 39 C15 36, 15 28, 22 17 Z" fill="#f08a24"/>
              <path class="anim-flame" d="M22 23 C25 29, 25 34, 22 36 C19 34, 19 29, 22 23 Z" fill="#fff6c7"/>
            </g>
            <text x="424" y="388" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#f2da9a" opacity="0.92">Illuminated</text>
          ` : `
            <circle cx="410" cy="364" r="3" fill="#b5a37e" opacity="0.32"/>
            <text x="424" y="346" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" fill="#7c8f83" opacity="0.72">Too dark to see</text>
          `}
          <rect class="hit-area" x="344" y="232" width="160" height="184" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="424" cy="340" r="52"/>
        </g>

        <!-- Small Side Table & Oil Lantern (Hotspot) -->
        <g class="hotspot" data-hotspot="lantern" aria-label="Brass oil lantern on side table">
          <rect x="526" y="316" width="102" height="14" rx="3" fill="#916138" stroke="#3c2310" stroke-width="2"/>
          <rect x="530" y="318" width="94" height="3" fill="#b88454" opacity="0.5"/>
          <rect x="538" y="330" width="12" height="84" fill="#684122"/>
          <rect x="604" y="330" width="12" height="84" fill="#684122"/>
          <rect x="546" y="376" width="62" height="8" fill="#523218"/>
          ${!lanternLit ? `
            <g transform="translate(555, 250)">
              <path d="M12 12 C12 0, 32 0, 32 12" fill="none" stroke="url(#r1Brass)" stroke-width="3.5"/>
              <rect x="6" y="16" width="32" height="42" rx="6" fill="#a8bdb8" opacity="0.6" stroke="#8f6422" stroke-width="3"/>
              <line x1="12" y1="22" x2="12" y2="52" stroke="#ffffff" stroke-width="2" opacity="0.45"/>
              <rect x="2" y="12" width="40" height="8" rx="3" fill="url(#r1Brass)" stroke="#6f4812" stroke-width="1.5"/>
              <rect x="2" y="56" width="40" height="10" rx="3" fill="url(#r1Brass)" stroke="#6f4812" stroke-width="1.5"/>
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
          <line x1="654" y1="0" x2="654" y2="96" stroke="#c99742" stroke-width="4" stroke-dasharray="6 4"/>
          <circle cx="654" cy="94" r="8" fill="none" stroke="url(#r1Brass)" stroke-width="3"/>
          <path d="M598 206 Q654 222 710 206 L706 222 Q654 236 602 222 Z" fill="url(#r1Brass)" stroke="#6d4815" stroke-width="2"/>
          <path d="M604 206 L604 146 Q604 102 654 102 Q704 102 704 146 L704 206" fill="rgba(255,244,210,0.09)" stroke="#d9a756" stroke-width="4"/>
          <g stroke="#d9a756" stroke-width="2" opacity="0.82">
            <line x1="622" y1="112" x2="622" y2="210"/>
            <line x1="638" y1="104" x2="638" y2="212"/>
            <line x1="654" y1="102" x2="654" y2="214"/>
            <line x1="670" y1="104" x2="670" y2="212"/>
            <line x1="686" y1="112" x2="686" y2="210"/>
          </g>
          <!-- Brass Wren -->
          <g transform="translate(636, 152)">
            <g ${wrenSung ? 'class="anim-bob"' : ''}>
              <ellipse cx="18" cy="22" rx="14" ry="11" fill="url(#r1Brass)" stroke="#6d4815" stroke-width="1.8"/>
              <path d="M10 22 Q18 16 26 23" fill="none" stroke="#fff2c4" stroke-width="1.6" opacity="0.65"/>
              <circle cx="29" cy="14" r="8.5" fill="#ebd08f" stroke="#6d4815" stroke-width="1.8"/>
              <polygon points="37,13 46,16 37,18" fill="#c97d32"/>
              <circle cx="31" cy="12.5" r="2" fill="#1e221f"/>
              <circle cx="31.8" cy="11.8" r="0.6" fill="#fff"/>
              <polygon points="4,22 -6,12 10,16" fill="#c9933b" stroke="#6d4815" stroke-width="1.5"/>
            </g>
          </g>
          ${wrenSung ? `
            <g transform="translate(592, 232)">
              <rect x="0" y="0" width="124" height="32" rx="8" fill="#fbf3e2" stroke="#b88435" stroke-width="2.5"/>
              <text x="62" y="21" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="#1f362b">♪ 3 CHIMES ♪</text>
            </g>
          ` : ''}
          <rect class="hit-area" x="594" y="92" width="120" height="174" rx="14"/>
          <circle class="hotspot-pulse-ring" cx="654" cy="162" r="56"/>
        </g>

        <!-- Conservatory Oak Door to Room 2 (Hotspot) -->
        <g class="hotspot" data-hotspot="vestibule_door" aria-label="Conservatory Door to Potting Gallery">
          <path d="M744 414 L744 166 Q830 98 916 166 L916 414 Z" fill="#8f6422" stroke="#452d0e" stroke-width="4"/>
          ${doorOpen ? `
            <path d="M758 414 L758 176 Q830 116 902 176 L902 414 Z" fill="#cde3cf"/>
            <path d="M758 414 L824 414 L824 190 L758 214 Z" fill="#5b381e" opacity="0.24"/>
            <circle cx="830" cy="242" r="54" fill="url(#r1Glow)" opacity="0.65" class="anim-glow-pulse"/>
            <path d="M800 320 Q830 278 860 320" fill="none" stroke="#4d7a5e" stroke-width="7"/>
            <text x="830" y="382" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#1f362b">ENTER →</text>
          ` : `
            <path d="M758 414 L758 176 Q830 116 902 176 L902 414 Z" fill="#5b381e" stroke="#361f0f" stroke-width="3"/>
            <rect x="776" y="198" width="108" height="90" rx="4" fill="rgba(0,0,0,0.08)" stroke="#8b5c34" stroke-width="3"/>
            <rect x="776" y="304" width="108" height="86" rx="4" fill="rgba(0,0,0,0.08)" stroke="#8b5c34" stroke-width="3"/>
            <!-- Beveled glass porthole -->
            <circle cx="830" cy="242" r="24" fill="#9bc2b8" opacity="0.78" stroke="url(#r1Brass)" stroke-width="4"/>
            <path d="M816 232 L836 254" stroke="#ffffff" stroke-width="3" opacity="0.4" stroke-linecap="round"/>
            <!-- Brass hinge straps -->
            <rect x="888" y="218" width="18" height="8" rx="2" fill="#b88435"/>
            <rect x="888" y="352" width="18" height="8" rx="2" fill="#b88435"/>
            <!-- Lock & Knob -->
            <circle cx="776" cy="296" r="10" fill="url(#r1Brass)" stroke="#5b3a12" stroke-width="2"/>
            <rect x="774" y="310" width="4" height="10" rx="1" fill="#1f160d"/>
          `}
          <rect class="hit-area" x="740" y="114" width="180" height="302" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="830" cy="290" r="56"/>
        </g>

        <!-- Potted Fern -->
        <g pointer-events="none">
          <path d="M168 416 L180 374 L216 374 L228 416 Z" fill="#b85d3b" stroke="#6f321c" stroke-width="2"/>
          <rect x="174" y="370" width="48" height="8" rx="3" fill="#c96b47" stroke="#6f321c" stroke-width="1.5"/>
          <ellipse cx="198" cy="370" rx="20" ry="5" fill="#463122"/>
          <path d="M198 370 Q170 328 152 314 M198 370 Q196 316 198 288 M198 370 Q226 324 246 312" fill="none" stroke="#467557" stroke-width="7" stroke-linecap="round"/>
          <path d="M198 370 Q180 334 166 330 M198 370 Q218 336 234 328" fill="none" stroke="#74ab80" stroke-width="5" stroke-linecap="round"/>
        </g>

        <!-- Soft Corner Vignette -->
        <rect width="960" height="540" fill="url(#r1Vignette)" pointer-events="none"/>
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
            api.play('playMatchStrike');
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

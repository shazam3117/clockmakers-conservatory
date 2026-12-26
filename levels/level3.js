/* Room 3: The Horology Workshop (Bell Sequence + Gear Combination + Clock Time Deduction) */
(function (root) {
  'use strict';

  root.GAME_ITEMS = root.GAME_ITEMS || {};
  root.GAME_RECIPES = root.GAME_RECIPES || [];
  root.GAME_LEVELS = root.GAME_LEVELS || [];
  root.GAME_HINTS = root.GAME_HINTS || [];

  root.GAME_ITEMS.large_cog = {
    id: 'large_cog',
    name: 'Large Brass Cog',
    description: 'A heavy master cog recovered from beneath the chime tuning rack.',
    hintNote: 'Combine it with the Small Brass Cog from Room 2.',
    iconInner:
      '<circle cx="24" cy="24" r="14" fill="#d9a756" stroke="#6d4815" stroke-width="2"/>' +
      '<circle cx="24" cy="24" r="6" fill="#23382d"/>' +
      '<g fill="#d9a756" stroke="#6d4815" stroke-width="1">' +
      '<rect x="21" y="5" width="6" height="7" rx="1"/>' +
      '<rect x="21" y="36" width="6" height="7" rx="1"/>' +
      '<rect x="5" y="21" width="7" height="6" rx="1"/>' +
      '<rect x="36" y="21" width="7" height="6" rx="1"/>' +
      '</g>'
  };

  root.GAME_ITEMS.gear_pair = {
    id: 'gear_pair',
    name: 'Meshed Gear Pair',
    description: 'The small and large brass cogs lock together seamlessly, ready to turn the Regulator Clock.',
    hintNote: 'Install this inside the Grandfather Regulator Clock.',
    iconInner:
      '<circle cx="17" cy="28" r="10" fill="#d9a756" stroke="#6d4815" stroke-width="2"/>' +
      '<circle cx="17" cy="28" r="3.5" fill="#23382d"/>' +
      '<circle cx="32" cy="17" r="7.5" fill="#ebd08f" stroke="#6d4815" stroke-width="2"/>' +
      '<circle cx="32" cy="17" r="2.8" fill="#23382d"/>'
  };

  root.GAME_ITEMS.amber_prism = {
    id: 'amber_prism',
    name: 'Amber Prism',
    description: 'A warm honey-tinted triangular crystal cut to focus a sunbeam.',
    hintNote: 'Keep this safe for the Sun Projector in the Observatory.',
    iconInner:
      '<polygon points="24,8 40,36 8,36" fill="#f2b84b" stroke="#7d5318" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<polygon points="24,13 33,33 24,33" fill="#ffe69e" opacity="0.72"/>'
  };

  root.GAME_RECIPES.push({
    ingredients: ['small_cog', 'large_cog'],
    result: 'gear_pair',
    flag: 'r3_gears_combined',
    message: 'The two brass cogs snap together into a perfectly balanced Meshed Gear Pair!'
  });

  root.GAME_HINTS.push(
    {
      id: 'h3_blueprint',
      roomId: 3,
      title: 'Inspect the Regulator Blueprint',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r3_blueprint_read); },
      tiers: [
        'A drafting blueprint is spread across the walnut workbench.',
        'It explains how to unlock the tuning rack drawer and shows Autumn\'s emblem.',
        'Click the blueprint on the left workbench to read it and save it to your Clue Journal.'
      ]
    },
    {
      id: 'h3_chime_rack',
      roomId: 3,
      title: 'Solve the 4-Bell Chime Rack',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r3_chime_solved); },
      tiers: [
        'Four hanging brass bells on the tuning rack are all different sizes.',
        'Ring them from smallest (highest pitch) to largest (deepest pitch).',
        'Tap the bells in exact order: II → IV → I → III to open the secret drawer and collect the Large Brass Cog.'
      ]
    },
    {
      id: 'h3_combine_gears',
      roomId: 3,
      title: 'Mesh Both Brass Cogs',
      prereqsMet: function (s) { return Boolean(s.flags.r3_chime_solved) && s.inventory.indexOf('small_cog') !== -1; },
      isSolved: function (s) { return Boolean(s.flags.r3_gears_combined); },
      tiers: [
        'You are carrying two brass cogs — one from the Potting Gallery and one from the chime rack.',
        'Combine them together inside your satchel.',
        'Click the Small Brass Cog and then click the Large Brass Cog to form the Meshed Gear Pair.'
      ]
    },
    {
      id: 'h3_install_gears',
      roomId: 3,
      title: 'Repair the Grandfather Regulator',
      prereqsMet: function (s) { return Boolean(s.flags.r3_gears_combined); },
      isSolved: function (s) { return Boolean(s.flags.r3_gears_installed); },
      tiers: [
        'The tall Grandfather Regulator Clock has an empty space visible through its glass escapement.',
        'Place your Meshed Gear Pair inside the clock cabinet.',
        'Select the Meshed Gear Pair in your satchel, then click the Grandfather Regulator Clock.'
      ]
    },
    {
      id: 'h3_set_clock',
      roomId: 3,
      title: 'Strike the Observatory Chime',
      prereqsMet: function (s) { return Boolean(s.flags.r3_gears_installed); },
      isSolved: function (s) { return s.unlockedRooms.indexOf(4) !== -1; },
      tiers: [
        'Check the brass pocket watch hanging beside the workbench for the base time.',
        'Add 5 hours and 30 minutes to 1:45, as engraved on the back of the watch.',
        '1:45 + 5 hours 30 minutes = 7:15. Click the Regulator Clock, set it to 7:15, and press Strike Chime!'
      ]
    }
  );

  root.GAME_LEVELS.push({
    id: 3,
    title: 'The Horology Workshop',
    mapNote: 'Chime bells, pocket watch & Grandfather Regulator',
    enterMessage: 'Brass pendulums tick softly in the workshop. Inspect the workbench blueprint and the hanging pocket watch.',

    getObjective: function (state) {
      if (state.unlockedRooms.indexOf(4) !== -1) {
        return 'The spiral gate is open! Click it to ascend to Room 4: The Glass Dome Observatory.';
      }
      if (state.flags.r3_gears_installed) {
        return 'Set the Grandfather Regulator Clock to the Observatory Chime time.';
      }
      if (state.flags.r3_gears_combined) {
        return 'Install the Meshed Gear Pair inside the Grandfather Regulator Clock.';
      }
      return 'Open the Chime Rack drawer, combine both brass cogs, and restart the Regulator Clock.';
    },

    renderSvg: function (state) {
      const f = state.flags;
      const gearsIn = Boolean(f.r3_gears_installed);
      const clockSolved = state.unlockedRooms.indexOf(4) !== -1;
      const chimeSolved = Boolean(f.r3_chime_solved);

      return `
      <svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="The Horology Workshop">
        <defs>
          <linearGradient id="r3Wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#453022"/>
            <stop offset="60%" stop-color="#312117"/>
            <stop offset="100%" stop-color="#1e140e"/>
          </linearGradient>
          <linearGradient id="r3Floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#664830"/>
            <stop offset="100%" stop-color="#332215"/>
          </linearGradient>
          <linearGradient id="r3Brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f5d996"/>
            <stop offset="50%" stop-color="#cc943b"/>
            <stop offset="100%" stop-color="#784f15"/>
          </linearGradient>
          <linearGradient id="r3Sunbeam" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stop-color="#ffe7a6" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#ffe7a6" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="r3Vignette" cx="50%" cy="46%" r="72%">
            <stop offset="52%" stop-color="#120b06" stop-opacity="0"/>
            <stop offset="100%" stop-color="#120b06" stop-opacity="0.52"/>
          </radialGradient>
        </defs>

        <rect width="960" height="408" fill="url(#r3Wall)"/>
        <g stroke="#593f2e" stroke-width="2" opacity="0.4">
          <line x1="120" y1="0" x2="120" y2="408"/>
          <line x1="240" y1="0" x2="240" y2="408"/>
          <line x1="360" y1="0" x2="360" y2="408"/>
          <line x1="480" y1="0" x2="480" y2="408"/>
          <line x1="600" y1="0" x2="600" y2="408"/>
          <line x1="720" y1="0" x2="720" y2="408"/>
        </g>

        <!-- High Warm Workshop Window & Sunbeam -->
        <rect x="64" y="42" width="166" height="98" rx="6" fill="#eed69d" opacity="0.88" stroke="url(#r3Brass)" stroke-width="5"/>
        <line x1="147" y1="42" x2="147" y2="140" stroke="#8f6422" stroke-width="4"/>
        <line x1="64" y1="91" x2="230" y2="91" stroke="#8f6422" stroke-width="4"/>
        <polygon points="68,140 228,140 340,420 24,420" fill="url(#r3Sunbeam)" pointer-events="none"/>

        <!-- Background Craftsman Shelf -->
        <g pointer-events="none" opacity="0.88">
          <rect x="34" y="218" width="212" height="10" rx="2" fill="#6e482b" stroke="#2c1c12" stroke-width="1.5"/>
          <circle cx="72" cy="202" r="14" fill="none" stroke="#c9933c" stroke-width="4" stroke-dasharray="5 3"/>
          <rect x="108" y="192" width="22" height="26" rx="4" fill="#825e42" stroke="#3b2618" stroke-width="1.5"/>
          <rect x="114" y="186" width="10" height="6" rx="2" fill="#c9933c"/>
          <circle cx="170" cy="200" r="16" fill="#523724" stroke="#b88435" stroke-width="2.5"/>
          <circle cx="170" cy="200" r="11" fill="#f5ebd5"/>
          <line x1="170" y1="200" x2="170" y2="192" stroke="#241c15" stroke-width="2"/>
        </g>

        <!-- Floating Warm Dust Motes -->
        <g pointer-events="none" fill="#ffecb8">
          <g transform="translate(110, 175)"><g class="anim-mote" style="animation-delay:0.2s"><circle r="2"/></g></g>
          <g transform="translate(182, 232)"><g class="anim-mote-alt" style="animation-delay:1.4s"><circle r="2.2"/></g></g>
          <g transform="translate(262, 286)"><g class="anim-mote" style="animation-delay:2.6s"><circle r="1.8"/></g></g>
        </g>

        <!-- Plank Floor -->
        <rect y="408" width="960" height="132" fill="url(#r3Floor)"/>
        <rect y="408" width="960" height="16" fill="#140c07" opacity="0.3"/>
        <g stroke="#291a10" stroke-width="1.6" opacity="0.45">
          <line x1="0" y1="444" x2="960" y2="444"/>
          <line x1="0" y1="484" x2="960" y2="484"/>
          <line x1="180" y1="408" x2="140" y2="540"/>
          <line x1="420" y1="408" x2="405" y2="540"/>
          <line x1="680" y1="408" x2="700" y2="540"/>
        </g>
        <line x1="0" y1="408" x2="960" y2="408" stroke="#1f140d" stroke-width="5"/>

        <!-- Contact Shadows -->
        <g fill="rgba(12,7,3,0.36)" pointer-events="none">
          <ellipse cx="170" cy="436" rx="142" ry="12"/>
          <ellipse cx="451" cy="414" rx="112" ry="10"/>
          <ellipse cx="662" cy="422" rx="74" ry="10"/>
        </g>

        <!-- Hanging Pocket Watch Hook (Hotspot) -->
        <g class="hotspot" data-hotspot="pocket_watch_hook" aria-label="Hanging brass pocket watch">
          <rect x="268" y="138" width="52" height="106" rx="8" fill="#5e2420" stroke="#c9933c" stroke-width="3"/>
          <rect x="274" y="144" width="40" height="94" rx="5" fill="#702b26" opacity="0.8"/>
          <circle cx="294" cy="158" r="5" fill="url(#r3Brass)"/>
          <path d="M294 158 L294 178" stroke="#d9a756" stroke-width="2.5"/>
          <circle cx="294" cy="204" r="24" fill="url(#r3Brass)" stroke="#5c3b10" stroke-width="3"/>
          <circle cx="294" cy="204" r="19" fill="#fbf6ec"/>
          <line x1="294" y1="204" x2="303" y2="195" stroke="#1f362b" stroke-width="2.8" stroke-linecap="round"/>
          <line x1="294" y1="204" x2="278" y2="204" stroke="#934529" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="294" cy="204" r="2.2" fill="#241c15"/>
          <rect class="hit-area" x="260" y="132" width="68" height="118" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="294" cy="196" r="36"/>
        </g>

        <!-- Walnut Workbench & Regulator Blueprint (Hotspot) -->
        <g class="hotspot" data-hotspot="blueprint_desk" aria-label="Regulator blueprint on workbench">
          <rect x="26" y="300" width="288" height="22" rx="4" fill="#825632" stroke="#2c1c12" stroke-width="3"/>
          <rect x="32" y="303" width="276" height="4" fill="#ad784c" opacity="0.45"/>
          <rect x="44" y="322" width="18" height="112" fill="#52351f"/>
          <rect x="278" y="322" width="18" height="112" fill="#52351f"/>
          <!-- Cyanotype Blueprint -->
          <polygon points="62,300 248,300 232,262 82,262" fill="#325866" stroke="#e3d2b3" stroke-width="2"/>
          <circle cx="155" cy="281" r="11" fill="none" stroke="#dcebf0" stroke-width="1.5" stroke-dasharray="3 2"/>
          <line x1="94" y1="274" x2="128" y2="274" stroke="#dcebf0" stroke-width="1.5"/>
          <line x1="184" y1="286" x2="218" y2="286" stroke="#dcebf0" stroke-width="1.5"/>
          <!-- Brass Magnifying Glass -->
          <line x1="280" y1="298" x2="296" y2="306" stroke="#52351f" stroke-width="5" stroke-linecap="round"/>
          <circle cx="272" cy="292" r="11" fill="#b7d8e0" opacity="0.72" stroke="url(#r3Brass)" stroke-width="3"/>
          <rect class="hit-area" x="24" y="250" width="290" height="120" rx="10"/>
          <circle class="hotspot-pulse-ring" cx="156" cy="286" r="46"/>
        </g>

        <!-- Chime Tuning Rack with 4 Cast-Bronze Bells (Hotspot) -->
        <g class="hotspot" data-hotspot="chime_rack" aria-label="Four-bell chime tuning rack">
          <rect x="348" y="128" width="206" height="12" rx="4" fill="#825632" stroke="#2d1a0d" stroke-width="2.5"/>
          <rect x="356" y="140" width="10" height="156" fill="#5d3a1f"/>
          <rect x="536" y="140" width="10" height="156" fill="#5d3a1f"/>
          <rect x="346" y="290" width="210" height="120" rx="5" fill="#6b4425" stroke="#2d1a0d" stroke-width="3"/>
          <rect x="366" y="${chimeSolved ? 326 : 312}" width="170" height="36" rx="4" fill="${chimeSolved ? '#8f6038' : '#58371e'}" stroke="#b88435" stroke-width="2"/>
          <circle cx="451" cy="${chimeSolved ? 344 : 330}" r="5.5" fill="url(#r3Brass)"/>

          <!-- Bell I: Med-Large -->
          <g transform="translate(372, 140)">
            <path d="M8 20 C8 6, 30 6, 30 20 L34 52 L4 52 Z" fill="url(#r3Brass)" stroke="#6d4815" stroke-width="2"/>
            <path d="M12 22 C12 14, 18 12, 18 12" stroke="#fff2c2" stroke-width="2.2" fill="none" opacity="0.65" stroke-linecap="round"/>
            <circle cx="19" cy="54" r="3.5" fill="#5c3b10"/>
            <text x="19" y="72" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#ebd08f">I</text>
          </g>
          <!-- Bell II: Smallest -->
          <g transform="translate(418, 140)">
            <path d="M10 14 C10 4, 24 4, 24 14 L27 32 L7 32 Z" fill="url(#r3Brass)" stroke="#6d4815" stroke-width="2"/>
            <circle cx="17" cy="34" r="2.8" fill="#5c3b10"/>
            <text x="17" y="52" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#ebd08f">II</text>
          </g>
          <!-- Bell III: Largest -->
          <g transform="translate(448, 140)">
            <path d="M8 24 C8 6, 40 6, 40 24 L45 66 L3 66 Z" fill="url(#r3Brass)" stroke="#5c3b10" stroke-width="2"/>
            <path d="M13 28 C13 16, 22 13, 22 13" stroke="#fff2c2" stroke-width="2.6" fill="none" opacity="0.65" stroke-linecap="round"/>
            <circle cx="24" cy="68" r="4.5" fill="#5c3b10"/>
            <text x="24" y="86" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#ebd08f">III</text>
          </g>
          <!-- Bell IV: Med-Small -->
          <g transform="translate(500, 140)">
            <path d="M8 17 C8 5, 26 5, 26 17 L29 42 L5 42 Z" fill="url(#r3Brass)" stroke="#6d4815" stroke-width="2"/>
            <circle cx="17" cy="44" r="3" fill="#5c3b10"/>
            <text x="17" y="62" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#ebd08f">IV</text>
          </g>
          <rect class="hit-area" x="342" y="122" width="220" height="292" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="451" cy="200" r="56"/>
        </g>

        <!-- Grandfather Regulator Clock (Hotspot) -->
        <g class="hotspot" data-hotspot="regulator_clock" aria-label="Grandfather Regulator Clock">
          <rect x="596" y="126" width="132" height="292" rx="6" fill="#543620" stroke="#24150b" stroke-width="4"/>
          <path d="M588 126 Q662 66 736 126 Z" fill="#6b4425" stroke="#24150b" stroke-width="4"/>
          <circle cx="662" cy="70" r="8" fill="url(#r3Brass)" stroke="#5c3b10" stroke-width="1.5"/>
          <!-- Clock Dial -->
          <circle cx="662" cy="178" r="42" fill="url(#r3Brass)" stroke="#4f330d" stroke-width="3"/>
          <circle cx="662" cy="178" r="35" fill="#fbf6ec"/>
          ${clockSolved ? `
            <line x1="662" y1="178" x2="651" y2="195" stroke="#1f362b" stroke-width="4" stroke-linecap="round"/>
            <line x1="662" y1="178" x2="688" y2="178" stroke="#934529" stroke-width="3" stroke-linecap="round"/>
          ` : `
            <line x1="662" y1="178" x2="662" y2="154" stroke="#1f362b" stroke-width="4" stroke-linecap="round"/>
            <line x1="662" y1="178" x2="662" y2="148" stroke="#934529" stroke-width="2.6" stroke-linecap="round"/>
          `}
          <circle cx="662" cy="178" r="4" fill="#b88435"/>

          <!-- Glass Escapement Window -->
          <rect x="618" y="236" width="88" height="148" rx="4" fill="#1b2620" stroke="url(#r3Brass)" stroke-width="3"/>
          <line x1="628" y1="248" x2="646" y2="306" stroke="#ffffff" stroke-width="3" opacity="0.16"/>
          ${gearsIn ? `
            <g transform="translate(662, 240)">
              <g class="${clockSolved ? 'anim-pendulum' : ''}">
                <line x1="0" y1="0" x2="0" y2="112" stroke="#d9a756" stroke-width="3"/>
                <circle cx="0" cy="116" r="14" fill="url(#r3Brass)" stroke="#5c3b10" stroke-width="2"/>
              </g>
            </g>
            <g transform="translate(652, 286)">
              <g class="${clockSolved ? 'anim-spin' : ''}">
                <circle cx="0" cy="0" r="22" fill="none" stroke="#d9a756" stroke-width="6" stroke-dasharray="7 5"/>
                <circle cx="0" cy="0" r="10" fill="#b88435"/>
              </g>
            </g>
            <g transform="translate(679, 318)">
              <g class="${clockSolved ? 'anim-spin-rev' : ''}">
                <circle cx="0" cy="0" r="15" fill="none" stroke="#ebd08f" stroke-width="5" stroke-dasharray="5 4"/>
                <circle cx="0" cy="0" r="6" fill="#d9a756"/>
              </g>
            </g>
          ` : `
            <circle cx="652" cy="286" r="5" fill="#4f4134"/>
            <circle cx="678" cy="316" r="4" fill="#4f4134"/>
            <text x="662" y="366" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" fill="#a79881">Gears missing</text>
          `}
          <rect class="hit-area" x="588" y="76" width="148" height="346" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="662" cy="240" r="56"/>
        </g>

        <!-- Spiral Observatory Gate to Room 4 (Hotspot) -->
        <g class="hotspot" data-hotspot="observatory_gate" aria-label="Iron spiral gate to Observatory">
          <path d="M766 410 L766 168 Q842 106 918 168 L918 410 Z" fill="#3a4540" stroke="#1e2421" stroke-width="4"/>
          <path d="M780 410 L780 176 Q842 126 904 176 L904 410 Z" fill="${clockSolved ? '#c5e2e8' : '#1b2421'}"/>
          ${clockSolved ? `
            <circle cx="842" cy="236" r="46" fill="#fff0bf" opacity="0.68" class="anim-glow-pulse"/>
            <path d="M792 406 L810 382 L874 382 L892 406 Z" fill="#b8aa90"/>
            <path d="M806 382 L820 360 L864 360 L878 382 Z" fill="#cbbda4"/>
            <path d="M820 360 L832 340 L852 340 L864 360 Z" fill="#dbd0ba"/>
            <text x="842" y="324" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#1f362b">ENTER →</text>
          ` : `
            <g stroke="#292d2b" stroke-width="6">
              <line x1="802" y1="158" x2="802" y2="410"/>
              <line x1="828" y1="146" x2="828" y2="410"/>
              <line x1="856" y1="146" x2="856" y2="410"/>
              <line x1="882" y1="158" x2="882" y2="410"/>
              <line x1="780" y1="276" x2="904" y2="276"/>
            </g>
            <circle cx="842" cy="276" r="14" fill="url(#r3Brass)" stroke="#5b3a12" stroke-width="2"/>
          `}
          <rect class="hit-area" x="760" y="114" width="164" height="302" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="842" cy="276" r="52"/>
        </g>

        <rect width="960" height="540" fill="url(#r3Vignette)" pointer-events="none"/>
      </svg>`;
    },

    hotspots: [
      {
        id: 'blueprint_desk',
        onClick: function (_state, _selected, api) {
          api.setFlag('r3_blueprint_read', true);
          api.openInspect({
            eyebrow: 'Room 3 · Workbench Blueprint',
            title: 'Regulator & Chime Schematic',
            badge: 'Autumn = Acorn (3)',
            svg:
              '<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">' +
              '<rect width="360" height="120" fill="#2c4e59"/>' +
              '<rect x="18" y="14" width="324" height="92" rx="8" fill="none" stroke="#dcebf0" stroke-width="2" stroke-dasharray="6 4"/>' +
              '<text x="180" y="42" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700" fill="#f7eedc">1. Ring bells: Smallest → Largest</text>' +
              '<text x="180" y="64" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700" fill="#f7eedc">2. Mesh both brass cogs → Regulator</text>' +
              '<text x="180" y="90" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#ebd08f">AUTUMN (3) · ACORN</text>' +
              '</svg>',
            html:
              '<em>"To open the tuning drawer, sound the four brass bells from <strong>smallest to largest</strong> (highest pitch to deepest pitch). Then mesh the two brass cogs and place them inside the Grandfather Regulator."</em><br><br>' +
              '<strong>Third Seasonal Emblem:</strong> Autumn is represented by the <strong>Acorn</strong>.',
            journal: {
              id: 'j3_blueprint',
              roomId: 3,
              title: 'Blueprint & Autumn Emblem',
              badge: 'Autumn = Acorn',
              text: 'Ring the 4 bells <strong>smallest → largest</strong>, mesh both cogs, and set the Regulator. Seasonal Emblem #3: <strong>Autumn = Acorn</strong>.'
            }
          });
        }
      },
      {
        id: 'pocket_watch_hook',
        onClick: function (_state, _selected, api) {
          api.setFlag('r3_watch_read', true);
          api.openInspect({
            eyebrow: 'Room 3 · Pocket Watch',
            title: 'Engraved Brass Watch',
            badge: '1:45 + 5h 30m',
            svg:
              '<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">' +
              '<rect width="360" height="120" fill="#23382d"/>' +
              '<circle cx="118" cy="60" r="42" fill="#d9a756" stroke="#6f4812" stroke-width="4"/>' +
              '<circle cx="118" cy="60" r="35" fill="#fbf6ec"/>' +
              '<line x1="118" y1="60" x2="132" y2="44" stroke="#1f362b" stroke-width="4" stroke-linecap="round"/>' +
              '<line x1="118" y1="60" x2="90" y2="60" stroke="#934529" stroke-width="3" stroke-linecap="round"/>' +
              '<circle cx="118" cy="60" r="3.5" fill="#241c15"/>' +
              '<text x="234" y="54" text-anchor="middle" font-family="monospace" font-size="18" font-weight="700" fill="#ebd08f">1:45</text>' +
              '<text x="234" y="76" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#f7eedc">+ 5 hrs 30 mins</text>' +
              '</svg>',
            html: 'The pocket watch is stopped at <strong>1:45</strong>.<br><br>Engraved on its back cover:<br><em>"Add <strong>5 hours and 30 minutes</strong> for the Observatory Chime."</em>',
            journal: {
              id: 'j3_watch',
              roomId: 3,
              title: 'Pocket Watch Engraving',
              badge: '1:45 + 5:30',
              text: 'Watch stopped at <strong>1:45</strong>. Add <strong>5 hours and 30 minutes</strong> for the Observatory Chime.'
            }
          });
        }
      },
      {
        id: 'chime_rack',
        onClick: function (state, _selected, api) {
          if (state.flags.r3_chime_solved) {
            api.play('playClick');
            api.setMessage('The secret drawer beneath the chime rack is already open.', 'info');
            return;
          }
          api.openChimeModal({
            onSuccess: function () {
              api.setFlag('r3_chime_solved', true);
              api.addItem('large_cog');
              api.setMessage('The chime drawer glides open! Inside waits the Large Brass Cog.', 'success');
            }
          });
        }
      },
      {
        id: 'regulator_clock',
        onClick: function (state, selected, api) {
          if (state.unlockedRooms.indexOf(4) !== -1) {
            api.play('playClick');
            api.setMessage('The Regulator ticks steadily at 7:15, keeping the Observatory gate open.', 'info');
            return;
          }
          if (!state.flags.r3_gears_installed) {
            if (selected === 'gear_pair') {
              api.removeItem('gear_pair');
              api.setFlag('r3_gears_installed', true);
              api.play('playGearTurn');
              api.play('playUnlock');
              api.setMessage('You slip the Meshed Gear Pair into the escapement! Click the Regulator again to set the chime time.', 'success');
              return;
            }
            if (selected === 'small_cog' || selected === 'large_cog') {
              api.play('playError');
              api.setMessage('One cog alone won\'t bridge the gap — combine both brass cogs inside your satchel first!', 'info');
              return;
            }
            api.play('playClick');
            api.setMessage('The Regulator Clock\'s glass case shows two empty spindles waiting for a meshed pair of brass gears.', 'info');
            return;
          }
          api.openClockModal({
            onSuccess: function () {
              api.unlockRoom(4);
              api.addItem('amber_prism');
              api.addJournal({
                id: 'j3_clock_solved',
                roomId: 3,
                title: 'Observatory Chime Set',
                badge: '7:15',
                text: 'Regulator Clock chimed at <strong>7:15</strong>, opening the spiral gate to the Observatory and releasing an Amber Prism.'
              });
              api.setMessage('The Regulator chimes 7:15! The Observatory gate unlocks and an Amber Prism slides into your hand.', 'success');
            }
          });
        }
      },
      {
        id: 'observatory_gate',
        onClick: function (state, _selected, api) {
          if (state.unlockedRooms.indexOf(4) !== -1) {
            api.goToRoom(4);
            return;
          }
          api.play('playError');
          api.setMessage('The wrought-iron spiral gate is latched shut. Set the Grandfather Regulator Clock to unlatch it.', 'info');
        }
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);

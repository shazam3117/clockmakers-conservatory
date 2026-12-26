/* Room 2: The Potting Gallery (Observation + Lock + First Item Combination) */
(function (root) {
  'use strict';

  root.GAME_ITEMS = root.GAME_ITEMS || {};
  root.GAME_RECIPES = root.GAME_RECIPES || [];
  root.GAME_LEVELS = root.GAME_LEVELS || [];
  root.GAME_HINTS = root.GAME_HINTS || [];

  root.GAME_ITEMS.empty_can = {
    id: 'empty_can',
    name: 'Empty Copper Can',
    description: 'A well-worn copper watering can. Light as air and completely dry.',
    hintNote: 'Fill it with rainwater from the brass barrel tap.',
    iconInner:
      '<path d="M14 20 L30 20 L28 36 L16 36 Z" fill="#c97d4d" stroke="#6d3a1c" stroke-width="2"/>' +
      '<path d="M30 24 L40 16" stroke="#c97d4d" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M14 22 C7 22, 7 32, 16 32" fill="none" stroke="#8f4c27" stroke-width="2.6"/>' +
      '<ellipse cx="22" cy="20" rx="8" ry="2.5" fill="#703d1f"/>'
  };

  root.GAME_ITEMS.water_can = {
    id: 'water_can',
    name: 'Watering Can',
    description: 'Filled to the brim with cool, clear rainwater from the conservatory barrel.',
    hintNote: 'Pure rainwater alone may not wake a dormant Glassbud Vine — check your notes!',
    iconInner:
      '<path d="M14 20 L30 20 L28 36 L16 36 Z" fill="#c97d4d" stroke="#6d3a1c" stroke-width="2"/>' +
      '<path d="M30 24 L40 16" stroke="#c97d4d" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M14 22 C7 22, 7 32, 16 32" fill="none" stroke="#8f4c27" stroke-width="2.6"/>' +
      '<ellipse cx="22" cy="20" rx="8" ry="2.5" fill="#6cc1d4"/>' +
      '<circle cx="40" cy="12" r="2.2" fill="#8ad8eb"/>'
  };

  root.GAME_ITEMS.plant_tonic = {
    id: 'plant_tonic',
    name: 'Golden Plant Tonic',
    description: 'A corked glass vial holding shimmering botanical concentrate.',
    hintNote: 'Combine this with rainwater in your satchel before pouring!',
    iconInner:
      '<rect x="20" y="9" width="8" height="6" rx="1.5" fill="#8f5c34"/>' +
      '<path d="M19 15 L29 15 L35 34 Q35 39 24 39 Q13 39 13 34 Z" fill="#f3c65f" stroke="#7d5318" stroke-width="2"/>' +
      '<path d="M18 27 Q24 23 30 27" fill="none" stroke="#fff5cf" stroke-width="2.2" opacity="0.8"/>'
  };

  root.GAME_ITEMS.enriched_elixir = {
    id: 'enriched_elixir',
    name: 'Enriched Elixir',
    description: 'Rainwater infused with Golden Plant Tonic. It sparkles softly like morning dew.',
    hintNote: 'Pour this on the dormant silver Glassbud Vine blocking the Workshop Archway.',
    iconInner:
      '<path d="M13 21 L29 21 L27 37 L15 37 Z" fill="#c97d4d" stroke="#6d3a1c" stroke-width="2"/>' +
      '<path d="M29 25 L39 17" stroke="#c97d4d" stroke-width="3.2" stroke-linecap="round"/>' +
      '<ellipse cx="21" cy="21" rx="8" ry="2.5" fill="#f7da74"/>' +
      '<circle cx="34" cy="11" r="2.5" fill="#fff2a8"/>' +
      '<circle cx="41" cy="13" r="2" fill="#a2e8b4"/>' +
      '<circle cx="22" cy="12" r="2" fill="#fff2a8"/>'
  };

  root.GAME_ITEMS.small_cog = {
    id: 'small_cog',
    name: 'Small Brass Cog',
    description: 'A finely toothed brass clock gear revealed inside the blooming Glassbud flower.',
    hintNote: 'Save this gear — the Horology Workshop ahead will need it!',
    iconInner:
      '<circle cx="24" cy="24" r="10" fill="#d9a756" stroke="#6d4815" stroke-width="2"/>' +
      '<circle cx="24" cy="24" r="4" fill="#23382d"/>' +
      '<g fill="#d9a756" stroke="#6d4815" stroke-width="1">' +
      '<rect x="21.5" y="9" width="5" height="6" rx="1"/>' +
      '<rect x="21.5" y="33" width="5" height="6" rx="1"/>' +
      '<rect x="9" y="21.5" width="6" height="5" rx="1"/>' +
      '<rect x="33" y="21.5" width="6" height="5" rx="1"/>' +
      '</g>'
  };

  root.GAME_RECIPES.push({
    ingredients: ['water_can', 'plant_tonic'],
    result: 'enriched_elixir',
    flag: 'r2_elixir_mixed',
    message: 'You swirl the Golden Plant Tonic into the rainwater — it gleams into Enriched Elixir!'
  });

  root.GAME_HINTS.push(
    {
      id: 'h2_seed_chart',
      roomId: 2,
      title: 'Check the Botanical Seed Chart',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r2_chart_read); },
      tiers: [
        'A painted wooden chart hangs on the glass wall just above the potting bench.',
        'It explains which color order unlocks the Herbarium Cabinet and shows Summer\'s emblem.',
        'Click the Seed Chart on the left side of the Potting Gallery to read it and save it to your Clue Journal.'
      ]
    },
    {
      id: 'h2_cabinet',
      roomId: 2,
      title: 'Open the Herbarium Cabinet',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r2_cabinet_open); },
      tiers: [
        'Look closely at the three groups of potted blossoms along the sunlit shelves.',
        'Count the blossoms in the Seed Chart order: Terracotta tulips → Golden marigolds → Teal bellflowers.',
        'There are 3 terracotta, 5 golden, and 2 teal blossoms. Click the Herbarium Cabinet lock and enter 3-5-2 to get the Golden Plant Tonic.'
      ]
    },
    {
      id: 'h2_empty_can',
      roomId: 2,
      title: 'Pick Up the Watering Can',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r2_got_can); },
      tiers: [
        'Something made of copper rests on the wooden potting bench.',
        'You will need a vessel to carry rainwater from the brass tap.',
        'Click the Empty Copper Can resting on the potting bench to add it to your satchel.'
      ]
    },
    {
      id: 'h2_fill_can',
      roomId: 2,
      title: 'Fill the Copper Can',
      prereqsMet: function (s) { return Boolean(s.flags.r2_got_can); },
      isSolved: function (s) { return Boolean(s.flags.r2_can_filled); },
      tiers: [
        'Spot the brass spigot attached to the oak rain barrel on the right.',
        'Select your Empty Copper Can from the satchel and use it at the water barrel tap.',
        'Click the Empty Copper Can, then click the rain-barrel tap to fill it with rainwater.'
      ]
    },
    {
      id: 'h2_combine',
      roomId: 2,
      title: 'Brew the Enriched Elixir',
      prereqsMet: function (s) { return Boolean(s.flags.r2_can_filled && s.flags.r2_cabinet_open); },
      isSolved: function (s) { return Boolean(s.flags.r2_elixir_mixed); },
      tiers: [
        'You can combine two items right inside your satchel!',
        'Mix the rainwater with the botanical vial you found in the Herbarium Cabinet.',
        'Select the Watering Can in your satchel, then click the Golden Plant Tonic (in either order) to create Enriched Elixir.'
      ]
    },
    {
      id: 'h2_bloom_vine',
      roomId: 2,
      title: 'Awaken the Glassbud Vine',
      prereqsMet: function (s) { return Boolean(s.flags.r2_elixir_mixed); },
      isSolved: function (s) { return s.unlockedRooms.indexOf(3) !== -1; },
      tiers: [
        'A dormant silver vine twists out of a terracotta planter and across the Workshop Archway.',
        'Select your Enriched Elixir and pour it into the Glassbud planter.',
        'Click Enriched Elixir in your satchel, then click the silver-vine planter on the right. It will bloom, unlock Room 3, and reveal a Small Brass Cog!'
      ]
    }
  );

  root.GAME_LEVELS.push({
    id: 2,
    title: 'The Potting Gallery',
    mapNote: 'Blossom shelves, Herbarium Cabinet & Glassbud Vine',
    enterMessage: 'Sunlight streams across rows of potted blooms. Look closely at the colors and quantities on the shelves.',

    getObjective: function (state) {
      if (state.unlockedRooms.indexOf(3) !== -1) {
        return 'The Workshop Archway is clear! Click it to enter Room 3: The Horology Workshop.';
      }
      if (state.flags.r2_elixir_mixed) {
        return 'Pour the Enriched Elixir onto the dormant Glassbud Vine planter.';
      }
      if (state.flags.r2_cabinet_open && state.flags.r2_can_filled) {
        return 'Combine the Watering Can and Golden Plant Tonic inside your satchel.';
      }
      return 'Unlock the Herbarium Cabinet, fill the watering can, and awaken the Glassbud Vine.';
    },

    renderSvg: function (state) {
      const f = state.flags;
      const cabOpen = Boolean(f.r2_cabinet_open);
      const gotCan = Boolean(f.r2_got_can);
      const vineBloomed = state.unlockedRooms.indexOf(3) !== -1;

      /* Helper to draw crisp countable blossoms */
      function tulip(x, y) {
        return `<g transform="translate(${x},${y})">
          <path d="M0 0 Q0 -14 0 -22" stroke="#3c6e47" stroke-width="2.6" fill="none"/>
          <path d="M-8 -22 C-10 -34, 0 -38, 0 -32 C0 -38, 10 -34, 8 -22 C6 -16, -6 -16, -8 -22 Z" fill="#c95b38" stroke="#6d2914" stroke-width="1.4"/>
          <path d="M-3 -22 C-3 -30, 3 -30, 3 -22" fill="#e67f58"/>
        </g>`;
      }
      function marigold(x, y) {
        return `<g transform="translate(${x},${y})">
          <path d="M0 0 L0 -20" stroke="#3c6e47" stroke-width="2.4"/>
          <circle cx="0" cy="-26" r="9.5" fill="#e5a229" stroke="#80520d" stroke-width="1.3"/>
          <circle cx="-4" cy="-29" r="3.5" fill="#f7c84d"/>
          <circle cx="4" cy="-29" r="3.5" fill="#f7c84d"/>
          <circle cx="0" cy="-23" r="3.5" fill="#f7c84d"/>
          <circle cx="0" cy="-26" r="2.8" fill="#a86414"/>
        </g>`;
      }
      function bellflower(x, y) {
        return `<g transform="translate(${x},${y})">
          <path d="M0 0 Q-3 -16 0 -24" stroke="#3c6e47" stroke-width="2.4" fill="none"/>
          <path d="M-8 -22 C-8 -33, 8 -33, 8 -22 L10 -15 L-10 -15 Z" fill="#3c9499" stroke="#1b4d52" stroke-width="1.4"/>
          <circle cx="0" cy="-14" r="2.2" fill="#cdebf0"/>
        </g>`;
      }

      return `
      <svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="The Potting Gallery">
        <defs>
          <linearGradient id="r2Glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#a8d1c8"/>
            <stop offset="55%" stop-color="#d8ebd9"/>
            <stop offset="100%" stop-color="#96bda2"/>
          </linearGradient>
          <linearGradient id="r2Floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8b7d6b"/>
            <stop offset="100%" stop-color="#5d5143"/>
          </linearGradient>
        </defs>

        <!-- Glass Conservatory Backdrop -->
        <rect width="960" height="404" fill="url(#r2Glass)"/>
        <!-- Soft exterior garden silhouettes -->
        <g fill="#5b8b6d" opacity="0.32">
          <circle cx="120" cy="240" r="88"/>
          <circle cx="260" cy="220" r="100"/>
          <circle cx="470" cy="236" r="92"/>
          <circle cx="670" cy="212" r="110"/>
          <circle cx="880" cy="240" r="95"/>
        </g>

        <!-- Conservatory Mullions -->
        <g stroke="#294738" stroke-width="8">
          <line x1="0" y1="150" x2="960" y2="150"/>
          <line x1="160" y1="0" x2="160" y2="404"/>
          <line x1="395" y1="0" x2="395" y2="404"/>
          <line x1="635" y1="0" x2="635" y2="404"/>
        </g>
        <rect y="330" width="960" height="74" fill="#3a5244"/>
        <rect y="324" width="960" height="10" fill="#5e7d69"/>

        <!-- Stone Floor -->
        <rect y="404" width="960" height="136" fill="url(#r2Floor)"/>
        <g stroke="#433a2e" stroke-width="2" opacity="0.45">
          <line x1="0" y1="446" x2="960" y2="446"/>
          <line x1="0" y1="494" x2="960" y2="494"/>
          <line x1="140" y1="404" x2="100" y2="540"/>
          <line x1="330" y1="404" x2="310" y2="540"/>
          <line x1="540" y1="404" x2="555" y2="540"/>
          <line x1="760" y1="404" x2="800" y2="540"/>
        </g>

        <!-- Seed Chart (Hotspot) -->
        <g class="hotspot" data-hotspot="seed_chart" aria-label="Botanical seed chart">
          <rect x="28" y="88" width="114" height="134" rx="7" fill="#7d532b" stroke="#3f2611" stroke-width="3"/>
          <rect x="38" y="98" width="94" height="114" rx="3" fill="#f7eedc"/>
          <circle cx="85" cy="116" r="10" fill="#f0b953" stroke="#996414" stroke-width="1.5"/>
          <text x="85" y="140" text-anchor="middle" font-family="Georgia,serif" font-size="10" font-weight="700" fill="#294738">Cabinet Code</text>
          <circle cx="62" cy="164" r="8" fill="#c95b38"/>
          <path d="M74 164 H80" stroke="#4f4134" stroke-width="1.6"/>
          <circle cx="86" cy="164" r="8" fill="#e5a229"/>
          <path d="M98 164 H104" stroke="#4f4134" stroke-width="1.6"/>
          <circle cx="110" cy="164" r="8" fill="#3c9499"/>
          <text x="85" y="192" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="700" fill="#5b4628">SUMMER · SUN</text>
          <rect class="hit-area" x="22" y="82" width="126" height="146" rx="10"/>
          <circle class="hotspot-pulse-ring" cx="85" cy="155" r="46"/>
        </g>

        <!-- Flower Shelves (Hotspot for close-up counting) -->
        <g class="hotspot" data-hotspot="flower_shelves" aria-label="Potted flower shelves">
          <!-- Wooden Shelf Units -->
          <rect x="178" y="168" width="204" height="14" rx="3" fill="#7c5230" stroke="#3c2310" stroke-width="2"/>
          <rect x="178" y="268" width="204" height="14" rx="3" fill="#7c5230" stroke="#3c2310" stroke-width="2"/>
          <rect x="184" y="182" width="10" height="86" fill="#5d3a1f"/>
          <rect x="366" y="182" width="10" height="86" fill="#5d3a1f"/>

          <!-- Terracotta Pot with 3 Tulips -->
          <path d="M198 168 L206 138 L266 138 L274 168 Z" fill="#b85d3b" stroke="#6c2e19" stroke-width="2"/>
          ${tulip(218, 138)}${tulip(236, 138)}${tulip(254, 138)}

          <!-- Teal Pot with 2 Bellflowers -->
          <path d="M294 168 L302 140 L356 140 L364 168 Z" fill="#3e7a7e" stroke="#1c4447" stroke-width="2"/>
          ${bellflower(318, 140)}${bellflower(340, 140)}

          <!-- Wide Planter with 5 Golden Marigolds -->
          <path d="M204 268 L212 238 L348 238 L356 268 Z" fill="#8f6422" stroke="#4a310d" stroke-width="2"/>
          ${marigold(228, 238)}${marigold(254, 238)}${marigold(280, 238)}${marigold(306, 238)}${marigold(332, 238)}

          <rect class="hit-area" x="172" y="96" width="216" height="190" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="280" cy="196" r="64"/>
        </g>

        <!-- Potting Bench & Empty Copper Can (Hotspot) -->
        <g class="hotspot" data-hotspot="potting_bench" aria-label="Wooden potting bench">
          <rect x="30" y="346" width="328" height="18" rx="3" fill="#8b5c34" stroke="#3c2310" stroke-width="2"/>
          <rect x="44" y="364" width="18" height="90" fill="#5e3a1f"/>
          <rect x="326" y="364" width="18" height="90" fill="#5e3a1f"/>
          <rect x="52" y="424" width="284" height="12" fill="#6b4425"/>
          <!-- Soil bags & trowel -->
          <ellipse cx="102" cy="340" rx="34" ry="12" fill="#6b5139" stroke="#3e2d1d" stroke-width="1.8"/>
          <path d="M254 344 L298 336" stroke="#7c8782" stroke-width="6" stroke-linecap="round"/>
          ${!gotCan ? `
            <!-- Empty Copper Watering Can -->
            <g transform="translate(154, 294)">
              <path d="M12 16 L46 16 L42 52 L16 52 Z" fill="#cf804d" stroke="#6a3819" stroke-width="2.4"/>
              <path d="M46 26 L68 8" stroke="#cf804d" stroke-width="6" stroke-linecap="round"/>
              <ellipse cx="69" cy="8" rx="5" ry="3.5" fill="#9c562c"/>
              <path d="M12 22 C-2 22, -2 44, 15 44" fill="none" stroke="#8c4b24" stroke-width="4.5"/>
              <ellipse cx="29" cy="16" rx="17" ry="4" fill="#6e3c1d"/>
            </g>
          ` : ''}
          <rect class="hit-area" x="26" y="286" width="336" height="172" rx="10"/>
          <circle class="hotspot-pulse-ring" cx="188" cy="336" r="46"/>
        </g>

        <!-- Herbarium Cabinet with 3-Digit Lock (Hotspot) -->
        <g class="hotspot" data-hotspot="herbarium_cabinet" aria-label="Herbarium Cabinet">
          <rect x="414" y="138" width="168" height="270" rx="6" fill="#5e3e24" stroke="#2d1a0d" stroke-width="4"/>
          <rect x="406" y="128" width="184" height="16" rx="4" fill="#7c5230" stroke="#2d1a0d" stroke-width="2"/>
          ${cabOpen ? `
            <rect x="426" y="152" width="144" height="242" fill="#2c1d12"/>
            <rect x="426" y="226" width="144" height="8" fill="#5e3e24"/>
            <rect x="426" y="308" width="144" height="8" fill="#5e3e24"/>
            <!-- Swung doors -->
            <rect x="380" y="152" width="44" height="242" fill="#6b4425" stroke="#2d1a0d" stroke-width="2"/>
            <rect x="572" y="152" width="44" height="242" fill="#6b4425" stroke="#2d1a0d" stroke-width="2"/>
            <!-- Empty glow where tonic stood -->
            <circle cx="498" cy="280" r="18" fill="#f3c65f" opacity="0.22"/>
            <text x="498" y="355" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#ebd08f">Unlocked</text>
          ` : `
            <rect x="426" y="152" width="70" height="242" fill="#744d2d" stroke="#3c2310" stroke-width="2"/>
            <rect x="500" y="152" width="70" height="242" fill="#744d2d" stroke="#3c2310" stroke-width="2"/>
            <rect x="438" y="170" width="46" height="90" fill="#a2c4b8" opacity="0.48" stroke="#d9a756" stroke-width="2"/>
            <rect x="512" y="170" width="46" height="90" fill="#a2c4b8" opacity="0.48" stroke="#d9a756" stroke-width="2"/>
            <!-- 3-Digit Brass Lock Plate -->
            <rect x="470" y="274" width="56" height="36" rx="6" fill="#d9a756" stroke="#5b3a12" stroke-width="2.5"/>
            <rect x="478" y="284" width="11" height="16" rx="2" fill="#1e2d24"/>
            <rect x="492" y="284" width="11" height="16" rx="2" fill="#1e2d24"/>
            <rect x="506" y="284" width="11" height="16" rx="2" fill="#1e2d24"/>
            <text x="483.5" y="296" text-anchor="middle" font-family="monospace" font-size="10" fill="#ebd08f">?</text>
            <text x="497.5" y="296" text-anchor="middle" font-family="monospace" font-size="10" fill="#ebd08f">?</text>
            <text x="511.5" y="296" text-anchor="middle" font-family="monospace" font-size="10" fill="#ebd08f">?</text>
          `}
          <rect class="hit-area" x="404" y="126" width="188" height="286" rx="10"/>
          <circle class="hotspot-pulse-ring" cx="498" cy="292" r="46"/>
        </g>

        <!-- Rain Barrel & Brass Water Tap (Hotspot) -->
        <g class="hotspot" data-hotspot="water_faucet" aria-label="Rain barrel with brass water tap">
          <ellipse cx="648" cy="306" rx="44" ry="12" fill="#5e3e24" stroke="#2d1a0d" stroke-width="2.5"/>
          <ellipse cx="648" cy="306" rx="36" ry="8" fill="#4f9db0"/>
          <path d="M604 306 Q596 364 606 418 Q648 430 690 418 Q700 364 692 306 Z" fill="#78502e" stroke="#2d1a0d" stroke-width="3"/>
          <path d="M602 332 Q648 342 694 332" fill="none" stroke="#454a4d" stroke-width="5"/>
          <path d="M601 388 Q648 398 695 388" fill="none" stroke="#454a4d" stroke-width="5"/>
          <!-- Brass Spigot -->
          <rect x="640" y="352" width="16" height="14" rx="3" fill="#d9a756" stroke="#6d4815" stroke-width="2"/>
          <path d="M654 358 H676 V368" fill="none" stroke="#d9a756" stroke-width="6" stroke-linecap="round"/>
          <rect x="668" y="346" width="14" height="5" rx="2" fill="#ebd08f"/>
          <circle cx="676" cy="376" r="3" fill="#8ad8eb"/>
          <rect class="hit-area" x="596" y="294" width="108" height="136" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="656" cy="360" r="38"/>
        </g>

        <!-- Workshop Archway to Room 3 (Hotspot) -->
        <g class="hotspot" data-hotspot="workshop_arch" aria-label="Archway to the Horology Workshop">
          <path d="M744 408 L744 166 Q830 100 916 166 L916 408 Z" fill="#8f6422" stroke="#472f10" stroke-width="4"/>
          <path d="M760 408 L760 176 Q830 120 900 176 L900 408 Z" fill="${vineBloomed ? '#34473d' : '#1b2621'}"/>
          ${vineBloomed ? `
            <circle cx="830" cy="252" r="46" fill="#e8c36b" opacity="0.28"/>
            <circle cx="830" cy="252" r="22" fill="none" stroke="#d9a756" stroke-width="4" stroke-dasharray="8 5" class="anim-spin"/>
            <text x="830" y="376" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#ebd08f">ENTER →</text>
          ` : `
            <!-- Dormant silver vine tendrils tangled across latch -->
            <path d="M760 398 Q786 300 842 292 Q876 288 898 258 M768 356 Q822 330 894 342" fill="none" stroke="#99a8a2" stroke-width="8" stroke-linecap="round"/>
            <path d="M764 388 Q798 286 854 274 M776 332 Q816 244 868 232" fill="none" stroke="#768781" stroke-width="4.5" stroke-linecap="round"/>
            <text x="830" y="390" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" fill="#cbd8cc">Sealed by vine</text>
          `}
          <rect class="hit-area" x="738" y="114" width="184" height="300" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="830" cy="296" r="52"/>
        </g>

        <!-- Glassbud Vine Planter (Hotspot) -->
        <g class="hotspot" data-hotspot="glassbud_pot" aria-label="Glassbud Vine planter">
          <path d="M708 422 L720 368 L788 368 L800 422 Z" fill="#b85d3b" stroke="#6c2e19" stroke-width="2.5"/>
          <ellipse cx="754" cy="368" rx="34" ry="8" fill="#463122"/>
          ${vineBloomed ? `
            <path d="M754 366 Q734 316 742 268 Q752 222 738 190" fill="none" stroke="#4f8a5e" stroke-width="6" stroke-linecap="round"/>
            <g class="anim-bob">
              <circle cx="742" cy="264" r="20" fill="#fce89a" stroke="#b88435" stroke-width="2.5"/>
              <circle cx="742" cy="264" r="9" fill="#d9a756"/>
              <circle cx="722" cy="300" r="11" fill="#7ec293"/>
              <circle cx="766" cy="290" r="10" fill="#7ec293"/>
            </g>
          ` : `
            <path d="M754 366 Q736 330 752 292 Q768 256 756 232" fill="none" stroke="#96a8a0" stroke-width="6" stroke-linecap="round"/>
            <circle cx="756" cy="228" r="14" fill="#c2d1cb" stroke="#6e7f78" stroke-width="2"/>
          `}
          <rect class="hit-area" x="702" y="212" width="104" height="214" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="754" cy="322" r="46"/>
        </g>
      </svg>`;
    },

    hotspots: [
      {
        id: 'seed_chart',
        onClick: function (_state, _selected, api) {
          api.setFlag('r2_chart_read', true);
          api.openInspect({
            eyebrow: 'Room 2 · Botanical Chart',
            title: 'Blossom Counting Chart',
            badge: 'Summer = Sun (2)',
            svg:
              '<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">' +
              '<rect width="360" height="120" fill="#23382d"/>' +
              '<rect x="44" y="16" width="272" height="88" rx="10" fill="#f7eedc" stroke="#d9a756" stroke-width="3"/>' +
              '<circle cx="110" cy="52" r="15" fill="#c95b38"/><text x="110" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#6c2e19">Terracotta</text>' +
              '<text x="145" y="57" text-anchor="middle" font-size="18" fill="#4f4134">→</text>' +
              '<circle cx="180" cy="52" r="15" fill="#e5a229"/><text x="180" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#7c520c">Gold</text>' +
              '<text x="215" y="57" text-anchor="middle" font-size="18" fill="#4f4134">→</text>' +
              '<circle cx="250" cy="52" r="15" fill="#3c9499"/><text x="250" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#1b4d52">Teal</text>' +
              '<text x="180" y="99" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#8f6422">SUMMER (2) · SUN</text>' +
              '</svg>',
            html:
              '<strong>Herbarium Cabinet Code:</strong> Count the blossoms on the shelves in this exact order:<br>' +
              '<strong>Terracotta → Gold → Teal</strong>.<br><br>' +
              '<strong>Second Seasonal Emblem:</strong> Summer is represented by the <strong>Sun</strong>.',
            journal: {
              id: 'j2_seed_chart',
              roomId: 2,
              title: 'Seed Chart & Summer Emblem',
              badge: 'Summer = Sun',
              text: 'Cabinet code order: <strong>Terracotta → Gold → Teal</strong>. Seasonal Emblem #2: <strong>Summer = Sun</strong>.'
            }
          });
        }
      },
      {
        id: 'flower_shelves',
        onClick: function (_state, _selected, api) {
          api.openInspect({
            eyebrow: 'Room 2 · Sunlit Shelves',
            title: 'Potted Conservatory Blossoms',
            badge: '3 · 5 · 2',
            svg:
              '<svg viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg">' +
              '<rect width="360" height="130" fill="#d8ebd9"/>' +
              '<rect x="16" y="18" width="100" height="94" rx="8" fill="#fffaf0" stroke="#c95b38" stroke-width="2.5"/>' +
              '<text x="66" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#6c2e19">Terracotta</text>' +
              '<circle cx="42" cy="68" r="9" fill="#c95b38"/><circle cx="66" cy="68" r="9" fill="#c95b38"/><circle cx="90" cy="68" r="9" fill="#c95b38"/>' +
              '<text x="66" y="99" text-anchor="middle" font-family="monospace" font-size="15" font-weight="700" fill="#6c2e19">3</text>' +

              '<rect x="130" y="18" width="100" height="94" rx="8" fill="#fffaf0" stroke="#e5a229" stroke-width="2.5"/>' +
              '<text x="180" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#7c520c">Marigolds</text>' +
              '<circle cx="152" cy="62" r="7.5" fill="#e5a229"/><circle cx="180" cy="62" r="7.5" fill="#e5a229"/><circle cx="208" cy="62" r="7.5" fill="#e5a229"/>' +
              '<circle cx="166" cy="79" r="7.5" fill="#e5a229"/><circle cx="194" cy="79" r="7.5" fill="#e5a229"/>' +
              '<text x="180" y="102" text-anchor="middle" font-family="monospace" font-size="15" font-weight="700" fill="#7c520c">5</text>' +

              '<rect x="244" y="18" width="100" height="94" rx="8" fill="#fffaf0" stroke="#3c9499" stroke-width="2.5"/>' +
              '<text x="294" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1b4d52">Teal Bells</text>' +
              '<circle cx="278" cy="68" r="9" fill="#3c9499"/><circle cx="310" cy="68" r="9" fill="#3c9499"/>' +
              '<text x="294" y="99" text-anchor="middle" font-family="monospace" font-size="15" font-weight="700" fill="#1b4d52">2</text>' +
              '</svg>',
            html: 'Counting carefully across the sunlit shelves:<br><strong>3 terracotta tulips</strong>, <strong>5 golden marigolds</strong>, and <strong>2 teal bellflowers</strong>.',
            journal: {
              id: 'j2_flowers',
              roomId: 2,
              title: 'Shelf Blossom Count',
              badge: '3 / 5 / 2',
              text: 'Counted <strong>3 terracotta tulips</strong>, <strong>5 golden marigolds</strong>, and <strong>2 teal bellflowers</strong>.'
            }
          });
        }
      },
      {
        id: 'potting_bench',
        onClick: function (state, _selected, api) {
          if (state.flags.r2_got_can) {
            api.play('playClick');
            api.setMessage('Just damp potting soil and an old hand trowel remain on the bench.', 'info');
            return;
          }
          api.setFlag('r2_got_can', true);
          api.addItem('empty_can');
          api.setMessage('You picked up the Empty Copper Can from the potting bench.', 'success');
        }
      },
      {
        id: 'herbarium_cabinet',
        onClick: function (state, _selected, api) {
          if (state.flags.r2_cabinet_open) {
            api.play('playClick');
            api.setMessage('The Herbarium Cabinet stands open. Remember to mix the Golden Plant Tonic with rainwater!', 'info');
            return;
          }
          api.openDigitLock({
            eyebrow: 'Room 2 · Herbarium Cabinet',
            title: '3-Digit Blossom Lock',
            subtitle: 'Count the blossoms on the shelves in the Seed Chart order: Terracotta → Gold → Teal.',
            digitsCount: 3,
            solution: '352',
            onSuccess: function () {
              api.setFlag('r2_cabinet_open', true);
              api.addItem('plant_tonic');
              api.addJournal({
                id: 'j2_tonic_note',
                roomId: 2,
                title: 'Glassbud Tonic Formula',
                badge: 'Combine',
                text: 'Label inside the cabinet: <em>"Mix pure rainwater with <strong>Golden Plant Tonic</strong> to awaken the Glassbud Vine."</em>'
              });
              api.setMessage('Cabinet unlocked! Inside you found Golden Plant Tonic and a mixing formula.', 'success');
            }
          });
        }
      },
      {
        id: 'water_faucet',
        onClick: function (state, selected, api) {
          if (selected === 'empty_can') {
            api.removeItem('empty_can');
            api.addItem('water_can');
            api.setFlag('r2_can_filled', true);
            api.play('playPickup');
            api.setMessage('Cool rainwater fills the copper can! Now check if you can enrich it in your satchel.', 'success');
            return;
          }
          if (state.flags.r2_can_filled) {
            api.play('playClick');
            api.setMessage('The rain barrel drips gently. Your copper can is already filled.', 'info');
            return;
          }
          api.play('playClick');
          api.setMessage('A brass spigot on the oak rain barrel. Bring an empty container to fill it.', 'info');
        }
      },
      {
        id: 'glassbud_pot',
        onClick: function (state, selected, api) {
          if (state.unlockedRooms.indexOf(3) !== -1) {
            api.play('playClick');
            api.setMessage('The Glassbud Vine glows in full golden bloom beside the open Workshop Archway.', 'info');
            return;
          }
          /* Anti-softlock: plain water does NOT consume water_can */
          if (selected === 'water_can') {
            api.play('playError');
            api.setMessage('You dab a few drops of plain rainwater on the vine, but it barely stirs. It needs something richer mixed in!', 'info');
            return;
          }
          if (selected === 'plant_tonic') {
            api.play('playError');
            api.setMessage('The tonic is too thick to pour straight! Combine it with rainwater in your satchel first.', 'info');
            return;
          }
          if (selected === 'enriched_elixir') {
            api.removeItem('enriched_elixir');
            api.setFlag('r2_vine_bloomed', true);
            api.unlockRoom(3);
            api.addItem('small_cog');
            api.play('playBloom');
            api.setMessage('The Glassbud Vine bursts into bloom, retreats from the Workshop Archway, and reveals a Small Brass Cog!', 'success');
            return;
          }
          api.play('playClick');
          api.setMessage('A dormant silver Glassbud Vine curls tightly from this planter across the archway latch.', 'info');
        }
      },
      {
        id: 'workshop_arch',
        onClick: function (state, _selected, api) {
          if (state.unlockedRooms.indexOf(3) !== -1) {
            api.goToRoom(3);
            return;
          }
          api.play('playError');
          api.setMessage('Thick silver Glassbud vines hold the Workshop Archway shut. Awaken the vine at its planter!', 'info');
        }
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);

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

      function tulip(x, y) {
        return `<g transform="translate(${x},${y})">
          <path d="M0 0 Q-2 -14 0 -22" stroke="#31613b" stroke-width="2.8" fill="none"/>
          <path d="M-2 -8 Q-12 -14 -10 -22 Q-3 -17 0 -10" fill="#4f8c5c"/>
          <path d="M2 -10 Q11 -16 9 -23 Q3 -17 1 -10" fill="#457d51"/>
          <path d="M-9 -22 C-11 -35, -1 -39, 0 -31 C1 -39, 11 -35, 9 -22 C6 -15, -6 -15, -9 -22 Z" fill="#cf5b36" stroke="#6d2914" stroke-width="1.4"/>
          <path d="M-4 -22 C-4 -31, 4 -31, 4 -22 C2 -17, -2 -17, -4 -22 Z" fill="#ef865d"/>
        </g>`;
      }
      function marigold(x, y) {
        return `<g transform="translate(${x},${y})">
          <path d="M0 0 L0 -20" stroke="#31613b" stroke-width="2.6"/>
          <circle cx="-5" cy="-10" r="3" fill="#4f8c5c"/>
          <circle cx="0" cy="-26" r="10.2" fill="#de961f" stroke="#7d4f0a" stroke-width="1.3"/>
          <circle cx="-4.5" cy="-29.5" r="3.6" fill="#fad054"/>
          <circle cx="4.5" cy="-29.5" r="3.6" fill="#fad054"/>
          <circle cx="0" cy="-22.5" r="3.6" fill="#fad054"/>
          <circle cx="-5" cy="-24" r="2.8" fill="#f7be38"/>
          <circle cx="5" cy="-24" r="2.8" fill="#f7be38"/>
          <circle cx="0" cy="-26" r="3.2" fill="#a86210"/>
        </g>`;
      }
      function bellflower(x, y) {
        return `<g transform="translate(${x},${y})">
          <path d="M0 0 Q-3 -16 0 -25" stroke="#31613b" stroke-width="2.6" fill="none"/>
          <path d="M-9 -22 C-9 -34, 9 -34, 9 -22 L11 -14 L-11 -14 Z" fill="#3a9299" stroke="#18474c" stroke-width="1.4"/>
          <path d="M-5 -23 C-5 -30, 0 -30, 0 -23" fill="#7ec9d1" opacity="0.6"/>
          <circle cx="0" cy="-13" r="2.4" fill="#d8f2f5"/>
        </g>`;
      }

      return `
      <svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="The Potting Gallery">
        <defs>
          <linearGradient id="r2Glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9bc9c2"/>
            <stop offset="48%" stop-color="#dceee0"/>
            <stop offset="100%" stop-color="#8bb89b"/>
          </linearGradient>
          <linearGradient id="r2Floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8a7a68"/>
            <stop offset="100%" stop-color="#534739"/>
          </linearGradient>
          <linearGradient id="r2Brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f2d694"/>
            <stop offset="50%" stop-color="#c9933c"/>
            <stop offset="100%" stop-color="#7d5318"/>
          </linearGradient>
          <radialGradient id="r2BloomGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff4b8" stop-opacity="0.92"/>
            <stop offset="50%" stop-color="#a6e39d" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#a6e39d" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="r2Vignette" cx="50%" cy="48%" r="74%">
            <stop offset="58%" stop-color="#14241c" stop-opacity="0"/>
            <stop offset="100%" stop-color="#14241c" stop-opacity="0.38"/>
          </radialGradient>
        </defs>

        <!-- Glass Conservatory Backdrop -->
        <rect width="960" height="404" fill="url(#r2Glass)"/>
        <!-- Layered misty outer garden silhouettes -->
        <g fill="#4f8264" opacity="0.24">
          <circle cx="90" cy="260" r="102"/>
          <circle cx="280" cy="228" r="118"/>
          <circle cx="510" cy="240" r="104"/>
          <circle cx="710" cy="216" r="122"/>
          <circle cx="900" cy="246" r="104"/>
        </g>
        <g fill="#3a664b" opacity="0.2">
          <circle cx="190" cy="285" r="76"/>
          <circle cx="420" cy="276" r="82"/>
          <circle cx="620" cy="270" r="88"/>
        </g>

        <!-- Diagonal glass pane reflections -->
        <g fill="#ffffff" opacity="0.16" pointer-events="none">
          <polygon points="40,0 92,0 0,148 0,68"/>
          <polygon points="240,0 282,0 164,210 124,210"/>
          <polygon points="490,0 538,0 400,248 352,248"/>
          <polygon points="720,0 762,0 644,218 602,218"/>
        </g>

        <!-- Subtle animated rain streaks on glass -->
        <g stroke="#eef9fa" stroke-width="1.6" stroke-linecap="round" opacity="0.55" pointer-events="none">
          <g transform="translate(115, 22)"><g class="anim-rain" style="animation-delay:0s"><line x1="0" y1="0" x2="-4" y2="18"/></g></g>
          <g transform="translate(215, 48)"><g class="anim-rain" style="animation-delay:0.6s"><line x1="0" y1="0" x2="-4" y2="16"/></g></g>
          <g transform="translate(335, 18)"><g class="anim-rain" style="animation-delay:1.1s"><line x1="0" y1="0" x2="-4" y2="20"/></g></g>
          <g transform="translate(465, 36)"><g class="anim-rain" style="animation-delay:0.3s"><line x1="0" y1="0" x2="-4" y2="18"/></g></g>
          <g transform="translate(595, 20)"><g class="anim-rain" style="animation-delay:0.9s"><line x1="0" y1="0" x2="-4" y2="19"/></g></g>
          <g transform="translate(705, 42)"><g class="anim-rain" style="animation-delay:1.4s"><line x1="0" y1="0" x2="-4" y2="16"/></g></g>
          <g transform="translate(835, 26)"><g class="anim-rain" style="animation-delay:0.2s"><line x1="0" y1="0" x2="-4" y2="18"/></g></g>
        </g>

        <!-- Victorian Conservatory Mullions & Arched Ribs -->
        <g stroke="#264334" stroke-width="8">
          <line x1="0" y1="150" x2="960" y2="150"/>
          <line x1="160" y1="0" x2="160" y2="404"/>
          <line x1="395" y1="0" x2="395" y2="404"/>
          <line x1="635" y1="0" x2="635" y2="404"/>
        </g>
        <g stroke="#3c614c" stroke-width="2.5" fill="none" opacity="0.65">
          <path d="M160 150 Q277 68 395 150"/>
          <path d="M395 150 Q515 68 635 150"/>
          <path d="M635 150 Q795 62 960 150"/>
        </g>
        <rect y="330" width="960" height="74" fill="#324a3c"/>
        <rect y="324" width="960" height="10" fill="#5e806a"/>

        <!-- Floating Pollen Motes -->
        <g pointer-events="none" fill="#fff4c4">
          <g transform="translate(220, 110)"><g class="anim-mote" style="animation-delay:0.4s"><circle r="2"/></g></g>
          <g transform="translate(350, 210)"><g class="anim-mote-alt" style="animation-delay:1.5s"><circle r="2.2"/></g></g>
          <g transform="translate(590, 130)"><g class="anim-mote" style="animation-delay:2.2s"><circle r="1.8"/></g></g>
          <g transform="translate(760, 185)"><g class="anim-mote-alt" style="animation-delay:0.9s"><circle r="2.1"/></g></g>
        </g>

        <!-- Stone Floor -->
        <rect y="404" width="960" height="136" fill="url(#r2Floor)"/>
        <rect y="404" width="960" height="14" fill="#171f1a" opacity="0.25"/>
        <g stroke="#3f362a" stroke-width="2" opacity="0.48">
          <line x1="0" y1="446" x2="960" y2="446"/>
          <line x1="0" y1="494" x2="960" y2="494"/>
          <line x1="140" y1="404" x2="100" y2="540"/>
          <line x1="330" y1="404" x2="310" y2="540"/>
          <line x1="540" y1="404" x2="555" y2="540"/>
          <line x1="760" y1="404" x2="800" y2="540"/>
        </g>

        <!-- Grounded Contact Shadows -->
        <g fill="rgba(22,18,12,0.3)" pointer-events="none">
          <ellipse cx="194" cy="454" rx="166" ry="12"/>
          <ellipse cx="498" cy="412" rx="92" ry="11"/>
          <ellipse cx="648" cy="424" rx="48" ry="11"/>
          <ellipse cx="754" cy="424" rx="52" ry="10"/>
        </g>

        <!-- Seed Chart (Hotspot) -->
        <g class="hotspot" data-hotspot="seed_chart" aria-label="Botanical seed chart">
          <rect x="33" y="93" width="114" height="134" rx="7" fill="rgba(16,24,19,0.24)"/>
          <rect x="28" y="88" width="114" height="134" rx="7" fill="#7d532b" stroke="#3f2611" stroke-width="3"/>
          <rect x="38" y="98" width="94" height="114" rx="3" fill="#faf2e1" stroke="#d9c39b" stroke-width="1"/>
          <circle cx="85" cy="116" r="10.5" fill="#f0b953" stroke="#996414" stroke-width="1.5"/>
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

        <!-- Flower Shelves (Hotspot) -->
        <g class="hotspot" data-hotspot="flower_shelves" aria-label="Potted flower shelves">
          <rect x="178" y="168" width="204" height="14" rx="3" fill="#825632" stroke="#3c2310" stroke-width="2"/>
          <rect x="178" y="268" width="204" height="14" rx="3" fill="#825632" stroke="#3c2310" stroke-width="2"/>
          <rect x="184" y="182" width="10" height="86" fill="#5d3a1f"/>
          <rect x="366" y="182" width="10" height="86" fill="#5d3a1f"/>

          <!-- Terracotta Pot with 3 Tulips -->
          <path d="M198 168 L206 138 L266 138 L274 168 Z" fill="#b85d3b" stroke="#6c2e19" stroke-width="2"/>
          <rect x="201" y="135" width="70" height="7" rx="2.5" fill="#cb6b46" stroke="#6c2e19" stroke-width="1.2"/>
          ${tulip(218, 136)}${tulip(236, 136)}${tulip(254, 136)}

          <!-- Teal Pot with 2 Bellflowers -->
          <path d="M294 168 L302 140 L356 140 L364 168 Z" fill="#3e7a7e" stroke="#1c4447" stroke-width="2"/>
          <rect x="298" y="137" width="62" height="7" rx="2.5" fill="#4f9499" stroke="#1c4447" stroke-width="1.2"/>
          ${bellflower(318, 138)}${bellflower(340, 138)}

          <!-- Wide Planter with 5 Golden Marigolds -->
          <path d="M204 268 L212 238 L348 238 L356 268 Z" fill="#8f6422" stroke="#4a310d" stroke-width="2"/>
          <rect x="207" y="235" width="146" height="7" rx="2.5" fill="#ad7c32" stroke="#4a310d" stroke-width="1.2"/>
          ${marigold(228, 236)}${marigold(254, 236)}${marigold(280, 236)}${marigold(306, 236)}${marigold(332, 236)}

          <rect class="hit-area" x="172" y="96" width="216" height="190" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="280" cy="196" r="64"/>
        </g>

        <!-- Potting Bench & Empty Copper Can (Hotspot) -->
        <g class="hotspot" data-hotspot="potting_bench" aria-label="Wooden potting bench">
          <rect x="30" y="346" width="328" height="18" rx="3" fill="#916238" stroke="#3c2310" stroke-width="2"/>
          <rect x="34" y="348" width="320" height="3" fill="#bc8958" opacity="0.5"/>
          <rect x="44" y="364" width="18" height="90" fill="#5e3a1f"/>
          <rect x="326" y="364" width="18" height="90" fill="#5e3a1f"/>
          <rect x="52" y="424" width="284" height="12" fill="#6b4425"/>
          <ellipse cx="102" cy="340" rx="34" ry="12" fill="#6b5139" stroke="#3e2d1d" stroke-width="1.8"/>
          <path d="M254 344 L298 336" stroke="#85918c" stroke-width="6" stroke-linecap="round"/>
          ${!gotCan ? `
            <g transform="translate(154, 294)">
              <path d="M12 16 L46 16 L42 52 L16 52 Z" fill="#d4834e" stroke="#6a3819" stroke-width="2.4"/>
              <line x1="20" y1="22" x2="21" y2="47" stroke="#ffd2a8" stroke-width="3" opacity="0.45"/>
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
          <rect x="406" y="128" width="184" height="16" rx="4" fill="#825632" stroke="#2d1a0d" stroke-width="2"/>
          ${cabOpen ? `
            <rect x="426" y="152" width="144" height="242" fill="#2c1d12"/>
            <rect x="426" y="226" width="144" height="8" fill="#5e3e24"/>
            <rect x="426" y="308" width="144" height="8" fill="#5e3e24"/>
            <rect x="380" y="152" width="44" height="242" fill="#6b4425" stroke="#2d1a0d" stroke-width="2"/>
            <rect x="572" y="152" width="44" height="242" fill="#6b4425" stroke="#2d1a0d" stroke-width="2"/>
            <!-- Small apothecary jars inside -->
            <rect x="444" y="196" width="18" height="30" rx="4" fill="#87baa8" opacity="0.7"/>
            <rect x="530" y="202" width="16" height="24" rx="4" fill="#c9a57b" opacity="0.75"/>
            <circle cx="498" cy="280" r="22" fill="#f3c65f" opacity="0.28" class="anim-glow-pulse"/>
            <text x="498" y="355" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#ebd08f">Unlocked</text>
          ` : `
            <rect x="426" y="152" width="70" height="242" fill="#744d2d" stroke="#3c2310" stroke-width="2"/>
            <rect x="500" y="152" width="70" height="242" fill="#744d2d" stroke="#3c2310" stroke-width="2"/>
            <rect x="438" y="170" width="46" height="90" fill="#a2c4b8" opacity="0.52" stroke="url(#r2Brass)" stroke-width="2"/>
            <rect x="512" y="170" width="46" height="90" fill="#a2c4b8" opacity="0.52" stroke="url(#r2Brass)" stroke-width="2"/>
            <!-- Subtle jar silhouettes & glass sheen -->
            <rect x="449" y="220" width="12" height="28" rx="3" fill="#466e5e" opacity="0.32"/>
            <rect x="528" y="214" width="14" height="34" rx="3" fill="#8f6422" opacity="0.3"/>
            <line x1="444" y1="180" x2="462" y2="230" stroke="#ffffff" stroke-width="3" opacity="0.26"/>
            <line x1="518" y1="180" x2="536" y2="230" stroke="#ffffff" stroke-width="3" opacity="0.26"/>
            <!-- Brass hinges -->
            <rect x="422" y="182" width="8" height="16" rx="1" fill="#b88435"/>
            <rect x="566" y="182" width="8" height="16" rx="1" fill="#b88435"/>
            <!-- 3-Digit Brass Lock Plate -->
            <rect x="470" y="274" width="56" height="36" rx="6" fill="url(#r2Brass)" stroke="#5b3a12" stroke-width="2.5"/>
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
          <path d="M604 306 Q596 364 606 418 Q648 430 690 418 Q700 364 692 306 Z" fill="#7c5330" stroke="#2d1a0d" stroke-width="3"/>
          <!-- Barrel staves -->
          <g stroke="#4a2e16" stroke-width="1.6" opacity="0.55">
            <path d="M624 313 Q618 364 624 422" fill="none"/>
            <path d="M648 318 Q648 368 648 424" fill="none"/>
            <path d="M672 313 Q678 364 672 422" fill="none"/>
          </g>
          <path d="M602 332 Q648 342 694 332" fill="none" stroke="#454a4d" stroke-width="5"/>
          <path d="M601 388 Q648 398 695 388" fill="none" stroke="#454a4d" stroke-width="5"/>
          <!-- Brass Spigot & animated drip -->
          <rect x="640" y="352" width="16" height="14" rx="3" fill="url(#r2Brass)" stroke="#6d4815" stroke-width="2"/>
          <path d="M654 358 H676 V368" fill="none" stroke="url(#r2Brass)" stroke-width="6" stroke-linecap="round"/>
          <rect x="668" y="346" width="14" height="5" rx="2" fill="#ebd08f"/>
          <g transform="translate(676, 372)"><g class="anim-drop"><circle r="3" fill="#8ad8eb"/></g></g>
          <rect class="hit-area" x="596" y="294" width="108" height="136" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="656" cy="360" r="38"/>
        </g>

        <!-- Workshop Archway to Room 3 (Hotspot) -->
        <g class="hotspot" data-hotspot="workshop_arch" aria-label="Archway to the Horology Workshop">
          <path d="M744 408 L744 166 Q830 100 916 166 L916 408 Z" fill="url(#r2Brass)" stroke="#472f10" stroke-width="4"/>
          <path d="M760 408 L760 176 Q830 120 900 176 L900 408 Z" fill="${vineBloomed ? '#34473d' : '#1b2621'}"/>
          ${vineBloomed ? `
            <circle cx="830" cy="252" r="56" fill="url(#r2BloomGlow)"/>
            <g transform="translate(830, 252)"><g class="anim-spin"><circle cx="0" cy="0" r="22" fill="none" stroke="#d9a756" stroke-width="4" stroke-dasharray="8 5"/></g></g>
            <text x="830" y="376" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#ebd08f">ENTER →</text>
          ` : `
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
          <rect x="714" y="363" width="80" height="8" rx="3" fill="#cb6b46" stroke="#6c2e19" stroke-width="1.5"/>
          <ellipse cx="754" cy="364" rx="34" ry="7" fill="#463122"/>
          ${vineBloomed ? `
            <path d="M754 364 Q734 316 742 268 Q752 222 738 190" fill="none" stroke="#4f8a5e" stroke-width="6" stroke-linecap="round"/>
            <circle cx="742" cy="264" r="46" fill="url(#r2BloomGlow)" class="anim-glow-pulse"/>
            <g class="anim-bob">
              <circle cx="742" cy="264" r="20" fill="#fce89a" stroke="#b88435" stroke-width="2.5"/>
              <circle cx="742" cy="264" r="9" fill="#d9a756"/>
              <circle cx="722" cy="300" r="11" fill="#7ec293"/>
              <circle cx="766" cy="290" r="10" fill="#7ec293"/>
            </g>
          ` : `
            <path d="M754 364 Q736 330 752 292 Q768 256 756 232" fill="none" stroke="#96a8a0" stroke-width="6" stroke-linecap="round"/>
            <circle cx="756" cy="228" r="14" fill="#c2d1cb" stroke="#6e7f78" stroke-width="2"/>
          `}
          <rect class="hit-area" x="702" y="212" width="104" height="214" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="754" cy="322" r="46"/>
        </g>

        <rect width="960" height="540" fill="url(#r2Vignette)" pointer-events="none"/>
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
            api.play('playWaterPour');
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
            api.play('playWaterPour');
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

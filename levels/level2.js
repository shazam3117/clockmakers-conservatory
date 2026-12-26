/* Room 2: The Potting Gallery (v3 Multi-View, Ruby Loupe, Pipe Valves, Beaker Mixing, Zero Spoilers) */
(function (root) {
  'use strict';

  root.GAME_ITEMS = root.GAME_ITEMS || {};
  root.GAME_LEVELS = root.GAME_LEVELS || [];
  root.GAME_HINTS = root.GAME_HINTS || [];

  root.GAME_ITEMS.pruning_shears = {
    id: 'pruning_shears', name: 'Pruning Shears',
    description: 'Oil-rubbed iron shears with keen brass-riveted blades.',
    iconInner: '<path d="M12 36 L26 22 M36 36 L22 22" stroke="#6f7d78" stroke-width="5" stroke-linecap="round"/><path d="M18 10 L26 24 M30 10 L22 24" stroke="#b85d3b" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="23" r="3" fill="#d9a756"/>'
  };
  root.GAME_ITEMS.empty_can = {
    id: 'empty_can', name: 'Empty Copper Can',
    description: 'A seasoned copper watering can, dry as parchment.',
    iconInner: '<path d="M14 20 L30 20 L28 36 L16 36 Z" fill="#c97d4d" stroke="#6d3a1c" stroke-width="2"/><path d="M30 24 L40 16" stroke="#c97d4d" stroke-width="3.2" stroke-linecap="round"/><path d="M14 22 C7 22, 7 32, 16 32" fill="none" stroke="#8f4c27" stroke-width="2.6"/><ellipse cx="22" cy="20" rx="8" ry="2.5" fill="#703d1f"/>'
  };
  root.GAME_ITEMS.water_can = {
    id: 'water_can', name: 'Watering Can',
    description: 'Filled with clear rainwater drawn from the oak cistern.',
    iconInner: '<path d="M14 20 L30 20 L28 36 L16 36 Z" fill="#c97d4d" stroke="#6d3a1c" stroke-width="2"/><path d="M30 24 L40 16" stroke="#c97d4d" stroke-width="3.2" stroke-linecap="round"/><path d="M14 22 C7 22, 7 32, 16 32" fill="none" stroke="#8f4c27" stroke-width="2.6"/><ellipse cx="22" cy="20" rx="8" ry="2.5" fill="#6cc1d4"/>'
  };
  root.GAME_ITEMS.chalk_dust = {
    id: 'chalk_dust', name: 'Crushed Chalk',
    description: 'A folded packet of fine white botanical chalk ground in a stone mortar.',
    iconInner: '<polygon points="10,30 24,14 38,30 24,36" fill="#f3f0e6" stroke="#9e9788" stroke-width="2"/><circle cx="20" cy="28" r="2.5" fill="#d9d4c7"/><circle cx="27" cy="26" r="3" fill="#fffdf8"/>'
  };
  root.GAME_ITEMS.plant_tonic = {
    id: 'plant_tonic', name: 'Golden Tonic',
    description: 'Concentrated amber botanical essence sealed in thick glass.',
    iconInner: '<rect x="20" y="9" width="8" height="6" rx="1.5" fill="#8f5c34"/><path d="M19 15 L29 15 L35 34 Q35 39 24 39 Q13 39 13 34 Z" fill="#f3c65f" stroke="#7d5318" stroke-width="2"/>'
  };
  root.GAME_ITEMS.screwdriver = {
    id: 'screwdriver', name: 'Watchmaker Driver',
    description: 'A slender fluted brass screwdriver sized for fine slotted fasteners.',
    iconInner: '<line x1="12" y1="36" x2="28" y2="20" stroke="#a6b2b0" stroke-width="4" stroke-linecap="round"/><line x1="28" y1="20" x2="36" y2="12" stroke="#d9a756" stroke-width="8" stroke-linecap="round"/>'
  };
  root.GAME_ITEMS.ruby_loupe = {
    id: 'ruby_loupe', name: 'Ruby Glass Loupe',
    description: 'A brass-rimmed crimson optical lens that cancels out red ink.',
    iconInner: '<circle cx="22" cy="22" r="11" fill="rgba(196,58,64,0.72)" stroke="#d9a756" stroke-width="3.5"/><line x1="30" y1="30" x2="40" y2="40" stroke="#8f6422" stroke-width="5" stroke-linecap="round"/>'
  };
  root.GAME_ITEMS.enriched_elixir = {
    id: 'enriched_elixir', name: 'Enriched Elixir',
    description: 'A warm glowing draught freshly decanted from the bench beaker.',
    iconInner: '<rect x="20" y="9" width="8" height="6" rx="1.5" fill="#7d5318"/><path d="M19 15 L29 15 L35 34 Q35 39 24 39 Q13 39 13 34 Z" fill="#f7da74" stroke="#8f6422" stroke-width="2"/><circle cx="24" cy="28" r="4" fill="#fff7cc"/>'
  };
  root.GAME_ITEMS.small_cog = {
    id: 'small_cog', name: 'Small Brass Cog',
    description: 'A finely milled small gear unscrewed from the core of a Glassbud bloom.',
    iconInner: '<circle cx="24" cy="24" r="10" fill="#d9a756" stroke="#6d4815" stroke-width="2"/><circle cx="24" cy="24" r="4" fill="#23382d"/><g fill="#d9a756"><rect x="21.5" y="9" width="5" height="6" rx="1"/><rect x="21.5" y="33" width="5" height="6" rx="1"/><rect x="9" y="21.5" width="6" height="5" rx="1"/><rect x="33" y="21.5" width="6" height="5" rx="1"/></g>'
  };

  root.GAME_HINTS.push(
    {
      id: 'h2_under_bench', roomId: 2, title: 'Search Beneath the Bench',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r2_got_shears && s.flags.r2_got_can && s.flags.r2_got_chalk); },
      tiers: [
        'Use the bottom camera arrow to look down beneath the potting bench.',
        'Release the brass catch on the wooden drawer and check the stone mortar beside it.',
        'Look Down → unlatch the drawer → take Pruning Shears & Empty Copper Can → click the mortar bowl for Crushed Chalk.'
      ]
    },
    {
      id: 'h2_cabinet', roomId: 2, title: 'Unlock the Herbarium Cabinet',
      prereqsMet: function (s) { return Boolean(s.flags.r2_got_shears); },
      isSolved: function (s) { return Boolean(s.flags.r2_cabinet_open); },
      tiers: [
        'Read the Seed Chart for the order of colors, and count ONLY open blossoms (not closed buds).',
        'Trim the dead ivy in the Flower Shelves close-up, AND look UP at the Glass Roof for the teal bellflowers.',
        'Open counts are 3 terracotta tulips, 5 golden marigolds, and 2 teal bellflowers. Enter 3-5-2 on the cabinet.'
      ]
    },
    {
      id: 'h2_take_tools', roomId: 2, title: 'Collect the Cabinet Instruments',
      prereqsMet: function (s) { return Boolean(s.flags.r2_cabinet_open); },
      isSolved: function (s) { return Boolean(s.flags.r2_got_tonic && s.flags.r2_got_driver && s.flags.r2_got_loupe); },
      tiers: [
        'Step inside the open Herbarium Cabinet close-up.',
        'Three objects rest on the cedar shelves.',
        'Click the Golden Tonic, Watchmaker Driver, and Ruby Glass Loupe to add them all to your satchel.'
      ]
    },
    {
      id: 'h2_rain_barrel', roomId: 2, title: 'Draw Rainwater from the Barrel',
      prereqsMet: function (s) { return Boolean(s.flags.r2_got_can); },
      isSolved: function (s) { return Boolean(s.flags.r2_can_filled); },
      tiers: [
        'Step closer to the oak rain barrel on the right.',
        'Reconnect the brass overhead rain pipes first so fresh water reaches the barrel.',
        'In the Barrel close-up, solve the 3-joint pipe valve (top→right, horizontal, left→down), then use Empty Copper Can on the spigot.'
      ]
    },
    {
      id: 'h2_elixir', roomId: 2, title: 'Decode & Brew the Elixir',
      prereqsMet: function (s) { return Boolean(s.flags.r2_can_filled && s.flags.r2_got_tonic && s.flags.r2_got_chalk && s.flags.r2_got_loupe); },
      isSolved: function (s) { return Boolean(s.flags.r2_elixir_mixed); },
      tiers: [
        'Open the Seed Chart and toggle your Ruby Glass Loupe over the red ink.',
        'The hidden formula appears clearly once the crimson crosshatching is filtered away.',
        'Click the Graduated Beaker on the bench and add 2 Rainwater, 1 Golden Tonic, and 1 Crushed Chalk, then press Swirl & Decant.'
      ]
    },
    {
      id: 'h2_vine', roomId: 2, title: 'Wake the Vine & Free the Cog',
      prereqsMet: function (s) { return Boolean(s.flags.r2_elixir_mixed); },
      isSolved: function (s) { return Boolean(s.flags.r2_got_small_cog); },
      tiers: [
        'Pour the Enriched Elixir onto the dormant Glassbud Vine in its close-up view.',
        'After the blossom opens, look at the center fastener holding the brass gear.',
        'Use Enriched Elixir on the vine to unlock Room 3, then use Watchmaker Driver on the blossom screw to take the Small Brass Cog.'
      ]
    }
  );

  function defs() {
    return `<defs>
      <linearGradient id="r2Glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9bc9c2"/><stop offset="50%" stop-color="#dceee0"/><stop offset="100%" stop-color="#8bb89b"/></linearGradient>
      <linearGradient id="r2Brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f2d694"/><stop offset="50%" stop-color="#c9933c"/><stop offset="100%" stop-color="#7d5318"/></linearGradient>
      <radialGradient id="r2Vig" cx="50%" cy="48%" r="74%"><stop offset="58%" stop-color="#14241c" stop-opacity="0"/><stop offset="100%" stop-color="#14241c" stop-opacity="0.4"/></radialGradient>
    </defs>`;
  }

  function tulipOpen(x, y) {
    return `<g transform="translate(${x},${y})"><path d="M0 0 L0 -26" stroke="#31613b" stroke-width="3.2"/><path d="M-12 -26 C-15 -44, -2 -48, 0 -38 C2 -48, 15 -44, 12 -26 C8 -17, -8 -17, -12 -26 Z" fill="#cf5b36" stroke="#6d2914" stroke-width="1.8"/><path d="M-5 -26 C-5 -37, 5 -37, 5 -26" fill="#ef865d"/></g>`;
  }
  function tulipBud(x, y) {
    return `<g transform="translate(${x},${y})"><path d="M0 0 L0 -20" stroke="#31613b" stroke-width="2.8"/><path d="M-6 -20 C-8 -30, 0 -38, 0 -38 C0 -38, 8 -30, 6 -20 Z" fill="#4f8558" stroke="#284d30" stroke-width="1.5"/></g>`;
  }
  function marigoldOpen(x, y) {
    return `<g transform="translate(${x},${y})"><path d="M0 0 L0 -24" stroke="#31613b" stroke-width="3"/><circle cx="0" cy="-30" r="12" fill="#de961f" stroke="#7d4f0a" stroke-width="1.5"/><circle cx="-5" cy="-34" r="4.5" fill="#fad054"/><circle cx="5" cy="-34" r="4.5" fill="#fad054"/><circle cx="0" cy="-25" r="4.5" fill="#fad054"/><circle cx="0" cy="-30" r="3.6" fill="#a86210"/></g>`;
  }
  function marigoldBud(x, y) {
    return `<g transform="translate(${x},${y})"><path d="M0 0 L0 -18" stroke="#31613b" stroke-width="2.5"/><ellipse cx="0" cy="-22" rx="5.5" ry="8" fill="#5e8c54" stroke="#2c4f26" stroke-width="1.4"/></g>`;
  }
  function bellOpen(x, y) {
    return `<g transform="translate(${x},${y})"><path d="M0 0 Q-3 -18 0 -28" stroke="#31613b" stroke-width="3" fill="none"/><path d="M-12 -24 C-12 -40, 12 -40, 12 -24 L15 -14 L-15 -14 Z" fill="#3a9299" stroke="#18474c" stroke-width="1.8"/><circle cx="0" cy="-12" r="3" fill="#d8f2f5"/></g>`;
  }
  function bellBud(x, y) {
    return `<g transform="translate(${x},${y})"><path d="M0 0 L0 -18" stroke="#31613b" stroke-width="2.5"/><ellipse cx="0" cy="-22" rx="5" ry="8" fill="#4f7c78" stroke="#1f4240" stroke-width="1.4"/></g>`;
  }

  root.GAME_LEVELS.push({
    id: 2,
    title: 'The Potting Gallery',
    mood: 'Soft rain tapping on warm glass',
    mapNote: 'Glass roof, potting bench drawer, rain barrel & cabinet',
    defaultView: 'main',
    enterMessage: 'Raindrops bead softly along the Victorian glass arches.',

    views: {
      /* === MAIN === */
      main: {
        label: 'Sunlit Glasshouse',
        exits: { up: 'glass_roof', down: 'under_bench' },
        renderSvg: function (state) {
          const cabOpen = Boolean(state.flags.r2_cabinet_open);
          const bloomed = Boolean(state.flags.r2_vine_bloomed);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Potting Gallery Main">
            ${defs()}
            <rect width="960" height="404" fill="url(#r2Glass)"/>
            <g fill="#4f8264" opacity="0.22"><circle cx="110" cy="260" r="102"/><circle cx="340" cy="230" r="112"/><circle cx="620" cy="224" r="118"/><circle cx="880" cy="246" r="104"/></g>
            <g fill="#fff" opacity="0.16" pointer-events="none"><polygon points="60,0 110,0 0,165 0,88"/><polygon points="500,0 548,0 410,252 362,252"/></g>
            <g stroke="#eef9fa" stroke-width="1.6" opacity="0.55" pointer-events="none">
              <g transform="translate(150,24)"><g class="anim-rain"><line x1="0" y1="0" x2="-4" y2="18"/></g></g>
              <g transform="translate(380,44)"><g class="anim-rain" style="animation-delay:0.7s"><line x1="0" y1="0" x2="-4" y2="18"/></g></g>
              <g transform="translate(650,26)"><g class="anim-rain" style="animation-delay:1.2s"><line x1="0" y1="0" x2="-4" y2="18"/></g></g>
            </g>
            <g stroke="#264334" stroke-width="8"><line x1="0" y1="150" x2="960" y2="150"/><line x1="160" y1="0" x2="160" y2="404"/><line x1="395" y1="0" x2="395" y2="404"/><line x1="635" y1="0" x2="635" y2="404"/></g>
            <rect y="330" width="960" height="74" fill="#324a3c"/>
            <rect y="404" width="960" height="136" fill="#706253"/>
            <rect y="404" width="960" height="14" fill="#171f1a" opacity="0.28"/>

            <!-- Seed Chart (with Ruby Loupe overlay inside modal) -->
            <g class="hotspot" data-hotspot="seed_chart" aria-label="Red-inked seed chart">
              <rect x="28" y="88" width="114" height="134" rx="7" fill="#7d532b" stroke="#3f2611" stroke-width="3"/>
              <rect x="38" y="98" width="94" height="114" rx="3" fill="#faf2e1"/>
              <circle cx="62" cy="148" r="8" fill="#c95b38"/><circle cx="85" cy="148" r="8" fill="#e5a229"/><circle cx="108" cy="148" r="8" fill="#3c9499"/>
              <g stroke="#c94646" stroke-width="1.5" opacity="0.55"><line x1="46" y1="176" x2="124" y2="196"/><line x1="46" y1="196" x2="124" y2="176"/></g>
              <rect class="hit-area" x="22" y="82" width="126" height="146" rx="10"/>
              <circle class="hotspot-pulse-ring" cx="85" cy="155" r="44"/>
            </g>

            <!-- Flower Shelves (zooms to close-up) -->
            <g class="hotspot" data-hotspot="flower_shelves" aria-label="Flower shelves">
              <rect x="178" y="168" width="204" height="14" rx="3" fill="#825632" stroke="#3c2310" stroke-width="2"/>
              <rect x="178" y="268" width="204" height="14" rx="3" fill="#825632" stroke="#3c2310" stroke-width="2"/>
              <path d="M210 168 L220 138 L296 138 L306 168 Z" fill="#b85d3b" stroke="#6c2e19" stroke-width="2"/>
              <path d="M204 268 L214 238 L348 238 L358 268 Z" fill="#8f6422" stroke="#4a310d" stroke-width="2"/>
              <circle cx="256" cy="120" r="8" fill="#cf5b36"/>
              <circle cx="250" cy="218" r="7" fill="#de961f"/><circle cx="282" cy="218" r="7" fill="#de961f"/><circle cx="314" cy="218" r="7" fill="#de961f"/>
              <rect class="hit-area" x="172" y="96" width="216" height="190" rx="12"/>
              <circle class="hotspot-pulse-ring" cx="280" cy="196" r="64"/>
            </g>

            <!-- Potting Bench & Beaker -->
            <g pointer-events="none">
              <rect x="30" y="346" width="328" height="18" rx="3" fill="#916238" stroke="#3c2310" stroke-width="2"/>
              <rect x="44" y="364" width="18" height="90" fill="#5e3a1f"/><rect x="326" y="364" width="18" height="90" fill="#5e3a1f"/>
            </g>
            <g class="hotspot" data-hotspot="mixing_beaker" aria-label="Graduated glass beaker">
              <rect x="148" y="294" width="44" height="54" rx="6" fill="rgba(220,245,245,0.48)" stroke="#b8d9d2" stroke-width="3"/>
              <line x1="154" y1="316" x2="168" y2="316" stroke="#d9a756" stroke-width="2"/><line x1="154" y1="330" x2="168" y2="330" stroke="#d9a756" stroke-width="2"/>
              <rect class="hit-area" x="136" y="282" width="68" height="72" rx="10"/>
              <circle class="hotspot-pulse-ring" cx="170" cy="322" r="34"/>
            </g>

            <!-- Herbarium Cabinet (zooms to close-up) -->
            <g class="hotspot" data-hotspot="herbarium_cabinet" aria-label="Herbarium cabinet">
              <rect x="414" y="138" width="168" height="270" rx="6" fill="#5e3e24" stroke="#2d1a0d" stroke-width="4"/>
              ${cabOpen ? `
                <rect x="426" y="152" width="144" height="242" fill="#2c1d12"/>
                <rect x="380" y="152" width="44" height="242" fill="#6b4425" stroke="#2d1a0d" stroke-width="2"/>
                <rect x="572" y="152" width="44" height="242" fill="#6b4425" stroke="#2d1a0d" stroke-width="2"/>
              ` : `
                <rect x="426" y="152" width="70" height="242" fill="#744d2d" stroke="#3c2310" stroke-width="2"/>
                <rect x="500" y="152" width="70" height="242" fill="#744d2d" stroke="#3c2310" stroke-width="2"/>
                <rect x="438" y="170" width="46" height="90" fill="#a2c4b8" opacity="0.52" stroke="url(#r2Brass)" stroke-width="2"/>
                <rect x="512" y="170" width="46" height="90" fill="#a2c4b8" opacity="0.52" stroke="url(#r2Brass)" stroke-width="2"/>
                <rect x="470" y="274" width="56" height="36" rx="6" fill="url(#r2Brass)" stroke="#5b3a12" stroke-width="2.5"/>
              `}
              <rect class="hit-area" x="404" y="126" width="188" height="286" rx="10"/>
              <circle class="hotspot-pulse-ring" cx="498" cy="292" r="46"/>
            </g>

            <!-- Rain Barrel (zooms to close-up) -->
            <g class="hotspot" data-hotspot="water_faucet" aria-label="Rain barrel">
              <ellipse cx="648" cy="306" rx="44" ry="12" fill="#5e3e24" stroke="#2d1a0d" stroke-width="2.5"/>
              <ellipse cx="648" cy="306" rx="36" ry="8" fill="${state.flags.r2_pipes_fixed ? '#4f9db0' : '#3a4a4e'}"/>
              <path d="M604 306 Q596 364 606 418 Q648 430 690 418 Q700 364 692 306 Z" fill="#7c5330" stroke="#2d1a0d" stroke-width="3"/>
              <path d="M602 332 Q648 342 694 332 M601 388 Q648 398 695 388" fill="none" stroke="#454a4d" stroke-width="5"/>
              <rect x="640" y="352" width="16" height="14" rx="3" fill="url(#r2Brass)"/>
              <path d="M654 358 H676 V368" fill="none" stroke="url(#r2Brass)" stroke-width="6" stroke-linecap="round"/>
              <rect class="hit-area" x="596" y="294" width="108" height="136" rx="12"/>
              <circle class="hotspot-pulse-ring" cx="656" cy="360" r="38"/>
            </g>

            <!-- Workshop Archway & Glassbud Vine -->
            <g class="hotspot" data-hotspot="workshop_arch" aria-label="Workshop archway">
              <path d="M744 408 L744 166 Q830 100 916 166 L916 408 Z" fill="url(#r2Brass)" stroke="#472f10" stroke-width="4"/>
              <path d="M760 408 L760 176 Q830 120 900 176 L900 408 Z" fill="${bloomed ? '#34473d' : '#1b2621'}"/>
              ${bloomed ? `
                <g transform="translate(830, 252)"><g class="anim-spin"><circle cx="0" cy="0" r="22" fill="none" stroke="#d9a756" stroke-width="4" stroke-dasharray="8 5"/></g></g>
              ` : `
                <path d="M760 398 Q786 300 842 292 Q876 288 898 258 M768 356 Q822 330 894 342" fill="none" stroke="#99a8a2" stroke-width="8" stroke-linecap="round"/>
              `}
              <rect class="hit-area" x="738" y="114" width="184" height="300" rx="12"/>
            </g>
            <g class="hotspot" data-hotspot="glassbud_pot" aria-label="Glassbud planter">
              <path d="M708 422 L720 368 L788 368 L800 422 Z" fill="#b85d3b" stroke="#6c2e19" stroke-width="2.5"/>
              <path d="M754 364 Q736 330 752 292 Q768 256 756 232" fill="none" stroke="${bloomed ? '#4f8a5e' : '#96a8a0'}" stroke-width="6" stroke-linecap="round"/>
              <circle cx="756" cy="228" r="${bloomed ? 20 : 14}" fill="${bloomed ? '#fce89a' : '#c2d1cb'}" stroke="${bloomed ? '#b88435' : '#6e7f78'}" stroke-width="2"/>
              <rect class="hit-area" x="702" y="212" width="104" height="214" rx="12"/>
            </g>
            <rect width="960" height="540" fill="url(#r2Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'seed_chart',
            onClick: function (_s, _sel, api) {
              api.setFlag('r2_chart_read', true);
              api.openInspect({
                eyebrow: 'Wall Chart', title: 'Red-Inked Seed Chart',
                svg:
                  '<svg viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="130" fill="#faf2e1"/>' +
                  '<text x="180" y="28" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="700" fill="#294738">Cabinet: Open Blooms Only</text>' +
                  '<circle cx="110" cy="54" r="11" fill="#c95b38"/><text x="145" y="59" text-anchor="middle" font-size="15" fill="#4f4134">→</text>' +
                  '<circle cx="180" cy="54" r="11" fill="#e5a229"/><text x="215" y="59" text-anchor="middle" font-size="15" fill="#4f4134">→</text>' +
                  '<circle cx="250" cy="54" r="11" fill="#3c9499"/>' +
                  '<g stroke="#c43434" stroke-width="2.5" opacity="0.72"><line x1="36" y1="86" x2="324" y2="112"/><line x1="36" y1="112" x2="324" y2="86"/><text x="180" y="106" text-anchor="middle" font-family="monospace" font-size="11" fill="#c43434">9 · 8 · 7 · 6 · 5 · 4 · 3 · 2</text></g>' +
                  '</svg>',
                html: 'A botanical sketch maps the cabinet dials from <strong>open blooms only</strong> (closed buds do not count). Red crosshatching obscures a handwritten line below.',
                overlay: {
                  available: function (s) { return s.inventory.indexOf('ruby_loupe') !== -1; },
                  label: 'Hold Ruby Loupe Over Ink',
                  activeLabel: 'Lower Ruby Loupe',
                  svg:
                    '<svg viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="130" fill="#5e2024"/>' +
                    '<rect x="24" y="20" width="312" height="90" rx="8" fill="#82292f" stroke="#d9a756" stroke-width="2"/>' +
                    '<text x="180" y="54" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#fff0c4">GLASSBUD DRAUGHT</text>' +
                    '<text x="180" y="84" text-anchor="middle" font-family="monospace" font-size="13" fill="#ffdf8e">2 Water · 1 Tonic · 1 Chalk</text></svg>',
                  html: 'Through the crimson lens, the red crosshatching vanishes: <strong>2 Rainwater · 1 Golden Tonic · 1 Crushed Chalk</strong>.',
                  onApply: function (_s, a) {
                    a.addJournal({ id: 'j2_recipe', roomId: 2, title: 'Decoded Elixir Formula', badge: '2-1-1', text: 'Seen through the Ruby Loupe: <strong>2 Rainwater · 1 Golden Tonic · 1 Crushed Chalk</strong>.' });
                  }
                },
                journal: { id: 'j2_chart', roomId: 2, title: 'Botanical Seed Chart', text: 'Count <strong>open blooms only</strong> (buds sleep until dawn) in order: <strong>Terracotta → Gold → Teal</strong>. Crimson ink hides the lower recipe.' }
              });
            }
          },
          { id: 'flower_shelves', onClick: function (_s, _sel, api) { api.goToView('shelves_closeup', 'in'); } },
          { id: 'mixing_beaker', onClick: function (state, _sel, api) {
              if (state.flags.r2_elixir_mixed) { api.play('playClick'); api.setMessage('The beaker is rinsed clean with faint gold droplets.', 'info'); return; }
              api.openBeakerModal({ onSuccess: function () { api.setFlag('r2_elixir_mixed', true); api.addItem('enriched_elixir'); api.setMessage('Enriched Elixir shimmers in your satchel.', 'success'); } });
            }
          },
          { id: 'herbarium_cabinet', onClick: function (_s, _sel, api) { api.goToView('cabinet_closeup', 'in'); } },
          { id: 'water_faucet', onClick: function (_s, _sel, api) { api.goToView('barrel_closeup', 'in'); } },
          { id: 'glassbud_pot', onClick: function (_s, _sel, api) { api.goToView('vine_closeup', 'in'); } },
          { id: 'workshop_arch', onClick: function (state, _sel, api) {
              if (state.unlockedRooms.indexOf(3) !== -1) { api.goToRoom(3); return; }
              api.play('playError'); api.setMessage('Dense silver vines bind the archway shut.', 'error');
            }
          }
        ]
      },

      /* === LOOK UP: GLASS ROOF (Unlabeled Sun Crest + 2 Open Teal Bellflowers!) === */
      glass_roof: {
        label: 'Glass Roof',
        exits: { down: 'main' },
        renderSvg: function () {
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Conservatory Glass Roof">
            ${defs()}
            <rect width="960" height="540" fill="url(#r2Glass)"/>
            <g stroke="#264334" stroke-width="16" fill="none"><path d="M0 500 Q480 40 960 500"/><line x1="480" y1="0" x2="480" y2="540"/><line x1="200" y1="0" x2="480" y2="270"/><line x1="760" y1="0" x2="480" y2="270"/></g>
            <!-- Unlabeled Gilded Sun Crest at roof apex -->
            <g class="hotspot" data-hotspot="roof_sun" aria-label="Apex iron medallion">
              <circle cx="480" cy="196" r="54" fill="#23382d" stroke="url(#r2Brass)" stroke-width="6"/>
              <circle cx="480" cy="196" r="18" fill="#f0b953"/>
              <g stroke="#f0b953" stroke-width="5" stroke-linecap="round"><line x1="480" y1="152" x2="480" y2="168"/><line x1="480" y1="224" x2="480" y2="240"/><line x1="436" y1="196" x2="452" y2="196"/><line x1="508" y1="196" x2="524" y2="196"/><line x1="450" y1="166" x2="462" y2="178"/><line x1="510" y1="166" x2="498" y2="178"/><line x1="450" y1="226" x2="462" y2="214"/><line x1="510" y1="226" x2="498" y2="214"/></g>
              <rect class="hit-area" x="420" y="136" width="120" height="120" rx="60"/>
            </g>
            <!-- Hanging Basket: 2 OPEN Teal Bellflowers + 1 Closed Bud -->
            <g class="hotspot" data-hotspot="hanging_basket" aria-label="Hanging teal planter">
              <line x1="700" y1="0" x2="700" y2="300" stroke="#3a403d" stroke-width="4"/>
              <path d="M620 340 Q700 416 780 340 Z" fill="#6b4425" stroke="#2d1a0d" stroke-width="4"/>
              ${bellOpen(658, 340)}${bellOpen(710, 340)}${bellBud(748, 340)}
              <rect class="hit-area" x="610" y="270" width="180" height="140" rx="14"/>
            </g>
            <rect width="960" height="540" fill="url(#r2Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'roof_sun',
            onClick: function (_s, _sel, api) {
              api.setFlag('r2_sun_seen', true);
              api.openInspect({
                eyebrow: 'Roof Apex', title: 'Gilded Medallion',
                html: 'Where the conservatory glass ribs meet, a warm brass <strong>sun</strong> watches over the blooming gallery.',
                journal: { id: 'j2_sun_motif', roomId: 2, title: 'Glasshouse Roof Crest', text: 'At the peak of the Potting Gallery glass roof gleams a gilded <strong>sun</strong>.' }
              });
            }
          },
          {
            id: 'hanging_basket',
            onClick: function (_s, _sel, api) {
              api.openInspect({
                eyebrow: 'Hanging Planter', title: 'Teal Bellflowers',
                html: 'Three teal stalks hang overhead—some unfurled wide in the damp air, one still curled tight in bud.'
              });
            }
          }
        ]
      },

      /* === LOOK DOWN: UNDER BENCH === */
      under_bench: {
        label: 'Under the Bench',
        exits: { up: 'main' },
        renderSvg: function (state) {
          const f = state.flags;
          const open = Boolean(f.r2_drawer_open);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Under the Potting Bench">
            ${defs()}
            <rect width="960" height="540" fill="#4f4338"/>
            <rect width="960" height="110" fill="#6b4425" stroke="#2d1a0d" stroke-width="5"/>
            <rect x="64" y="110" width="38" height="430" fill="#4e311b"/>
            <rect x="858" y="110" width="38" height="430" fill="#4e311b"/>
            <!-- Wooden Drawer -->
            <g class="hotspot" data-hotspot="bench_drawer" aria-label="Jammed wooden drawer">
              <rect x="210" y="138" width="390" height="${open ? 196 : 112}" rx="8" fill="${open ? '#3d2817' : '#7c5230'}" stroke="#2d1a0d" stroke-width="5"/>
              ${!open ? `<rect x="378" y="182" width="54" height="24" rx="5" fill="url(#r2Brass)" stroke="#5b3a12" stroke-width="2"/>` : ''}
              <rect class="hit-area" x="200" y="130" width="410" height="${open ? 210 : 128}" rx="10"/>
            </g>
            ${open && !f.r2_got_shears ? `
              <g class="hotspot" data-hotspot="drawer_shears" aria-label="Iron shears">
                <path d="M260 280 L318 220 M318 280 L260 220" stroke="#9ea8a4" stroke-width="9" stroke-linecap="round"/>
                <circle cx="289" cy="250" r="8" fill="#d9a756"/>
                <rect class="hit-area" x="242" y="200" width="96" height="96" rx="10"/>
              </g>
            ` : ''}
            ${open && !f.r2_got_can ? `
              <g class="hotspot" data-hotspot="drawer_can" aria-label="Copper watering can">
                <path d="M448 206 L532 206 L520 300 L460 300 Z" fill="#cf804d" stroke="#6a3819" stroke-width="4"/>
                <path d="M532 238 L572 198" stroke="#cf804d" stroke-width="11" stroke-linecap="round"/>
                <rect class="hit-area" x="434" y="190" width="150" height="122" rx="10"/>
              </g>
            ` : ''}
            <!-- Stone Mortar with Crushed Chalk -->
            ${!f.r2_got_chalk ? `
              <g class="hotspot" data-hotspot="chalk_mortar" aria-label="Stone mortar bowl">
                <path d="M674 378 Q748 446 822 378 Z" fill="#8b8578" stroke="#47433b" stroke-width="4"/>
                <ellipse cx="748" cy="378" rx="74" ry="18" fill="#f2efe6" stroke="#8b8578" stroke-width="4"/>
                <rect class="hit-area" x="664" y="346" width="168" height="98" rx="12"/>
              </g>
            ` : ''}
            <rect width="960" height="540" fill="url(#r2Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          { id: 'bench_drawer', onClick: function (state, _sel, api) { if (!state.flags.r2_drawer_open) { api.setFlag('r2_drawer_open', true); api.play('playDoorCreak'); api.setMessage('The brass catch pops loose and the drawer slides open.', 'success'); } } },
          { id: 'drawer_shears', onClick: function (_s, _sel, api) { api.setFlag('r2_got_shears', true); api.addItem('pruning_shears'); api.setMessage('Picked up the Pruning Shears.', 'success'); } },
          { id: 'drawer_can', onClick: function (_s, _sel, api) { api.setFlag('r2_got_can', true); api.addItem('empty_can'); api.setMessage('Picked up the Empty Copper Can.', 'success'); } },
          { id: 'chalk_mortar', onClick: function (_s, _sel, api) { api.setFlag('r2_got_chalk', true); api.addItem('chalk_dust'); api.setMessage('You gather a packet of fine Crushed Chalk.', 'success'); } }
        ]
      },

      /* === CLOSE-UP: FLOWER SHELVES (Open vs Closed Buds — ZERO Numbers Printed!) === */
      shelves_closeup: {
        label: 'Flower Shelves',
        isCloseup: true,
        parentView: 'main',
        renderSvg: function (state) {
          const trimmed = Boolean(state.flags.r2_ivy_trimmed);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Potted Flower Shelves Close-up">
            ${defs()}
            <rect width="960" height="540" fill="#c6e0d2"/>
            <rect x="80" y="210" width="800" height="24" rx="4" fill="#7d532b" stroke="#3c2310" stroke-width="3"/>
            <rect x="80" y="420" width="800" height="24" rx="4" fill="#7d532b" stroke="#3c2310" stroke-width="3"/>
            <!-- Terracotta Pot: 3 OPEN + 2 CLOSED BUDS -->
            <path d="M290 210 L314 146 L646 146 L670 210 Z" fill="#b85d3b" stroke="#6c2e19" stroke-width="4"/>
            ${tulipOpen(360, 146)}${tulipBud(420, 146)}${tulipOpen(480, 146)}${tulipBud(540, 146)}${tulipOpen(600, 146)}
            ${!trimmed ? `
              <g class="hotspot" data-hotspot="dead_ivy" aria-label="Tangled dry ivy">
                <path d="M320 180 Q440 40 580 176 M380 186 Q500 50 640 162" fill="none" stroke="#5d5243" stroke-width="26" stroke-linecap="round"/>
                <path d="M330 162 Q470 70 610 156" fill="none" stroke="#7c6e5b" stroke-width="14" stroke-linecap="round"/>
                <rect class="hit-area" x="300" y="54" width="360" height="146" rx="16"/>
              </g>
            ` : ''}
            <!-- Wide Planter: 5 OPEN + 2 CLOSED BUDS -->
            <path d="M180 420 L204 356 L756 356 L780 420 Z" fill="#8f6422" stroke="#4a310d" stroke-width="4"/>
            ${marigoldOpen(260, 356)}${marigoldBud(330, 356)}${marigoldOpen(405, 356)}${marigoldOpen(480, 356)}${marigoldOpen(555, 356)}${marigoldBud(630, 356)}${marigoldOpen(700, 356)}
            <rect width="960" height="540" fill="url(#r2Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'dead_ivy',
            onClick: function (_s, sel, api) {
              if (sel === 'pruning_shears') {
                api.setFlag('r2_ivy_trimmed', true);
                api.play('playSnip');
                api.setMessage('Snip! The dead ivy falls away, revealing the terracotta tulips clearly.', 'success');
                return;
              }
              api.play('playClick');
              api.setMessage('Dry tangled ivy conceals the upper terracotta planter.', 'info');
            }
          }
        ]
      },

      /* === CLOSE-UP: HERBARIUM CABINET === */
      cabinet_closeup: {
        label: 'Herbarium Cabinet',
        isCloseup: true,
        parentView: 'main',
        renderSvg: function (state) {
          const f = state.flags;
          const open = Boolean(f.r2_cabinet_open);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Herbarium Cabinet Close-up">
            ${defs()}
            <rect width="960" height="540" fill="#2c1d12"/>
            ${open ? `
              <rect x="180" y="60" width="600" height="420" rx="10" fill="#3a2617" stroke="url(#r2Brass)" stroke-width="8"/>
              <rect x="188" y="270" width="584" height="16" fill="#5e3e24"/>
              ${!f.r2_got_tonic ? `<g class="hotspot" data-hotspot="cab_tonic" aria-label="Amber glass vial"><path d="M294 166 L326 166 L354 256 Q354 268 310 268 Q266 268 266 256 Z" fill="#f3c65f" stroke="#7d5318" stroke-width="4"/><rect x="296" y="144" width="28" height="22" rx="4" fill="#8f5c34"/><rect class="hit-area" x="256" y="138" width="108" height="136"/></g>` : ''}
              ${!f.r2_got_driver ? `<g class="hotspot" data-hotspot="cab_driver" aria-label="Slender brass tool"><line x1="440" y1="256" x2="540" y2="176" stroke="#a6b2b0" stroke-width="10" stroke-linecap="round"/><line x1="510" y1="200" x2="560" y2="160" stroke="#d9a756" stroke-width="22" stroke-linecap="round"/><rect class="hit-area" x="424" y="146" width="152" height="124"/></g>` : ''}
              ${!f.r2_got_loupe ? `<g class="hotspot" data-hotspot="cab_loupe" aria-label="Crimson optical lens"><circle cx="676" cy="212" r="42" fill="rgba(196,58,64,0.78)" stroke="url(#r2Brass)" stroke-width="10"/><line x1="706" y1="242" x2="736" y2="268" stroke="#8f6422" stroke-width="14" stroke-linecap="round"/><rect class="hit-area" x="624" y="160" width="124" height="114"/></g>` : ''}
            ` : `
              <rect x="220" y="60" width="520" height="420" rx="10" fill="#6b4425" stroke="#2d1a0d" stroke-width="8"/>
              <line x1="480" y1="60" x2="480" y2="480" stroke="#2d1a0d" stroke-width="6"/>
              <g class="hotspot" data-hotspot="cab_lock" aria-label="3-digit brass tumbler">
                <rect x="380" y="216" width="200" height="108" rx="14" fill="url(#r2Brass)" stroke="#5b3a12" stroke-width="5"/>
                <rect x="406" y="242" width="42" height="56" rx="6" fill="#1b2b22"/><rect x="459" y="242" width="42" height="56" rx="6" fill="#1b2b22"/><rect x="512" y="242" width="42" height="56" rx="6" fill="#1b2b22"/>
                <rect class="hit-area" x="370" y="206" width="220" height="128" rx="16"/>
              </g>
            `}
          </svg>`;
        },
        hotspots: [
          {
            id: 'cab_lock',
            onClick: function (_s, _sel, api) {
              api.openDigitLock({
                eyebrow: 'Herbarium Cabinet', title: '3-Digit Brass Tumbler', digitsCount: 3, solution: '352',
                onSuccess: function () { api.setFlag('r2_cabinet_open', true); api.setMessage('The heavy glass cabinet doors swing wide.', 'success'); }
              });
            }
          },
          { id: 'cab_tonic', onClick: function (_s, _sel, api) { api.setFlag('r2_got_tonic', true); api.addItem('plant_tonic'); api.setMessage('Taken: Golden Tonic.', 'success'); } },
          { id: 'cab_driver', onClick: function (_s, _sel, api) { api.setFlag('r2_got_driver', true); api.addItem('screwdriver'); api.setMessage('Taken: Watchmaker Driver.', 'success'); } },
          { id: 'cab_loupe', onClick: function (_s, _sel, api) { api.setFlag('r2_got_loupe', true); api.addItem('ruby_loupe'); api.setMessage('Taken: Ruby Glass Loupe.', 'success'); } }
        ]
      },

      /* === CLOSE-UP: RAIN BARREL & PIPEWORK === */
      barrel_closeup: {
        label: 'Rain Barrel & Pipes',
        isCloseup: true,
        parentView: 'main',
        renderSvg: function (state) {
          const fixed = Boolean(state.flags.r2_pipes_fixed);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Rain Barrel Close-up">
            ${defs()}
            <rect width="960" height="540" fill="#23372d"/>
            <!-- Overhead Pipe Valve Panel -->
            <g class="hotspot" data-hotspot="pipe_panel" aria-label="Overhead brass pipework">
              <rect x="240" y="64" width="480" height="128" rx="14" fill="#182720" stroke="url(#r2Brass)" stroke-width="5"/>
              <path d="M290 128 H670" stroke="${fixed ? '#6cc7db' : '#5e6d68'}" stroke-width="26" stroke-linecap="round"/>
              <circle cx="380" cy="128" r="22" fill="url(#r2Brass)"/><circle cx="480" cy="128" r="22" fill="url(#r2Brass)"/><circle cx="580" cy="128" r="22" fill="url(#r2Brass)"/>
              <rect class="hit-area" x="234" y="58" width="492" height="140" rx="16"/>
            </g>
            <!-- Barrel Spigot -->
            <g class="hotspot" data-hotspot="barrel_spigot" aria-label="Brass spigot">
              <rect x="330" y="250" width="300" height="250" rx="20" fill="#7c5330" stroke="#2d1a0d" stroke-width="6"/>
              <rect x="444" y="340" width="72" height="44" rx="8" fill="url(#r2Brass)" stroke="#5c3b10" stroke-width="3"/>
              <path d="M510 362 H584 V398" fill="none" stroke="url(#r2Brass)" stroke-width="20" stroke-linecap="round"/>
              ${fixed ? `<g transform="translate(584, 412)"><g class="anim-drop"><circle r="8" fill="#8ad8eb"/></g></g>` : ''}
              <rect class="hit-area" x="424" y="318" width="190" height="130" rx="16"/>
            </g>
          </svg>`;
        },
        hotspots: [
          {
            id: 'pipe_panel',
            onClick: function (state, _sel, api) {
              if (state.flags.r2_pipes_fixed) { api.play('playWaterPour'); api.setMessage('Rainwater streams smoothly through the aligned brass pipes.', 'info'); return; }
              api.openPipeValveModal({ onSuccess: function () { api.setFlag('r2_pipes_fixed', true); api.setMessage('Fresh rainwater rushes into the barrel!', 'success'); } });
            }
          },
          {
            id: 'barrel_spigot',
            onClick: function (state, sel, api) {
              if (!state.flags.r2_pipes_fixed) { api.play('playError'); api.setMessage('Only dry dust puffs from the spigot. Check the pipework above.', 'error'); return; }
              if (sel === 'empty_can') {
                api.removeItem('empty_can');
                api.addItem('water_can');
                api.setFlag('r2_can_filled', true);
                api.play('playWaterPour');
                api.setMessage('Clear rainwater fills the copper can.', 'success');
                return;
              }
              api.play('playWaterPour');
              api.setMessage('Cold rainwater trickles gently from the brass tap.', 'info');
            }
          }
        ]
      },

      /* === CLOSE-UP: GLASSBUD VINE === */
      vine_closeup: {
        label: 'Glassbud Vine',
        isCloseup: true,
        parentView: 'main',
        renderSvg: function (state) {
          const bloomed = Boolean(state.flags.r2_vine_bloomed);
          const gotCog = Boolean(state.flags.r2_got_small_cog);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Glassbud Vine Close-up">
            ${defs()}
            <rect width="960" height="540" fill="#23372c"/>
            <path d="M350 540 L380 390 L580 390 L610 540 Z" fill="#b85d3b" stroke="#6c2e19" stroke-width="5"/>
            <path d="M480 390 Q440 290 480 220" fill="none" stroke="${bloomed ? '#569c65' : '#9aa8a2'}" stroke-width="18" stroke-linecap="round"/>
            <g class="hotspot" data-hotspot="vine_bud" aria-label="Glassbud flower">
              ${bloomed ? `
                <circle cx="480" cy="210" r="118" fill="#fae28c" opacity="0.24" class="anim-glow-pulse"/>
                <g fill="#fce89a" stroke="#b88435" stroke-width="4">
                  <circle cx="480" cy="126" r="56"/><circle cx="404" cy="196" r="56"/><circle cx="556" cy="196" r="56"/><circle cx="436" cy="272" r="52"/><circle cx="524" cy="272" r="52"/>
                </g>
                ${!gotCog ? `
                  <circle cx="480" cy="204" r="34" fill="url(#r2Brass)" stroke="#5c3b10" stroke-width="5"/>
                  <circle cx="480" cy="204" r="14" fill="#23372c"/>
                  <line x1="468" y1="204" x2="492" y2="204" stroke="#ebd08f" stroke-width="4"/>
                ` : `<circle cx="480" cy="204" r="18" fill="#7d5318"/>`}
              ` : `
                <ellipse cx="480" cy="200" rx="58" ry="74" fill="#c2d1cb" stroke="#6e7f78" stroke-width="5"/>
              `}
              <rect class="hit-area" x="346" y="76" width="268" height="260" rx="130"/>
            </g>
          </svg>`;
        },
        hotspots: [
          {
            id: 'vine_bud',
            onClick: function (state, sel, api) {
              if (!state.flags.r2_vine_bloomed) {
                if (sel === 'water_can') { api.play('playError'); api.setMessage('Plain rainwater beads off the dormant silver petals.', 'info'); return; }
                if (sel === 'enriched_elixir') {
                  api.removeItem('enriched_elixir');
                  api.setFlag('r2_vine_bloomed', true);
                  api.unlockRoom(3);
                  api.play('playWaterPour'); api.play('playBloom');
                  api.setMessage('The Glassbud bursts open, clearing the archway—something brass glints inside!', 'success');
                  return;
                }
                api.play('playClick'); api.setMessage('A tightly shut silver bud bound in mineral frost.', 'info');
                return;
              }
              if (!state.flags.r2_got_small_cog) {
                if (sel === 'screwdriver') {
                  api.setFlag('r2_got_small_cog', true);
                  api.addItem('small_cog');
                  api.play('playScrewTurn');
                  api.setMessage('You unscrew the slotted fastener and lift out the Small Brass Cog!', 'success');
                  return;
                }
                api.play('playClick'); api.setMessage('A small brass gear sits fastened by a single slotted screw.', 'info');
              }
            }
          }
        ]
      }
    },

    renderSvg: function (state) { return this.views[state.currentView] ? this.views[state.currentView].renderSvg(state) : this.views.main.renderSvg(state); }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Room 4: The Glass Dome Observatory (Spatial Mirror Optics + Telescope + Symbol Lock + Crest Combination) */
(function (root) {
  'use strict';

  root.GAME_ITEMS = root.GAME_ITEMS || {};
  root.GAME_RECIPES = root.GAME_RECIPES || [];
  root.GAME_LEVELS = root.GAME_LEVELS || [];
  root.GAME_HINTS = root.GAME_HINTS || [];

  root.GAME_ITEMS.sun_half = {
    id: 'sun_half',
    name: 'Sun Half-Crest',
    description: 'The golden right half of a circular brass medallion etched with bright sun rays.',
    hintNote: 'Look for its matching Moon Half-Crest inside the Observatory.',
    iconInner:
      '<path d="M24 8 A16 16 0 0 1 24 40 Z" fill="#f0b953" stroke="#7d5318" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<line x1="24" y1="12" x2="24" y2="36" stroke="#fff3c4" stroke-width="2"/>' +
      '<path d="M29 19 L34 15 M31 24 L37 24 M29 29 L34 33" stroke="#fff3c4" stroke-width="2" stroke-linecap="round"/>'
  };

  root.GAME_ITEMS.moon_half = {
    id: 'moon_half',
    name: 'Moon Half-Crest',
    description: 'The cool ivory-and-brass left half of a circular medallion inlaid with a crescent.',
    hintNote: 'Combine it with the Sun Half-Crest in your satchel.',
    iconInner:
      '<path d="M24 8 A16 16 0 0 0 24 40 Z" fill="#cbdbe0" stroke="#45646e" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M20 15 A8 8 0 1 0 20 33 A6 6 0 0 1 20 15 Z" fill="#23382d"/>'
  };

  root.GAME_ITEMS.full_crest = {
    id: 'full_crest',
    name: 'Conservatory Crest',
    description: 'The completed Sun-and-Moon medallion of Grandfather Aurelian. It gleams warmly in your palm.',
    hintNote: 'Seat this crest into the center socket of the Grand Garden Gate in Room 5.',
    iconInner:
      '<circle cx="24" cy="24" r="16" fill="#23382d" stroke="#d9a756" stroke-width="3"/>' +
      '<path d="M24 10 A14 14 0 0 1 24 38 Z" fill="#f0b953"/>' +
      '<path d="M24 10 A14 14 0 0 0 24 38 Z" fill="#cbdbe0"/>' +
      '<circle cx="24" cy="24" r="4" fill="#fff7d4" stroke="#8f6422" stroke-width="1.5"/>'
  };

  root.GAME_RECIPES.push({
    ingredients: ['sun_half', 'moon_half'],
    result: 'full_crest',
    flag: 'r4_crest_combined',
    message: 'The Sun and Moon Half-Crests lock with a golden chime, forming the Conservatory Crest!'
  });

  root.GAME_HINTS.push(
    {
      id: 'h4_star_chart',
      roomId: 4,
      title: 'Examine the Stained-Glass Star Chart',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r4_chart_read); },
      tiers: [
        'A luminous stained-glass chart glows on the left curve of the dome.',
        'It explains how the Sun Projector works and reveals Winter\'s seasonal emblem.',
        'Click the Star Chart on the left side of the Observatory to save it to your Clue Journal.'
      ]
    },
    {
      id: 'h4_prism',
      roomId: 4,
      title: 'Activate the Sun Projector',
      prereqsMet: function (s) { return sHasPrismOrReady(s); },
      isSolved: function (s) { return Boolean(s.flags.r4_prism_placed); },
      tiers: [
        'You brought a cut crystal from the Horology Workshop.',
        'The brass Sun Projector on the left sill has an empty triangular lens holder.',
        'Select the Amber Prism from your satchel and click the brass Sun Projector to shine a sunbeam across the Mirror Table.'
      ]
    },
    {
      id: 'h4_mirrors',
      roomId: 4,
      title: 'Align the 4 Brass Mirrors',
      prereqsMet: function (s) { return Boolean(s.flags.r4_prism_placed); },
      isSolved: function (s) { return Boolean(s.flags.r4_mirrors_solved); },
      tiers: [
        'Click the Mirror Relay Table in the center of the dome to steer the sunbeam into the Crystal Receiver.',
        'Guide the beam down past the first stone pillar, across the bottom row, up the far right edge, and left into the Crystal.',
        'Set M1 to \\, M2 to \\, M3 to /, and M4 to \\ so the beam strikes the Crystal Receiver. That unlocks Room 5 and gives the Sun Half-Crest!'
      ]
    },
    {
      id: 'h4_telescope',
      roomId: 4,
      title: 'Look Through the Brass Telescope',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r4_telescope_used); },
      tiers: [
        'The great brass telescope points out through the dome toward a rooftop weathervane.',
        'Check the three embroidered banners fluttering on the weathervane from top to bottom.',
        'Click the Telescope to inspect the banners: Crescent → Leaf → Star.'
      ]
    },
    {
      id: 'h4_chest',
      roomId: 4,
      title: 'Unlock the Celestial Chest',
      prereqsMet: function (s) { return Boolean(s.flags.r4_telescope_used); },
      isSolved: function (s) { return Boolean(s.flags.r4_chest_open); },
      tiers: [
        'The wooden chest on the right side is sealed with a 3-emblem dial lock.',
        'Match the emblems to the rooftop weathervane banners seen through the telescope, from top to bottom.',
        'Click the Celestial Chest and set the three dials to Crescent, Leaf, Star to claim the Moon Half-Crest.'
      ]
    },
    {
      id: 'h4_combine_crest',
      roomId: 4,
      title: 'Form the Conservatory Crest',
      prereqsMet: function (s) { return Boolean(s.flags.r4_mirrors_solved && s.flags.r4_chest_open); },
      isSolved: function (s) { return Boolean(s.flags.r4_crest_combined); },
      tiers: [
        'You now hold two halves of a circular brass medallion.',
        'Join them right inside your satchel before heading down to the Grand Garden Gate.',
        'Click the Sun Half-Crest, then click the Moon Half-Crest to form the complete Conservatory Crest!'
      ]
    }
  );

  function sHasPrismOrReady(s) {
    return s.inventory.indexOf('amber_prism') !== -1 || Boolean(s.flags.r4_prism_placed);
  }

  root.GAME_LEVELS.push({
    id: 4,
    title: 'The Glass Dome Observatory',
    mapNote: 'Sunbeam mirrors, telescope & Celestial Chest',
    enterMessage: 'Clouds drift lazily above the curved glass dome. Examine the Star Chart, Sun Projector, and Brass Telescope.',

    getObjective: function (state) {
      if (state.flags.r4_crest_combined && state.unlockedRooms.indexOf(5) !== -1) {
        return 'Everything here is complete! Descend the steps to Room 5: The Grand Garden Gate.';
      }
      if (state.flags.r4_mirrors_solved && !state.flags.r4_chest_open) {
        return 'Room 5 is unlocked! Also check the Telescope and Celestial Chest for the second half-crest.';
      }
      if (state.flags.r4_prism_placed && !state.flags.r4_mirrors_solved) {
        return 'Click the Mirror Relay Table and steer the sunbeam into the Crystal Receiver.';
      }
      return 'Activate the Sun Projector with the Amber Prism and unlock the Celestial Chest.';
    },

    renderSvg: function (state) {
      const f = state.flags;
      const prismIn = Boolean(f.r4_prism_placed);
      const mirrorsDone = Boolean(f.r4_mirrors_solved);
      const chestOpen = Boolean(f.r4_chest_open);
      const gateUnlocked = state.unlockedRooms.indexOf(5) !== -1;

      return `
      <svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="The Glass Dome Observatory">
        <defs>
          <linearGradient id="r4Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2e5973"/>
            <stop offset="52%" stop-color="#6fa2b8"/>
            <stop offset="100%" stop-color="#d6e8e3"/>
          </linearGradient>
          <linearGradient id="r4Floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4e5b57"/>
            <stop offset="100%" stop-color="#28302e"/>
          </linearGradient>
          <linearGradient id="r4Brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f5d996"/>
            <stop offset="50%" stop-color="#cc943b"/>
            <stop offset="100%" stop-color="#784f15"/>
          </linearGradient>
          <radialGradient id="r4SunHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff7cc" stop-opacity="0.92"/>
            <stop offset="45%" stop-color="#ffd578" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#ffd578" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="r4Vignette" cx="50%" cy="46%" r="74%">
            <stop offset="58%" stop-color="#0f1d24" stop-opacity="0"/>
            <stop offset="100%" stop-color="#0f1d24" stop-opacity="0.44"/>
          </radialGradient>
        </defs>

        <!-- Glass Dome Sky & Sun Halo -->
        <rect width="960" height="404" fill="url(#r4Sky)"/>
        <circle cx="204" cy="96" r="108" fill="url(#r4SunHalo)" class="anim-glow-pulse" pointer-events="none"/>
        <circle cx="204" cy="96" r="24" fill="#fff6cc" opacity="0.88" pointer-events="none"/>

        <!-- Gently drifting clouds -->
        <g pointer-events="none" opacity="0.62">
          <g transform="translate(310, 114)">
            <g class="anim-cloud">
              <ellipse cx="0" cy="0" rx="84" ry="26" fill="#f8f2e6"/>
              <ellipse cx="58" cy="-12" rx="54" ry="22" fill="#f8f2e6"/>
            </g>
          </g>
          <g transform="translate(680, 134)">
            <g class="anim-cloud" style="animation-delay:4s">
              <ellipse cx="0" cy="0" rx="92" ry="27" fill="#f8f2e6"/>
              <ellipse cx="64" cy="-12" rx="56" ry="21" fill="#f8f2e6"/>
            </g>
          </g>
        </g>

        <!-- Distant Weathervane silhouette outside dome -->
        <g opacity="0.62" pointer-events="none">
          <rect x="654" y="186" width="5" height="90" fill="#2c3d3f"/>
          <rect x="660" y="196" width="24" height="14" rx="2" fill="#e9d29c"/>
          <rect x="660" y="216" width="24" height="14" rx="2" fill="#77b085"/>
          <rect x="660" y="236" width="24" height="14" rx="2" fill="#f2cf74"/>
        </g>

        <!-- Glass sheen highlights -->
        <g fill="#ffffff" opacity="0.12" pointer-events="none">
          <polygon points="150,20 205,20 110,270 65,270"/>
          <polygon points="560,12 612,12 520,260 475,260"/>
        </g>

        <!-- Curved Dome Iron Ribs -->
        <g fill="none" stroke="#1f3229" stroke-width="8">
          <path d="M0 240 Q480 -90 960 240"/>
          <path d="M120 404 Q200 100 480 34"/>
          <path d="M840 404 Q760 100 480 34"/>
          <line x1="0" y1="296" x2="960" y2="296"/>
        </g>
        <rect y="330" width="960" height="74" fill="#24382d"/>
        <rect y="324" width="960" height="9" fill="url(#r4Brass)"/>

        <!-- Stone Floor with Brass Compass Rose Inlay -->
        <rect y="404" width="960" height="136" fill="url(#r4Floor)"/>
        <rect y="404" width="960" height="14" fill="#0d1412" opacity="0.3"/>
        <g pointer-events="none" opacity="0.38">
          <ellipse cx="480" cy="468" rx="220" ry="52" fill="none" stroke="#d9a756" stroke-width="2.2"/>
          <ellipse cx="480" cy="468" rx="164" ry="38" fill="none" stroke="#d9a756" stroke-width="1.2" stroke-dasharray="6 5"/>
          <line x1="260" y1="468" x2="700" y2="468" stroke="#d9a756" stroke-width="1.2"/>
          <line x1="480" y1="416" x2="480" y2="520" stroke="#d9a756" stroke-width="1.2"/>
        </g>

        <!-- Contact Shadows -->
        <g fill="rgba(10,16,14,0.34)" pointer-events="none">
          <ellipse cx="209" cy="412" rx="46" ry="9"/>
          <ellipse cx="420" cy="436" rx="146" ry="12"/>
          <ellipse cx="636" cy="416" rx="54" ry="10"/>
          <ellipse cx="732" cy="422" rx="64" ry="10"/>
        </g>

        <!-- Stained-Glass Star Chart (Hotspot) -->
        <g class="hotspot" data-hotspot="star_chart" aria-label="Stained-glass star chart">
          <path d="M40 286 L40 162 Q94 108 148 162 L148 286 Z" fill="#18303a" stroke="url(#r4Brass)" stroke-width="5"/>
          <path d="M48 278 L48 166 Q94 120 140 166 L140 278 Z" fill="none" stroke="#477a8c" stroke-width="1.6"/>
          <circle cx="94" cy="186" r="26" fill="rgba(183,226,244,0.12)" stroke="#f0c869" stroke-width="2" stroke-dasharray="4 3"/>
          <g stroke="#b7e2f4" stroke-width="2.6" stroke-linecap="round" transform="translate(94, 186)">
            <line x1="0" y1="-16" x2="0" y2="16"/>
            <line x1="-14" y1="-8" x2="14" y2="8"/>
            <line x1="14" y1="-8" x2="-14" y2="8"/>
          </g>
          <text x="94" y="242" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" fill="#ebd08f">WINTER · 4</text>
          <text x="94" y="258" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#cbe5ef">Star Chart</text>
          <rect class="hit-area" x="32" y="122" width="124" height="170" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="94" cy="204" r="46"/>
        </g>

        <!-- Brass Sun Projector (Hotspot) -->
        <g class="hotspot" data-hotspot="sun_projector" aria-label="Brass Sun Projector">
          <rect x="176" y="294" width="66" height="114" rx="5" fill="#463f36" stroke="#24201b" stroke-width="3"/>
          <rect x="168" y="286" width="82" height="12" rx="3" fill="#6b5e4c"/>
          <polygon points="184,264 252,250 252,284 184,274" fill="url(#r4Brass)" stroke="#5c3b10" stroke-width="2.5"/>
          <rect x="234" y="252" width="7" height="30" rx="2" fill="#8f6422"/>
          ${prismIn ? `
            <polygon points="212,242 226,266 198,266" fill="#ffcf5c" stroke="#fff3c4" stroke-width="2"/>
            <line x1="252" y1="267" x2="366" y2="300" stroke="#ffe48f" stroke-width="11" opacity="0.42" class="anim-glow-pulse"/>
            <line x1="252" y1="267" x2="366" y2="300" stroke="#fffbe0" stroke-width="3"/>
          ` : `
            <polygon points="212,244 226,266 198,266" fill="none" stroke="#ebd08f" stroke-width="2" stroke-dasharray="3 2"/>
          `}
          <rect class="hit-area" x="162" y="230" width="96" height="184" rx="10"/>
          <circle class="hotspot-pulse-ring" cx="212" cy="272" r="40"/>
        </g>

        <!-- Mirror Relay Optical Table (Hotspot) -->
        <g class="hotspot" data-hotspot="mirror_bench" aria-label="Optical mirror relay table">
          <rect x="296" y="346" width="16" height="86" fill="#6d4815"/>
          <rect x="528" y="346" width="16" height="86" fill="#6d4815"/>
          <polygon points="268,348 572,348 536,282 304,282" fill="#1e362d" stroke="url(#r4Brass)" stroke-width="4.5"/>
          <circle cx="420" cy="298" r="11" fill="${mirrorsDone ? '#ffe994' : '#7cb8c9'}" stroke="#fff5cf" stroke-width="2"/>
          ${mirrorsDone ? `<circle cx="420" cy="298" r="24" fill="url(#r4SunHalo)" class="anim-glow-pulse"/>` : ''}
          <line x1="340" y1="306" x2="358" y2="322" stroke="#dceef2" stroke-width="4" stroke-linecap="round"/>
          <line x1="344" y1="328" x2="362" y2="338" stroke="#dceef2" stroke-width="4" stroke-linecap="round"/>
          <line x1="482" y1="338" x2="500" y2="326" stroke="#dceef2" stroke-width="4" stroke-linecap="round"/>
          <line x1="488" y1="304" x2="506" y2="318" stroke="#dceef2" stroke-width="4" stroke-linecap="round"/>
          ${mirrorsDone ? `
            <polyline points="304,312 348,312 352,334 492,334 498,310 420,298" fill="none" stroke="rgba(255,226,120,0.45)" stroke-width="8"/>
            <polyline points="304,312 348,312 352,334 492,334 498,310 420,298" fill="none" stroke="#fff9d6" stroke-width="3"/>
          ` : ''}
          <text x="420" y="370" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="#ebd08f">${mirrorsDone ? 'Crystal Lit (4 Mirrors)' : 'Mirror Relay Table'}</text>
          <rect class="hit-area" x="262" y="274" width="316" height="162" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="420" cy="316" r="56"/>
        </g>

        <!-- Great Brass Telescope (Hotspot) -->
        <g class="hotspot" data-hotspot="telescope" aria-label="Great brass telescope">
          <line x1="636" y1="274" x2="594" y2="412" stroke="#5e3a1f" stroke-width="8" stroke-linecap="round"/>
          <line x1="636" y1="274" x2="678" y2="412" stroke="#5e3a1f" stroke-width="8" stroke-linecap="round"/>
          <line x1="636" y1="274" x2="636" y2="404" stroke="#462b16" stroke-width="6" stroke-linecap="round"/>
          <g transform="rotate(-24 636 266)">
            <rect x="576" y="250" width="128" height="28" rx="6" fill="url(#r4Brass)" stroke="#5c3b10" stroke-width="3"/>
            <rect x="614" y="241" width="44" height="7" rx="3" fill="#b88435" stroke="#5c3b10" stroke-width="1.5"/>
            <rect x="688" y="244" width="24" height="40" rx="4" fill="url(#r4Brass)" stroke="#5c3b10" stroke-width="2.5"/>
            <rect x="562" y="256" width="18" height="16" rx="3" fill="#4f330d"/>
            <circle cx="592" cy="283" r="6" fill="#d9a756" stroke="#5c3b10" stroke-width="1.5"/>
          </g>
          <rect class="hit-area" x="566" y="196" width="154" height="222" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="636" cy="260" r="46"/>
        </g>

        <!-- Celestial Chest (Hotspot) -->
        <g class="hotspot" data-hotspot="celestial_chest" aria-label="Celestial Chest with emblem lock">
          <rect x="678" y="346" width="108" height="72" rx="6" fill="#543723" stroke="#26170d" stroke-width="3.5"/>
          <path d="M674 346 Q732 ${chestOpen ? 290 : 316} 790 346 Z" fill="${chestOpen ? '#3a2415' : '#6b4425'}" stroke="#26170d" stroke-width="3.5"/>
          <rect x="678" y="366" width="108" height="6" fill="url(#r4Brass)"/>
          <rect x="690" y="346" width="6" height="72" fill="#8f6422"/>
          <rect x="768" y="346" width="6" height="72" fill="#8f6422"/>
          <rect x="716" y="352" width="32" height="24" rx="5" fill="url(#r4Brass)" stroke="#5b3a12" stroke-width="2"/>
          ${chestOpen ? `
            <text x="732" y="398" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#ebd08f">Opened</text>
          ` : `
            <circle cx="724" cy="364" r="3" fill="#1e2e25"/>
            <circle cx="732" cy="364" r="3" fill="#1e2e25"/>
            <circle cx="740" cy="364" r="3" fill="#1e2e25"/>
          `}
          <rect class="hit-area" x="670" y="302" width="124" height="122" rx="10"/>
          <circle class="hotspot-pulse-ring" cx="732" cy="366" r="44"/>
        </g>

        <!-- Garden Gate Steps to Room 5 (Hotspot) -->
        <g class="hotspot" data-hotspot="garden_steps" aria-label="Steps to the Grand Garden Gate">
          <path d="M808 408 L808 176 Q876 122 944 176 L944 408 Z" fill="url(#r4Brass)" stroke="#472f10" stroke-width="4"/>
          <path d="M820 408 L820 184 Q876 138 932 184 L932 408 Z" fill="${gateUnlocked ? '#3f5a59' : '#1b2621'}"/>
          ${gateUnlocked ? `
            <circle cx="876" cy="240" r="46" fill="url(#r4SunHalo)" class="anim-glow-pulse"/>
            <rect x="826" y="388" width="100" height="20" fill="#a89e8c"/>
            <rect x="836" y="370" width="80" height="18" fill="#bfb6a4"/>
            <text x="876" y="330" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#fff0c4">ENTER →</text>
          ` : `
            <text x="876" y="300" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" fill="#cbd8cc">Sealed by</text>
            <text x="876" y="316" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" fill="#cbd8cc">sunbeam</text>
          `}
          <rect class="hit-area" x="802" y="132" width="146" height="284" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="876" cy="286" r="48"/>
        </g>

        <rect width="960" height="540" fill="url(#r4Vignette)" pointer-events="none"/>
      </svg>`;
    },

    hotspots: [
      {
        id: 'star_chart',
        onClick: function (_state, _selected, api) {
          api.setFlag('r4_chart_read', true);
          api.openInspect({
            eyebrow: 'Room 4 · Stained-Glass Chart',
            title: 'Star Chart & Optical Diagram',
            badge: 'Winter = Snowflake (4)',
            svg:
              '<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">' +
              '<rect width="360" height="120" fill="#1e3640"/>' +
              '<g stroke="#b7e2f4" stroke-width="3" stroke-linecap="round" transform="translate(180, 48)">' +
              '<line x1="0" y1="-26" x2="0" y2="26"/>' +
              '<line x1="-22.5" y1="-13" x2="22.5" y2="13"/>' +
              '<line x1="22.5" y1="-13" x2="-22.5" y2="13"/>' +
              '</g>' +
              '<text x="180" y="96" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#ebd08f">WINTER (4) · SNOWFLAKE</text>' +
              '</svg>',
            html:
              '<em>"Insert the <strong>Amber Prism</strong> into the Sun Projector. Then rotate all <strong>4 brass mirrors</strong> on the relay table to bounce the sunbeam around the stone pillars into the Crystal Receiver."</em><br><br>' +
              '<strong>Fourth Seasonal Emblem:</strong> Winter is represented by the <strong>Snowflake</strong>.',
            journal: {
              id: 'j4_star_chart',
              roomId: 4,
              title: 'Star Chart & Winter Emblem',
              badge: 'Winter = Snowflake',
              text: 'Insert Amber Prism, then align the <strong>4 brass mirrors</strong> into the Crystal Receiver. Seasonal Emblem #4: <strong>Winter = Snowflake</strong>.'
            }
          });
        }
      },
      {
        id: 'sun_projector',
        onClick: function (state, selected, api) {
          if (state.flags.r4_prism_placed) {
            api.play('playClick');
            api.setMessage('The Amber Prism projects a steady golden beam onto the Mirror Relay Table!', 'info');
            return;
          }
          if (selected === 'amber_prism') {
            api.removeItem('amber_prism');
            api.setFlag('r4_prism_placed', true);
            api.play('playPrismBeam');
            api.play('playUnlock');
            api.setMessage('The Amber Prism snaps into place! A golden sunbeam hits the Mirror Relay Table.', 'success');
            return;
          }
          api.play('playClick');
          api.setMessage('A brass Sun Projector aimed at the center table. Its triangular crystal slot is empty.', 'info');
        }
      },
      {
        id: 'mirror_bench',
        onClick: function (state, _selected, api) {
          if (state.flags.r4_mirrors_solved) {
            api.play('playClick');
            api.setMessage('All 4 brass mirrors shine cleanly into the Crystal Receiver!', 'info');
            return;
          }
          if (!state.flags.r4_prism_placed) {
            api.play('playError');
            api.setMessage('The mirror table is dark right now. Place the Amber Prism into the Sun Projector first!', 'info');
            return;
          }
          api.openMirrorModal({
            onSuccess: function () {
              api.setFlag('r4_mirrors_solved', true);
              api.unlockRoom(5);
              api.addItem('sun_half');
              api.addJournal({
                id: 'j4_mirrors',
                roomId: 4,
                title: 'Sunbeam Relay Aligned',
                badge: '4 Mirrors',
                text: 'Aligned all <strong>4 brass mirrors</strong> to reach the Crystal Receiver, unlocking the Grand Garden Gate and releasing the Sun Half-Crest.'
              });
              api.setMessage('The Crystal flares bright! Room 5 is unlocked, and the Sun Half-Crest drops into your satchel.', 'success');
            }
          });
        }
      },
      {
        id: 'telescope',
        onClick: function (_state, _selected, api) {
          api.setFlag('r4_telescope_used', true);
          api.openInspect({
            eyebrow: 'Room 4 · Brass Telescope',
            title: 'Rooftop Weathervane Banners',
            badge: 'Top → Bottom',
            svg:
              '<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg">' +
              '<rect width="360" height="170" fill="#1b2621"/>' +
              '<clipPath id="lens"><circle cx="180" cy="85" r="74"/></clipPath>' +
              '<g clip-path="url(#lens)">' +
              '<rect x="100" y="10" width="160" height="150" fill="#77adc2"/>' +
              '<rect x="152" y="18" width="6" height="145" fill="#2c3d3f"/>' +
              '<!-- Top Banner: Crescent -->' +
              '<rect x="158" y="30" width="76" height="30" rx="3" fill="#26404d" stroke="#d9a756" stroke-width="1.5"/>' +
              '<path d="M180 35a10 10 0 106 16.5A7.5 7.5 0 01180 35z" fill="#ebd08f"/>' +
              '<text x="200" y="49" font-family="monospace" font-size="9.5" fill="#f7eedc">1st</text>' +
              '<!-- Middle Banner: Leaf -->' +
              '<rect x="158" y="70" width="76" height="30" rx="3" fill="#274734" stroke="#d9a756" stroke-width="1.5"/>' +
              '<path d="M170 93 C170 80, 180 76, 189 75 C188 85, 182 93, 170 93 Z" fill="#82c496"/>' +
              '<text x="200" y="89" font-family="monospace" font-size="9.5" fill="#f7eedc">2nd</text>' +
              '<!-- Bottom Banner: Star -->' +
              '<rect x="158" y="110" width="76" height="30" rx="3" fill="#4f371e" stroke="#d9a756" stroke-width="1.5"/>' +
              '<path d="M178 115l2.5 5.5 6 .6-4.5 4 1.3 6-5.3-3-5.3 3 1.3-6-4.5-4 6-.6z" fill="#f2cf74"/>' +
              '<text x="200" y="129" font-family="monospace" font-size="9.5" fill="#f7eedc">3rd</text>' +
              '</g>' +
              '<circle cx="180" cy="85" r="74" fill="none" stroke="#b88435" stroke-width="6"/>' +
              '</svg>',
            html: 'Through the telescope lens, three cloth banners flutter on the rooftop weathervane from <strong>top to bottom</strong>:<br><br><strong>1. Crescent → 2. Leaf → 3. Star</strong>.',
            journal: {
              id: 'j4_telescope',
              roomId: 4,
              title: 'Weathervane Banners',
              badge: 'Crescent · Leaf · Star',
              text: 'Seen through the telescope from top to bottom: <strong>Crescent → Leaf → Star</strong>.'
            }
          });
        }
      },
      {
        id: 'celestial_chest',
        onClick: function (state, _selected, api) {
          if (state.flags.r4_chest_open) {
            api.play('playClick');
            api.setMessage('The Celestial Chest is already unlocked and empty.', 'info');
            return;
          }
          api.openSymbolLock({
            eyebrow: 'Room 4 · Celestial Chest',
            title: '3-Emblem Weathervane Lock',
            subtitle: 'Set the three brass dials to match the weathervane banners from top to bottom.',
            slotsCount: 3,
            symbols: ['crescent', 'leaf', 'star', 'sun'],
            solution: ['crescent', 'leaf', 'star'],
            onSuccess: function () {
              api.setFlag('r4_chest_open', true);
              api.addItem('moon_half');
              api.addJournal({
                id: 'j4_seasons_hint',
                roomId: 4,
                title: 'Crest Assembly Note',
                badge: 'Combine',
                text: 'Inside the Celestial Chest: <em>"Join the <strong>Sun</strong> and <strong>Moon Half-Crests</strong> to form the Conservatory Crest for the Grand Gate."</em>'
              });
              api.setMessage('The Celestial Chest opens! You found the Moon Half-Crest inside.', 'success');
            }
          });
        }
      },
      {
        id: 'garden_steps',
        onClick: function (state, _selected, api) {
          if (state.unlockedRooms.indexOf(5) !== -1) {
            api.goToRoom(5);
            return;
          }
          api.play('playError');
          api.setMessage('The archway down to the Grand Garden Gate is sealed until the Crystal Receiver is lit.', 'info');
        }
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);

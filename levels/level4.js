/* Room 4: The Glass Dome Observatory (v3 Multi-View, Telescope + Compass, Cobalt Filter, Dual-Beam Mirror Splitter, False-Bottom Chest) */
(function (root) {
  'use strict';

  root.GAME_ITEMS = root.GAME_ITEMS || {};
  root.GAME_RECIPES = root.GAME_RECIPES || [];
  root.GAME_LEVELS = root.GAME_LEVELS || [];
  root.GAME_HINTS = root.GAME_HINTS || [];

  root.GAME_ITEMS.cobalt_filter = {
    id: 'cobalt_filter', name: 'Cobalt Glass Lens',
    description: 'A deep blue optical disc held inside a brass bezel—tints warm sunlight cool azure.',
    iconInner: '<circle cx="24" cy="24" r="14" fill="#2f72b8" stroke="#d9a756" stroke-width="4"/><circle cx="19" cy="19" r="4" fill="#b7e2ff" opacity="0.65"/>'
  };
  root.GAME_ITEMS.moon_half = {
    id: 'moon_half', name: 'Silver Moon Half',
    description: 'The crescent left half of a circular garden gate medallion.',
    iconInner: '<path d="M24 8 A16 16 0 0 0 24 40 Z" fill="#c7d8e8" stroke="#536b80" stroke-width="2"/><path d="M20 15 A9 9 0 0 0 20 33 A6 6 0 0 1 20 15 Z" fill="#ffffff" opacity="0.8"/>'
  };
  root.GAME_ITEMS.sun_half = {
    id: 'sun_half', name: 'Gold Sun Half',
    description: 'The radiant right half of a circular garden gate medallion.',
    iconInner: '<path d="M24 8 A16 16 0 0 1 24 40 Z" fill="#f2be5c" stroke="#8f5916" stroke-width="2"/><circle cx="29" cy="24" r="6" fill="#fff2b5"/>'
  };
  root.GAME_ITEMS.stencil_card = {
    id: 'stencil_card', name: 'Perforated Brass Stencil',
    description: 'A thin brass card pierced with four rectangular windows and a curved notch.',
    iconInner: '<rect x="8" y="10" width="32" height="28" rx="3" fill="#cfa052" stroke="#5c3b10" stroke-width="2"/><rect x="13" y="16" width="8" height="5" fill="#23382d"/><rect x="27" y="16" width="8" height="5" fill="#23382d"/><rect x="13" y="26" width="8" height="5" fill="#23382d"/><rect x="27" y="26" width="8" height="5" fill="#23382d"/>'
  };
  root.GAME_ITEMS.full_crest = {
    id: 'full_crest', name: 'Sun & Moon Crest',
    description: 'The interlocked circular medallion joining radiant gold sun and silver crescent moon.',
    iconInner: '<circle cx="24" cy="24" r="16" fill="#d9a756" stroke="#6b4815" stroke-width="2"/><path d="M24 8 A16 16 0 0 0 24 40 Z" fill="#c7d8e8"/><path d="M24 8 A16 16 0 0 1 24 40 Z" fill="#f2be5c"/><circle cx="24" cy="24" r="5" fill="#fff7cf"/>'
  };

  root.GAME_RECIPES.push({
    ingredients: ['sun_half', 'moon_half'],
    result: 'full_crest',
    flag: 'r4_crest_combined',
    message: 'The Silver Moon Half and Gold Sun Half lock magnetically into the Sun & Moon Crest!',
    journal: {
      id: 'j4_crest_joined', roomId: 4, title: 'Sun & Moon Crest Joined',
      text: 'The two medallion halves snapped together cleanly into a single brass-rimmed crest.'
    }
  });

  root.GAME_HINTS.push(
    {
      id: 'h4_cobalt', roomId: 4, title: 'Look Up Inside the Dome',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r4_got_cobalt || s.flags.r4_cobalt_installed); },
      tiers: [
        'Use the top camera arrow to gaze straight up into the frosted glass dome.',
        'A silk astrolabe lanyard hangs beside the crystal snowflake apex.',
        'Look Up → pull the astrolabe lanyard → collect the Cobalt Glass Lens from the lowered cradle.'
      ]
    },
    {
      id: 'h4_chest', roomId: 4, title: 'Unlock the Celestial Chest',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r4_got_moon && s.flags.r4_got_stencil); },
      tiers: [
        'Compare the Brass Telescope towers (focus until sharp!) with the floor compass beneath your feet.',
        'Brush the leaves off the floor compass (Look Down) to read the bearing order: E → S → N.',
        'Telescope bearings are E=Leaf, S=Star, N=Crescent. Set the chest to Leaf–Star–Crescent, pull the silk tab for the false bottom, and take both the Silver Moon Half and Brass Stencil.'
      ]
    },
    {
      id: 'h4_prism', roomId: 4, title: 'Seat the Amber Prism',
      prereqsMet: function (s) { return Boolean(s.flags.r3_got_prism); },
      isSolved: function (s) { return Boolean(s.flags.r4_prism_placed); },
      tiers: [
        'Notice the sunlit pedestal mounted on the left side of the observatory.',
        'Use the Amber Prism from Room 3 inside the empty Sun Projector cradle.',
        'Select Amber Prism in your satchel and click the Sun Projector to aim sunlight onto the relay table.'
      ]
    },
    {
      id: 'h4_mirrors', roomId: 4, title: 'Split & Filter the Dual Beam',
      prereqsMet: function (s) { return Boolean(s.flags.r4_prism_placed); },
      isSolved: function (s) { return Boolean(s.flags.r4_mirrors_solved && s.flags.r4_got_sun); },
      tiers: [
        'Open the Mirror Relay Table close-up. The central splitter sends rays North and South.',
        'Seat your Cobalt Glass Lens into the empty LENS socket on the lower path so the Moon beam turns blue.',
        'Place 4 mirrors: / at row 0 col 2, \\ at row 0 col 4 (Amber→SUN); / at row 3 col 2, \\ at row 3 col 0 (Blue→MOON). Then take the Gold Sun Half.'
      ]
    },
    {
      id: 'h4_combine', roomId: 4, title: 'Join the Crest Halves',
      prereqsMet: function (s) { return Boolean(s.flags.r4_got_moon && s.flags.r4_got_sun); },
      isSolved: function (s) { return Boolean(s.flags.r4_crest_combined); },
      tiers: [
        'Check both halves of the circular medallion in your satchel.',
        'Items can be combined directly inside the satchel bar.',
        'Select Silver Moon Half, then click Gold Sun Half to forge the Sun & Moon Crest.'
      ]
    }
  );

  function defs() {
    return `<defs>
      <linearGradient id="r4Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5d9cb5"/><stop offset="55%" stop-color="#a8d3e0"/><stop offset="100%" stop-color="#dbece6"/></linearGradient>
      <linearGradient id="r4Brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f2d694"/><stop offset="50%" stop-color="#c9933c"/><stop offset="100%" stop-color="#7d5318"/></linearGradient>
      <radialGradient id="r4Vig" cx="50%" cy="48%" r="76%"><stop offset="58%" stop-color="#17272e" stop-opacity="0"/><stop offset="100%" stop-color="#17272e" stop-opacity="0.45"/></radialGradient>
    </defs>`;
  }

  root.GAME_LEVELS.push({
    id: 4,
    title: 'The Glass Dome Observatory',
    mood: 'Drifting clouds over crystal and brass',
    mapNote: 'Dome zenith, inlaid compass, telescope, mirror table & celestial chest',
    defaultView: 'main',
    enterMessage: 'High clouds glide past ribbed iron arches above a marble star floor.',

    views: {
      /* === MAIN DOME === */
      main: {
        label: 'Observatory Dome',
        exits: { up: 'dome_ceiling', down: 'compass_floor' },
        renderSvg: function (state) {
          const f = state.flags;
          const prismIn = Boolean(f.r4_prism_placed);
          const mirrorsDone = Boolean(f.r4_mirrors_solved);
          const chestOpen = Boolean(f.r4_chest_open);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Observatory Dome Main">
            ${defs()}
            <rect width="960" height="404" fill="url(#r4Sky)"/>
            <!-- Drifting clouds (nested anim wrappers) -->
            <g transform="translate(210,118)"><g class="anim-cloud"><ellipse cx="0" cy="0" rx="84" ry="26" fill="#ffffff" opacity="0.44"/><ellipse cx="-32" cy="-10" rx="44" ry="22" fill="#ffffff" opacity="0.38"/></g></g>
            <g transform="translate(690,88)"><g class="anim-cloud" style="animation-delay:6s"><ellipse cx="0" cy="0" rx="92" ry="24" fill="#ffffff" opacity="0.4"/></g></g>
            <!-- Curved Iron Dome Ribs -->
            <g stroke="#293d45" stroke-width="8" fill="none">
              <path d="M0 300 Q480 -90 960 300"/><line x1="220" y1="68" x2="120" y2="404"/><line x1="480" y1="10" x2="480" y2="404"/><line x1="740" y1="68" x2="840" y2="404"/>
            </g>
            <!-- Balustrade & Marble Floor -->
            <rect y="338" width="960" height="66" fill="#d3d9d6" stroke="#85918f" stroke-width="2"/>
            <rect y="404" width="960" height="136" fill="#c7cec9"/>
            <path d="M0 404 L960 404 L960 422 L0 422 Z" fill="#233438" opacity="0.18"/>
            <g stroke="#8c9995" stroke-width="1.5" opacity="0.55">
              <line x1="160" y1="404" x2="40" y2="540"/><line x1="360" y1="404" x2="310" y2="540"/><line x1="600" y1="404" x2="650" y2="540"/><line x1="800" y1="404" x2="920" y2="540"/>
            </g>

            <!-- Live Amber Beam when Prism Placed -->
            ${prismIn ? `<line x1="160" y1="264" x2="480" y2="372" stroke="rgba(255,220,115,0.45)" stroke-width="16"/><line x1="160" y1="264" x2="480" y2="372" stroke="#fff7cf" stroke-width="4.5"/>` : ''}

            <!-- Stained-glass Star Chart -->
            <g class="hotspot" data-hotspot="star_chart" aria-label="Stained-glass star chart">
              <circle cx="96" cy="158" r="56" fill="#1e3c4a" stroke="url(#r4Brass)" stroke-width="5"/>
              <circle cx="96" cy="158" r="44" fill="none" stroke="#9ed2e6" stroke-width="1.5" stroke-dasharray="4 4"/>
              <path d="M96 122 L103 146 L126 150 L107 165 L112 188 L96 174 L80 188 L85 165 L66 150 L89 146 Z" fill="#f2d57c"/>
              <rect class="hit-area" x="34" y="96" width="124" height="124" rx="62"/>
              <circle class="hotspot-pulse-ring" cx="96" cy="158" r="62"/>
            </g>

            <!-- Sun Projector -->
            <g class="hotspot" data-hotspot="sun_projector" aria-label="Sun projector pedestal">
              <rect x="134" y="294" width="52" height="114" rx="4" fill="#a8b0ac" stroke="#535f5e" stroke-width="3"/>
              <circle cx="160" cy="268" r="30" fill="none" stroke="url(#r4Brass)" stroke-width="5"/>
              ${prismIn ? `<polygon points="160,242 182,282 138,282" fill="#f2d57c" stroke="#fff7cf" stroke-width="2"/><circle cx="160" cy="266" r="24" fill="#ffe680" opacity="0.34" class="anim-glow-pulse"/>` : ''}
              <rect class="hit-area" x="116" y="228" width="88" height="186" rx="12"/>
              <circle class="hotspot-pulse-ring" cx="160" cy="268" r="38"/>
            </g>

            <!-- Brass Telescope -->
            <g class="hotspot" data-hotspot="telescope" aria-label="Brass telescope">
              <line x1="296" y1="290" x2="244" y2="432" stroke="#5c4020" stroke-width="8" stroke-linecap="round"/>
              <line x1="296" y1="290" x2="348" y2="432" stroke="#5c4020" stroke-width="8" stroke-linecap="round"/>
              <g transform="rotate(-24 296 276)">
                <rect x="228" y="256" width="136" height="32" rx="8" fill="url(#r4Brass)" stroke="#5c3b10" stroke-width="3"/>
                <rect x="358" y="250" width="18" height="44" rx="4" fill="#2b4b59" stroke="#ebd08f" stroke-width="2"/>
              </g>
              <rect class="hit-area" x="218" y="218" width="166" height="220" rx="18"/>
              <circle class="hotspot-pulse-ring" cx="300" cy="276" r="56"/>
            </g>

            <!-- Mirror Relay Table (zooms to close-up) -->
            <g class="hotspot" data-hotspot="mirror_table" aria-label="Mirror relay table">
              <rect x="394" y="346" width="176" height="18" rx="4" fill="#3a2c20" stroke="#c9933c" stroke-width="3"/>
              <rect x="404" y="364" width="156" height="68" fill="#1e3128" stroke="#8f6422" stroke-width="3"/>
              <rect x="422" y="378" width="120" height="40" rx="4" fill="#16241d" stroke="#d9a756" stroke-width="1.5"/>
              ${mirrorsDone ? `<circle cx="482" cy="398" r="14" fill="#ffe680" opacity="0.72" class="anim-glow-pulse"/>` : ''}
              <rect class="hit-area" x="386" y="336" width="192" height="106" rx="12"/>
              <circle class="hotspot-pulse-ring" cx="482" cy="382" r="56"/>
            </g>

            <!-- Celestial Chest (zooms to close-up) -->
            <g class="hotspot" data-hotspot="celestial_chest" aria-label="Celestial chest">
              <rect x="614" y="328" width="124" height="84" rx="8" fill="#2b4352" stroke="url(#r4Brass)" stroke-width="4"/>
              <path d="M614 328 Q676 286 738 328 Z" fill="${chestOpen ? '#4a6878' : '#243845'}" stroke="url(#r4Brass)" stroke-width="4"/>
              <circle cx="676" cy="366" r="14" fill="url(#r4Brass)" stroke="#5c3b10" stroke-width="2"/>
              <rect class="hit-area" x="606" y="286" width="140" height="134" rx="12"/>
              <circle class="hotspot-pulse-ring" cx="676" cy="356" r="56"/>
            </g>

            <!-- Garden Steps (to Room 5) -->
            <g class="hotspot" data-hotspot="garden_steps" aria-label="Grand Garden Steps">
              <path d="M778 404 L778 214 Q846 130 914 214 L914 404 Z" fill="${mirrorsDone ? '#d89b6e' : '#3a494c'}" stroke="#5b6a6c" stroke-width="6"/>
              ${mirrorsDone ? `<path d="M792 404 L792 224 Q846 156 900 224 L900 404 Z" fill="#f7c888" opacity="0.58"/><rect x="804" y="352" width="84" height="16" fill="#d9c6a3"/><rect x="794" y="376" width="104" height="16" fill="#bfa984"/>` : `<g stroke="#212b2d" stroke-width="5"><line x1="814" y1="196" x2="814" y2="404"/><line x1="846" y1="176" x2="846" y2="404"/><line x1="878" y1="196" x2="878" y2="404"/></g>`}
              <rect class="hit-area" x="770" y="144" width="152" height="266" rx="16"/>
              <circle class="hotspot-pulse-ring" cx="846" cy="296" r="58"/>
            </g>

            <rect width="960" height="540" fill="url(#r4Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'star_chart',
            onClick: function (_s, _sel, api) {
              api.openInspect({
                eyebrow: 'Stained-Glass Chart',
                title: 'Dual Optics Diagram',
                svg: `<svg viewBox="0 0 340 160" xmlns="http://www.w3.org/2000/svg"><rect width="340" height="160" fill="#18303d"/><circle cx="80" cy="80" r="24" fill="#ffe680"/><line x1="104" y1="80" x2="170" y2="80" stroke="#ffe680" stroke-width="5"/><polygon points="170,62 188,80 170,98 152,80" fill="#a2dde8"/><line x1="170" y1="62" x2="254" y2="42" stroke="#ffe680" stroke-width="4"/><circle cx="268" cy="40" r="14" fill="#ffe680"/><line x1="170" y1="98" x2="254" y2="118" stroke="#70bfff" stroke-width="4"/><rect x="200" y="100" width="18" height="22" rx="4" fill="#2f72b8"/><circle cx="268" cy="120" r="14" fill="#8ad0ff"/></svg>`,
                html: 'Warm amber sunlight enters the splitter and divides into two branches: <strong>pure amber</strong> feeds the Sun crystal, while a <strong>cobalt blue glass lens</strong> cools the second beam for the Moon crystal.',
                journal: {
                  id: 'j4_star_chart', roomId: 4, title: 'Dual Optics Diagram',
                  text: 'Route <strong>Amber</strong> to the Sun crystal and pass the second branch through the <strong>Cobalt Glass Lens</strong> to feed the Moon crystal.'
                }
              });
            }
          },
          {
            id: 'sun_projector',
            onClick: function (state, sel, api) {
              if (state.flags.r4_prism_placed) {
                api.play('playPrismBeam');
                api.setMessage('Warm sunlight streams cleanly through the Amber Prism toward the relay table.', 'info');
                return;
              }
              if (sel === 'amber_prism') {
                api.removeItem('amber_prism');
                api.setFlag('r4_prism_placed', true);
                api.play('playPrismBeam');
                api.setMessage('Golden sunlight ignites inside the prism and casts a steady beam onto the relay table!', 'success');
              } else {
                api.play('playClick');
                api.setMessage('An empty brass triangular cradle sits aligned with the afternoon sun.', 'info');
              }
            }
          },
          {
            id: 'telescope',
            onClick: function (_s, _sel, api) {
              api.openTelescopeModal({
                onSharp: function (tower) {
                  api.addJournal({
                    id: 'j4_tower_' + tower.dir, roomId: 4,
                    title: tower.title + ' (' + tower.dir + ')',
                    text: 'Through the focused brass telescope, the <strong>' + tower.dir + '</strong> weathervane bears the <strong>' + tower.sym + '</strong> emblem.'
                  });
                }
              });
            }
          },
          { id: 'mirror_table', onClick: function (_s, _sel, api) { api.goToView('mirror_closeup', 'in'); } },
          { id: 'celestial_chest', onClick: function (_s, _sel, api) { api.goToView('chest_closeup', 'in'); } },
          {
            id: 'garden_steps',
            onClick: function (state, _sel, api) {
              if (state.flags.r4_mirrors_solved) {
                api.goToRoom(5);
              } else {
                api.play('playError');
                api.setMessage('The iron gate overlooking the sunset steps remains locked.', 'info');
              }
            }
          }
        ]
      },

      /* === UP: GLASS DOME ZENITH (Snowflake Motif + Hanging Cobalt Lens) === */
      dome_ceiling: {
        label: 'Dome Zenith',
        exits: { down: 'main' },
        renderSvg: function (state) {
          const pulled = Boolean(state.flags.r4_lanyard_pulled);
          const gotCobalt = Boolean(state.flags.r4_got_cobalt || state.flags.r4_cobalt_installed);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Glass Dome Ceiling">
            ${defs()}
            <rect width="960" height="540" fill="#2c5368"/>
            <g stroke="#d5eef7" stroke-width="2" opacity="0.22">
              <circle cx="480" cy="240" r="210" fill="none"/><circle cx="480" cy="240" r="146" fill="none"/>
              <line x1="480" y1="0" x2="480" y2="540"/><line x1="0" y1="240" x2="960" y2="240"/>
              <line x1="160" y1="0" x2="800" y2="540"/><line x1="800" y1="0" x2="160" y2="540"/>
            </g>
            <!-- Frosted Crystal Snowflake Zenith (unlabeled Winter motif) -->
            <g class="hotspot" data-hotspot="snowflake_zenith" aria-label="Frosted crystal apex">
              <circle cx="480" cy="240" r="96" fill="rgba(186,232,250,0.18)" stroke="#d9f0fa" stroke-width="4"/>
              <g transform="translate(480,240)" stroke="#dcf4ff" stroke-width="7" stroke-linecap="round">
                <line x1="0" y1="-64" x2="0" y2="64"/>
                <line x1="-55" y1="-32" x2="55" y2="32"/>
                <line x1="55" y1="-32" x2="-55" y2="32"/>
                <path d="M-14 -48 L0 -34 L14 -48 M-14 48 L0 34 L14 48" fill="none" stroke-width="5"/>
                <path d="M-46 -12 L-30 -18 L-34 -34 M46 12 L30 18 L34 34" fill="none" stroke-width="5"/>
                <path d="M34 -34 L30 -18 L46 -12 M-34 34 L-30 18 L-46 12" fill="none" stroke-width="5"/>
              </g>
              <rect class="hit-area" x="378" y="138" width="204" height="204" rx="102"/>
              <circle class="hotspot-pulse-ring" cx="480" cy="240" r="96"/>
            </g>

            <!-- Astrolabe Lanyard & Cradle -->
            <line x1="712" y1="0" x2="712" y2="${pulled ? 344 : 186}" stroke="#ebd08f" stroke-width="4"/>
            <g class="hotspot" data-hotspot="astrolabe_lanyard" aria-label="Hanging silk lanyard">
              <rect x="692" y="${pulled ? 340 : 182}" width="40" height="44" rx="14" fill="#9c3838" stroke="#ebd08f" stroke-width="3"/>
              <rect class="hit-area" x="676" y="${pulled ? 326 : 168}" width="72" height="72" rx="24"/>
              <circle class="hotspot-pulse-ring" cx="712" cy="${pulled ? 362 : 204}" r="36"/>
            </g>
            ${pulled && !gotCobalt ? `
              <g class="hotspot" data-hotspot="cobalt_pickup" aria-label="Cobalt Glass Lens">
                <line x1="256" y1="0" x2="256" y2="296" stroke="#d9a756" stroke-width="4"/>
                <circle cx="256" cy="316" r="40" fill="#2f72b8" stroke="url(#r4Brass)" stroke-width="8"/>
                <circle cx="242" cy="302" r="10" fill="#b7e2ff" opacity="0.65"/>
                <rect class="hit-area" x="206" y="266" width="100" height="100" rx="50"/>
                <circle class="hotspot-pulse-ring" cx="256" cy="316" r="46"/>
              </g>
            ` : (!pulled ? `
              <line x1="256" y1="0" x2="256" y2="86" stroke="#d9a756" stroke-width="4"/>
              <circle cx="256" cy="96" r="22" fill="#2f72b8" opacity="0.7" stroke="url(#r4Brass)" stroke-width="4"/>
            ` : '')}
            <rect width="960" height="540" fill="url(#r4Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'snowflake_zenith',
            onClick: function (_s, _sel, api) {
              api.setFlag('r4_snowflake_seen', true);
              api.openInspect({
                eyebrow: 'Dome Zenith',
                title: 'Crystal Star Apex',
                svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="150" fill="#224254"/><g transform="translate(100,75)" stroke="#dcf4ff" stroke-width="5" stroke-linecap="round"><line x1="0" y1="-44" x2="0" y2="44"/><line x1="-38" y1="-22" x2="38" y2="22"/><line x1="38" y1="-22" x2="-38" y2="22"/></g></svg>`,
                html: 'At the very crown of the Glass Dome Observatory gleams a six-pointed frosted crystal <strong>snowflake</strong>.',
                journal: {
                  id: 'j4_snowflake_motif', roomId: 4, title: 'Observatory Dome Apex',
                  text: 'A frosted crystal <strong>snowflake</strong> anchors the zenith of the Glass Dome Observatory.'
                }
              });
            }
          },
          {
            id: 'astrolabe_lanyard',
            onClick: function (state, _sel, api) {
              if (state.flags.r4_lanyard_pulled) {
                api.play('playClick');
                api.setMessage('The pulley chain rests slack at its lower stop.', 'info');
                return;
              }
              api.setFlag('r4_lanyard_pulled', true);
              api.play('playGearTurn');
              api.setMessage('A brass pulley hums overhead, lowering a glowing blue optical lens!', 'success');
            }
          },
          {
            id: 'cobalt_pickup',
            onClick: function (state, _sel, api) {
              if (!state.flags.r4_lanyard_pulled || state.flags.r4_got_cobalt) return;
              api.setFlag('r4_got_cobalt', true);
              api.addItem('cobalt_filter');
              api.setMessage('You unclip the Cobalt Glass Lens from the brass cradle.', 'success');
            }
          }
        ]
      },

      /* === DOWN: INLAID FLOOR COMPASS === */
      compass_floor: {
        label: 'Inlaid Compass',
        exits: { up: 'main' },
        renderSvg: function (state) {
          const dusted = Boolean(state.flags.r4_compass_dusted);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Observatory Floor Compass">
            ${defs()}
            <rect width="960" height="540" fill="#a8b4b0"/>
            <g class="hotspot" data-hotspot="compass_ring" aria-label="${dusted ? 'Brass directional compass' : 'Leaf-covered marble inlay'}">
              <circle cx="480" cy="270" r="188" fill="#1e3138" stroke="url(#r4Brass)" stroke-width="12"/>
              <circle cx="480" cy="270" r="154" fill="none" stroke="#d9a756" stroke-width="2" stroke-dasharray="8 6"/>
              <polygon points="480,104 504,270 480,436 456,270" fill="#b88435" opacity="0.52"/>
              <polygon points="314,270 480,246 646,270 480,294" fill="#d9a756" opacity="0.65"/>
              <text x="480" y="138" text-anchor="middle" font-family="Georgia,serif" font-size="28" font-weight="700" fill="#fff2be">N</text>
              <text x="618" y="280" text-anchor="middle" font-family="Georgia,serif" font-size="28" font-weight="700" fill="#fff2be">E</text>
              <text x="480" y="422" text-anchor="middle" font-family="Georgia,serif" font-size="28" font-weight="700" fill="#fff2be">S</text>
              <text x="342" y="280" text-anchor="middle" font-family="Georgia,serif" font-size="28" font-weight="700" fill="#8ca6ad">W</text>
              ${dusted ? `
                <circle cx="618" cy="222" r="18" fill="#d9a756"/><text x="618" y="229" text-anchor="middle" font-family="monospace" font-size="18" font-weight="700" fill="#1b2629">1</text>
                <circle cx="536" cy="404" r="18" fill="#d9a756"/><text x="536" y="411" text-anchor="middle" font-family="monospace" font-size="18" font-weight="700" fill="#1b2629">2</text>
                <circle cx="424" cy="134" r="18" fill="#d9a756"/><text x="424" y="141" text-anchor="middle" font-family="monospace" font-size="18" font-weight="700" fill="#1b2629">3</text>
              ` : `
                <ellipse cx="448" cy="220" rx="88" ry="52" fill="#6b5134" opacity="0.94"/>
                <ellipse cx="556" cy="306" rx="96" ry="58" fill="#5e472b" opacity="0.94"/>
                <ellipse cx="486" cy="382" rx="74" ry="38" fill="#755a3b" opacity="0.94"/>
                <ellipse cx="598" cy="212" rx="52" ry="34" fill="#664f33" opacity="0.9"/>
              `}
              <rect class="hit-area" x="284" y="74" width="392" height="392" rx="196"/>
              <circle class="hotspot-pulse-ring" cx="480" cy="270" r="176"/>
            </g>
            <rect width="960" height="540" fill="url(#r4Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'compass_ring',
            onClick: function (state, _sel, api) {
              if (!state.flags.r4_compass_dusted) {
                api.setFlag('r4_compass_dusted', true);
                api.play('playPaper');
                api.addJournal({
                  id: 'j4_compass', roomId: 4, title: 'Inlaid Floor Compass',
                  text: 'Beneath the swept leaves, brass numerals mark the compass bearings: <strong>1: E → 2: S → 3: N</strong>.'
                });
                api.setMessage('You brush aside the dried leaves! Three stamped brass numerals mark E (1), S (2), and N (3).', 'success');
              } else {
                api.openInspect({
                  eyebrow: 'Marble Inlay',
                  title: 'Compass Bearing Sequence',
                  badge: '1: E · 2: S · 3: N',
                  html: 'Small brass rivets beside the cardinal letters read <strong>1 at East</strong>, <strong>2 at South</strong>, and <strong>3 at North</strong>.',
                  journal: {
                    id: 'j4_compass', roomId: 4, title: 'Inlaid Floor Compass',
                    text: 'Beneath the swept leaves, brass numerals mark the compass bearings: <strong>1: E → 2: S → 3: N</strong>.'
                  }
                });
              }
            }
          }
        ]
      },

      /* === CLOSE-UP: CELESTIAL CHEST (6-Symbol Lock + False Bottom) === */
      chest_closeup: {
        label: 'Celestial Chest',
        isCloseup: true,
        parentView: 'main',
        renderSvg: function (state) {
          const f = state.flags;
          const open = Boolean(f.r4_chest_open);
          const fbOpen = Boolean(f.r4_false_bottom_open);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Celestial Chest Close-up">
            ${defs()}
            <rect width="960" height="540" fill="#1b2c33"/>
            ${!open ? `
              <rect x="200" y="136" width="560" height="316" rx="18" fill="#2b4352" stroke="url(#r4Brass)" stroke-width="8"/>
              <path d="M200 176 Q480 62 760 176 Z" fill="#223642" stroke="url(#r4Brass)" stroke-width="8"/>
              <g class="hotspot" data-hotspot="chest_lock" aria-label="Three-ring celestial lock">
                <rect x="318" y="254" width="324" height="106" rx="16" fill="#17242b" stroke="url(#r4Brass)" stroke-width="5"/>
                <circle cx="388" cy="307" r="32" fill="#293d4a" stroke="#ebd08f" stroke-width="3"/>
                <circle cx="480" cy="307" r="32" fill="#293d4a" stroke="#ebd08f" stroke-width="3"/>
                <circle cx="572" cy="307" r="32" fill="#293d4a" stroke="#ebd08f" stroke-width="3"/>
                <rect class="hit-area" x="308" y="244" width="344" height="126" rx="20"/>
                <circle class="hotspot-pulse-ring" cx="480" cy="307" r="76"/>
              </g>
            ` : `
              <!-- Open velvet tray -->
              <rect x="174" y="84" width="612" height="378" rx="16" fill="#233742" stroke="url(#r4Brass)" stroke-width="8"/>
              <rect x="206" y="116" width="548" height="314" rx="10" fill="${fbOpen ? '#18242b' : '#57242a'}" stroke="#8f6422" stroke-width="3"/>
              ${!fbOpen ? `
                <g class="hotspot" data-hotspot="silk_tab" aria-label="Silk pull-tab">
                  <rect x="626" y="242" width="112" height="58" rx="12" fill="#d9a756" stroke="#5c3b10" stroke-width="3"/>
                  <text x="682" y="277" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#241c15">Pull Tab</text>
                  <rect class="hit-area" x="614" y="230" width="136" height="82" rx="16"/>
                  <circle class="hotspot-pulse-ring" cx="682" cy="271" r="46"/>
                </g>
              ` : `
                ${!f.r4_got_moon ? `
                  <g class="hotspot" data-hotspot="moon_half_pickup" aria-label="Silver Moon Half">
                    <path d="M368 188 A78 78 0 0 0 368 344 Z" fill="#c7d8e8" stroke="#eef6ff" stroke-width="4"/>
                    <rect class="hit-area" x="280" y="176" width="110" height="180" rx="18"/>
                    <circle class="hotspot-pulse-ring" cx="332" cy="266" r="56"/>
                  </g>
                ` : ''}
                ${!f.r4_got_stencil ? `
                  <g class="hotspot" data-hotspot="stencil_pickup" aria-label="Perforated Brass Stencil">
                    <rect x="478" y="196" width="186" height="132" rx="8" fill="#cfa052" stroke="#5c3b10" stroke-width="4"/>
                    <rect x="502" y="220" width="44" height="24" fill="#18242b"/><rect x="588" y="220" width="44" height="24" fill="#18242b"/>
                    <rect x="502" y="272" width="44" height="24" fill="#18242b"/><rect x="588" y="272" width="44" height="24" fill="#18242b"/>
                    <rect class="hit-area" x="466" y="186" width="210" height="152" rx="12"/>
                    <circle class="hotspot-pulse-ring" cx="571" cy="262" r="62"/>
                  </g>
                ` : ''}
              `}
            `}
            <rect width="960" height="540" fill="url(#r4Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'chest_lock',
            onClick: function (state, _sel, api) {
              if (state.flags.r4_chest_open) return;
              api.openSymbolLock({
                eyebrow: 'Celestial Chest',
                title: 'Align the Three Bearings',
                symbols: ['crescent', 'leaf', 'star', 'sun', 'acorn', 'snowflake'],
                solution: ['leaf', 'star', 'crescent'],
                onSuccess: function () {
                  api.setFlag('r4_chest_open', true);
                  api.setMessage('The chest lid unlocks over a crimson velvet tray—with a silk tab tucked at the edge.', 'success');
                }
              });
            }
          },
          {
            id: 'silk_tab',
            onClick: function (state, _sel, api) {
              if (!state.flags.r4_chest_open || state.flags.r4_false_bottom_open) return;
              api.setFlag('r4_false_bottom_open', true);
              api.play('playPaper');
              api.setMessage('The velvet tray lifts clean away, revealing a hidden false bottom!', 'success');
            }
          },
          {
            id: 'moon_half_pickup',
            onClick: function (state, _sel, api) {
              if (!state.flags.r4_false_bottom_open || state.flags.r4_got_moon) return;
              api.setFlag('r4_got_moon', true);
              api.addItem('moon_half');
              api.setMessage('You lift the Silver Moon Half from the velvet recess.', 'success');
            }
          },
          {
            id: 'stencil_pickup',
            onClick: function (state, _sel, api) {
              if (!state.flags.r4_false_bottom_open || state.flags.r4_got_stencil) return;
              api.setFlag('r4_got_stencil', true);
              api.addItem('stencil_card');
              api.setMessage('You recover the Perforated Brass Stencil from beneath the tray!', 'success');
            }
          }
        ]
      },

      /* === CLOSE-UP: MIRROR RELAY TABLE === */
      mirror_closeup: {
        label: 'Mirror Relay Table',
        isCloseup: true,
        parentView: 'main',
        renderSvg: function (state) {
          const f = state.flags;
          const prismIn = Boolean(f.r4_prism_placed);
          const solved = Boolean(f.r4_mirrors_solved);
          const gotSun = Boolean(f.r4_got_sun);
          return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="Mirror Relay Table Close-up">
            ${defs()}
            <rect width="960" height="540" fill="#182721"/>
            <rect x="130" y="64" width="700" height="412" rx="18" fill="#1d3228" stroke="url(#r4Brass)" stroke-width="8"/>
            <g class="hotspot" data-hotspot="relay_surface" aria-label="Optical relay board">
              <rect x="172" y="106" width="616" height="328" rx="12" fill="#13221b" stroke="rgba(217,167,86,0.45)" stroke-width="3"/>
              ${prismIn ? `<line x1="172" y1="224" x2="420" y2="224" stroke="rgba(255,220,115,0.48)" stroke-width="14"/><line x1="172" y1="224" x2="420" y2="224" stroke="#fff7cf" stroke-width="4"/>` : ''}
              <polygon points="480,186 518,224 480,262 442,224" fill="#a2dde8" opacity="0.72" stroke="#fffbe0" stroke-width="3"/>
              <circle cx="708" cy="284" r="32" fill="${solved ? '#ffe680' : '#9c7830'}" stroke="#fff7cf" stroke-width="4"/>
              <circle cx="252" cy="284" r="32" fill="${solved ? '#8ad0ff' : '#4a647a'}" stroke="#e8f5ff" stroke-width="4"/>
              ${solved && !gotSun ? '' : `<rect class="hit-area" x="166" y="100" width="628" height="340" rx="14"/>`}
              <circle class="hotspot-pulse-ring" cx="480" cy="224" r="64"/>
            </g>
            ${solved && !gotSun ? `
              <g class="hotspot" data-hotspot="sun_half_pickup" aria-label="Gold Sun Half">
                <circle cx="480" cy="296" r="68" fill="#ffe680" opacity="0.22" class="anim-glow-pulse"/>
                <path d="M480 226 A70 70 0 0 1 480 366 Z" fill="#f2be5c" stroke="#fff7cf" stroke-width="4"/>
                <rect class="hit-area" x="458" y="216" width="112" height="160" rx="22"/>
                <circle class="hotspot-pulse-ring" cx="516" cy="296" r="56"/>
              </g>
            ` : ''}
            <rect width="960" height="540" fill="url(#r4Vig)" pointer-events="none"/>
          </svg>`;
        },
        hotspots: [
          {
            id: 'relay_surface',
            onClick: function (state, _sel, api) {
              if (!state.flags.r4_prism_placed) {
                api.play('playError');
                api.setMessage('The optical channels sit cold and dark. First seat a prism inside the Sun Projector.', 'info');
                return;
              }
              if (state.flags.r4_mirrors_solved) {
                api.play('playPrismBeam');
                api.setMessage('Both crystal receptors blaze steadily under four aligned mirrors.', 'info');
                return;
              }
              api.openMirrorModal({
                onSuccess: function () {
                  api.setFlag('r4_mirrors_solved', true);
                  api.unlockRoom(5);
                  api.addJournal({
                    id: 'j4_mirrors', roomId: 4, title: 'Dual Relay Aligned',
                    text: 'With the Cobalt Lens installed, <strong>4 moveable mirrors</strong> lit both the Sun and Moon crystals and unlocked Room 5.'
                  });
                  api.setMessage('Both crystals ignite! Room 5 unlocks and the Gold Sun Half rises in its cradle.', 'success');
                }
              });
            }
          },
          {
            id: 'sun_half_pickup',
            onClick: function (state, _sel, api) {
              if (!state.flags.r4_mirrors_solved || state.flags.r4_got_sun) return;
              api.setFlag('r4_got_sun', true);
              api.addItem('sun_half');
              api.setMessage('You lift the radiant Gold Sun Half!', 'success');
            }
          }
        ]
      }
    },

    renderSvg: function (state) { return this.views[state.currentView] ? this.views[state.currentView].renderSvg(state) : this.views.main.renderSvg(state); }
  });
})(typeof window !== 'undefined' ? window : globalThis);

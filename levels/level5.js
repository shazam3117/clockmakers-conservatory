/* Room 5: The Grand Garden Gate (Cross-Room Finale) */
(function (root) {
  'use strict';

  root.GAME_LEVELS = root.GAME_LEVELS || [];
  root.GAME_HINTS = root.GAME_HINTS || [];

  root.GAME_HINTS.push(
    {
      id: 'h5_plaque',
      roomId: 5,
      title: 'Read the Carved Stone Plaque',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r5_plaque_read); },
      tiers: [
        'A carved stone plaque stands on the left pillar beside the Grand Garden Gate.',
        'It lists all three final seals and reminds you which clues to pull from Rooms 1–4.',
        'Click the Stone Plaque on the left to read the three gate instructions and save them to your Clue Journal.'
      ]
    },
    {
      id: 'h5_crest',
      roomId: 5,
      title: 'Seat the Conservatory Crest',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r5_crest_placed); },
      tiers: [
        'The center medallion socket of the iron gate is waiting for a full Sun-and-Moon crest.',
        'If you do not have the Conservatory Crest yet, check Room 4\'s Mirror Table and Celestial Chest and combine the two halves.',
        'Select the Conservatory Crest in your satchel and click the round medallion socket in the center of the Grand Garden Gate.'
      ]
    },
    {
      id: 'h5_seasons',
      roomId: 5,
      title: 'Unlock the 4-Season Arch',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r5_seasons_solved); },
      tiers: [
        'The gate\'s upper arch holds four seasonal emblem dials.',
        'Check your Clue Journal for all four seasonal emblems, then enter them in REVERSE order: Winter → Autumn → Summer → Spring.',
        'Click the 4-Season Arch and set the dials to: Snowflake, Acorn, Sun, Leaf.'
      ]
    },
    {
      id: 'h5_grand_code',
      roomId: 5,
      title: 'Enter the 4-Digit Grand Code',
      prereqsMet: function () { return true; },
      isSolved: function (s) { return Boolean(s.flags.r5_code_solved); },
      tiers: [
        'Each of the four digits comes from one of your earlier rooms in order (Room 1, Room 2, Room 3, Room 4).',
        'Check your Clue Journal: [Wren chimes] · [Golden marigolds] · [Regulator hour] · [Mirrors aligned].',
        '3 chimes (Room 1), 5 golden marigolds (Room 2), 7 o\'clock hour (Room 3), 4 mirrors (Room 4). Enter 3-5-7-4 on the brass tumbler lock!'
      ]
    }
  );

  root.GAME_LEVELS.push({
    id: 5,
    title: 'The Grand Garden Gate',
    mapNote: 'Final three-seal gate to the blooming meadow',
    enterMessage: 'Golden twilight warms the jasmine atrium. Only the Grand Garden Gate stands between you and the open meadow.',

    getObjective: function (state) {
      if (state.won) {
        return 'Congratulations! The Grand Garden Gate stands wide open — click it anytime for your summary.';
      }
      const done = [
        state.flags.r5_crest_placed,
        state.flags.r5_seasons_solved,
        state.flags.r5_code_solved
      ].filter(Boolean).length;
      return 'Release all 3 seals on the Grand Garden Gate (' + done + '/3 complete). Check the Stone Plaque & Clue Journal!';
    },

    renderSvg: function (state) {
      const f = state.flags;
      const crestIn = Boolean(f.r5_crest_placed);
      const seasonsDone = Boolean(f.r5_seasons_solved);
      const codeDone = Boolean(f.r5_code_solved);
      const gateOpen = Boolean(f.r5_gate_open);

      return `
      <svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" aria-label="The Grand Garden Gate">
        <defs>
          <linearGradient id="r5Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3c545e"/>
            <stop offset="48%" stop-color="#c9955e"/>
            <stop offset="100%" stop-color="#f7da9c"/>
          </linearGradient>
          <linearGradient id="r5Meadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f9df9c"/>
            <stop offset="42%" stop-color="#b9d696"/>
            <stop offset="100%" stop-color="#4e7c51"/>
          </linearGradient>
          <radialGradient id="r5Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff4bf" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#f0b953" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- Twilight-Gold Sky & Atrium -->
        <rect width="960" height="420" fill="url(#r5Sky)"/>
        <path d="M0 420 L0 120 Q480 -20 960 120 L960 420 Z" fill="none" stroke="#24382d" stroke-width="18"/>

        <!-- Meadow visible through the iron gate -->
        <path d="M276 420 L276 178 Q480 86 684 178 L684 420 Z" fill="url(#r5Meadow)"/>
        <circle cx="480" cy="240" r="${gateOpen ? 105 : 64}" fill="url(#r5Glow)"/>
        <path d="M402 420 L452 292 L508 292 L558 420 Z" fill="#efe0bc" opacity="0.88"/>
        <!-- Soft meadow blossoms -->
        <g fill="#e67e5e" opacity="0.8">
          <circle cx="348" cy="368" r="5"/>
          <circle cx="378" cy="382" r="4.5"/>
          <circle cx="592" cy="376" r="5"/>
          <circle cx="622" cy="366" r="4.5"/>
        </g>

        <!-- Side Stone Pillars & Climbing Jasmine -->
        <rect x="0" y="0" width="276" height="426" fill="#2d3b34"/>
        <rect x="684" y="0" width="276" height="426" fill="#2d3b34"/>
        <rect x="252" y="138" width="32" height="288" fill="#6f6a5e" stroke="#36332c" stroke-width="3"/>
        <rect x="676" y="138" width="32" height="288" fill="#6f6a5e" stroke="#36332c" stroke-width="3"/>

        <!-- Flagstone Floor -->
        <rect y="420" width="960" height="120" fill="#595348"/>
        <g stroke="#3b362e" stroke-width="2" opacity="0.5">
          <line x1="0" y1="458" x2="960" y2="458"/>
          <line x1="0" y1="500" x2="960" y2="500"/>
          <line x1="180" y1="420" x2="140" y2="540"/>
          <line x1="400" y1="420" x2="390" y2="540"/>
          <line x1="560" y1="420" x2="570" y2="540"/>
          <line x1="780" y1="420" x2="820" y2="540"/>
        </g>

        <!-- Climbing jasmine garlands -->
        <g pointer-events="none">
          <path d="M18 14 Q140 94 256 164 M942 14 Q820 94 704 164" fill="none" stroke="#4d7a5e" stroke-width="6"/>
          <circle cx="90" cy="60" r="6" fill="#f9f3e3"/>
          <circle cx="152" cy="100" r="6" fill="#f9f3e3"/>
          <circle cx="212" cy="138" r="6" fill="#f9f3e3"/>
          <circle cx="870" cy="60" r="6" fill="#f9f3e3"/>
          <circle cx="808" cy="100" r="6" fill="#f9f3e3"/>
          <circle cx="748" cy="138" r="6" fill="#f9f3e3"/>
        </g>

        <!-- Stone Lanterns -->
        <g pointer-events="none">
          <rect x="200" y="348" width="26" height="72" fill="#7c7567"/>
          <rect x="192" y="318" width="42" height="30" rx="4" fill="#ffe79e" stroke="#4f4a3f" stroke-width="4"/>
          <polygon points="184,318 213,296 242,318" fill="#5b564c"/>
          <rect x="734" y="348" width="26" height="72" fill="#7c7567"/>
          <rect x="726" y="318" width="42" height="30" rx="4" fill="#ffe79e" stroke="#4f4a3f" stroke-width="4"/>
          <polygon points="718,318 747,296 776,318" fill="#5b564c"/>
        </g>

        <!-- Carved Stone Plaque (Hotspot) -->
        <g class="hotspot" data-hotspot="gate_plaque" aria-label="Carved stone plaque with final gate instructions">
          <rect x="44" y="196" width="142" height="178" rx="10" fill="#7a7365" stroke="#464137" stroke-width="4"/>
          <rect x="56" y="208" width="118" height="154" rx="6" fill="#cfc7b4" stroke="#99917e" stroke-width="2"/>
          <text x="115" y="234" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="#2b241c">FINAL SEALS</text>
          <line x1="72" y1="246" x2="158" y2="246" stroke="#857b66" stroke-width="1.5"/>
          <text x="115" y="272" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#3a3126">I. Sun &amp; Moon Crest</text>
          <text x="115" y="302" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#3a3126">II. Reverse Seasons</text>
          <text x="115" y="332" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#3a3126">III. 4-Digit Code</text>
          <rect class="hit-area" x="38" y="188" width="154" height="192" rx="12"/>
          <circle class="hotspot-pulse-ring" cx="115" cy="285" r="52"/>
        </g>

        <!-- Grand Garden Gate Doors -->
        ${gateOpen ? `
          <!-- Open Gate Leaves -->
          <g class="hotspot" data-hotspot="garden_gate" aria-label="Open Grand Garden Gate to Victory">
            <path d="M276 420 L318 190 L318 420 Z" fill="#1e2d25" stroke="#b88435" stroke-width="4"/>
            <path d="M684 420 L642 190 L642 420 Z" fill="#1e2d25" stroke="#b88435" stroke-width="4"/>
            <rect x="372" y="290" width="216" height="46" rx="12" fill="rgba(26,46,35,0.88)" stroke="#ebd08f" stroke-width="2.5"/>
            <text x="480" y="319" text-anchor="middle" font-family="Georgia,serif" font-size="17" font-weight="700" fill="#fff2be">Garden Open! Summary</text>
            <rect class="hit-area" x="280" y="150" width="400" height="274" rx="16"/>
          </g>
        ` : `
          <!-- Closed Ornate Wrought-Iron Gate -->
          <g stroke="#222a26" stroke-width="7" fill="none">
            <path d="M280 420 L280 180 Q480 94 680 180 L680 420"/>
            <line x1="330" y1="166" x2="330" y2="420"/>
            <line x1="380" y1="146" x2="380" y2="420"/>
            <line x1="430" y1="136" x2="430" y2="420"/>
            <line x1="480" y1="132" x2="480" y2="420"/>
            <line x1="530" y1="136" x2="530" y2="420"/>
            <line x1="580" y1="146" x2="580" y2="420"/>
            <line x1="630" y1="166" x2="630" y2="420"/>
            <line x1="280" y1="292" x2="680" y2="292"/>
          </g>

          <!-- Seal 1: 4-Season Arch Lock (Hotspot) -->
          <g class="hotspot" data-hotspot="seasons_lock" aria-label="Four-Season Emblem Arch Lock">
            <rect x="348" y="152" width="264" height="54" rx="26" fill="${seasonsDone ? '#28523a' : '#26302b'}" stroke="${seasonsDone ? '#8be0a2' : '#d9a756'}" stroke-width="3.5"/>
            <text x="480" y="176" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700" fill="${seasonsDone ? '#d8ffdf' : '#ebd08f'}">${seasonsDone ? '✓ SEASONS ALIGNED' : '4-SEASON ARCH LOCK'}</text>
            <text x="480" y="194" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" fill="#f6efe2">${seasonsDone ? 'Snowflake · Acorn · Sun · Leaf' : 'Click to turn the 4 emblems'}</text>
            <rect class="hit-area" x="340" y="144" width="280" height="70" rx="28"/>
            <circle class="hotspot-pulse-ring" cx="480" cy="179" r="44"/>
          </g>

          <!-- Seal 2: Center Conservatory Crest Socket (Hotspot) -->
          <g class="hotspot" data-hotspot="gate_crest_slot" aria-label="Center Conservatory Crest Socket">
            <circle cx="480" cy="284" r="42" fill="${crestIn ? '#284a37' : '#1e2521'}" stroke="${crestIn ? '#8be0a2' : '#d9a756'}" stroke-width="5"/>
            ${crestIn ? `
              <path d="M480 250 A34 34 0 0 1 480 318 Z" fill="#f0b953"/>
              <path d="M480 250 A34 34 0 0 0 480 318 Z" fill="#cbdbe0"/>
              <circle cx="480" cy="284" r="8" fill="#fff7d4" stroke="#8f6422" stroke-width="2"/>
            ` : `
              <circle cx="480" cy="284" r="26" fill="none" stroke="#b88435" stroke-width="2" stroke-dasharray="5 4"/>
              <text x="480" y="288" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" fill="#ebd08f">CREST</text>
            `}
            <rect class="hit-area" x="430" y="234" width="100" height="100" rx="50"/>
            <circle class="hotspot-pulse-ring" cx="480" cy="284" r="48"/>
          </g>

          <!-- Seal 3: 4-Digit Brass Tumbler Lock (Hotspot) -->
          <g class="hotspot" data-hotspot="grand_code_lock" aria-label="4-Digit Grand Code Lock">
            <rect x="378" y="348" width="204" height="58" rx="12" fill="${codeDone ? '#28523a' : '#26302b'}" stroke="${codeDone ? '#8be0a2' : '#d9a756'}" stroke-width="3.5"/>
            <text x="480" y="374" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="${codeDone ? '#d8ffdf' : '#ebd08f'}">${codeDone ? '✓ CODE 3·5·7·4 UNLOCKED' : '4-DIGIT GRAND CODE'}</text>
            <text x="480" y="393" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" fill="#f6efe2">${codeDone ? 'Brass bolt released' : 'Click to enter 4 digits'}</text>
            <rect class="hit-area" x="370" y="340" width="220" height="74" rx="14"/>
            <circle class="hotspot-pulse-ring" cx="480" cy="377" r="44"/>
          </g>
        `}
      </svg>`;
    },

    hotspots: [
      {
        id: 'gate_plaque',
        onClick: function (_state, _selected, api) {
          api.setFlag('r5_plaque_read', true);
          api.openInspect({
            eyebrow: 'Room 5 · Final Gate Plaque',
            title: 'The Three Final Seals',
            badge: 'Finale',
            html:
              '<strong>I. The Crest:</strong> Seat the completed <strong>Conservatory Crest</strong> (Sun + Moon halves) in the center socket.<br><br>' +
              '<strong>II. Reverse Seasons:</strong> Turn the four seasonal emblems from frost back to first bloom:<br>' +
              '<strong>Winter → Autumn → Summer → Spring</strong>.<br><br>' +
              '<strong>III. The 4-Digit Grand Code:</strong><br>' +
              '• Digit 1 — <em>Room 1:</em> Brass Wren\'s chimes<br>' +
              '• Digit 2 — <em>Room 2:</em> Golden marigolds on the shelf<br>' +
              '• Digit 3 — <em>Room 3:</em> Hour on the Grandfather Regulator<br>' +
              '• Digit 4 — <em>Room 4:</em> Brass mirrors aligned on the relay table',
            journal: {
              id: 'j5_plaque',
              roomId: 5,
              title: 'Final Gate Plaque',
              badge: '3 Seals',
              text:
                '1) Place the Conservatory Crest. 2) Reverse seasons: <strong>Winter → Autumn → Summer → Spring</strong>. ' +
                '3) Grand Code: <strong>[Wren chimes] · [Golden marigolds] · [Regulator hour] · [Mirrors aligned]</strong>.'
            }
          });
        }
      },
      {
        id: 'gate_crest_slot',
        onClick: function (state, selected, api) {
          if (state.flags.r5_crest_placed) {
            api.play('playClick');
            api.setMessage('The Conservatory Crest glows warmly inside the gate socket.', 'info');
            return;
          }
          if (selected === 'full_crest') {
            api.removeItem('full_crest');
            api.setFlag('r5_crest_placed', true);
            api.play('playUnlock');
            const won = api.checkVictory();
            if (!won) {
              api.setMessage('The Conservatory Crest locks into the center medallion with a resonant chime!', 'success');
            }
            return;
          }
          if (selected === 'sun_half' || selected === 'moon_half') {
            api.play('playError');
            api.setMessage('One half alone won\'t stay in the socket. Combine the Sun and Moon Half-Crests in your satchel first!', 'info');
            return;
          }
          api.play('playClick');
          api.setMessage('A circular brass socket awaits the completed Sun-and-Moon Conservatory Crest.', 'info');
        }
      },
      {
        id: 'seasons_lock',
        onClick: function (state, _selected, api) {
          if (state.flags.r5_seasons_solved) {
            api.play('playClick');
            api.setMessage('The four seasonal emblems are already shining in reverse order!', 'info');
            return;
          }
          api.openSymbolLock({
            eyebrow: 'Room 5 · Gate Arch Seal',
            title: 'Reverse Seasonal Order',
            subtitle: 'Set the four emblems from frost back to first bloom: Winter → Autumn → Summer → Spring.',
            slotsCount: 4,
            symbols: ['leaf', 'sun', 'acorn', 'snowflake'],
            solution: ['snowflake', 'acorn', 'sun', 'leaf'],
            onSuccess: function () {
              api.setFlag('r5_seasons_solved', true);
              const won = api.checkVictory();
              if (!won) {
                api.setMessage('The seasonal arch chimes bright emerald! Only the remaining seals hold the gate.', 'success');
              }
            }
          });
        }
      },
      {
        id: 'grand_code_lock',
        onClick: function (state, _selected, api) {
          if (state.flags.r5_code_solved) {
            api.play('playClick');
            api.setMessage('The 4-digit brass tumbler bolt is already released.', 'info');
            return;
          }
          api.openDigitLock({
            eyebrow: 'Room 5 · Brass Tumbler',
            title: 'The 4-Digit Grand Code',
            subtitle: '[Room 1: Wren chimes] · [Room 2: Golden marigolds] · [Room 3: Regulator hour] · [Room 4: Mirrors aligned]',
            digitsCount: 4,
            solution: '3574',
            onSuccess: function () {
              api.setFlag('r5_code_solved', true);
              const won = api.checkVictory();
              if (!won) {
                api.setMessage('The heavy brass tumbler slides free! Complete the remaining seals to open the gate.', 'success');
              }
            }
          });
        }
      },
      {
        id: 'garden_gate',
        onClick: function (state, _selected, api) {
          if (state.won) {
            api.openVictoryModal();
          }
        }
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);

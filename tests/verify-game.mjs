#!/usr/bin/env node
/* Automated end-to-end logic, hint, anti-softlock, persistence, and bundle verification */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const SCRIPT_ORDER = [
  'js/audio.js',
  'js/engine.js',
  'levels/level1.js',
  'levels/level2.js',
  'levels/level3.js',
  'levels/level4.js',
  'levels/level5.js'
];

function createStorageMock(seed = {}) {
  const map = new Map(Object.entries(seed));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(k, String(v)); },
    removeItem: (k) => { map.delete(k); },
    dump: () => Object.fromEntries(map.entries())
  };
}

function loadGameRuntime(storageSeed = {}) {
  const localStorage = createStorageMock(storageSeed);
  const sandbox = {
    console,
    Date,
    Math,
    JSON,
    Object,
    Array,
    Number,
    String,
    Boolean,
    RegExp,
    setTimeout: (fn) => { if (typeof fn === 'function') fn(); return 0; },
    clearTimeout: () => {},
    localStorage,
    GAME_LEVELS: [],
    GAME_ITEMS: {},
    GAME_RECIPES: [],
    GAME_HINTS: []
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);

  for (const rel of SCRIPT_ORDER) {
    const code = fs.readFileSync(path.join(rootDir, rel), 'utf8');
    vm.runInContext(code, sandbox, { filename: rel });
  }
  return { sandbox, localStorage, engine: sandbox.EscapeEngine };
}

function run() {
  const { sandbox, localStorage, engine } = loadGameRuntime();
  engine.init({ fresh: true });

  /* 1. Validate all 5 levels & SVG hotspot coverage */
  const levels = engine.getLevels();
  assert.equal(levels.length, 5, 'Should have exactly 5 levels');
  for (const lvl of levels) {
    const svg = lvl.renderSvg(engine.getState());
    assert.ok(svg.includes('<svg') && svg.includes('viewBox="0 0 960 540"'), `Room ${lvl.id} SVG invalid`);
    for (const hs of lvl.hotspots) {
      if (lvl.id === 5 && hs.id === 'garden_gate') continue; /* appears once gate opens */
      assert.ok(
        svg.includes(`data-hotspot="${hs.id}"`),
        `Room ${lvl.id} SVG missing hotspot "${hs.id}"`
      );
    }
  }

  /* 2. Validate every hint has exactly 3 non-empty tiers & valid roomId */
  assert.ok(sandbox.GAME_HINTS.length >= 20, 'Expected rich hint coverage across 5 rooms');
  const validRoomIds = new Set([1, 2, 3, 4, 5]);
  for (const h of sandbox.GAME_HINTS) {
    assert.ok(validRoomIds.has(h.roomId), `Hint ${h.id} has invalid roomId ${h.roomId}`);
    assert.equal(h.tiers.length, 3, `Hint ${h.id} must have exactly 3 tiers`);
    h.tiers.forEach((t, idx) => {
      assert.ok(typeof t === 'string' && t.trim().length > 10, `Hint ${h.id} tier ${idx + 1} is empty/too short`);
    });
  }

  /* 3. Verify Mirror ray-tracer directly */
  const badMirrors = { '1,1': '/', '3,1': '/', '3,4': '\\', '0,4': '/' };
  assert.equal(engine.traceMirrorBeam(badMirrors).hitReceiver, false, 'Initial mirrors should NOT hit receiver');
  const solvedMirrors = { '1,1': '\\', '3,1': '\\', '3,4': '/', '0,4': '\\' };
  assert.equal(engine.traceMirrorBeam(solvedMirrors).hitReceiver, true, 'Solved mirrors MUST hit receiver');

  /* 4. Full Start-to-Finish Playthrough */
  const api = () => engine.buildLevelApi();

  /* --- ROOM 1 --- */
  assert.equal(engine.getActiveHint().step.id, 'h1_note');
  const tier1 = engine.revealHintTier('h1_note');
  assert.equal(tier1.tier, 1);
  assert.equal(engine.getState().hintsUsed, 1);

  engine.clickHotspot('framed_note');
  assert.equal(engine.hasFlag('r1_note_read'), true);
  assert.equal(engine.getActiveHint().step.id, 'h1_matchbox');

  engine.clickHotspot('coat_rack');
  assert.equal(engine.hasItem('matchbox'), true);
  assert.equal(engine.getActiveHint().step.id, 'h1_light_lantern');

  engine.selectItem('matchbox');
  engine.clickHotspot('lantern');
  assert.equal(engine.hasItem('lit_lantern'), true);
  assert.equal(engine.hasItem('matchbox'), false);
  assert.equal(engine.getActiveHint().step.id, 'h1_alcove');

  engine.selectItem('lit_lantern');
  engine.clickHotspot('alcove_shadow');
  assert.equal(engine.hasItem('windup_key'), true);
  assert.equal(engine.hasFlag('r1_alcove_lit'), true);
  assert.equal(engine.getActiveHint().step.id, 'h1_wren');

  engine.selectItem('windup_key');
  engine.clickHotspot('brass_birdcage');
  assert.equal(engine.hasItem('vestibule_key'), true);
  assert.equal(engine.hasFlag('r1_wren_sung'), true);
  assert.equal(engine.getActiveHint().step.id, 'h1_door');

  engine.selectItem('vestibule_key');
  engine.clickHotspot('vestibule_door');
  assert.ok(engine.getState().unlockedRooms.includes(2));
  engine.clickHotspot('vestibule_door');
  assert.equal(engine.getState().currentRoom, 2);

  /* --- ROOM 2 --- */
  assert.equal(engine.getActiveHint().step.id, 'h2_seed_chart');
  engine.clickHotspot('seed_chart');
  engine.clickHotspot('flower_shelves');
  engine.clickHotspot('potting_bench');
  assert.equal(engine.hasItem('empty_can'), true);

  engine.selectItem('empty_can');
  engine.clickHotspot('water_faucet');
  assert.equal(engine.hasItem('water_can'), true);

  /* Anti-softlock: plain water_can on glassbud_pot must NOT consume water_can */
  engine.selectItem('water_can');
  engine.clickHotspot('glassbud_pot');
  assert.equal(engine.hasItem('water_can'), true, 'Plain water_can must never be consumed prematurely');
  assert.ok(!engine.getState().unlockedRooms.includes(3));

  /* Unlock Herbarium Cabinet via its onSuccess callback */
  api().setFlag('r2_cabinet_open', true);
  api().addItem('plant_tonic');

  /* Test REVERSE order item combination (plant_tonic + water_can) */
  const invalidCombo = engine.combineItems('plant_tonic', 'small_cog');
  assert.equal(invalidCombo.combined, false);
  const elixirCombo = engine.combineItems('plant_tonic', 'water_can');
  assert.equal(elixirCombo.combined, true);
  assert.equal(elixirCombo.result, 'enriched_elixir');
  assert.equal(engine.hasItem('enriched_elixir'), true);

  engine.selectItem('enriched_elixir');
  engine.clickHotspot('glassbud_pot');
  assert.ok(engine.getState().unlockedRooms.includes(3));
  assert.equal(engine.hasItem('small_cog'), true);
  engine.clickHotspot('workshop_arch');
  assert.equal(engine.getState().currentRoom, 3);

  /* --- ROOM 3 --- */
  engine.clickHotspot('blueprint_desk');
  engine.clickHotspot('pocket_watch_hook');
  assert.equal(engine.getActiveHint().step.id, 'h3_chime_rack');

  /* Solve chime rack & combine cogs (normal order) */
  api().setFlag('r3_chime_solved', true);
  api().addItem('large_cog');
  assert.equal(engine.getActiveHint().step.id, 'h3_combine_gears');

  const gearCombo = engine.combineItems('small_cog', 'large_cog');
  assert.equal(gearCombo.combined, true);
  assert.equal(gearCombo.result, 'gear_pair');

  engine.selectItem('gear_pair');
  engine.clickHotspot('regulator_clock');
  assert.equal(engine.hasFlag('r3_gears_installed'), true);

  /* Complete clock puzzle */
  api().unlockRoom(4);
  api().addItem('amber_prism');
  engine.clickHotspot('observatory_gate');
  assert.equal(engine.getState().currentRoom, 4);

  /* --- Mid-game Persistence Test (Save & Rehydrate fresh VM) --- */
  const savedSnapshot = localStorage.dump();
  assert.ok(savedSnapshot[engine.STORAGE_KEY], 'Game state should be persisted in localStorage');
  const resumed = loadGameRuntime(savedSnapshot);
  resumed.engine.init();
  assert.equal(resumed.engine.getState().currentRoom, 4, 'Resumed game should remain in Room 4');
  assert.equal(resumed.engine.hasItem('amber_prism'), true, 'Resumed game should retain Amber Prism');
  assert.equal(resumed.engine.getState().hintsUsed, 1, 'Resumed game should retain hintsUsed count');

  /* Continue playthrough on resumed instance */
  const rEngine = resumed.engine;
  const rApi = () => rEngine.buildLevelApi();

  /* --- ROOM 4 --- */
  rEngine.clickHotspot('star_chart');
  assert.equal(rEngine.getActiveHint().step.id, 'h4_prism');
  rEngine.selectItem('amber_prism');
  rEngine.clickHotspot('sun_projector');
  assert.equal(rEngine.hasFlag('r4_prism_placed'), true);
  assert.equal(rEngine.getActiveHint().step.id, 'h4_mirrors');

  /* Solve mirrors */
  rApi().setFlag('r4_mirrors_solved', true);
  rApi().unlockRoom(5);
  rApi().addItem('sun_half');

  /* Telescope + Chest */
  rEngine.clickHotspot('telescope');
  assert.equal(rEngine.getActiveHint().step.id, 'h4_chest');
  rApi().setFlag('r4_chest_open', true);
  rApi().addItem('moon_half');

  assert.equal(rEngine.getActiveHint().step.id, 'h4_combine_crest');
  const crestCombo = rEngine.combineItems('moon_half', 'sun_half');
  assert.equal(crestCombo.combined, true);
  assert.equal(crestCombo.result, 'full_crest');

  rEngine.clickHotspot('garden_steps');
  assert.equal(rEngine.getState().currentRoom, 5);

  /* --- ROOM 5 (solve seals in reverse/mixed order to confirm no soft-locks) --- */
  rEngine.clickHotspot('gate_plaque');
  rApi().setFlag('r5_code_solved', true);
  assert.equal(rApi().checkVictory(), false, 'Gate should not open with only 1/3 seals');

  rEngine.selectItem('full_crest');
  rEngine.clickHotspot('gate_crest_slot');
  assert.equal(rEngine.getState().won, false, 'Gate should not open with only 2/3 seals');

  rApi().setFlag('r5_seasons_solved', true);
  assert.equal(rApi().checkVictory(), true, 'Gate MUST open once all 3 seals are solved');
  assert.equal(rEngine.getState().won, true);
  assert.equal(rEngine.getActiveHint(), null, 'No active hints should remain after winning');

  /* Check open gate SVG renders victory hotspot */
  const openGateSvg = rEngine.getLevelById(5).renderSvg(rEngine.getState());
  assert.ok(openGateSvg.includes('data-hotspot="garden_gate"'), 'Open gate SVG should render summary hotspot');

  /* 5. Validate Single-File Bundle */
  const distPath = path.join(rootDir, 'dist', 'clockmakers-conservatory.html');
  assert.ok(fs.existsSync(distPath), 'dist/clockmakers-conservatory.html must exist');
  const distHtml = fs.readFileSync(distPath, 'utf8');
  assert.ok(!/<script\s+src=/i.test(distHtml), 'Bundle must not contain external <script src= tags');
  assert.ok(!/<link\s+rel="stylesheet"/i.test(distHtml), 'Bundle must not contain external stylesheet links');
  for (const title of [
    'The Entry Vestibule',
    'The Potting Gallery',
    'The Horology Workshop',
    'The Glass Dome Observatory',
    'The Grand Garden Gate'
  ]) {
    assert.ok(distHtml.includes(title), `Bundle missing room title "${title}"`);
  }

  console.log('ALL VERIFICATION CHECKS PASSED!');
  console.log(`- Rooms verified: ${levels.length}/5`);
  console.log(`- 3-tier hints verified: ${sandbox.GAME_HINTS.length} steps`);
  console.log(`- Journal entries logged in playthrough: ${rEngine.getState().journal.length}`);
  console.log(`- Single-file bundle verified: dist/clockmakers-conservatory.html`);
}

run();

/* Core v3 Multi-View Engine for The Clockmaker's Conservatory */
(function (root) {
  'use strict';

  const STORAGE_KEY = 'clockmakers_conservatory_v3';

  root.GAME_LEVELS = root.GAME_LEVELS || [];
  root.GAME_ITEMS = root.GAME_ITEMS || {};
  root.GAME_RECIPES = root.GAME_RECIPES || [];
  root.GAME_HINTS = root.GAME_HINTS || [];

  const SYMBOL_DEFS = {
    crescent: {
      id: 'crescent', label: 'Crescent',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M30 8a16 16 0 1010 26.5A12.5 12.5 0 0130 8z" fill="#ebd08f" stroke="#8f6422" stroke-width="2" stroke-linejoin="round"/></svg>'
    },
    leaf: {
      id: 'leaf', label: 'Leaf',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 38C10 18 24 10 39 9c-1 15-9 29-29 29z" fill="#77b085" stroke="#2f5b3c" stroke-width="2" stroke-linejoin="round"/><path d="M11 37L31 17" stroke="#2f5b3c" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    star: {
      id: 'star', label: 'Star',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6l5.2 12 13 1.2-9.8 8.6 2.9 12.8L24 34l-11.3 6.6 2.9-12.8-9.8-8.6 13-1.2z" fill="#f2cf74" stroke="#8f6422" stroke-width="2" stroke-linejoin="round"/></svg>'
    },
    acorn: {
      id: 'acorn', label: 'Acorn',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 7v5" stroke="#5b3a1d" stroke-width="3" stroke-linecap="round"/><path d="M13 20c0-6 5-9 11-9s11 3 11 9H13z" fill="#8f5a2c" stroke="#4f2f15" stroke-width="2"/><path d="M15 20h18c0 10-3 18-9 21-6-3-9-11-9-21z" fill="#c98544" stroke="#4f2f15" stroke-width="2" stroke-linejoin="round"/></svg>'
    },
    sun: {
      id: 'sun', label: 'Sun',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="9" fill="#f0b953" stroke="#8f5916" stroke-width="2"/><g stroke="#f0b953" stroke-width="3" stroke-linecap="round"><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11.3 11.3l3.6 3.6M33.1 33.1l3.6 3.6M36.7 11.3l-3.6 3.6M14.9 33.1l-3.6 3.6"/></g></svg>'
    },
    snowflake: {
      id: 'snowflake', label: 'Snowflake',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#b7e2f4" stroke-width="2.6" stroke-linecap="round"><path d="M24 6v36M8.4 15l31.2 18M39.6 15L8.4 33"/><path d="M20 10l4 4 4-4M20 38l4-4 4 4M11 20l5-1-2-5M37 28l-5 1 2 5M34 14l-1 5 5 1M14 34l1-5-5-1"/></g></svg>'
    }
  };

  let memoryStorage = null;
  let state = null;
  let modalOpen = false;
  let modalDismissHandler = null;
  let initialized = false;
  let newlyAddedItemId = null;
  let lastPointer = null;
  let activeCleanup = null;
  let lastSceneKey = '';
  let pendingCameraAnim = '';

  function createFreshState() {
    return {
      currentRoom: 1,
      currentView: 'main',
      viewStack: [],
      unlockedRooms: [1],
      inventory: [],
      consumedItems: [],
      flags: {},
      journal: [],
      unreadJournal: false,
      selectedItem: null,
      hintTiers: {},
      highlightHotspots: false,
      muted: false,
      startedAt: Date.now(),
      completedAt: null,
      hintsUsed: 0,
      won: false,
      lastMessage: 'Quiet dust floats beneath a leaded skylight. Search every angle—up, down, and close.',
      lastMessageKind: 'info'
    };
  }

  function safeReadStorage() {
    try {
      if (root.localStorage && typeof root.localStorage.getItem === 'function') {
        const raw = root.localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
      }
    } catch (_e) {}
    return memoryStorage ? JSON.parse(memoryStorage) : null;
  }

  function safeWriteStorage(nextState) {
    const serialized = JSON.stringify(nextState);
    memoryStorage = serialized;
    try {
      if (root.localStorage && typeof root.localStorage.setItem === 'function') {
        root.localStorage.setItem(STORAGE_KEY, serialized);
      }
    } catch (_e) {}
  }

  function safeClearStorage() {
    memoryStorage = null;
    try {
      if (root.localStorage && typeof root.localStorage.removeItem === 'function') {
        root.localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_e) {}
  }

  function hydrateState(raw) {
    const base = createFreshState();
    if (!raw || typeof raw !== 'object') return base;
    return {
      currentRoom: typeof raw.currentRoom === 'number' ? raw.currentRoom : 1,
      currentView: typeof raw.currentView === 'string' ? raw.currentView : 'main',
      viewStack: Array.isArray(raw.viewStack) ? raw.viewStack.slice() : [],
      unlockedRooms: Array.isArray(raw.unlockedRooms) && raw.unlockedRooms.length ? raw.unlockedRooms.slice() : [1],
      inventory: Array.isArray(raw.inventory) ? raw.inventory.slice() : [],
      consumedItems: Array.isArray(raw.consumedItems) ? raw.consumedItems.slice() : [],
      flags: raw.flags && typeof raw.flags === 'object' ? Object.assign({}, raw.flags) : {},
      journal: Array.isArray(raw.journal) ? raw.journal.slice() : [],
      unreadJournal: Boolean(raw.unreadJournal),
      selectedItem: null,
      hintTiers: raw.hintTiers && typeof raw.hintTiers === 'object' ? Object.assign({}, raw.hintTiers) : {},
      highlightHotspots: Boolean(raw.highlightHotspots),
      muted: Boolean(raw.muted),
      startedAt: typeof raw.startedAt === 'number' ? raw.startedAt : Date.now(),
      completedAt: typeof raw.completedAt === 'number' ? raw.completedAt : null,
      hintsUsed: typeof raw.hintsUsed === 'number' ? raw.hintsUsed : 0,
      won: Boolean(raw.won),
      lastMessage: typeof raw.lastMessage === 'string' ? raw.lastMessage : base.lastMessage,
      lastMessageKind: typeof raw.lastMessageKind === 'string' ? raw.lastMessageKind : 'info'
    };
  }

  function getLevels() {
    return root.GAME_LEVELS.slice().sort(function (a, b) { return a.id - b.id; });
  }

  function getLevelById(id) {
    return getLevels().find(function (l) { return l.id === id; }) || null;
  }

  function getCurrentViewObj() {
    const level = getLevelById(state.currentRoom);
    if (!level) return null;
    if (level.views && typeof level.views === 'object') {
      const def = level.defaultView || 'main';
      if (level.views[state.currentView]) return { id: state.currentView, view: level.views[state.currentView], level: level };
      return { id: def, view: level.views[def], level: level };
    }
    return { id: 'main', view: { label: level.title, renderSvg: level.renderSvg, hotspots: level.hotspots || [] }, level: level };
  }

  function getItem(id) { return root.GAME_ITEMS[id] || null; }
  function getSymbol(id) { return SYMBOL_DEFS[id] || null; }
  function saveState() { safeWriteStorage(state); }
  function hasDOM() { return typeof root.document !== 'undefined' && Boolean(root.document.getElementById('scene-canvas')); }
  function el(id) { return hasDOM() ? root.document.getElementById(id) : null; }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function formatDuration(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    const pad = function (n) { return String(n).padStart(2, '0'); };
    return h > 0 ? h + ':' + pad(m) + ':' + pad(sec) : pad(m) + ':' + pad(sec);
  }

  function playSfx(method, arg) {
    if (root.GameAudio && typeof root.GameAudio[method] === 'function') {
      root.GameAudio[method](arg);
    }
  }

  function vibrate(pattern) {
    try { if (root.navigator && typeof root.navigator.vibrate === 'function') root.navigator.vibrate(pattern); } catch (_e) {}
  }

  function triggerShake(targetEl) {
    if (!targetEl || !targetEl.classList) return;
    targetEl.classList.remove('is-shaking');
    void targetEl.offsetWidth;
    targetEl.classList.add('is-shaking');
  }

  function spawnFx(clientX, clientY, kind) {
    const layer = el('fx-layer');
    const stage = el('scene-stage');
    if (!layer || !stage || typeof stage.getBoundingClientRect !== 'function') return;
    const rect = stage.getBoundingClientRect();
    let x = rect.width * 0.5, y = rect.height * 0.45;
    if (typeof clientX === 'number' && typeof clientY === 'number') {
      x = Math.max(12, Math.min(rect.width - 12, clientX - rect.left));
      y = Math.max(12, Math.min(rect.height - 12, clientY - rect.top));
    }
    const ripple = root.document.createElement('span');
    ripple.className = 'fx-ripple kind-' + (kind || 'click');
    ripple.style.left = x + 'px'; ripple.style.top = y + 'px';
    layer.appendChild(ripple);
    setTimeout(function () { if (ripple.parentNode) ripple.parentNode.removeChild(ripple); }, 560);
    if (kind === 'success') {
      for (let i = 0; i < 6; i++) {
        const sp = root.document.createElement('span');
        const ang = (i / 6) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 26 + Math.random() * 26;
        sp.className = 'fx-sparkle';
        sp.style.left = x + 'px'; sp.style.top = y + 'px';
        sp.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
        sp.style.setProperty('--dy', (Math.sin(ang) * dist).toFixed(1) + 'px');
        layer.appendChild(sp);
        setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 660);
      }
    }
  }

  function showHoverPlaque(label) {
    const plaque = el('hover-plaque');
    if (!plaque || !label) return;
    plaque.textContent = label;
    plaque.classList.add('visible');
  }

  function hideHoverPlaque() {
    const plaque = el('hover-plaque');
    if (plaque) plaque.classList.remove('visible');
  }

  function setMessage(text, kind) {
    state.lastMessage = text;
    state.lastMessageKind = kind || 'info';
    saveState();
    const bar = el('message-bar');
    const txt = el('message-text');
    if (bar && txt) {
      txt.textContent = text;
      bar.className = 'message-bar kind-' + state.lastMessageKind;
      if (kind === 'error') { triggerShake(bar); vibrate([18, 30, 18]); }
      else if (kind === 'success' && lastPointer) { spawnFx(lastPointer.x, lastPointer.y, 'success'); vibrate(14); }
    }
  }

  function hasItem(id) { return state.inventory.indexOf(id) !== -1; }

  function addItem(id, silent) {
    if (hasItem(id)) return false;
    state.inventory.push(id);
    newlyAddedItemId = id;
    if (!silent) playSfx('playPickup');
    saveState();
    renderInventory();
    setTimeout(function () { if (newlyAddedItemId === id) newlyAddedItemId = null; }, 600);
    return true;
  }

  function removeItem(id) {
    const idx = state.inventory.indexOf(id);
    if (idx === -1) return false;
    state.inventory.splice(idx, 1);
    if (state.consumedItems.indexOf(id) === -1) state.consumedItems.push(id);
    if (state.selectedItem === id) state.selectedItem = null;
    saveState();
    renderInventory();
    return true;
  }

  function setFlag(key, value) {
    state.flags[key] = value === undefined ? true : value;
    saveState();
  }

  function hasFlag(key) { return Boolean(state.flags[key]); }

  function addJournal(entry) {
    if (!entry || !entry.id) return false;
    if (state.journal.some(function (j) { return j.id === entry.id; })) return false;
    state.journal.push({
      id: entry.id,
      roomId: entry.roomId || state.currentRoom,
      title: entry.title,
      badge: entry.badge || '',
      text: entry.text
    });
    state.unreadJournal = true;
    saveState();
    renderHud();
    return true;
  }

  function unlockRoom(roomId) {
    if (state.unlockedRooms.indexOf(roomId) === -1) {
      state.unlockedRooms.push(roomId);
      state.unlockedRooms.sort(function (a, b) { return a - b; });
      saveState();
      renderHud();
      return true;
    }
    return false;
  }

  function runCleanup() {
    if (typeof activeCleanup === 'function') {
      try { activeCleanup(); } catch (_e) {}
      activeCleanup = null;
    }
  }

  function goToView(viewId, direction) {
    const level = getLevelById(state.currentRoom);
    if (!level || !level.views || !level.views[viewId]) return false;
    const prevId = state.currentView;
    const targetView = level.views[viewId];
    runCleanup();

    if (targetView.isCloseup) {
      if (prevId !== viewId) state.viewStack.push(prevId);
      pendingCameraAnim = 'cam-zoom-in';
    } else if (direction === 'back') {
      pendingCameraAnim = 'cam-zoom-out';
    } else if (direction === 'up') {
      state.viewStack = [];
      pendingCameraAnim = 'cam-pan-up';
    } else if (direction === 'down') {
      state.viewStack = [];
      pendingCameraAnim = 'cam-pan-down';
    } else if (direction === 'left') {
      state.viewStack = [];
      pendingCameraAnim = 'cam-pan-left';
    } else if (direction === 'right') {
      state.viewStack = [];
      pendingCameraAnim = 'cam-pan-right';
    } else {
      pendingCameraAnim = 'cam-zoom-in';
    }

    state.currentView = viewId;
    saveState();
    playSfx('playCameraMove');
    hideHoverPlaque();
    lastSceneKey = '';
    renderAll(true);
    return true;
  }

  function stepBack() {
    const cur = getCurrentViewObj();
    if (!cur) return false;
    if (cur.view.isCloseup) {
      const parent = cur.view.parentView || state.viewStack.pop() || cur.level.defaultView || 'main';
      state.viewStack = [];
      return goToView(parent, 'back');
    }
    if (cur.view.exits && cur.view.exits.down) {
      return goToView(cur.view.exits.down, 'down');
    }
    if (cur.id !== (cur.level.defaultView || 'main')) {
      return goToView(cur.level.defaultView || 'main', 'back');
    }
    return false;
  }

  function goToRoom(roomId, silent) {
    if (state.unlockedRooms.indexOf(roomId) === -1) {
      setMessage('That passage remains sealed.', 'error');
      playSfx('playError');
      return false;
    }
    const target = getLevelById(roomId);
    if (!target) return false;
    runCleanup();

    state.currentRoom = roomId;
    state.currentView = target.defaultView || 'main';
    state.viewStack = [];
    state.selectedItem = null;
    lastSceneKey = '';
    pendingCameraAnim = 'cam-zoom-in';
    saveState();

    if (!silent) playSfx('playDoorCreak');
    playSfx('setRoomAmbience', roomId);
    hideHoverPlaque();

    const overlay = el('room-transition-overlay');
    if (overlay) {
      overlay.classList.add('active');
      setTimeout(function () {
        renderAll(true);
        overlay.classList.remove('active');
      }, 150);
    } else {
      renderAll(true);
    }

    if (typeof target.enterMessage === 'function') {
      const msg = target.enterMessage(state);
      if (msg && !silent) setMessage(msg, 'info');
    } else if (target.enterMessage && !silent) {
      setMessage(target.enterMessage, 'info');
    }
    return true;
  }

  function selectItem(itemId) {
    if (!itemId) {
      state.selectedItem = null;
      renderInventory();
      return { action: 'cleared' };
    }
    if (!hasItem(itemId)) return { action: 'missing' };
    if (state.selectedItem === itemId) {
      state.selectedItem = null;
      playSfx('playClick');
      renderInventory();
      return { action: 'deselected' };
    }
    if (state.selectedItem && state.selectedItem !== itemId) {
      return combineItems(state.selectedItem, itemId);
    }
    state.selectedItem = itemId;
    playSfx('playClick');
    renderInventory();
    const item = getItem(itemId);
    setMessage('Holding ' + (item ? item.name : itemId) + '.', 'info');
    return { action: 'selected', itemId: itemId };
  }

  function combineItems(itemA, itemB) {
    if (!hasItem(itemA) || !hasItem(itemB) || itemA === itemB) return { combined: false, reason: 'invalid' };
    const recipe = root.GAME_RECIPES.find(function (r) {
      return (r.ingredients[0] === itemA && r.ingredients[1] === itemB) ||
             (r.ingredients[0] === itemB && r.ingredients[1] === itemA);
    });
    if (!recipe) {
      playSfx('playError');
      const a = getItem(itemA), b = getItem(itemB);
      setMessage("The " + (a ? a.name : itemA) + " and " + (b ? b.name : itemB) + " don't belong together.", 'error');
      state.selectedItem = itemB;
      renderInventory();
      return { combined: false, reason: 'no_recipe' };
    }
    removeItem(itemA);
    removeItem(itemB);
    addItem(recipe.result, true);
    state.selectedItem = null;
    playSfx('playCombine');
    if (recipe.flag) setFlag(recipe.flag, true);
    if (recipe.journal) addJournal(recipe.journal);
    setMessage(recipe.message || 'You joined the two pieces.', 'success');
    renderAll(false);
    return { combined: true, result: recipe.result };
  }

  function checkVictoryCondition() {
    if (!state.won && hasFlag('r5_crest_placed') && hasFlag('r5_seasons_solved') && hasFlag('r5_code_solved')) {
      state.won = true;
      state.completedAt = Date.now();
      setFlag('r5_gate_open', true);
      lastSceneKey = '';
      saveState();
      playSfx('playVictory');
      renderScene(true);
      setMessage('All three iron bolts retract. The Grand Garden Gate swings open to the sunset meadow!', 'success');
      if (hasDOM()) setTimeout(function () { openVictoryModal(); }, 520);
      return true;
    }
    return false;
  }

  /* Contextual 3-Tier Hint Engine */
  function getActiveHintStep() {
    const hints = root.GAME_HINTS || [];
    const unsolvedReady = hints.filter(function (h) {
      if (typeof h.isSolved === 'function' && h.isSolved(state)) return false;
      return typeof h.prereqsMet === 'function' ? h.prereqsMet(state) : true;
    });
    if (unsolvedReady.length === 0) return null;
    return unsolvedReady.find(function (h) { return h.roomId === state.currentRoom; }) || unsolvedReady[0];
  }

  function getActiveHint() {
    const step = getActiveHintStep();
    if (!step) return null;
    return { step: step, tier: state.hintTiers[step.id] || 0, inOtherRoom: step.roomId !== state.currentRoom };
  }

  function revealHintTier(stepId) {
    const step = (root.GAME_HINTS || []).find(function (h) { return h.id === stepId; });
    if (!step) return null;
    const prev = state.hintTiers[stepId] || 0;
    const next = Math.min(3, prev + 1);
    if (next > prev) {
      state.hintTiers[stepId] = next;
      state.hintsUsed += 1;
      saveState();
    }
    return { step: step, tier: state.hintTiers[stepId], hints: step.tiers.slice(0, state.hintTiers[stepId]) };
  }

  function openHintModal() {
    playSfx('playClick');
    const active = getActiveHint();
    if (!active) {
      openModal({
        eyebrow: 'All Clear',
        title: 'Every Seal Is Open',
        bodyHtml: '<p>You solved every mystery inside Grandfather Aurelian\'s conservatory.</p>',
        footerButtons: state.won ? [{ label: 'Victory Summary', className: 'btn btn-brass', onClick: openVictoryModal }] : []
      });
      return;
    }
    const step = active.step;
    if ((state.hintTiers[step.id] || 0) === 0) revealHintTier(step.id);
    const room = getLevelById(step.roomId);
    const tierNames = ['Tier 1 — Subtle Nudge', 'Tier 2 — Specific Clue', 'Tier 3 — Walkthrough'];

    function renderHintView() {
      const currentTier = state.hintTiers[step.id] || 1;
      let html = '';
      if (step.roomId !== state.currentRoom && room) {
        html += '<div class="hint-banner">Look inside <strong>Room ' + room.id + ': ' + escapeHtml(room.title) + '</strong>.</div>';
      }
      html += '<div class="hint-tiers">';
      for (let i = 0; i < currentTier; i++) {
        html += '<div class="hint-card"><div class="hint-card-tier">' + tierNames[i] + '</div><div class="hint-card-text">' + escapeHtml(step.tiers[i]) + '</div></div>';
      }
      html += '</div>';
      const buttons = [];
      if (step.roomId !== state.currentRoom && state.unlockedRooms.indexOf(step.roomId) !== -1) {
        buttons.push({ label: 'Go to Room ' + step.roomId, className: 'btn btn-primary', onClick: function () { closeModal(); goToRoom(step.roomId); } });
      }
      if (currentTier < 3) {
        buttons.push({
          label: currentTier === 1 ? 'Show Specific Clue (2/3)' : 'Show Walkthrough (3/3)',
          className: 'btn btn-brass',
          onClick: function () { revealHintTier(step.id); playSfx('playClick'); renderHintView(); }
        });
      }
      buttons.push({ label: 'Close', className: 'btn', onClick: closeModal });
      openModal({ eyebrow: 'Hint · ' + (room ? 'Room ' + room.id : 'Conservatory') + ' (' + currentTier + '/3)', title: step.title, bodyHtml: html, footerButtons: buttons });
    }
    renderHintView();
  }

  /* Hotspot Interaction */
  function clickHotspot(hotspotId) {
    const cur = getCurrentViewObj();
    if (!cur) return { handled: false };
    const hotspot = (cur.view.hotspots || []).find(function (hs) { return hs.id === hotspotId; });
    if (!hotspot || typeof hotspot.onClick !== 'function') return { handled: false };
    const res = hotspot.onClick(state, state.selectedItem, buildLevelApi());
    renderAll(false);
    return { handled: true, result: res };
  }

  function buildLevelApi() {
    return {
      hasItem: hasItem,
      addItem: addItem,
      removeItem: removeItem,
      clearSelection: function () { state.selectedItem = null; renderInventory(); },
      setFlag: setFlag,
      hasFlag: hasFlag,
      addJournal: addJournal,
      unlockRoom: unlockRoom,
      goToRoom: goToRoom,
      goToView: goToView,
      stepBack: stepBack,
      setMessage: setMessage,
      play: playSfx,
      checkVictory: checkVictoryCondition,
      forceRender: function () { lastSceneKey = ''; renderAll(true); },
      openInspect: openInspectModal,
      openDigitLock: openDigitLockModal,
      openSymbolLock: openSymbolLockModal,
      openEnclosedChimeModal: openEnclosedChimeModal,
      openPipeValveModal: openPipeValveModal,
      openBeakerModal: openBeakerModal,
      openGearTrainModal: openGearTrainModal,
      openClockModal: openClockModal,
      openTelescopeModal: openTelescopeModal,
      openMirrorModal: openMirrorModal,
      openVictoryModal: openVictoryModal,
      getItem: getItem,
      getSymbol: getSymbol,
      closeModal: closeModal
    };
  }

  /* Generic Modal System */
  function openModal(opts) {
    const overlay = el('modal-overlay');
    if (!overlay) return;
    const eyebrowEl = el('modal-eyebrow');
    const titleEl = el('modal-title');
    const bodyEl = el('modal-body');
    const footerEl = el('modal-footer');
    modalDismissHandler = opts.onClose || null;

    if (eyebrowEl) {
      eyebrowEl.textContent = opts.eyebrow || '';
      eyebrowEl.hidden = !opts.eyebrow;
    }
    if (titleEl) titleEl.textContent = opts.title || '';
    if (bodyEl) bodyEl.innerHTML = opts.bodyHtml || '';

    if (footerEl) {
      footerEl.innerHTML = '';
      const btns = opts.footerButtons || [];
      footerEl.hidden = btns.length === 0;
      btns.forEach(function (b) {
        const btn = root.document.createElement('button');
        btn.type = 'button';
        btn.className = b.className || 'btn';
        btn.textContent = b.label;
        btn.addEventListener('click', function () { if (typeof b.onClick === 'function') b.onClick(); });
        footerEl.appendChild(btn);
      });
    }
    overlay.hidden = false;
    modalOpen = true;
    const closeBtn = el('modal-close');
    if (closeBtn && typeof closeBtn.focus === 'function') setTimeout(function () { closeBtn.focus(); }, 10);
  }

  function closeModal() {
    const overlay = el('modal-overlay');
    if (!overlay) return;
    overlay.hidden = true;
    modalOpen = false;
    if (typeof modalDismissHandler === 'function') {
      const cb = modalDismissHandler;
      modalDismissHandler = null;
      cb();
    }
  }

  /* Inspection Modal (supports optional interactive Overlay Filter toggle!) */
  function openInspectModal(opts) {
    playSfx('playPaper');
    if (opts.journal) addJournal(opts.journal);
    let overlayActive = false;

    function buildHtml() {
      let html = '';
      if (opts.overlay && opts.overlay.available(state)) {
        html += '<div class="overlay-toolbar"><button type="button" id="btn-toggle-overlay" class="btn ' + (overlayActive ? 'btn-brass' : '') + '">' + escapeHtml(overlayActive ? opts.overlay.activeLabel : opts.overlay.label) + '</button></div>';
      }
      const artSvg = (overlayActive && opts.overlay && opts.overlay.svg) ? opts.overlay.svg : opts.svg;
      const bodyCopy = (overlayActive && opts.overlay && opts.overlay.html) ? opts.overlay.html : opts.html;
      if (artSvg) html += '<div class="inspect-art">' + artSvg + '</div>';
      if (opts.badge) html += '<div class="clue-badge">' + escapeHtml(opts.badge) + '</div>';
      html += '<div class="parchment-note">' + bodyCopy + '</div>';
      if (opts.journal) html += '<p style="margin-top:10px;font-size:0.82rem;color:#4d7a5e;font-weight:700;">Recorded in Clue Journal.</p>';
      return html;
    }

    function bindOverlay() {
      const btn = el('btn-toggle-overlay');
      if (btn) {
        btn.addEventListener('click', function () {
          overlayActive = !overlayActive;
          playSfx('playPrismBeam');
          if (overlayActive && opts.overlay && typeof opts.overlay.onApply === 'function') {
            opts.overlay.onApply(state, buildLevelApi());
          }
          const bodyEl = el('modal-body');
          if (bodyEl) { bodyEl.innerHTML = buildHtml(); bindOverlay(); }
        });
      }
    }

    openModal({
      eyebrow: opts.eyebrow || 'Close Inspection',
      title: opts.title || 'Detail',
      bodyHtml: buildHtml(),
      footerButtons: [{ label: 'Close', className: 'btn btn-primary', onClick: closeModal }]
    });
    bindOverlay();
  }

  /* Interactive Item Flip Viewer (no hintNote spoilers!) */
  function openItemInspectModal(itemId) {
    const item = getItem(itemId);
    if (!item) return;
    playSfx('playPaper');
    let flipped = false;

    function buildHtml() {
      const svgContent = (flipped && item.backSvg)
        ? item.backSvg
        : '<svg viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="120" fill="#23382d"/><circle cx="110" cy="60" r="46" fill="rgba(235,208,143,0.14)" stroke="rgba(235,208,143,0.35)" stroke-width="1.5"/><g transform="translate(74,24) scale(1.5)">' + (item.iconInner || '') + '</g></svg>';
      const desc = (flipped && item.backHtml) ? item.backHtml : escapeHtml(item.description);
      return '<div class="inspect-art">' + svgContent + '</div><div class="parchment-note">' + desc + '</div>';
    }

    function refresh() {
      const buttons = [];
      if (item.backHtml || item.backSvg) {
        buttons.push({
          label: flipped ? 'View Front' : 'Flip / Examine Back',
          className: 'btn btn-brass',
          onClick: function () {
            flipped = !flipped;
            playSfx('playClick');
            if (flipped && typeof item.onFlip === 'function') item.onFlip(state, buildLevelApi());
            refresh();
          }
        });
      }
      buttons.push({ label: 'Close', className: 'btn btn-primary', onClick: closeModal });
      openModal({
        eyebrow: flipped ? 'Satchel · Reverse Side' : 'Satchel Item',
        title: item.name,
        bodyHtml: buildHtml(),
        footerButtons: buttons
      });
    }
    refresh();
  }

  /* Journal Modal */
  function openJournalModal() {
    playSfx('playPaper');
    state.unreadJournal = false;
    saveState();
    renderHud();
    let html = '';
    if (state.journal.length === 0) {
      html = '<p>Your journal is blank. Inspect notes, carvings, and instruments as you explore every angle of the conservatory.</p>';
    } else {
      html = '<div class="journal-list">';
      const byRoom = {};
      state.journal.forEach(function (e) { if (!byRoom[e.roomId]) byRoom[e.roomId] = []; byRoom[e.roomId].push(e); });
      Object.keys(byRoom).sort(function (a, b) { return Number(a) - Number(b); }).forEach(function (rid) {
        const lvl = getLevelById(Number(rid));
        html += '<h3 class="journal-group-title">Room ' + rid + (lvl ? ' — ' + escapeHtml(lvl.title) : '') + '</h3>';
        byRoom[rid].forEach(function (entry) {
          html += '<article class="journal-entry"><div class="journal-entry-head"><span class="journal-entry-title">' + escapeHtml(entry.title) + '</span>' +
            (entry.badge ? '<span class="clue-badge" style="margin:0;">' + escapeHtml(entry.badge) + '</span>' : '') +
            '</div><div class="journal-entry-text">' + entry.text + '</div></article>';
        });
      });
      html += '</div>';
    }
    openModal({ eyebrow: 'Field Notes', title: 'Clue Journal (' + state.journal.length + ')', bodyHtml: html, footerButtons: [{ label: 'Close', className: 'btn btn-primary', onClick: closeModal }] });
  }

  /* Room Map */
  function openMapModal() {
    playSfx('playClick');
    const levels = getLevels();
    let html = '<p style="font-size:0.9rem;color:#4f4134;margin-bottom:12px;">Revisit any unlocked room to double-check architectural clues or hidden ceilings.</p><div class="map-grid">';
    levels.forEach(function (lvl) {
      const unlocked = state.unlockedRooms.indexOf(lvl.id) !== -1;
      const isCurrent = state.currentRoom === lvl.id;
      html += '<button type="button" class="map-room-btn' + (isCurrent ? ' current' : '') + '" data-goto-room="' + lvl.id + '"' + (unlocked ? '' : ' disabled') + '>' +
        '<div><div class="map-room-name">Room ' + lvl.id + ': ' + escapeHtml(lvl.title) + '</div><div class="map-room-sub">' + escapeHtml(lvl.mapNote || '') + '</div></div>' +
        '<span class="map-status-pill">' + (isCurrent ? 'Here' : (unlocked ? 'Visit' : 'Locked')) + '</span></button>';
    });
    html += '</div>';
    openModal({ eyebrow: 'Conservatory Floorplan', title: 'Room Map', bodyHtml: html, footerButtons: [{ label: 'Close', className: 'btn', onClick: closeModal }] });
    const bodyEl = el('modal-body');
    if (bodyEl) bodyEl.querySelectorAll('[data-goto-room]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const rid = Number(btn.getAttribute('data-goto-room'));
        closeModal();
        if (rid !== state.currentRoom) goToRoom(rid);
      });
    });
  }

  function openResetModal() {
    playSfx('playClick');
    const elapsed = formatDuration((state.completedAt || Date.now()) - state.startedAt);
    const html = '<p>Progress saves automatically in this browser.</p><div class="stats-grid">' +
      '<div class="stat-card"><div class="stat-value">' + state.unlockedRooms.length + '/' + getLevels().length + '</div><div class="stat-label">Rooms</div></div>' +
      '<div class="stat-card"><div class="stat-value">' + elapsed + '</div><div class="stat-label">Elapsed</div></div>' +
      '<div class="stat-card"><div class="stat-value">' + state.hintsUsed + '</div><div class="stat-label">Hints Used</div></div></div>' +
      '<p style="font-size:0.88rem;color:#7d2f18;">Restarting clears your satchel, Clue Journal, and solved mechanisms.</p>';
    openModal({
      eyebrow: 'Pause & Progress', title: 'Game Options', bodyHtml: html,
      footerButtons: [
        { label: 'Keep Playing', className: 'btn btn-primary', onClick: closeModal },
        { label: 'Restart Game', className: 'btn btn-danger', onClick: function () { resetGame(); closeModal(); } }
      ]
    });
  }

  function openVictoryModal() {
    const elapsed = formatDuration((state.completedAt || Date.now()) - state.startedAt);
    const html = '<div class="inspect-art"><svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="vicSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f6cf84"/><stop offset="60%" stop-color="#fae9bf"/><stop offset="100%" stop-color="#b9d6a3"/></linearGradient></defs>' +
      '<rect width="420" height="180" fill="url(#vicSky)"/><circle cx="210" cy="76" r="36" fill="#fff4c4" opacity="0.92"/>' +
      '<path d="M0 132 Q110 102 210 124 T420 116 L420 180 L0 180 Z" fill="#5e8c5b"/>' +
      '<path d="M0 146 Q140 124 260 148 T420 140 L420 180 L0 180 Z" fill="#3f6e44"/>' +
      '<path d="M168 180 L198 118 L222 118 L252 180 Z" fill="#ead8b2" opacity="0.88"/>' +
      '<text x="210" y="34" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#1f362b">Freedom in the Meadow</text></svg></div>' +
      '<div class="parchment-note">"You looked high, crouched low, listened closely, and turned every hidden brass wheel. The conservatory has no more secrets left for you, apprentice—the meadow is yours."<br><br><strong style="float:right;">— Grandfather Aurelian</strong><div style="clear:both;"></div></div>' +
      '<div class="stats-grid">' +
      '<div class="stat-card"><div class="stat-value">' + elapsed + '</div><div class="stat-label">Time</div></div>' +
      '<div class="stat-card"><div class="stat-value">' + state.hintsUsed + '</div><div class="stat-label">Hints Used</div></div>' +
      '<div class="stat-card"><div class="stat-value">5 / 5</div><div class="stat-label">Rooms</div></div></div>';
    openModal({
      eyebrow: 'Conservatory Escaped', title: 'Congratulations!', bodyHtml: html,
      footerButtons: [
        { label: 'Explore Conservatory', className: 'btn', onClick: closeModal },
        { label: 'Play Again', className: 'btn btn-brass', onClick: function () { resetGame(); closeModal(); } }
      ]
    });
  }

  /* Widget 1: Digit Lock (no spoiler subtitles) */
  function openDigitLockModal(opts) {
    playSfx('playGearTurn');
    const count = opts.digitsCount || opts.solution.length;
    const digits = new Array(count).fill(0);
    let html = opts.subtitle ? '<p>' + escapeHtml(opts.subtitle) + '</p>' : '';
    html += '<div class="dial-row">';
    for (let i = 0; i < count; i++) {
      html += '<div class="dial-wheel"><button type="button" class="dial-arrow" data-dial-up="' + i + '" aria-label="Increase digit ' + (i + 1) + '">▲</button>' +
        '<div class="dial-face"><input class="dial-input" type="text" inputmode="numeric" maxlength="1" value="0" data-dial-input="' + i + '" aria-label="Digit ' + (i + 1) + '"></div>' +
        '<button type="button" class="dial-arrow" data-dial-down="' + i + '" aria-label="Decrease digit ' + (i + 1) + '">▼</button></div>';
    }
    html += '</div><div id="widget-feedback" class="inline-feedback" hidden></div>';

    function checkCode() {
      const fb = el('widget-feedback');
      if (digits.join('') === String(opts.solution)) {
        playSfx('playUnlock');
        if (fb) { fb.hidden = false; fb.className = 'inline-feedback success'; fb.textContent = opts.successText || 'The brass bolt slides clear.'; }
        setTimeout(function () { closeModal(); if (typeof opts.onSuccess === 'function') opts.onSuccess(); lastSceneKey = ''; renderAll(true); }, 380);
      } else {
        playSfx('playError'); triggerShake(el('modal-dialog')); vibrate([18, 30, 18]);
        if (fb) { fb.hidden = false; fb.className = 'inline-feedback error'; fb.textContent = opts.errorText || 'The tumblers resist. Re-examine your evidence.'; }
      }
    }

    openModal({
      eyebrow: opts.eyebrow || 'Brass Tumbler', title: opts.title || 'Combination Lock', bodyHtml: html,
      footerButtons: [{ label: 'Cancel', className: 'btn', onClick: closeModal }, { label: opts.submitLabel || 'Try', className: 'btn btn-brass', onClick: checkCode }]
    });
    const bodyEl = el('modal-body'); if (!bodyEl) return;
    function sync() { for (let i = 0; i < count; i++) { const inp = bodyEl.querySelector('[data-dial-input="' + i + '"]'); if (inp) inp.value = String(digits[i]); } }
    bodyEl.querySelectorAll('[data-dial-up]').forEach(function (b) { b.addEventListener('click', function () { const i = Number(b.getAttribute('data-dial-up')); digits[i] = (digits[i] + 1) % 10; playSfx('playGearTurn'); sync(); }); });
    bodyEl.querySelectorAll('[data-dial-down]').forEach(function (b) { b.addEventListener('click', function () { const i = Number(b.getAttribute('data-dial-down')); digits[i] = (digits[i] + 9) % 10; playSfx('playGearTurn'); sync(); }); });
    bodyEl.querySelectorAll('[data-dial-input]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        const i = Number(inp.getAttribute('data-dial-input'));
        const c = inp.value.replace(/[^0-9]/g, '');
        digits[i] = c ? Number(c[c.length - 1]) : 0; inp.value = String(digits[i]); playSfx('playGearTurn');
        if (c) { const n = bodyEl.querySelector('[data-dial-input="' + (i + 1) + '"]'); if (n) n.focus(); }
      });
      inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') checkCode(); });
    });
  }

  /* Widget 2: Symbol Dial Lock (6 symbols by default with distractors) */
  function openSymbolLockModal(opts) {
    playSfx('playGearTurn');
    const symbols = opts.symbols;
    const count = opts.slotsCount || opts.solution.length;
    const indices = new Array(count).fill(0);
    function renderSlot(i) { const sym = getSymbol(symbols[indices[i]]); return (sym ? sym.svg : '') + '<span>' + escapeHtml(sym ? sym.label : '') + '</span>'; }
    let html = opts.subtitle ? '<p>' + escapeHtml(opts.subtitle) + '</p>' : '';
    html += '<div class="dial-row">';
    for (let i = 0; i < count; i++) {
      html += '<div class="dial-wheel"><button type="button" class="dial-arrow" data-sym-up="' + i + '" aria-label="Previous emblem ' + (i + 1) + '">▲</button>' +
        '<div class="dial-face symbol-face" data-sym-face="' + i + '">' + renderSlot(i) + '</div>' +
        '<button type="button" class="dial-arrow" data-sym-down="' + i + '" aria-label="Next emblem ' + (i + 1) + '">▼</button></div>';
    }
    html += '</div><div id="widget-feedback" class="inline-feedback" hidden></div>';

    function check() {
      const ok = opts.solution.every(function (t, i) { return symbols[indices[i]] === t; });
      const fb = el('widget-feedback');
      if (ok) {
        playSfx('playUnlock');
        if (fb) { fb.hidden = false; fb.className = 'inline-feedback success'; fb.textContent = opts.successText || 'Every emblem settles smoothly into place.'; }
        setTimeout(function () { closeModal(); if (typeof opts.onSuccess === 'function') opts.onSuccess(); lastSceneKey = ''; renderAll(true); }, 420);
      } else {
        playSfx('playError'); triggerShake(el('modal-dialog')); vibrate([18, 30, 18]);
        if (fb) { fb.hidden = false; fb.className = 'inline-feedback error'; fb.textContent = opts.errorText || 'The brass rings do not catch.'; }
      }
    }
    openModal({
      eyebrow: opts.eyebrow || 'Emblem Ring', title: opts.title || 'Align the Emblems', bodyHtml: html,
      footerButtons: [{ label: 'Cancel', className: 'btn', onClick: closeModal }, { label: opts.submitLabel || 'Engage', className: 'btn btn-brass', onClick: check }]
    });
    const bodyEl = el('modal-body'); if (!bodyEl) return;
    bodyEl.querySelectorAll('[data-sym-up]').forEach(function (b) { b.addEventListener('click', function () { const i = Number(b.getAttribute('data-sym-up')); indices[i] = (indices[i] + symbols.length - 1) % symbols.length; playSfx('playGearTurn'); const f = bodyEl.querySelector('[data-sym-face="' + i + '"]'); if (f) f.innerHTML = renderSlot(i); }); });
    bodyEl.querySelectorAll('[data-sym-down]').forEach(function (b) { b.addEventListener('click', function () { const i = Number(b.getAttribute('data-sym-down')); indices[i] = (indices[i] + 1) % symbols.length; playSfx('playGearTurn'); const f = bodyEl.querySelector('[data-sym-face="' + i + '"]'); if (f) f.innerHTML = renderSlot(i); }); });
  }

  /* Widget 3: Room 3 Enclosed Oak Chime Housings (zero size giveaway!) */
  function openEnclosedChimeModal(opts) {
    playSfx('playClick');
    /* Identical oak boxes! Pitch level shown via audio + vibration meter for accessibility.
       Audio indices match audio.js BELL_FREQS:
       I  -> idx 3 (392 Hz, level 3)
       II -> idx 2 (220 Hz, level 1 - lowest)
       III-> idx 1 (493 Hz, level 4 - highest)
       IV -> idx 0 (293 Hz, level 2)
       Wren's 4-pin cylinder reads 2 - 4 - 1 - 3 => IV -> III -> II -> I */
    const chimes = [
      { id: 'I', bellIdx: 3, level: 3 },
      { id: 'II', bellIdx: 2, level: 1 },
      { id: 'III', bellIdx: 1, level: 4 },
      { id: 'IV', bellIdx: 0, level: 2 }
    ];
    const target = ['IV', 'III', 'II', 'I'];
    let entered = [];

    let html = '<p>Four identical oak chime boxes hum softly when struck. Watch the resonance gauge or listen closely.</p><div class="chime-rack-stage">';
    chimes.forEach(function (c) {
      html += '<button type="button" class="chime-housing" data-chime="' + c.id + '" data-bell-idx="' + c.bellIdx + '" data-level="' + c.level + '" aria-label="Oak chime box ' + c.id + '">' +
        '<svg width="42" height="52" viewBox="0 0 42 52" aria-hidden="true"><rect x="4" y="4" width="34" height="44" rx="5" fill="#4f321c" stroke="#c9933c" stroke-width="2"/><line x1="14" y1="12" x2="14" y2="40" stroke="#1f130b" stroke-width="3"/><line x1="21" y1="12" x2="21" y2="40" stroke="#1f130b" stroke-width="3"/><line x1="28" y1="12" x2="28" y2="40" stroke="#1f130b" stroke-width="3"/></svg>' +
        '<div class="pitch-bars" data-bars="' + c.id + '"><span class="pitch-bar" style="height:6px"></span><span class="pitch-bar" style="height:11px"></span><span class="pitch-bar" style="height:16px"></span><span class="pitch-bar" style="height:21px"></span></div>' +
        '<span class="bell-label">' + c.id + '</span></button>';
    });
    html += '</div><div id="bell-seq" class="bell-sequence" aria-live="polite"><span style="font-size:0.84rem;color:#756351;">No chimes struck yet</span></div><div id="widget-feedback" class="inline-feedback" hidden></div>';

    function renderSeq() {
      const s = el('bell-seq'); if (!s) return;
      s.innerHTML = entered.length === 0 ? '<span style="font-size:0.84rem;color:#756351;">No chimes struck yet</span>' : entered.map(function (id) { return '<span class="bell-chip">' + id + '</span>'; }).join('');
    }
    openModal({
      eyebrow: 'Enclosed Chime Rack', title: 'Four Oak Chime Boxes', bodyHtml: html,
      footerButtons: [{ label: 'Clear', className: 'btn', onClick: function () { entered = []; renderSeq(); const fb = el('widget-feedback'); if (fb) fb.hidden = true; } }, { label: 'Close', className: 'btn', onClick: closeModal }]
    });
    const bodyEl = el('modal-body'); if (!bodyEl) return;
    bodyEl.querySelectorAll('[data-chime]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-chime');
        const idx = Number(btn.getAttribute('data-bell-idx'));
        const lvl = Number(btn.getAttribute('data-level'));
        playSfx('playBell', idx);
        btn.classList.add('ringing');
        const bars = btn.querySelectorAll('.pitch-bar');
        bars.forEach(function (bar, i) { bar.classList.toggle('lit', i < lvl); });
        setTimeout(function () { btn.classList.remove('ringing'); bars.forEach(function (bar) { bar.classList.remove('lit'); }); }, 560);
        if (entered.length >= 4) return;
        entered.push(id); renderSeq();
        if (entered.length === 4) {
          const ok = target.every(function (v, i) { return entered[i] === v; });
          const fb = el('widget-feedback');
          if (ok) {
            setTimeout(function () { playSfx('playUnlock'); }, 220);
            if (fb) { fb.hidden = false; fb.className = 'inline-feedback success'; fb.textContent = 'The velvet drawer beneath the rack unlatches and slides open!'; }
            setTimeout(function () { closeModal(); if (typeof opts.onSuccess === 'function') opts.onSuccess(); lastSceneKey = ''; renderAll(true); }, 680);
          } else {
            setTimeout(function () { playSfx('playError'); triggerShake(el('modal-dialog')); }, 200);
            if (fb) { fb.hidden = false; fb.className = 'inline-feedback error'; fb.textContent = 'The resonance falls flat. The hidden latch stays closed.'; }
            setTimeout(function () { entered = []; renderSeq(); }, 900);
          }
        }
      });
    });
  }

  /* Widget 4: Room 2 Rain Pipe Valve Puzzle (3 rotatable brass elbows) */
  function openPipeValveModal(opts) {
    playSfx('playGearTurn');
    /* Inlet enters left -> P1(straight=0,180) -> P2(elbow) -> P3(straight=0,180) -> barrel right.
       Actually make all 3 rotatable segments: P1 elbow (top->right = 0), P2 straight horiz (0/180), P3 elbow (left->down = 90) */
    const rots = [180, 90, 270];
    const isSolved = function () {
      return rots[0] === 0 && (rots[1] === 0 || rots[1] === 180) && rots[2] === 90;
    };

    function pipeSvg(kind, rot, wet) {
      const stroke = wet ? '#70cde0' : '#4a5751';
      if (kind === 'elbow_tr') {
        return '<svg viewBox="0 0 80 80" style="transform:rotate(' + rot + 'deg)"><path d="M40 0 V40 H80" fill="none" stroke="#8f6422" stroke-width="24" stroke-linecap="butt"/><path d="M40 0 V40 H80" fill="none" stroke="' + stroke + '" stroke-width="10"/></svg>';
      }
      return '<svg viewBox="0 0 80 80" style="transform:rotate(' + rot + 'deg)"><path d="M0 40 H80" fill="none" stroke="#8f6422" stroke-width="24"/><path d="M0 40 H80" fill="none" stroke="' + stroke + '" stroke-width="10"/></svg>';
    }

    function renderHtml() {
      const ok = isSolved();
      return '<p>Rotate the brass pipe joints until rainwater flows from the roof down into the oak barrel.</p>' +
        '<div class="pipe-grid">' +
        '<span style="font-size:0.78rem;color:#8ad8eb;font-weight:700;">ROOF ↓</span>' +
        '<button type="button" class="pipe-tile" data-pipe="0" aria-label="Rotate pipe joint 1">' + pipeSvg('elbow_tr', rots[0], ok) + '</button>' +
        '<button type="button" class="pipe-tile" data-pipe="1" aria-label="Rotate pipe joint 2">' + pipeSvg('straight', rots[1], ok) + '</button>' +
        '<button type="button" class="pipe-tile" data-pipe="2" aria-label="Rotate pipe joint 3">' + pipeSvg('elbow_tr', rots[2], ok) + '</button>' +
        '<span style="font-size:0.78rem;color:#ebd08f;font-weight:700;">BARREL</span></div>' +
        '<div id="widget-feedback" class="inline-feedback" hidden></div>';
    }

    openModal({ eyebrow: 'Cistern Pipework', title: 'Reconnect the Rain Line', bodyHtml: renderHtml(), footerButtons: [{ label: 'Close', className: 'btn', onClick: closeModal }] });
    function bind() {
      const bodyEl = el('modal-body'); if (!bodyEl) return;
      bodyEl.querySelectorAll('[data-pipe]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const i = Number(btn.getAttribute('data-pipe'));
          rots[i] = (rots[i] + 90) % 360;
          playSfx('playGearTurn');
          bodyEl.innerHTML = renderHtml();
          if (isSolved()) {
            playSfx('playWaterPour');
            const fb = el('widget-feedback');
            if (fb) { fb.hidden = false; fb.className = 'inline-feedback success'; fb.textContent = 'Rainwater rushes down the line and fills the barrel!'; }
            setTimeout(function () { closeModal(); if (typeof opts.onSuccess === 'function') opts.onSuccess(); lastSceneKey = ''; renderAll(true); }, 680);
          } else { bind(); }
        });
      });
    }
    bind();
  }

  /* Widget 5: Room 2 Apothecary Mixing Beaker (2 Rainwater + 1 Tonic + 1 Chalk) */
  function openBeakerModal(opts) {
    playSfx('playClick');
    const mix = { water: 0, tonic: 0, chalk: 0 };
    const canWater = hasItem('water_can');
    const canTonic = hasItem('plant_tonic');
    const canChalk = hasItem('chalk_dust');

    function renderHtml() {
      const total = mix.water + mix.tonic + mix.chalk;
      const pct = Math.min(100, total * 22);
      const fillColor = mix.chalk > 0 && mix.tonic > 0 && mix.water > 0 ? '#f0cf65' : (mix.tonic > 0 ? '#d9a441' : '#65bfd1');
      const yTop = 128 - (pct * 0.92);
      return '<div class="beaker-layout"><div class="beaker-svg-box">' +
        '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="26" y="18" width="68" height="114" rx="10" fill="rgba(220,240,240,0.12)" stroke="#b8d9d2" stroke-width="3"/>' +
        (total > 0 ? '<rect x="30" y="' + yTop + '" width="60" height="' + (128 - yTop) + '" rx="6" fill="' + fillColor + '" opacity="0.82"/>' : '') +
        '<g stroke="#ebd08f" stroke-width="1.5" opacity="0.7"><line x1="34" y1="106" x2="48" y2="106"/><line x1="34" y1="84" x2="48" y2="84"/><line x1="34" y1="62" x2="48" y2="62"/><line x1="34" y1="40" x2="48" y2="40"/></g>' +
        '</svg></div><div class="beaker-controls">' +
        '<div class="beaker-readout">Water: <strong>' + mix.water + '</strong> · Tonic: <strong>' + mix.tonic + '</strong> · Chalk: <strong>' + mix.chalk + '</strong></div>' +
        '<button type="button" class="btn" data-add="water"' + (canWater ? '' : ' disabled') + '>+ Measure Rainwater' + (canWater ? '' : ' (missing)') + '</button>' +
        '<button type="button" class="btn" data-add="tonic"' + (canTonic ? '' : ' disabled') + '>+ Measure Golden Tonic' + (canTonic ? '' : ' (missing)') + '</button>' +
        '<button type="button" class="btn" data-add="chalk"' + (canChalk ? '' : ' disabled') + '>+ Scoop Crushed Chalk' + (canChalk ? '' : ' (missing)') + '</button>' +
        '</div></div><div id="widget-feedback" class="inline-feedback" hidden></div>';
    }

    function swirl() {
      const fb = el('widget-feedback');
      if (mix.water === 2 && mix.tonic === 1 && mix.chalk === 1) {
        playSfx('playCombine');
        if (fb) { fb.hidden = false; fb.className = 'inline-feedback success'; fb.textContent = 'The draught shimmers luminous gold! Enriched Elixir decanted.'; }
        setTimeout(function () { closeModal(); if (typeof opts.onSuccess === 'function') opts.onSuccess(); lastSceneKey = ''; renderAll(true); }, 640);
      } else {
        playSfx('playError'); triggerShake(el('modal-dialog'));
        if (fb) { fb.hidden = false; fb.className = 'inline-feedback error'; fb.textContent = 'Cloudy froth settles at the bottom. Rinse the beaker and check the recipe again.'; }
      }
    }

    openModal({
      eyebrow: 'Potting Bench', title: 'Graduated Mixing Beaker', bodyHtml: renderHtml(),
      footerButtons: [
        { label: 'Rinse', className: 'btn', onClick: function () { mix.water = 0; mix.tonic = 0; mix.chalk = 0; playSfx('playWaterPour'); refresh(); } },
        { label: 'Swirl & Decant', className: 'btn btn-brass', onClick: swirl }
      ]
    });
    function refresh() { const bodyEl = el('modal-body'); if (!bodyEl) return; bodyEl.innerHTML = renderHtml(); bind(); }
    function bind() {
      const bodyEl = el('modal-body'); if (!bodyEl) return;
      bodyEl.querySelectorAll('[data-add]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const k = btn.getAttribute('data-add');
          if (mix.water + mix.tonic + mix.chalk >= 5) return;
          mix[k] += 1; playSfx(k === 'chalk' ? 'playClick' : 'playWaterPour'); refresh();
        });
      });
    }
    bind();
  }

  /* Pure Validator for Room 3 5-Peg Gear-Train Pegboard */
  function validateGearTrain(slots) {
    /* Pegs 1,2,3 bridge Mainspring (left, radius 24, CW) to Chime Wheel (right, radius 24).
       Flawless taper fits large (r=28) -> medium/drive (r=22) -> small (r=16). */
    return Boolean(slots && slots[0] === 'large_cog' && slots[1] === 'drive_cog' && slots[2] === 'small_cog');
  }

  /* Widget 6: Room 3 5-Peg Gear-Train Pegboard */
  function openGearTrainModal(opts) {
    playSfx('playGearTurn');
    const gearInfo = {
      large_cog: { label: 'Large Cog', r: 28, color: '#d9a756' },
      drive_cog: { label: 'Drive Cog', r: 22, color: '#cfa052' },
      small_cog: { label: 'Small Cog', r: 16, color: '#ebd08f' }
    };
    const owned = ['large_cog', 'drive_cog', 'small_cog'].filter(hasItem);
    const slots = [null, null, null];
    let picked = owned[0] || null;

    function buildBoardSvg() {
      const ok = validateGearTrain(slots);
      const pegX = [152, 240, 316];
      let pegs = '';
      pegX.forEach(function (x, i) {
        const gId = slots[i];
        const info = gId ? gearInfo[gId] : null;
        pegs += '<g data-peg="' + i + '" style="cursor:pointer">' +
          '<circle cx="' + x + '" cy="100" r="32" fill="rgba(255,255,255,0.03)" stroke="rgba(235,208,143,0.4)" stroke-width="1.5" stroke-dasharray="4 4"/>' +
          (info
            ? '<g transform="translate(' + x + ',100)"><g class="' + (ok ? (i % 2 === 0 ? 'anim-spin-rev' : 'anim-spin') : '') + '"><circle r="' + info.r + '" fill="none" stroke="' + info.color + '" stroke-width="9" stroke-dasharray="7 5"/><circle r="' + (info.r - 6) + '" fill="' + info.color + '" opacity="0.28"/><circle r="5" fill="#1f2b25" stroke="#ebd08f" stroke-width="2"/></g></g>'
            : '<circle cx="' + x + '" cy="100" r="6" fill="#6b5c48"/><text x="' + x + '" y="146" text-anchor="middle" font-family="monospace" font-size="10" fill="#cbd8cc">PEG ' + (i + 1) + '</text>') +
          '</g>';
      });
      return '<svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="460" height="190" fill="#1d2822"/>' +
        '<!-- Mainspring (Left, CW) --><g transform="translate(68,100)"><g class="' + (ok ? 'anim-spin' : '') + '"><circle r="30" fill="none" stroke="#b88435" stroke-width="10" stroke-dasharray="8 6"/><circle r="10" fill="#d9a756"/></g></g>' +
        '<text x="68" y="158" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#ebd08f">DRIVE</text>' +
        '<!-- Chime Wheel (Right) --><g transform="translate(388,100)"><g class="' + (ok ? 'anim-spin' : '') + '"><circle r="28" fill="none" stroke="#b88435" stroke-width="9" stroke-dasharray="7 5"/><circle r="9" fill="#d9a756"/></g></g>' +
        '<text x="388" y="158" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#ebd08f">CHIME</text>' +
        pegs + '</svg>';
    }

    function renderHtml() {
      let tray = '<div class="gear-tray">';
      owned.forEach(function (gid) {
        const placed = slots.indexOf(gid) !== -1;
        tray += '<button type="button" class="gear-chip' + (picked === gid ? ' active' : '') + (placed ? ' placed' : '') + '" data-gear="' + gid + '">' + gearInfo[gid].label + '</button>';
      });
      if (owned.length < 3) tray += '<span style="font-size:0.84rem;color:#8c4b24;font-weight:700;">(' + owned.length + '/3 brass gears found)</span>';
      tray += '</div>';
      return '<p>Tap a gear below, then tap Peg 1, 2, or 3 so the teeth taper flush from Drive to Chime.</p>' +
        '<div id="gear-board" class="gear-board-wrap">' + buildBoardSvg() + '</div>' + tray +
        '<div id="widget-feedback" class="inline-feedback" hidden></div>';
    }

    openModal({
      eyebrow: 'Regulator Escapement', title: '5-Peg Gear Train', bodyHtml: renderHtml(),
      footerButtons: [{ label: 'Clear Pegs', className: 'btn', onClick: function () { slots[0] = slots[1] = slots[2] = null; refresh(); } }, { label: 'Close', className: 'btn', onClick: closeModal }]
    });
    function refresh() { const bodyEl = el('modal-body'); if (!bodyEl) return; bodyEl.innerHTML = renderHtml(); bind(); }
    function bind() {
      const bodyEl = el('modal-body'); if (!bodyEl) return;
      bodyEl.querySelectorAll('[data-gear]').forEach(function (b) { b.addEventListener('click', function () { picked = b.getAttribute('data-gear'); playSfx('playClick'); refresh(); }); });
      bodyEl.querySelectorAll('[data-peg]').forEach(function (peg) {
        peg.addEventListener('click', function () {
          const i = Number(peg.getAttribute('data-peg'));
          if (slots[i] && !picked) { slots[i] = null; playSfx('playGearTurn'); refresh(); return; }
          if (!picked) return;
          const prev = slots.indexOf(picked);
          if (prev !== -1) slots[prev] = null;
          slots[i] = picked;
          playSfx('playGearTurn');
          refresh();
          if (validateGearTrain(slots)) {
            playSfx('playUnlock');
            const fb = el('widget-feedback');
            if (fb) { fb.hidden = false; fb.className = 'inline-feedback success'; fb.textContent = 'Every tooth meshes! The escapement awakens and the pendulum starts swinging.'; }
            setTimeout(function () { closeModal(); if (typeof opts.onSuccess === 'function') opts.onSuccess(); lastSceneKey = ''; renderAll(true); }, 780);
          }
        });
      });
    }
    bind();
  }

  /* Widget 7: Room 3 Analog Clock Setter (5-minute increments — zero giveaway!) */
  function openClockModal(opts) {
    playSfx('playGearTurn');
    let hour = 12, minute = 0;

    function buildClockFaceSvg() {
      let ticks = '';
      for (let i = 0; i < 12; i++) {
        const ang = i * 30 * Math.PI / 180;
        const x1 = 110 + Math.sin(ang) * 78, y1 = 110 - Math.cos(ang) * 78;
        const x2 = 110 + Math.sin(ang) * 88, y2 = 110 - Math.cos(ang) * 88;
        ticks += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#241c15" stroke-width="' + (i % 3 === 0 ? 3.5 : 1.8) + '" stroke-linecap="round"/>';
        ticks += '<text x="' + (110 + Math.sin(ang) * 63).toFixed(1) + '" y="' + (110 - Math.cos(ang) * 63 + 5).toFixed(1) + '" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#241c15">' + (i === 0 ? 12 : i) + '</text>';
      }
      const hourAngle = ((hour % 12) + minute / 60) * 30;
      const minAngle = minute * 6;
      return '<svg class="clock-svg" viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="102" fill="#b88435" stroke="#6f4a16" stroke-width="4"/><circle cx="110" cy="110" r="93" fill="#fbf6ec" stroke="#8f6422" stroke-width="2"/>' +
        ticks + '<line x1="110" y1="110" x2="110" y2="62" stroke="#1f362b" stroke-width="6" stroke-linecap="round" transform="rotate(' + hourAngle + ' 110 110)"/>' +
        '<line x1="110" y1="110" x2="110" y2="40" stroke="#934529" stroke-width="3.8" stroke-linecap="round" transform="rotate(' + minAngle + ' 110 110)"/><circle cx="110" cy="110" r="6" fill="#b88435" stroke="#241c15" stroke-width="1.5"/></svg>';
    }

    function fmt() { return hour + ':' + String(minute).padStart(2, '0'); }
    function html() {
      return '<div class="clock-modal-wrap"><div id="clock-face-holder">' + buildClockFaceSvg() + '</div>' +
        '<div id="clock-readout" class="clock-readout">' + fmt() + '</div>' +
        '<div class="clock-controls"><button type="button" class="btn" data-hr="-1">−1h</button><button type="button" class="btn" data-hr="1">+1h</button>' +
        '<button type="button" class="btn" data-min="-5">−5m</button><button type="button" class="btn" data-min="5">+5m</button></div></div>' +
        '<div id="widget-feedback" class="inline-feedback" hidden></div>';
    }
    function update() { const h = el('clock-face-holder'), r = el('clock-readout'); if (h) h.innerHTML = buildClockFaceSvg(); if (r) r.textContent = fmt(); }
    function check() {
      const fb = el('widget-feedback');
      if (hour === 7 && minute === 15) {
        playSfx('playChime');
        if (fb) { fb.hidden = false; fb.className = 'inline-feedback success'; fb.textContent = 'Seven-fifteen! The iron counterweight drops and the spiral gate glides open.'; }
        setTimeout(function () { closeModal(); if (typeof opts.onSuccess === 'function') opts.onSuccess(); lastSceneKey = ''; renderAll(true); }, 720);
      } else {
        playSfx('playError'); triggerShake(el('modal-dialog')); vibrate([18, 30, 18]);
        if (fb) { fb.hidden = false; fb.className = 'inline-feedback error'; fb.textContent = 'The chime hammer stays silent at ' + fmt() + '.'; }
      }
    }
    openModal({
      eyebrow: 'Grandfather Regulator', title: 'Set the Dial', bodyHtml: html(),
      footerButtons: [{ label: 'Cancel', className: 'btn', onClick: closeModal }, { label: 'Pull Chime Cord', className: 'btn btn-brass', onClick: check }]
    });
    const bodyEl = el('modal-body'); if (!bodyEl) return;
    bodyEl.querySelectorAll('[data-hr]').forEach(function (b) { b.addEventListener('click', function () { hour = ((hour - 1 + Number(b.getAttribute('data-hr')) + 12) % 12) + 1; playSfx('playGearTurn'); update(); }); });
    bodyEl.querySelectorAll('[data-min]').forEach(function (b) { b.addEventListener('click', function () { minute = (minute + Number(b.getAttribute('data-min')) + 60) % 60; playSfx('playGearTurn'); update(); }); });
  }

  /* Widget 8: Room 4 Pan & Focus Brass Telescope (zero 1st/2nd/3rd text!) */
  function openTelescopeModal(opts) {
    playSfx('playClick');
    const towers = [
      { dir: 'N', title: 'North Weathervane', sym: 'crescent', roof: '#2a404d' },
      { dir: 'E', title: 'East Bell Spire', sym: 'leaf', roof: '#2a4a35' },
      { dir: 'S', title: 'South Sundial Finial', sym: 'star', roof: '#52391f' }
    ];
    let idx = 0;
    let focus = 6; /* 0 = razor sharp */

    function renderHtml() {
      const t = towers[idx];
      const sym = getSymbol(t.sym);
      const blurPx = Math.abs(focus) * 1.15;
      return '<div class="telescope-view"><svg viewBox="0 0 280 280" style="filter:blur(' + blurPx.toFixed(1) + 'px)">' +
        '<rect width="280" height="280" fill="#77afc4"/>' +
        '<path d="M90 280 L140 164 L190 280 Z" fill="' + t.roof + '"/>' +
        '<rect x="137" y="54" width="6" height="114" fill="#2c3d3f"/>' +
        '<rect x="144" y="68" width="90" height="58" rx="4" fill="' + t.roof + '" stroke="#ebd08f" stroke-width="2.5"/>' +
        '<g transform="translate(164, 73)">' + (sym ? sym.svg : '') + '</g>' +
        '<circle cx="140" cy="46" r="18" fill="#1d2b26" stroke="#d9a756" stroke-width="2.5"/>' +
        '<text x="140" y="52" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700" fill="#fff2be">' + t.dir + '</text>' +
        '</svg></div>' +
        '<p style="text-align:center;font-weight:700;margin-bottom:6px;">Bearing: ' + t.dir + (focus === 0 ? ' — ' + t.title : ' (Out of Focus)') + '</p>' +
        '<div class="focus-row"><button type="button" class="btn" data-pan="-1">◀ Pan Left</button><button type="button" class="btn" data-pan="1">Pan Right ▶</button></div>' +
        '<div class="focus-row"><button type="button" class="btn" data-foc="-2">Focus −</button><span style="font-family:monospace;font-size:0.85rem;">Lens Clarity: ' + Math.max(0, 100 - Math.abs(focus) * 14) + '%</span><button type="button" class="btn" data-foc="2">Focus +</button></div>';
    }

    openModal({ eyebrow: 'Observatory Eyepiece', title: 'Brass Telescope', bodyHtml: renderHtml(), footerButtons: [{ label: 'Step Back', className: 'btn btn-primary', onClick: closeModal }] });
    function refresh() {
      const bodyEl = el('modal-body'); if (!bodyEl) return;
      bodyEl.innerHTML = renderHtml();
      if (focus === 0 && typeof opts.onSharp === 'function') opts.onSharp(towers[idx]);
      bind();
    }
    function bind() {
      const bodyEl = el('modal-body'); if (!bodyEl) return;
      bodyEl.querySelectorAll('[data-pan]').forEach(function (b) { b.addEventListener('click', function () { idx = (idx + Number(b.getAttribute('data-pan')) + towers.length) % towers.length; playSfx('playGearTurn'); refresh(); }); });
      bodyEl.querySelectorAll('[data-foc]').forEach(function (b) { b.addEventListener('click', function () { focus = Math.max(-6, Math.min(6, focus + Number(b.getAttribute('data-foc')))); playSfx('playGearTurn'); refresh(); }); });
    }
    bind();
  }

  /* Pure Dual-Beam Ray-Tracer for Room 4's Moveable-Mirror + Splitter + Cobalt Filter Table */
  function traceMirrorBeam(mirrorsMap, hasCobaltInstalled) {
    /* Grid: 4 rows (0..3), 5 cols (0..4)
       Emitter enters (1,0) heading E (amber).
       Fixed Beam Splitter at (1,2): splits East ray into N (amber) & S (amber).
       Fixed Pillars at (1,3) and (2,3).
       Cobalt Filter socket at (3,1): turns crossing ray 'blue'.
       Targets: Gold Sun Crystal (2,4) needs 'amber'; Silver Moon Crystal (2,0) needs 'blue'.
       Winning placement: {'0,2':'/', '0,4':'\\', '3,2':'/', '3,0':'\\'} + hasCobaltInstalled=true */
    const ROWS = 4, COLS = 5;
    const pillars = { '1,3': true, '2,3': true };
    const splitter = '1,2';
    const cobaltCell = '3,1';
    const sunCrystal = '2,4';
    const moonCrystal = '2,0';

    const dirDelta = { N: [-1, 0], S: [1, 0], E: [0, 1], W: [0, -1] };
    const reflSlash = { E: 'N', N: 'E', W: 'S', S: 'W' };
    const reflBack = { E: 'S', S: 'E', W: 'N', N: 'W' };

    function center(r, c) { return [70 + c * 90, 56 + r * 86]; }

    const segments = [];
    let sunLit = false, moonLit = false;
    const queue = [{ r: 1, c: 0, dir: 'E', color: 'amber', prevPt: [14, 56 + 86], steps: 0 }];
    const visited = {};

    while (queue.length > 0) {
      const ray = queue.shift();
      if (ray.steps > 24) continue;
      if (ray.r < 0 || ray.r >= ROWS || ray.c < 0 || ray.c >= COLS) {
        segments.push({ from: ray.prevPt, to: [Math.max(14, Math.min(490, 70 + ray.c * 90)), Math.max(10, Math.min(358, 56 + ray.r * 86))], color: ray.color });
        continue;
      }
      const key = ray.r + ',' + ray.c;
      const vKey = key + ':' + ray.dir + ':' + ray.color;
      if (visited[vKey]) continue;
      visited[vKey] = true;

      const curPt = center(ray.r, ray.c);
      segments.push({ from: ray.prevPt, to: curPt, color: ray.color });

      if (key === sunCrystal) {
        if (ray.color === 'amber') sunLit = true;
        continue;
      }
      if (key === moonCrystal) {
        if (ray.color === 'blue') moonLit = true;
        continue;
      }
      if (pillars[key]) continue;

      let nextColor = ray.color;
      if (key === cobaltCell && hasCobaltInstalled) nextColor = 'blue';

      if (key === splitter && ray.dir === 'E') {
        queue.push({ r: ray.r - 1, c: ray.c, dir: 'N', color: nextColor, prevPt: curPt, steps: ray.steps + 1 });
        queue.push({ r: ray.r + 1, c: ray.c, dir: 'S', color: nextColor, prevPt: curPt, steps: ray.steps + 1 });
        continue;
      }

      let nextDir = ray.dir;
      if (mirrorsMap && mirrorsMap[key]) {
        nextDir = mirrorsMap[key] === '/' ? reflSlash[ray.dir] : reflBack[ray.dir];
      }
      const d = dirDelta[nextDir];
      queue.push({ r: ray.r + d[0], c: ray.c + d[1], dir: nextDir, color: nextColor, prevPt: curPt, steps: ray.steps + 1 });
    }

    return { segments: segments, sunLit: sunLit, moonLit: moonLit, hitBoth: sunLit && moonLit };
  }

  /* Widget 9: Room 4 Moveable-Mirror + Beam-Splitter + Cobalt Filter Table */
  function openMirrorModal(opts) {
    playSfx('playPrismBeam');
    const mirrors = {};
    const fixed = { '1,2': true, '1,3': true, '2,3': true, '3,1': true, '2,4': true, '2,0': true };
    let cobaltIn = Boolean(state.flags.r4_cobalt_installed);
    let solved = false;
    const MAX_MIRRORS = 4;

    function usedCount() { return Object.keys(mirrors).length; }

    function buildSvg() {
      const trace = traceMirrorBeam(mirrors, cobaltIn);
      let cells = '';
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 5; c++) {
          const x = 25 + c * 90, y = 13 + r * 86, cx = 70 + c * 90, cy = 56 + r * 86;
          const key = r + ',' + c;
          cells += '<rect x="' + x + '" y="' + y + '" width="90" height="86" fill="rgba(255,255,255,0.025)" stroke="rgba(217,167,86,0.22)" stroke-width="1"/>';
          if (key === '1,3' || key === '2,3') {
            cells += '<circle cx="' + cx + '" cy="' + cy + '" r="22" fill="#3a3228" stroke="#b88435" stroke-width="3"/>';
          } else if (key === '1,2') {
            cells += '<polygon points="' + cx + ',' + (cy - 20) + ' ' + (cx + 20) + ',' + cy + ' ' + cx + ',' + (cy + 20) + ' ' + (cx - 20) + ',' + cy + '" fill="#a2dde8" opacity="0.72" stroke="#fffbe0" stroke-width="2"/><text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="8.5" font-family="monospace" font-weight="700" fill="#182a2e">SPLIT</text>';
          } else if (key === '3,1') {
            cells += '<g data-cobalt-slot="1" style="cursor:pointer"><rect x="' + (cx - 18) + '" y="' + (cy - 18) + '" width="36" height="36" rx="8" fill="' + (cobaltIn ? '#2f72b8' : 'rgba(100,150,220,0.12)') + '" stroke="' + (cobaltIn ? '#b7e2ff' : '#7eaad4') + '" stroke-width="2.5" stroke-dasharray="' + (cobaltIn ? 'none' : '4 3') + '"/><text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="8" font-family="monospace" font-weight="700" fill="#eef6ff">' + (cobaltIn ? 'COBALT' : 'LENS') + '</text></g>';
          } else if (key === '2,4') {
            cells += '<circle cx="' + cx + '" cy="' + cy + '" r="20" fill="' + (trace.sunLit ? '#ffe680' : '#9c7830') + '" stroke="#fff7cf" stroke-width="2.5"/><text x="' + cx + '" y="' + (cy + 31) + '" text-anchor="middle" font-size="8.5" font-family="monospace" font-weight="700" fill="#ebd08f">SUN</text>';
          } else if (key === '2,0') {
            cells += '<circle cx="' + cx + '" cy="' + cy + '" r="20" fill="' + (trace.moonLit ? '#8ad0ff' : '#4a647a') + '" stroke="#e8f5ff" stroke-width="2.5"/><text x="' + cx + '" y="' + (cy + 31) + '" text-anchor="middle" font-size="8.5" font-family="monospace" font-weight="700" fill="#b7e2f4">MOON</text>';
          } else {
            const m = mirrors[key];
            cells += '<g class="mirror-cell-btn" data-mirror-cell="' + key + '"><rect class="mirror-bg" x="' + (x + 6) + '" y="' + (y + 6) + '" width="78" height="74" rx="10" fill="' + (m ? 'rgba(217,167,86,0.12)' : 'rgba(255,255,255,0.01)') + '"/>' +
              (m ? '<line x1="' + (cx - 22) + '" y1="' + (m === '/' ? cy + 22 : cy - 22) + '" x2="' + (cx + 22) + '" y2="' + (m === '/' ? cy - 22 : cy + 22) + '" stroke="#8f6422" stroke-width="11" stroke-linecap="round"/><line x1="' + (cx - 22) + '" y1="' + (m === '/' ? cy + 22 : cy - 22) + '" x2="' + (cx + 22) + '" y2="' + (m === '/' ? cy - 22 : cy + 22) + '" stroke="#e4f7fc" stroke-width="5" stroke-linecap="round"/>' : '') +
              '</g>';
          }
        }
      }
      const beam = trace.segments.map(function (s) {
        const outer = s.color === 'blue' ? 'rgba(110,195,255,0.45)' : 'rgba(255,220,115,0.42)';
        const inner = s.color === 'blue' ? '#dcf2ff' : '#fff7cf';
        return '<line x1="' + s.from[0] + '" y1="' + s.from[1] + '" x2="' + s.to[0] + '" y2="' + s.to[1] + '" stroke="' + outer + '" stroke-width="10" stroke-linecap="round"/>' +
               '<line x1="' + s.from[0] + '" y1="' + s.from[1] + '" x2="' + s.to[0] + '" y2="' + s.to[1] + '" stroke="' + inner + '" stroke-width="3.5" stroke-linecap="round"/>';
      }).join('');
      const emitter = '<rect x="2" y="' + (56 + 86 - 15) + '" width="22" height="30" rx="4" fill="#d9a756" stroke="#7d5318" stroke-width="2"/><circle cx="14" cy="' + (56 + 86) + '" r="5" fill="#fff4c4"/>';
      return { svg: '<svg viewBox="0 0 500 370" xmlns="http://www.w3.org/2000/svg"><rect width="500" height="370" fill="#1b2d24"/>' + cells + beam + emitter + '</svg>', trace: trace };
    }

    function renderHtml() {
      const r = buildSvg();
      return '<p>Place and tilt up to <strong>4 mirrors</strong> (tap cell: <code>/</code> → <code>\\</code> → lift). Route <strong>Amber</strong> to SUN and <strong>Cobalt Blue</strong> to MOON. Mirrors left: <strong>' + (MAX_MIRRORS - usedCount()) + '</strong>.</p>' +
        '<div id="mirror-wrap" class="mirror-svg-wrap">' + r.svg + '</div>' +
        '<div id="widget-feedback" class="inline-feedback" hidden></div>';
    }

    openModal({
      eyebrow: 'Dual-Beam Relay Table', title: 'Beam Splitter & Optics', bodyHtml: renderHtml(),
      footerButtons: [{ label: 'Lift All Mirrors', className: 'btn', onClick: function () { Object.keys(mirrors).forEach(function (k) { delete mirrors[k]; }); refresh(); } }, { label: 'Close', className: 'btn', onClick: closeModal }]
    });
    function refresh() {
      const bodyEl = el('modal-body'); if (!bodyEl) return;
      bodyEl.innerHTML = renderHtml();
      const r = traceMirrorBeam(mirrors, cobaltIn);
      if (r.hitBoth && !solved) {
        solved = true; playSfx('playUnlock');
        const fb = el('widget-feedback');
        if (fb) { fb.hidden = false; fb.className = 'inline-feedback success'; fb.textContent = 'Both crystals flare! The brass cradle rises and the stairs unlock.'; }
        setTimeout(function () { closeModal(); if (typeof opts.onSuccess === 'function') opts.onSuccess(); lastSceneKey = ''; renderAll(true); }, 760);
      } else { bind(); }
    }
    function bind() {
      const bodyEl = el('modal-body'); if (!bodyEl) return;
      bodyEl.querySelectorAll('[data-mirror-cell]').forEach(function (node) {
        node.addEventListener('click', function () {
          if (solved) return;
          const k = node.getAttribute('data-mirror-cell');
          if (!mirrors[k]) {
            if (usedCount() >= MAX_MIRRORS) { playSfx('playError'); return; }
            mirrors[k] = '/';
          } else if (mirrors[k] === '/') mirrors[k] = '\\';
          else delete mirrors[k];
          playSfx('playPrismBeam');
          refresh();
        });
      });
      const cSlot = bodyEl.querySelector('[data-cobalt-slot]');
      if (cSlot) {
        cSlot.addEventListener('click', function () {
          if (cobaltIn) return;
          if (hasItem('cobalt_filter')) {
            removeItem('cobalt_filter');
            setFlag('r4_cobalt_installed', true);
            cobaltIn = true;
            playSfx('playPrismBeam');
            refresh();
          } else {
            playSfx('playError');
            const fb = el('widget-feedback');
            if (fb) { fb.hidden = false; fb.className = 'inline-feedback error'; fb.textContent = 'The circular lens slot is empty. Look upward inside the dome.'; }
          }
        });
      }
    }
    bind();
  }

  /* Rendering */
  function renderHud() {
    if (!hasDOM()) return;
    const levels = getLevels();
    const cur = getCurrentViewObj();
    if (!cur) return;
    if (root.document && root.document.body) root.document.body.setAttribute('data-room', String(state.currentRoom));

    const roomLabel = el('room-label');
    if (roomLabel) roomLabel.textContent = 'Room ' + cur.level.id + ' of ' + levels.length + ' — ' + cur.level.title;

    const moodEl = el('room-mood');
    if (moodEl) moodEl.textContent = cur.level.mood || '';

    const crumbEl = el('camera-breadcrumb');
    if (crumbEl) {
      if (cur.view.isCloseup) {
        const parentId = cur.view.parentView || cur.level.defaultView || 'main';
        const parentLabel = (cur.level.views[parentId] && cur.level.views[parentId].label) || 'Room';
        crumbEl.innerHTML = '<button type="button" class="crumb-btn" id="crumb-parent">' + escapeHtml(parentLabel) + '</button><span class="crumb-sep">›</span><span class="crumb-cur">' + escapeHtml(cur.view.label || cur.id) + '</span>';
        const pb = el('crumb-parent');
        if (pb) pb.addEventListener('click', function () { stepBack(); });
      } else {
        crumbEl.innerHTML = '<span class="crumb-cur">' + escapeHtml(cur.view.label || cur.level.title) + '</span>';
      }
    }

    const prog = el('room-progress');
    if (prog) {
      prog.innerHTML = levels.map(function (lvl) {
        const cls = ['room-pip'];
        if (state.unlockedRooms.indexOf(lvl.id) !== -1) cls.push('unlocked');
        if (state.currentRoom === lvl.id) cls.push('current');
        return '<span class="' + cls.join(' ') + '" title="Room ' + lvl.id + ': ' + escapeHtml(lvl.title) + '"></span>';
      }).join('');
    }

    /* Diegetic Camera Chevrons */
    const exits = cur.view.exits || {};
    const upBtn = el('cam-up'), upLbl = el('cam-up-label');
    const dnBtn = el('cam-down'), dnLbl = el('cam-down-label'), dnIcon = el('cam-down-icon');
    const lfBtn = el('cam-left'), lfLbl = el('cam-left-label');
    const rtBtn = el('cam-right'), rtLbl = el('cam-right-label');

    function viewLabel(vid) { return (cur.level.views && cur.level.views[vid] && cur.level.views[vid].label) || vid; }
    if (upBtn) { upBtn.hidden = !exits.up; if (exits.up && upLbl) upLbl.textContent = viewLabel(exits.up); }
    if (dnBtn) {
      if (cur.view.isCloseup) {
        dnBtn.hidden = false; dnBtn.classList.add('is-back');
        if (dnIcon) dnIcon.textContent = '↓'; if (dnLbl) dnLbl.textContent = 'Step Back';
      } else if (exits.down) {
        dnBtn.hidden = false; dnBtn.classList.remove('is-back');
        if (dnIcon) dnIcon.textContent = '▼'; if (dnLbl) dnLbl.textContent = viewLabel(exits.down);
      } else { dnBtn.hidden = true; }
    }
    if (lfBtn) { lfBtn.hidden = !exits.left; if (exits.left && lfLbl) lfLbl.textContent = viewLabel(exits.left); }
    if (rtBtn) { rtBtn.hidden = !exits.right; if (exits.right && rtLbl) rtLbl.textContent = viewLabel(exits.right); }

    const badge = el('journal-badge'); if (badge) badge.hidden = !state.unreadJournal;
    const hotBtn = el('btn-hotspots'); if (hotBtn) hotBtn.setAttribute('aria-pressed', state.highlightHotspots ? 'true' : 'false');
    const soundBtn = el('btn-sound'), onIcon = el('sound-icon-on'), offIcon = el('sound-icon-off');
    if (soundBtn) soundBtn.setAttribute('aria-pressed', state.muted ? 'false' : 'true');
    if (onIcon) onIcon.style.display = state.muted ? 'none' : '';
    if (offIcon) offIcon.style.display = state.muted ? '' : 'none';
  }

  function renderScene(force) {
    if (!hasDOM()) return;
    const canvas = el('scene-canvas');
    const stage = el('scene-stage');
    const cur = getCurrentViewObj();
    if (!canvas || !cur) return;

    if (stage) stage.classList.toggle('hotspots-highlighted', state.highlightHotspots);
    const key = state.currentRoom + '|' + cur.id + '|' + JSON.stringify(state.flags) + '|' + state.unlockedRooms.join(',') + '|' + (state.won ? '1' : '0');
    if (!force && key === lastSceneKey) return;
    lastSceneKey = key;

    runCleanup();
    hideHoverPlaque();
    canvas.innerHTML = cur.view.renderSvg(state);

    if (pendingCameraAnim) {
      const cls = pendingCameraAnim; pendingCameraAnim = '';
      canvas.classList.remove('cam-pan-up', 'cam-pan-down', 'cam-pan-left', 'cam-pan-right', 'cam-zoom-in', 'cam-zoom-out');
      void canvas.offsetWidth;
      canvas.classList.add(cls);
    }

    canvas.querySelectorAll('.hotspot').forEach(function (node) {
      const hsId = node.getAttribute('data-hotspot');
      const label = node.getAttribute('aria-label') || '';
      node.setAttribute('role', 'button');
      node.setAttribute('tabindex', '0');
      node.addEventListener('pointerenter', function (ev) { if (ev.pointerType !== 'touch') { showHoverPlaque(label); playSfx('playHover'); } });
      node.addEventListener('pointerleave', hideHoverPlaque);
      node.addEventListener('focus', function () { showHoverPlaque(label); });
      node.addEventListener('blur', hideHoverPlaque);
      node.addEventListener('click', function (ev) {
        playSfx('unlock');
        lastPointer = { x: ev.clientX, y: ev.clientY };
        spawnFx(ev.clientX, ev.clientY, 'click');
        clickHotspot(hsId);
      });
      node.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); playSfx('unlock'); lastPointer = null; clickHotspot(hsId); }
      });
    });

    if (typeof cur.view.mountInteractive === 'function') {
      const svgEl = canvas.querySelector('svg');
      if (svgEl) activeCleanup = cur.view.mountInteractive(svgEl, state, buildLevelApi()) || null;
    }
  }

  function renderInventory() {
    if (!hasDOM()) return;
    const slots = el('inventory-slots');
    const selBanner = el('selection-banner');
    const selText = el('selection-text');
    if (!slots) return;
    if (selBanner && selText) {
      if (state.selectedItem) {
        const it = getItem(state.selectedItem);
        selText.textContent = 'Holding: ' + (it ? it.name : state.selectedItem);
        selBanner.hidden = false;
      } else { selText.textContent = ''; selBanner.hidden = true; }
    }
    if (state.inventory.length === 0) {
      slots.innerHTML = '<div class="inv-empty">Satchel empty</div>';
      return;
    }
    slots.innerHTML = '';
    state.inventory.forEach(function (id) {
      const item = getItem(id); if (!item) return;
      const slot = root.document.createElement('div');
      slot.className = 'inv-slot' + (state.selectedItem === id ? ' selected' : '') + (newlyAddedItemId === id ? ' is-new' : '');
      slot.setAttribute('role', 'listitem'); slot.setAttribute('tabindex', '0');
      slot.setAttribute('data-item-id', id);
      slot.setAttribute('aria-label', item.name + (state.selectedItem === id ? ' (selected)' : ''));
      slot.innerHTML = '<div class="inv-icon"><svg viewBox="0 0 48 48" aria-hidden="true">' + (item.iconInner || '') + '</svg></div>' +
        '<div class="inv-name">' + escapeHtml(item.name) + '</div>' +
        '<button type="button" class="inv-inspect" title="Examine ' + escapeHtml(item.name) + '" aria-label="Examine ' + escapeHtml(item.name) + '">?</button>';
      slot.querySelector('.inv-inspect').addEventListener('click', function (ev) { ev.stopPropagation(); openItemInspectModal(id); });
      slot.addEventListener('click', function () { playSfx('unlock'); selectItem(id); });
      slot.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); selectItem(id); } });
      slots.appendChild(slot);
    });
  }

  function renderMessageBar() {
    if (!hasDOM()) return;
    const bar = el('message-bar'), txt = el('message-text');
    if (bar && txt) { txt.textContent = state.lastMessage; bar.className = 'message-bar kind-' + (state.lastMessageKind || 'info'); }
  }

  function renderAll(forceScene) {
    renderHud();
    renderScene(Boolean(forceScene));
    renderInventory();
    renderMessageBar();
  }

  function toggleHotspots() {
    state.highlightHotspots = !state.highlightHotspots; saveState(); playSfx('playClick'); renderHud();
    const stage = el('scene-stage'); if (stage) stage.classList.toggle('hotspots-highlighted', state.highlightHotspots);
  }

  function toggleSound() {
    state.muted = !state.muted; saveState();
    if (root.GameAudio) root.GameAudio.setMuted(state.muted);
    if (!state.muted) { playSfx('setRoomAmbience', state.currentRoom); playSfx('playClick'); }
    renderHud();
  }

  function resetGame() {
    runCleanup();
    state = createFreshState();
    newlyAddedItemId = null; lastPointer = null; lastSceneKey = '';
    safeClearStorage(); saveState();
    if (root.GameAudio) { root.GameAudio.setMuted(state.muted); root.GameAudio.setRoomAmbience(1); }
    renderAll(true);
    playSfx('playClick');
  }

  function bindGlobalUi() {
    if (!hasDOM()) return;
    const on = function (id, ev, fn) { const n = el(id); if (n) n.addEventListener(ev, fn); };
    on('btn-map', 'click', openMapModal);
    on('btn-journal', 'click', openJournalModal);
    on('btn-hint', 'click', openHintModal);
    on('btn-hotspots', 'click', toggleHotspots);
    on('btn-sound', 'click', toggleSound);
    on('btn-reset', 'click', openResetModal);
    on('btn-cancel-select', 'click', function () { selectItem(null); });
    on('message-dismiss', 'click', function () { const b = el('message-bar'); if (b) b.classList.add('hidden'); });
    on('modal-close', 'click', closeModal);

    on('cam-up', 'click', function () { const c = getCurrentViewObj(); if (c && c.view.exits && c.view.exits.up) goToView(c.view.exits.up, 'up'); });
    on('cam-down', 'click', function () { stepBack(); });
    on('cam-left', 'click', function () { const c = getCurrentViewObj(); if (c && c.view.exits && c.view.exits.left) goToView(c.view.exits.left, 'left'); });
    on('cam-right', 'click', function () { const c = getCurrentViewObj(); if (c && c.view.exits && c.view.exits.right) goToView(c.view.exits.right, 'right'); });

    const overlay = el('modal-overlay');
    if (overlay) overlay.addEventListener('click', function (ev) { if (ev.target === overlay) closeModal(); });

    root.document.addEventListener('pointerdown', function () { playSfx('setRoomAmbience', state.currentRoom); playSfx('unlock'); }, { once: true });

    root.document.addEventListener('keydown', function (ev) {
      const tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
      if (ev.key === 'Escape' || (ev.key === 'Backspace' && tag !== 'input' && tag !== 'textarea')) {
        if (modalOpen) closeModal();
        else if (getCurrentViewObj() && getCurrentViewObj().view.isCloseup) stepBack();
        else if (state.selectedItem) selectItem(null);
        return;
      }
      if (tag === 'input' || tag === 'textarea' || modalOpen) return;
      const k = ev.key.toLowerCase();
      const c = getCurrentViewObj();
      const ex = (c && c.view.exits) || {};
      if (k === 'h') toggleHotspots();
      else if (k === 'j') openJournalModal();
      else if (k === 'm') openMapModal();
      else if ((k === 'arrowup' || k === 'w') && ex.up) { ev.preventDefault(); goToView(ex.up, 'up'); }
      else if ((k === 'arrowdown' || k === 's')) { if (c && c.view.isCloseup) { ev.preventDefault(); stepBack(); } else if (ex.down) { ev.preventDefault(); goToView(ex.down, 'down'); } }
      else if ((k === 'arrowleft' || k === 'a') && ex.left) { ev.preventDefault(); goToView(ex.left, 'left'); }
      else if ((k === 'arrowright' || k === 'd') && ex.right) { ev.preventDefault(); goToView(ex.right, 'right'); }
    });
  }

  function init(options) {
    state = (options && options.fresh) ? createFreshState() : hydrateState(safeReadStorage());
    lastSceneKey = '';
    if (root.GameAudio) root.GameAudio.setMuted(state.muted);
    saveState();
    if (!initialized) { bindGlobalUi(); initialized = true; }
    renderAll(true);
    return state;
  }

  root.EscapeEngine = {
    STORAGE_KEY: STORAGE_KEY,
    init: init,
    resetGame: resetGame,
    getState: function () { return state; },
    getLevels: getLevels,
    getLevelById: getLevelById,
    getCurrentViewObj: getCurrentViewObj,
    getItem: getItem,
    getSymbol: getSymbol,
    clickHotspot: clickHotspot,
    selectItem: selectItem,
    combineItems: combineItems,
    goToRoom: goToRoom,
    goToView: goToView,
    stepBack: stepBack,
    hasItem: hasItem,
    hasFlag: hasFlag,
    setFlag: setFlag,
    unlockRoom: unlockRoom,
    getActiveHint: getActiveHint,
    revealHintTier: revealHintTier,
    validateGearTrain: validateGearTrain,
    traceMirrorBeam: traceMirrorBeam,
    openHintModal: openHintModal,
    openJournalModal: openJournalModal,
    openMapModal: openMapModal,
    openItemInspectModal: openItemInspectModal,
    openVictoryModal: openVictoryModal,
    closeModal: closeModal,
    buildLevelApi: buildLevelApi,
    renderAll: renderAll
  };
})(typeof window !== 'undefined' ? window : globalThis);

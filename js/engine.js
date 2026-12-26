/* Core engine for The Clockmaker's Conservatory */
(function (root) {
  'use strict';

  const STORAGE_KEY = 'clockmakers_conservatory_v1';

  root.GAME_LEVELS = root.GAME_LEVELS || [];
  root.GAME_ITEMS = root.GAME_ITEMS || {};
  root.GAME_RECIPES = root.GAME_RECIPES || [];
  root.GAME_HINTS = root.GAME_HINTS || [];

  const SYMBOL_DEFS = {
    crescent: {
      id: 'crescent',
      label: 'Crescent',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M30 8a16 16 0 1010 26.5A12.5 12.5 0 0130 8z" fill="#ebd08f" stroke="#8f6422" stroke-width="2" stroke-linejoin="round"/></svg>'
    },
    leaf: {
      id: 'leaf',
      label: 'Leaf',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 38C10 18 24 10 39 9c-1 15-9 29-29 29z" fill="#77b085" stroke="#2f5b3c" stroke-width="2" stroke-linejoin="round"/><path d="M11 37L31 17" stroke="#2f5b3c" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    star: {
      id: 'star',
      label: 'Star',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6l5.2 12 13 1.2-9.8 8.6 2.9 12.8L24 34l-11.3 6.6 2.9-12.8-9.8-8.6 13-1.2z" fill="#f2cf74" stroke="#8f6422" stroke-width="2" stroke-linejoin="round"/></svg>'
    },
    acorn: {
      id: 'acorn',
      label: 'Acorn',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 7v5" stroke="#5b3a1d" stroke-width="3" stroke-linecap="round"/><path d="M13 20c0-6 5-9 11-9s11 3 11 9H13z" fill="#8f5a2c" stroke="#4f2f15" stroke-width="2"/><path d="M15 20h18c0 10-3 18-9 21-6-3-9-11-9-21z" fill="#c98544" stroke="#4f2f15" stroke-width="2" stroke-linejoin="round"/></svg>'
    },
    sun: {
      id: 'sun',
      label: 'Sun',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="9" fill="#f0b953" stroke="#8f5916" stroke-width="2"/><g stroke="#f0b953" stroke-width="3" stroke-linecap="round"><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11.3 11.3l3.6 3.6M33.1 33.1l3.6 3.6M36.7 11.3l-3.6 3.6M14.9 33.1l-3.6 3.6"/></g></svg>'
    },
    snowflake: {
      id: 'snowflake',
      label: 'Snowflake',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#b7e2f4" stroke-width="2.6" stroke-linecap="round"><path d="M24 6v36M8.4 15l31.2 18M39.6 15L8.4 33"/><path d="M20 10l4 4 4-4M20 38l4-4 4 4M11 20l5-1-2-5M37 28l-5 1 2 5M34 14l-1 5 5 1M14 34l1-5-5-1"/></g></svg>'
    }
  };

  let memoryStorage = null;
  let state = null;
  let modalOpen = false;
  let modalDismissHandler = null;
  let initialized = false;
  let messageTimer = null;
  let newlyAddedItemId = null;
  let lastPointer = null;

  function createFreshState() {
    return {
      currentRoom: 1,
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
      lastMessage: "Welcome to Grandfather Aurelian's conservatory. Click or tap objects in the room to investigate.",
      lastMessageKind: 'info'
    };
  }

  function safeReadStorage() {
    try {
      if (root.localStorage && typeof root.localStorage.getItem === 'function') {
        const raw = root.localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
      }
    } catch (_err) {
      /* fallback to in-memory copy */
    }
    return memoryStorage ? JSON.parse(memoryStorage) : null;
  }

  function safeWriteStorage(nextState) {
    const serialized = JSON.stringify(nextState);
    memoryStorage = serialized;
    try {
      if (root.localStorage && typeof root.localStorage.setItem === 'function') {
        root.localStorage.setItem(STORAGE_KEY, serialized);
      }
    } catch (_err) {
      /* ignore quota or sandbox errors */
    }
  }

  function safeClearStorage() {
    memoryStorage = null;
    try {
      if (root.localStorage && typeof root.localStorage.removeItem === 'function') {
        root.localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_err) {
      /* ignore */
    }
  }

  function hydrateState(raw) {
    const base = createFreshState();
    if (!raw || typeof raw !== 'object') return base;
    return {
      currentRoom: typeof raw.currentRoom === 'number' ? raw.currentRoom : base.currentRoom,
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
    return root.GAME_LEVELS.slice().sort(function (a, b) {
      return a.id - b.id;
    });
  }

  function getLevelById(id) {
    return getLevels().find(function (lvl) {
      return lvl.id === id;
    }) || null;
  }

  function getItem(id) {
    return root.GAME_ITEMS[id] || null;
  }

  function getSymbol(id) {
    return SYMBOL_DEFS[id] || null;
  }

  function saveState() {
    safeWriteStorage(state);
  }

  function hasDOM() {
    return typeof root.document !== 'undefined' && Boolean(root.document.getElementById('scene-canvas'));
  }

  function el(id) {
    return hasDOM() ? root.document.getElementById(id) : null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = function (n) { return String(n).padStart(2, '0'); };
    if (hrs > 0) return hrs + ':' + pad(mins) + ':' + pad(secs);
    return pad(mins) + ':' + pad(secs);
  }

  function playSfx(method, arg) {
    if (root.GameAudio && typeof root.GameAudio[method] === 'function') {
      root.GameAudio[method](arg);
    }
  }

  function vibrate(pattern) {
    try {
      if (root.navigator && typeof root.navigator.vibrate === 'function') {
        root.navigator.vibrate(pattern);
      }
    } catch (_err) {
      /* ignore */
    }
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
    let x = rect.width * 0.5;
    let y = rect.height * 0.45;
    if (typeof clientX === 'number' && typeof clientY === 'number') {
      x = Math.max(12, Math.min(rect.width - 12, clientX - rect.left));
      y = Math.max(12, Math.min(rect.height - 12, clientY - rect.top));
    }

    const ripple = root.document.createElement('span');
    ripple.className = 'fx-ripple kind-' + (kind || 'click');
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    layer.appendChild(ripple);
    setTimeout(function () { if (ripple.parentNode) ripple.parentNode.removeChild(ripple); }, 560);

    if (kind === 'success') {
      for (let i = 0; i < 6; i++) {
        const sp = root.document.createElement('span');
        const ang = (i / 6) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 26 + Math.random() * 26;
        sp.className = 'fx-sparkle';
        sp.style.left = x + 'px';
        sp.style.top = y + 'px';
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
    if (!plaque) return;
    plaque.classList.remove('visible');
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
      if (kind === 'error') {
        triggerShake(bar);
        vibrate([18, 30, 18]);
      } else if (kind === 'success' && lastPointer) {
        spawnFx(lastPointer.x, lastPointer.y, 'success');
        vibrate(14);
      }
      if (messageTimer) clearTimeout(messageTimer);
      messageTimer = null;
    }
  }

  function hasItem(id) {
    return state.inventory.indexOf(id) !== -1;
  }

  function addItem(id, silent) {
    if (hasItem(id)) return false;
    state.inventory.push(id);
    newlyAddedItemId = id;
    if (!silent) playSfx('playPickup');
    saveState();
    renderInventory();
    setTimeout(function () {
      if (newlyAddedItemId === id) newlyAddedItemId = null;
    }, 600);
    return true;
  }

  function removeItem(id) {
    const idx = state.inventory.indexOf(id);
    if (idx === -1) return false;
    state.inventory.splice(idx, 1);
    if (state.consumedItems.indexOf(id) === -1) {
      state.consumedItems.push(id);
    }
    if (state.selectedItem === id) {
      state.selectedItem = null;
    }
    saveState();
    renderInventory();
    return true;
  }

  function setFlag(key, value) {
    state.flags[key] = value === undefined ? true : value;
    saveState();
  }

  function hasFlag(key) {
    return Boolean(state.flags[key]);
  }

  function addJournal(entry) {
    if (!entry || !entry.id) return false;
    if (state.journal.some(function (j) { return j.id === entry.id; })) {
      return false;
    }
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

  function goToRoom(roomId, silent) {
    if (state.unlockedRooms.indexOf(roomId) === -1) {
      setMessage('That room is still locked.', 'error');
      playSfx('playError');
      return false;
    }
    const target = getLevelById(roomId);
    if (!target) return false;

    state.currentRoom = roomId;
    state.selectedItem = null;
    saveState();

    if (!silent) playSfx('playDoorCreak');
    playSfx('setRoomAmbience', roomId);
    hideHoverPlaque();

    const overlay = el('room-transition-overlay');
    const canvas = el('scene-canvas');
    if (overlay) {
      overlay.classList.add('active');
      setTimeout(function () {
        renderAll();
        if (canvas) {
          canvas.classList.remove('entering');
          void canvas.offsetWidth;
          canvas.classList.add('entering');
        }
        overlay.classList.remove('active');
      }, 150);
    } else {
      renderAll();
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
    setMessage('Selected ' + (item ? item.name : itemId) + '. Tap a scene object to use it, or another satchel item to combine.', 'info');
    return { action: 'selected', itemId: itemId };
  }

  function combineItems(itemA, itemB) {
    if (!hasItem(itemA) || !hasItem(itemB) || itemA === itemB) {
      return { combined: false, reason: 'invalid' };
    }
    const recipe = root.GAME_RECIPES.find(function (r) {
      return (r.ingredients[0] === itemA && r.ingredients[1] === itemB) ||
        (r.ingredients[0] === itemB && r.ingredients[1] === itemA);
    });

    if (!recipe) {
      playSfx('playError');
      const a = getItem(itemA);
      const b = getItem(itemB);
      setMessage(
        "The " + (a ? a.name : itemA) + " and " + (b ? b.name : itemB) + " don't seem to fit together. Try another pairing.",
        'error'
      );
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
    setMessage(recipe.message || 'You combined the items!', 'success');
    renderAll();
    return { combined: true, result: recipe.result };
  }

  function checkVictoryCondition() {
    if (
      !state.won &&
      hasFlag('r5_crest_placed') &&
      hasFlag('r5_seasons_solved') &&
      hasFlag('r5_code_solved')
    ) {
      state.won = true;
      state.completedAt = Date.now();
      setFlag('r5_gate_open', true);
      saveState();
      playSfx('playVictory');
      renderScene();
      setMessage('The Grand Garden Gate swings open to a golden meadow! You escaped the conservatory!', 'success');
      if (hasDOM()) {
        setTimeout(function () {
          openVictoryModal();
        }, 480);
      }
      return true;
    }
    return false;
  }

  /* Contextual 3-Tier Hint Engine */
  function getActiveHintStep() {
    const hints = root.GAME_HINTS || [];
    const unsolvedReady = hints.filter(function (h) {
      const done = typeof h.isSolved === 'function' ? h.isSolved(state) : false;
      if (done) return false;
      const ready = typeof h.prereqsMet === 'function' ? h.prereqsMet(state) : true;
      return ready;
    });

    if (unsolvedReady.length === 0) return null;

    const inCurrent = unsolvedReady.find(function (h) {
      return h.roomId === state.currentRoom;
    });
    return inCurrent || unsolvedReady[0];
  }

  function getActiveHint() {
    const step = getActiveHintStep();
    if (!step) return null;
    const currentTier = state.hintTiers[step.id] || 0;
    return {
      step: step,
      tier: currentTier,
      inOtherRoom: step.roomId !== state.currentRoom
    };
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
    return {
      step: step,
      tier: state.hintTiers[stepId],
      hints: step.tiers.slice(0, state.hintTiers[stepId])
    };
  }

  function openHintModal() {
    playSfx('playClick');
    const active = getActiveHint();
    if (!active) {
      openModal({
        eyebrow: 'All Clear',
        title: 'You Solved Every Puzzle!',
        bodyHtml: '<p>Every lock in Grandfather Aurelian\'s conservatory has been opened. Enjoy wandering the rooms or open your victory summary from the Grand Garden Gate.</p>',
        footerButtons: state.won
          ? [{ label: 'Victory Summary', className: 'btn btn-brass', onClick: openVictoryModal }]
          : []
      });
      return;
    }

    const step = active.step;
    let tier = state.hintTiers[step.id] || 0;
    if (tier === 0) {
      revealHintTier(step.id);
      tier = state.hintTiers[step.id];
    }

    const room = getLevelById(step.roomId);
    const tierNames = ['Tier 1 — Subtle Nudge', 'Tier 2 — Specific Clue', 'Tier 3 — Step-by-Step Walkthrough'];

    function renderHintView() {
      const currentTier = state.hintTiers[step.id] || 1;
      let html = '';
      if (step.roomId !== state.currentRoom && room) {
        html += '<div class="hint-banner">Head to <strong>Room ' + room.id + ': ' + escapeHtml(room.title) + '</strong> for your next clue.</div>';
      }
      html += '<div class="hint-tiers">';
      for (let i = 0; i < currentTier; i++) {
        html +=
          '<div class="hint-card">' +
          '<div class="hint-card-tier">' + escapeHtml(tierNames[i]) + '</div>' +
          '<div class="hint-card-text">' + escapeHtml(step.tiers[i]) + '</div>' +
          '</div>';
      }
      html += '</div>';

      const buttons = [];
      if (step.roomId !== state.currentRoom && state.unlockedRooms.indexOf(step.roomId) !== -1) {
        buttons.push({
          label: 'Go to Room ' + step.roomId,
          className: 'btn btn-primary',
          onClick: function () {
            closeModal();
            goToRoom(step.roomId);
          }
        });
      }
      if (currentTier < 3) {
        const nextLabel = currentTier === 1
          ? 'Show Specific Clue (2/3)'
          : 'Show Walkthrough (3/3)';
        buttons.push({
          label: nextLabel,
          className: 'btn btn-brass',
          onClick: function () {
            revealHintTier(step.id);
            playSfx('playClick');
            renderHintView();
          }
        });
      }
      buttons.push({
        label: 'Close',
        className: 'btn',
        onClick: closeModal
      });

      openModal({
        eyebrow: 'Hint · ' + (room ? 'Room ' + room.id : 'Conservatory') + ' (' + currentTier + '/3 revealed)',
        title: step.title,
        bodyHtml: html,
        footerButtons: buttons
      });
    }

    renderHintView();
  }

  /* Hotspot Interaction */
  function clickHotspot(hotspotId) {
    const level = getLevelById(state.currentRoom);
    if (!level) return { handled: false };
    const hotspot = (level.hotspots || []).find(function (hs) { return hs.id === hotspotId; });
    if (!hotspot || typeof hotspot.onClick !== 'function') return { handled: false };

    const api = buildLevelApi();
    const res = hotspot.onClick(state, state.selectedItem, api);
    renderAll();
    return { handled: true, result: res };
  }

  function buildLevelApi() {
    return {
      hasItem: hasItem,
      addItem: addItem,
      removeItem: removeItem,
      clearSelection: function () {
        state.selectedItem = null;
        renderInventory();
      },
      setFlag: setFlag,
      hasFlag: hasFlag,
      addJournal: addJournal,
      unlockRoom: unlockRoom,
      goToRoom: goToRoom,
      setMessage: setMessage,
      play: playSfx,
      checkVictory: checkVictoryCondition,
      openInspect: openInspectModal,
      openDigitLock: openDigitLockModal,
      openChimeModal: openChimeModal,
      openClockModal: openClockModal,
      openMirrorModal: openMirrorModal,
      openSymbolLock: openSymbolLockModal,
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
      if (opts.eyebrow) {
        eyebrowEl.textContent = opts.eyebrow;
        eyebrowEl.hidden = false;
      } else {
        eyebrowEl.textContent = '';
        eyebrowEl.hidden = true;
      }
    }
    if (titleEl) titleEl.textContent = opts.title || '';
    if (bodyEl) bodyEl.innerHTML = opts.bodyHtml || '';

    if (footerEl) {
      footerEl.innerHTML = '';
      const btns = opts.footerButtons || [];
      if (btns.length > 0) {
        footerEl.hidden = false;
        btns.forEach(function (b) {
          const btn = root.document.createElement('button');
          btn.type = 'button';
          btn.className = b.className || 'btn';
          btn.textContent = b.label;
          btn.addEventListener('click', function () {
            if (typeof b.onClick === 'function') b.onClick();
          });
          footerEl.appendChild(btn);
        });
      } else {
        footerEl.hidden = true;
      }
    }

    overlay.hidden = false;
    modalOpen = true;

    const closeBtn = el('modal-close');
    if (closeBtn && typeof closeBtn.focus === 'function') {
      setTimeout(function () { closeBtn.focus(); }, 10);
    }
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

  /* Inspection Modal */
  function openInspectModal(opts) {
    playSfx('playPaper');
    if (opts.journal) addJournal(opts.journal);
    let html = '';
    if (opts.svg) {
      html += '<div class="inspect-art">' + opts.svg + '</div>';
    }
    if (opts.badge) {
      html += '<div class="clue-badge">' + escapeHtml(opts.badge) + '</div>';
    }
    html += '<div class="parchment-note">' + opts.html + '</div>';
    if (opts.journal) {
      html += '<p style="margin-top:10px;font-size:0.84rem;color:#4d7a5e;font-weight:700;">Saved to your Clue Journal.</p>';
    }

    openModal({
      eyebrow: opts.eyebrow || 'Close Inspection',
      title: opts.title || 'Object',
      bodyHtml: html,
      footerButtons: [{ label: 'Got It', className: 'btn btn-primary', onClick: closeModal }]
    });
  }

  function openItemInspectModal(itemId) {
    const item = getItem(itemId);
    if (!item) return;
    openInspectModal({
      eyebrow: 'Satchel Item',
      title: item.name,
      svg: '<svg viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="120" fill="#23382d"/><circle cx="110" cy="60" r="46" fill="rgba(235,208,143,0.14)" stroke="rgba(235,208,143,0.35)" stroke-width="1.5"/><g transform="translate(74,24) scale(1.5)">' + (item.iconInner || '') + '</g></svg>',
      html: escapeHtml(item.description) + (item.hintNote ? '<br><br><em>' + escapeHtml(item.hintNote) + '</em>' : '')
    });
  }

  /* Journal Modal */
  function openJournalModal() {
    playSfx('playPaper');
    state.unreadJournal = false;
    saveState();
    renderHud();

    let html = '';
    if (state.journal.length === 0) {
      html = '<p>Your Clue Journal is empty so far. Inspect notes, dials, and curious details in each room — important clues are recorded automatically so you never need scratch paper.</p>';
    } else {
      html = '<div class="journal-list">';
      const byRoom = {};
      state.journal.forEach(function (entry) {
        if (!byRoom[entry.roomId]) byRoom[entry.roomId] = [];
        byRoom[entry.roomId].push(entry);
      });
      Object.keys(byRoom).sort(function (a, b) { return Number(a) - Number(b); }).forEach(function (rid) {
        const lvl = getLevelById(Number(rid));
        html += '<h3 class="journal-group-title">Room ' + rid + (lvl ? ' — ' + escapeHtml(lvl.title) : '') + '</h3>';
        byRoom[rid].forEach(function (entry) {
          html +=
            '<article class="journal-entry">' +
            '<div class="journal-entry-head">' +
            '<span class="journal-entry-title">' + escapeHtml(entry.title) + '</span>' +
            (entry.badge ? '<span class="clue-badge" style="margin:0;">' + escapeHtml(entry.badge) + '</span>' : '') +
            '</div>' +
            '<div class="journal-entry-text">' + entry.text + '</div>' +
            '</article>';
        });
      });
      html += '</div>';
    }

    openModal({
      eyebrow: 'Conservatory Notes',
      title: 'Clue Journal (' + state.journal.length + ')',
      bodyHtml: html,
      footerButtons: [{ label: 'Close', className: 'btn btn-primary', onClick: closeModal }]
    });
  }

  /* Map Modal */
  function openMapModal() {
    playSfx('playClick');
    const levels = getLevels();
    let html = '<p style="font-size:0.9rem;color:#4f4134;margin-bottom:12px;">Move freely between any unlocked rooms to double-check clues or use newly found items.</p><div class="map-grid">';
    levels.forEach(function (lvl) {
      const unlocked = state.unlockedRooms.indexOf(lvl.id) !== -1;
      const isCurrent = state.currentRoom === lvl.id;
      const pill = isCurrent ? 'Here' : (unlocked ? 'Visit' : 'Locked');
      html +=
        '<button type="button" class="map-room-btn' + (isCurrent ? ' current' : '') + '" data-goto-room="' + lvl.id + '"' + (unlocked ? '' : ' disabled') + '>' +
        '<div>' +
        '<div class="map-room-name">Room ' + lvl.id + ': ' + escapeHtml(lvl.title) + '</div>' +
        '<div class="map-room-sub">' + escapeHtml(lvl.mapNote || '') + '</div>' +
        '</div>' +
        '<span class="map-status-pill">' + pill + '</span>' +
        '</button>';
    });
    html += '</div>';

    openModal({
      eyebrow: 'Conservatory Floorplan',
      title: 'Room Map',
      bodyHtml: html,
      footerButtons: [{ label: 'Close', className: 'btn', onClick: closeModal }]
    });

    const bodyEl = el('modal-body');
    if (bodyEl) {
      bodyEl.querySelectorAll('[data-goto-room]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const rid = Number(btn.getAttribute('data-goto-room'));
          closeModal();
          if (rid !== state.currentRoom) goToRoom(rid);
        });
      });
    }
  }

  /* Restart Confirmation Modal */
  function openResetModal() {
    playSfx('playClick');
    const elapsed = formatDuration((state.completedAt || Date.now()) - state.startedAt);
    const html =
      '<p>Your progress is saved automatically in this browser.</p>' +
      '<div class="stats-grid">' +
      '<div class="stat-card"><div class="stat-value">' + state.unlockedRooms.length + '/5</div><div class="stat-label">Rooms</div></div>' +
      '<div class="stat-card"><div class="stat-value">' + elapsed + '</div><div class="stat-label">Elapsed</div></div>' +
      '<div class="stat-card"><div class="stat-value">' + state.hintsUsed + '</div><div class="stat-label">Hints Used</div></div>' +
      '</div>' +
      '<p style="font-size:0.9rem;color:#7d2f18;">Restarting will clear your satchel, Clue Journal, and solved locks to begin fresh from Room 1.</p>';

    openModal({
      eyebrow: 'Pause & Progress',
      title: 'Game Options',
      bodyHtml: html,
      footerButtons: [
        { label: 'Keep Playing', className: 'btn btn-primary', onClick: closeModal },
        {
          label: 'Restart Game',
          className: 'btn btn-danger',
          onClick: function () {
            resetGame();
            closeModal();
          }
        }
      ]
    });
  }

  /* Victory Modal */
  function openVictoryModal() {
    const elapsed = formatDuration((state.completedAt || Date.now()) - state.startedAt);
    const html =
      '<div class="inspect-art">' +
      '<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="vicSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f6cf84"/><stop offset="60%" stop-color="#fae9bf"/><stop offset="100%" stop-color="#b9d6a3"/></linearGradient></defs>' +
      '<rect width="420" height="180" fill="url(#vicSky)"/>' +
      '<circle cx="210" cy="76" r="34" fill="#fff2c2" opacity="0.9"/>' +
      '<path d="M0 132 Q110 102 210 124 T420 116 L420 180 L0 180 Z" fill="#5e8c5b"/>' +
      '<path d="M0 146 Q140 124 260 148 T420 140 L420 180 L0 180 Z" fill="#3f6e44"/>' +
      '<path d="M168 180 L198 118 L222 118 L252 180 Z" fill="#ead8b2" opacity="0.85"/>' +
      '<g fill="#d97252"><circle cx="72" cy="144" r="4.5"/><circle cx="88" cy="150" r="4"/><circle cx="332" cy="144" r="4.5"/><circle cx="348" cy="152" r="4"/></g>' +
      '<g fill="#f7d560"><circle cx="110" cy="152" r="4"/><circle cx="310" cy="150" r="4.5"/><circle cx="144" cy="160" r="3.5"/><circle cx="286" cy="162" r="3.5"/></g>' +
      '<text x="210" y="34" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#1f362b">Freedom in the Meadow</text>' +
      '</svg>' +
      '</div>' +
      '<div class="parchment-note">"Well done, my dear apprentice! Every chime, blossom, gear, and sunbeam answered your patience. The garden gate is yours whenever you wish to wander back in."<br><br><strong style="float:right;">— Grandfather Aurelian</strong><div style="clear:both;"></div></div>' +
      '<div class="stats-grid">' +
      '<div class="stat-card"><div class="stat-value">' + elapsed + '</div><div class="stat-label">Time</div></div>' +
      '<div class="stat-card"><div class="stat-value">' + state.hintsUsed + '</div><div class="stat-label">Hints Used</div></div>' +
      '<div class="stat-card"><div class="stat-value">5 / 5</div><div class="stat-label">Rooms Escaped</div></div>' +
      '</div>';

    openModal({
      eyebrow: 'Conservatory Escaped',
      title: 'Congratulations!',
      bodyHtml: html,
      footerButtons: [
        { label: 'Explore Conservatory', className: 'btn', onClick: closeModal },
        {
          label: 'Play Again',
          className: 'btn btn-brass',
          onClick: function () {
            resetGame();
            closeModal();
          }
        }
      ]
    });
  }

  /* Interactive Widget 1: Digit Lock */
  function openDigitLockModal(opts) {
    playSfx('playClick');
    const count = opts.digitsCount || opts.solution.length;
    const digits = new Array(count).fill(0);

    let html = '<p>' + escapeHtml(opts.subtitle || 'Rotate the brass dials or type the digits to unlock.') + '</p>';
    html += '<div class="dial-row">';
    for (let i = 0; i < count; i++) {
      html +=
        '<div class="dial-wheel">' +
        '<button type="button" class="dial-arrow" data-dial-up="' + i + '" aria-label="Increase digit ' + (i + 1) + '">▲</button>' +
        '<div class="dial-face"><input class="dial-input" type="text" inputmode="numeric" maxlength="1" value="0" data-dial-input="' + i + '" aria-label="Digit ' + (i + 1) + '"></div>' +
        '<button type="button" class="dial-arrow" data-dial-down="' + i + '" aria-label="Decrease digit ' + (i + 1) + '">▼</button>' +
        '</div>';
    }
    html += '</div><div id="widget-feedback" class="inline-feedback" hidden></div>';

    function checkCode() {
      const entered = digits.join('');
      const fb = el('widget-feedback');
      if (entered === String(opts.solution)) {
        playSfx('playUnlock');
        if (fb) {
          fb.hidden = false;
          fb.className = 'inline-feedback success';
          fb.textContent = opts.successText || 'Click! The brass lock springs open.';
        }
        setTimeout(function () {
          closeModal();
          if (typeof opts.onSuccess === 'function') opts.onSuccess();
          renderAll();
        }, 380);
      } else {
        playSfx('playError');
        triggerShake(el('modal-dialog'));
        vibrate([18, 30, 18]);
        if (fb) {
          fb.hidden = false;
          fb.className = 'inline-feedback error';
          fb.textContent = opts.errorText || 'The dials jam softly. Check your Clue Journal and try again.';
        }
      }
    }

    openModal({
      eyebrow: opts.eyebrow || 'Brass Tumbler Lock',
      title: opts.title || 'Enter Code',
      bodyHtml: html,
      footerButtons: [
        { label: 'Cancel', className: 'btn', onClick: closeModal },
        { label: opts.submitLabel || 'Unlock', className: 'btn btn-brass', onClick: checkCode }
      ]
    });

    const bodyEl = el('modal-body');
    if (!bodyEl) return;

    function syncInputs() {
      for (let i = 0; i < count; i++) {
        const inp = bodyEl.querySelector('[data-dial-input="' + i + '"]');
        if (inp) inp.value = String(digits[i]);
      }
    }

    bodyEl.querySelectorAll('[data-dial-up]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = Number(btn.getAttribute('data-dial-up'));
        digits[idx] = (digits[idx] + 1) % 10;
        playSfx('playGearTurn');
        syncInputs();
      });
    });

    bodyEl.querySelectorAll('[data-dial-down]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = Number(btn.getAttribute('data-dial-down'));
        digits[idx] = (digits[idx] + 9) % 10;
        playSfx('playGearTurn');
        syncInputs();
      });
    });

    bodyEl.querySelectorAll('[data-dial-input]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        const idx = Number(inp.getAttribute('data-dial-input'));
        const cleaned = inp.value.replace(/[^0-9]/g, '');
        if (cleaned.length > 0) {
          digits[idx] = Number(cleaned[cleaned.length - 1]);
          inp.value = String(digits[idx]);
          playSfx('playGearTurn');
          const nextInp = bodyEl.querySelector('[data-dial-input="' + (idx + 1) + '"]');
          if (nextInp) nextInp.focus();
        } else {
          digits[idx] = 0;
          inp.value = '0';
        }
      });
      inp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') checkCode();
      });
    });
  }

  /* Interactive Widget 2: Symbol Dial Lock */
  function openSymbolLockModal(opts) {
    playSfx('playClick');
    const symbols = opts.symbols;
    const count = opts.slotsCount || opts.solution.length;
    const indices = new Array(count).fill(0);

    function renderSlot(i) {
      const sym = getSymbol(symbols[indices[i]]);
      return (sym ? sym.svg : '') + '<span>' + escapeHtml(sym ? sym.label : '') + '</span>';
    }

    let html = '<p>' + escapeHtml(opts.subtitle || 'Turn each engraved disc to the matching emblem.') + '</p>';
    html += '<div class="dial-row">';
    for (let i = 0; i < count; i++) {
      html +=
        '<div class="dial-wheel">' +
        '<button type="button" class="dial-arrow" data-sym-up="' + i + '" aria-label="Previous emblem ' + (i + 1) + '">▲</button>' +
        '<div class="dial-face symbol-face" data-sym-face="' + i + '">' + renderSlot(i) + '</div>' +
        '<button type="button" class="dial-arrow" data-sym-down="' + i + '" aria-label="Next emblem ' + (i + 1) + '">▼</button>' +
        '</div>';
    }
    html += '</div><div id="widget-feedback" class="inline-feedback" hidden></div>';

    function checkSymbols() {
      const chosen = indices.map(function (ix) { return symbols[ix]; });
      const ok = opts.solution.every(function (target, i) { return chosen[i] === target; });
      const fb = el('widget-feedback');
      if (ok) {
        playSfx('playUnlock');
        if (fb) {
          fb.hidden = false;
          fb.className = 'inline-feedback success';
          fb.textContent = opts.successText || 'Every emblem glows softly and clicks into alignment!';
        }
        setTimeout(function () {
          closeModal();
          if (typeof opts.onSuccess === 'function') opts.onSuccess();
          renderAll();
        }, 420);
      } else {
        playSfx('playError');
        triggerShake(el('modal-dialog'));
        vibrate([18, 30, 18]);
        if (fb) {
          fb.hidden = false;
          fb.className = 'inline-feedback error';
          fb.textContent = opts.errorText || 'Those emblems do not align yet. Double-check the order in your Clue Journal.';
        }
      }
    }

    openModal({
      eyebrow: opts.eyebrow || 'Emblem Lock',
      title: opts.title || 'Align the Emblems',
      bodyHtml: html,
      footerButtons: [
        { label: 'Cancel', className: 'btn', onClick: closeModal },
        { label: opts.submitLabel || 'Align', className: 'btn btn-brass', onClick: checkSymbols }
      ]
    });

    const bodyEl = el('modal-body');
    if (!bodyEl) return;

    function refreshFace(i) {
      const f = bodyEl.querySelector('[data-sym-face="' + i + '"]');
      if (f) f.innerHTML = renderSlot(i);
    }

    bodyEl.querySelectorAll('[data-sym-up]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const i = Number(btn.getAttribute('data-sym-up'));
        indices[i] = (indices[i] + symbols.length - 1) % symbols.length;
        playSfx('playGearTurn');
        refreshFace(i);
      });
    });

    bodyEl.querySelectorAll('[data-sym-down]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const i = Number(btn.getAttribute('data-sym-down'));
        indices[i] = (indices[i] + 1) % symbols.length;
        playSfx('playGearTurn');
        refreshFace(i);
      });
    });
  }

  /* Interactive Widget 3: Room 3 Chime Rack */
  function openChimeModal(opts) {
    playSfx('playClick');
    const bells = [
      { id: 'I', idx: 0, w: 56, h: 68, desc: 'Med-Large' },
      { id: 'II', idx: 1, w: 34, h: 42, desc: 'Smallest' },
      { id: 'III', idx: 2, w: 72, h: 86, desc: 'Largest' },
      { id: 'IV', idx: 3, w: 45, h: 55, desc: 'Med-Small' }
    ];
    const targetSeq = ['II', 'IV', 'I', 'III'];
    let entered = [];

    let html = '<p>Tap the four brass bells in order from <strong>smallest to largest</strong> (highest chime to deepest chime) to release the tuning rack drawer.</p>';
    html += '<div class="chime-rack-stage">';
    bells.forEach(function (b) {
      html +=
        '<button type="button" class="bell-btn" data-bell="' + b.id + '" data-bell-idx="' + b.idx + '" aria-label="Bell ' + b.id + ' (' + b.desc + ')">' +
        '<svg width="' + b.w + '" height="' + b.h + '" viewBox="0 0 60 72" aria-hidden="true">' +
        '<rect x="26" y="2" width="8" height="10" rx="3" fill="#b88435"/>' +
        '<path d="M16 24 C16 10, 44 10, 44 24 L50 56 L10 56 Z" fill="#d9a756" stroke="#8f6422" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M22 24 C22 16, 30 14, 30 14" stroke="#f8e3ae" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.7"/>' +
        '<rect x="8" y="54" width="44" height="7" rx="3.5" fill="#b88435" stroke="#7d5318" stroke-width="1.5"/>' +
        '<circle cx="30" cy="64" r="5" fill="#7d5318"/>' +
        '</svg>' +
        '<span class="bell-label">' + b.id + '</span>' +
        '</button>';
    });
    html += '</div>';
    html += '<div id="bell-seq" class="bell-sequence" aria-live="polite"><span style="font-size:0.86rem;color:#756351;">Tap 4 bells to play a sequence...</span></div>';
    html += '<div id="widget-feedback" class="inline-feedback" hidden></div>';

    function renderSeq() {
      const seqEl = el('bell-seq');
      if (!seqEl) return;
      if (entered.length === 0) {
        seqEl.innerHTML = '<span style="font-size:0.86rem;color:#756351;">Tap 4 bells to play a sequence...</span>';
      } else {
        seqEl.innerHTML = entered.map(function (id) {
          return '<span class="bell-chip">' + id + '</span>';
        }).join('');
      }
    }

    openModal({
      eyebrow: 'Horology Tuning Rack',
      title: 'Strike the Four Bells',
      bodyHtml: html,
      footerButtons: [
        {
          label: 'Clear',
          className: 'btn',
          onClick: function () {
            entered = [];
            renderSeq();
            const fb = el('widget-feedback');
            if (fb) fb.hidden = true;
          }
        },
        { label: 'Close', className: 'btn', onClick: closeModal }
      ]
    });

    const bodyEl = el('modal-body');
    if (!bodyEl) return;

    bodyEl.querySelectorAll('[data-bell]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-bell');
        const idx = Number(btn.getAttribute('data-bell-idx'));
        playSfx('playBell', idx);
        btn.classList.remove('ringing');
        void btn.offsetWidth;
        btn.classList.add('ringing');

        if (entered.length >= 4) return;
        entered.push(id);
        renderSeq();

        if (entered.length === 4) {
          const ok = targetSeq.every(function (v, i) { return entered[i] === v; });
          const fb = el('widget-feedback');
          if (ok) {
            setTimeout(function () { playSfx('playUnlock'); }, 220);
            if (fb) {
              fb.hidden = false;
              fb.className = 'inline-feedback success';
              fb.textContent = 'Perfect harmony! The secret drawer beneath the rack slides open.';
            }
            setTimeout(function () {
              closeModal();
              if (typeof opts.onSuccess === 'function') opts.onSuccess();
              renderAll();
            }, 680);
          } else {
            setTimeout(function () {
              playSfx('playError');
              triggerShake(el('modal-dialog'));
              vibrate([18, 30, 18]);
            }, 200);
            if (fb) {
              fb.hidden = false;
              fb.className = 'inline-feedback error';
              fb.textContent = 'Not quite smallest-to-largest. Compare the bell sizes (and tones) and try again!';
            }
            setTimeout(function () {
              entered = [];
              renderSeq();
            }, 850);
          }
        }
      });
    });
  }

  /* Interactive Widget 4: Room 3 Regulator Clock Setter */
  function openClockModal(opts) {
    playSfx('playClick');
    let hour = 12;
    let minute = 0;

    function buildClockFaceSvg() {
      let ticks = '';
      for (let i = 0; i < 12; i++) {
        const ang = (i * 30) * Math.PI / 180;
        const x1 = 110 + Math.sin(ang) * 78;
        const y1 = 110 - Math.cos(ang) * 78;
        const x2 = 110 + Math.sin(ang) * 88;
        const y2 = 110 - Math.cos(ang) * 88;
        ticks += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#241c15" stroke-width="' + (i % 3 === 0 ? 3.5 : 1.8) + '" stroke-linecap="round"/>';
        const nx = 110 + Math.sin(ang) * 63;
        const ny = 110 - Math.cos(ang) * 63 + 5;
        ticks += '<text x="' + nx.toFixed(1) + '" y="' + ny.toFixed(1) + '" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#241c15">' + (i === 0 ? 12 : i) + '</text>';
      }
      const hourAngle = ((hour % 12) + minute / 60) * 30;
      const minAngle = minute * 6;
      return (
        '<svg class="clock-svg" viewBox="0 0 220 220" aria-hidden="true">' +
        '<circle cx="110" cy="110" r="102" fill="#b88435" stroke="#6f4a16" stroke-width="4"/>' +
        '<circle cx="110" cy="110" r="93" fill="#fbf6ec" stroke="#8f6422" stroke-width="2"/>' +
        ticks +
        '<line x1="110" y1="110" x2="110" y2="62" stroke="#1f362b" stroke-width="6" stroke-linecap="round" transform="rotate(' + hourAngle + ' 110 110)"/>' +
        '<line x1="110" y1="110" x2="110" y2="40" stroke="#934529" stroke-width="3.8" stroke-linecap="round" transform="rotate(' + minAngle + ' 110 110)"/>' +
        '<circle cx="110" cy="110" r="6" fill="#b88435" stroke="#241c15" stroke-width="1.5"/>' +
        '</svg>'
      );
    }

    function formatted() {
      return hour + ':' + String(minute).padStart(2, '0');
    }

    function renderHtml() {
      return (
        '<p style="text-align:center;">Set the Grandfather Regulator to the Observatory Chime time, then press <strong>Strike Chime</strong>.</p>' +
        '<div class="clock-modal-wrap">' +
        '<div id="clock-face-holder">' + buildClockFaceSvg() + '</div>' +
        '<div id="clock-readout" class="clock-readout">' + formatted() + '</div>' +
        '<div class="clock-controls">' +
        '<button type="button" class="btn" data-hr="-1">−1 Hour</button>' +
        '<button type="button" class="btn" data-hr="1">+1 Hour</button>' +
        '</div>' +
        '<div class="clock-controls">' +
        [0, 15, 30, 45].map(function (m) {
          return '<button type="button" class="btn' + (minute === m ? ' active-min' : '') + '" data-min="' + m + '">:' + String(m).padStart(2, '0') + '</button>';
        }).join('') +
        '</div>' +
        '</div>' +
        '<div id="widget-feedback" class="inline-feedback" hidden></div>'
      );
    }

    function updateClockView() {
      const holder = el('clock-face-holder');
      const readout = el('clock-readout');
      if (holder) holder.innerHTML = buildClockFaceSvg();
      if (readout) readout.textContent = formatted();
      const bodyEl = el('modal-body');
      if (bodyEl) {
        bodyEl.querySelectorAll('[data-min]').forEach(function (b) {
          b.classList.toggle('active-min', Number(b.getAttribute('data-min')) === minute);
        });
      }
    }

    function checkTime() {
      const fb = el('widget-feedback');
      if (hour === 7 && minute === 15) {
        playSfx('playChime');
        if (fb) {
          fb.hidden = false;
          fb.className = 'inline-feedback success';
          fb.textContent = 'The Regulator strikes 7:15! Hidden gears roar awake and the Observatory gate unlocks.';
        }
        setTimeout(function () {
          closeModal();
          if (typeof opts.onSuccess === 'function') opts.onSuccess();
          renderAll();
        }, 720);
      } else {
        playSfx('playError');
        triggerShake(el('modal-dialog'));
        vibrate([18, 30, 18]);
        if (fb) {
          fb.hidden = false;
          fb.className = 'inline-feedback error';
          fb.textContent = 'The clock ticks past ' + formatted() + ' without chiming. Check the pocket watch clue!';
        }
      }
    }

    openModal({
      eyebrow: 'Grandfather Regulator',
      title: 'Set the Observatory Chime',
      bodyHtml: renderHtml(),
      footerButtons: [
        { label: 'Cancel', className: 'btn', onClick: closeModal },
        { label: 'Strike Chime', className: 'btn btn-brass', onClick: checkTime }
      ]
    });

    const bodyEl = el('modal-body');
    if (!bodyEl) return;

    bodyEl.querySelectorAll('[data-hr]').forEach(function (b) {
      b.addEventListener('click', function () {
        const delta = Number(b.getAttribute('data-hr'));
        hour = ((hour - 1 + delta + 12) % 12) + 1;
        playSfx('playGearTurn');
        updateClockView();
      });
    });

    bodyEl.querySelectorAll('[data-min]').forEach(function (b) {
      b.addEventListener('click', function () {
        minute = Number(b.getAttribute('data-min'));
        playSfx('playGearTurn');
        updateClockView();
      });
    });
  }

  /* Pure ray-tracer for Room 4's 5×4 Optical Mirror Table */
  function traceMirrorBeam(mirrorsMap) {
    /* Grid: 4 rows (0..3), 5 cols (0..4)
       Emitter enters cell (1, 0) heading East ('E').
       Pillars at (1,2) and (2,3).
       Crystal Receiver at (0,2). */
    const ROWS = 4;
    const COLS = 5;
    const pillars = { '1,2': true, '2,3': true };
    const receiver = '0,2';

    const dirDelta = {
      N: [-1, 0],
      S: [1, 0],
      E: [0, 1],
      W: [0, -1]
    };

    const reflectSlash = { E: 'N', N: 'E', W: 'S', S: 'W' };     /* / */
    const reflectBack = { E: 'S', S: 'E', W: 'N', N: 'W' };      /* \ */

    function cellCenter(r, c) {
      return [70 + c * 90, 56 + r * 86];
    }

    const points = [[14, 56 + 1 * 86]]; /* start just outside left edge of row 1 */
    let r = 1;
    let c = 0;
    let dir = 'E';
    let hitReceiver = false;

    for (let step = 0; step < 30; step++) {
      if (r < 0 || r >= ROWS || c < 0 || c >= COLS) {
        const edgeX = Math.max(14, Math.min(490, 70 + c * 90));
        const edgeY = Math.max(10, Math.min(358, 56 + r * 86));
        points.push([edgeX, edgeY]);
        break;
      }

      const key = r + ',' + c;
      points.push(cellCenter(r, c));

      if (key === receiver) {
        hitReceiver = true;
        break;
      }
      if (pillars[key]) {
        break;
      }
      if (mirrorsMap[key]) {
        dir = mirrorsMap[key] === '/' ? reflectSlash[dir] : reflectBack[dir];
      }

      const d = dirDelta[dir];
      r += d[0];
      c += d[1];
    }

    return { points: points, hitReceiver: hitReceiver };
  }

  /* Interactive Widget 5: Room 4 Optical Mirror Table */
  function openMirrorModal(opts) {
    playSfx('playClick');
    const mirrors = {
      '1,1': '/',  /* M1: needs \ */
      '3,1': '/',  /* M2: needs \ */
      '3,4': '\\', /* M3: needs / */
      '0,4': '/'   /* M4: needs \ */
    };
    const mirrorLabels = { '1,1': 'M1', '3,1': 'M2', '3,4': 'M3', '0,4': 'M4' };
    const pillars = ['1,2', '2,3'];
    let solved = false;

    function buildMirrorSvg() {
      const trace = traceMirrorBeam(mirrors);
      const ptsStr = trace.points.map(function (p) { return p[0] + ',' + p[1]; }).join(' ');

      let cells = '';
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 5; c++) {
          const x = 25 + c * 90;
          const y = 13 + r * 86;
          const cx = 70 + c * 90;
          const cy = 56 + r * 86;
          const key = r + ',' + c;

          cells += '<rect x="' + x + '" y="' + y + '" width="90" height="86" fill="rgba(255,255,255,0.03)" stroke="rgba(217,167,86,0.22)" stroke-width="1"/>';

          if (pillars.indexOf(key) !== -1) {
            cells +=
              '<circle cx="' + cx + '" cy="' + cy + '" r="24" fill="#3a3228" stroke="#b88435" stroke-width="3"/>' +
              '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="#544738"/>' +
              '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="9" font-family="monospace" fill="#d9c7a8">PILLAR</text>';
          } else if (key === '0,2') {
            cells +=
              '<polygon points="' + cx + ',' + (cy - 22) + ' ' + (cx + 18) + ',' + cy + ' ' + cx + ',' + (cy + 22) + ' ' + (cx - 18) + ',' + cy + '" fill="' + (trace.hitReceiver ? '#ffe994' : '#7cb8c9') + '" stroke="' + (trace.hitReceiver ? '#fffbe0' : '#2f5e6e') + '" stroke-width="2.5"/>' +
              '<text x="' + cx + '" y="' + (cy + 34) + '" text-anchor="middle" font-size="9.5" font-family="monospace" font-weight="700" fill="#ebd08f">CRYSTAL</text>';
          } else if (mirrors[key]) {
            const isSlash = mirrors[key] === '/';
            const x1 = isSlash ? cx - 22 : cx - 22;
            const y1 = isSlash ? cy + 22 : cy - 22;
            const x2 = isSlash ? cx + 22 : cx + 22;
            const y2 = isSlash ? cy - 22 : cy + 22;
            cells +=
              '<g class="mirror-cell-btn" data-mirror="' + key + '" role="button" tabindex="0" aria-label="Rotate mirror ' + mirrorLabels[key] + '">' +
              '<rect class="mirror-bg" x="' + (x + 6) + '" y="' + (y + 6) + '" width="78" height="74" rx="10" fill="rgba(217,167,86,0.09)" stroke="rgba(235,208,143,0.48)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
              '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#8f6422" stroke-width="11" stroke-linecap="round"/>' +
              '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#d9f4fb" stroke-width="5" stroke-linecap="round"/>' +
              '<text x="' + (x + 14) + '" y="' + (y + 21) + '" font-size="10.5" font-family="monospace" font-weight="700" fill="#ebd08f">' + mirrorLabels[key] + '</text>' +
              '</g>';
          }
        }
      }

      const emitter =
        '<g>' +
        '<rect x="2" y="' + (56 + 86 - 16) + '" width="22" height="32" rx="4" fill="#d9a756" stroke="#7d5318" stroke-width="2"/>' +
        '<circle cx="14" cy="' + (56 + 86) + '" r="6" fill="#fff2b2"/>' +
        '</g>';

      const beam =
        '<polyline points="' + ptsStr + '" fill="none" stroke="rgba(255,220,115,0.42)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<polyline points="' + ptsStr + '" fill="none" stroke="#fff4c4" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>';

      return {
        svg: '<svg viewBox="0 0 500 370" xmlns="http://www.w3.org/2000/svg">' +
          '<rect width="500" height="370" fill="#1b2d24"/>' +
          cells + beam + emitter +
          '</svg>',
        hitReceiver: trace.hitReceiver
      };
    }

    const initRender = buildMirrorSvg();
    const html =
      '<p>Tap each of the <strong>4 brass mirrors (M1–M4)</strong> to tilt it between <code>/</code> and <code>\\</code>. Steer the amber sunbeam around both stone pillars into the glowing <strong>Crystal</strong>!</p>' +
      '<div id="mirror-wrap" class="mirror-svg-wrap">' + initRender.svg + '</div>' +
      '<div id="widget-feedback" class="inline-feedback" hidden></div>';

    openModal({
      eyebrow: 'Sunbeam Relay Table',
      title: 'Align the Four Brass Mirrors',
      bodyHtml: html,
      footerButtons: [{ label: 'Close', className: 'btn', onClick: closeModal }]
    });

    function bindMirrors() {
      const wrap = el('mirror-wrap');
      if (!wrap) return;
      wrap.querySelectorAll('[data-mirror]').forEach(function (node) {
        const handleToggle = function () {
          if (solved) return;
          const key = node.getAttribute('data-mirror');
          mirrors[key] = mirrors[key] === '/' ? '\\' : '/';
          playSfx('playPrismBeam');
          const res = buildMirrorSvg();
          wrap.innerHTML = res.svg;
          if (res.hitReceiver) {
            solved = true;
            playSfx('playUnlock');
            const fb = el('widget-feedback');
            if (fb) {
              fb.hidden = false;
              fb.className = 'inline-feedback success';
              fb.textContent = 'The sunbeam pierces the Crystal Receiver! A hidden lock clicks down toward the Grand Garden Gate.';
            }
            setTimeout(function () {
              closeModal();
              if (typeof opts.onSuccess === 'function') opts.onSuccess();
              renderAll();
            }, 720);
          } else {
            bindMirrors();
          }
        };
        node.addEventListener('click', handleToggle);
        node.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            handleToggle();
          }
        });
      });
    }

    bindMirrors();
  }

  function renderHud() {
    if (!hasDOM()) return;
    const levels = getLevels();
    const level = getLevelById(state.currentRoom);
    if (root.document && root.document.body) {
      root.document.body.setAttribute('data-room', String(state.currentRoom));
    }
    const roomLabel = el('room-label');
    if (roomLabel && level) {
      roomLabel.textContent = 'Room ' + level.id + ' of ' + levels.length + ' — ' + level.title;
    }

    const objEl = el('objective-text');
    if (objEl && level) {
      const obj = typeof level.getObjective === 'function' ? level.getObjective(state) : (level.objective || '');
      objEl.textContent = obj;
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

    /* Quick-nav adjacent unlocked room edge buttons */
    const prevBtn = el('btn-prev-room');
    const prevLbl = el('prev-room-label');
    const nextBtn = el('btn-next-room');
    const nextLbl = el('next-room-label');
    const hasPrev = state.currentRoom > 1 && state.unlockedRooms.indexOf(state.currentRoom - 1) !== -1;
    const hasNext = state.currentRoom < levels.length && state.unlockedRooms.indexOf(state.currentRoom + 1) !== -1;
    if (prevBtn) {
      prevBtn.hidden = !hasPrev;
      if (hasPrev && prevLbl) prevLbl.textContent = 'Room ' + (state.currentRoom - 1);
    }
    if (nextBtn) {
      nextBtn.hidden = !hasNext;
      if (hasNext && nextLbl) nextLbl.textContent = 'Room ' + (state.currentRoom + 1);
    }

    const badge = el('journal-badge');
    if (badge) badge.hidden = !state.unreadJournal;

    const hotBtn = el('btn-hotspots');
    if (hotBtn) hotBtn.setAttribute('aria-pressed', state.highlightHotspots ? 'true' : 'false');

    const soundBtn = el('btn-sound');
    const onIcon = el('sound-icon-on');
    const offIcon = el('sound-icon-off');
    if (soundBtn) soundBtn.setAttribute('aria-pressed', state.muted ? 'false' : 'true');
    if (onIcon) onIcon.style.display = state.muted ? 'none' : '';
    if (offIcon) offIcon.style.display = state.muted ? '' : 'none';
  }

  function renderScene() {
    if (!hasDOM()) return;
    const canvas = el('scene-canvas');
    const stage = el('scene-stage');
    const level = getLevelById(state.currentRoom);
    if (!canvas || !level) return;

    hideHoverPlaque();
    if (stage) {
      stage.classList.toggle('hotspots-highlighted', state.highlightHotspots);
    }

    canvas.innerHTML = level.renderSvg(state);
    canvas.querySelectorAll('.hotspot').forEach(function (node) {
      const hsId = node.getAttribute('data-hotspot');
      const label = node.getAttribute('aria-label') || '';
      node.setAttribute('role', 'button');
      node.setAttribute('tabindex', '0');

      node.addEventListener('pointerenter', function (ev) {
        if (ev.pointerType === 'touch') return;
        showHoverPlaque(label);
        playSfx('playHover');
      });
      node.addEventListener('pointerleave', function () {
        hideHoverPlaque();
      });
      node.addEventListener('focus', function () {
        showHoverPlaque(label);
      });
      node.addEventListener('blur', function () {
        hideHoverPlaque();
      });

      node.addEventListener('click', function (ev) {
        playSfx('unlock');
        lastPointer = { x: ev.clientX, y: ev.clientY };
        spawnFx(ev.clientX, ev.clientY, 'click');
        clickHotspot(hsId);
      });
      node.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          playSfx('unlock');
          lastPointer = null;
          clickHotspot(hsId);
        }
      });
    });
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
        selText.textContent = 'Using: ' + (it ? it.name : state.selectedItem) + ' — tap object or another item';
        selBanner.hidden = false;
      } else {
        selText.textContent = '';
        selBanner.hidden = true;
      }
    }

    if (state.inventory.length === 0) {
      slots.innerHTML = '<div class="inv-empty">Your satchel is empty — collect useful tools inside the room.</div>';
      return;
    }

    slots.innerHTML = '';
    state.inventory.forEach(function (id) {
      const item = getItem(id);
      if (!item) return;
      const slot = root.document.createElement('div');
      slot.className = 'inv-slot' +
        (state.selectedItem === id ? ' selected' : '') +
        (newlyAddedItemId === id ? ' is-new' : '');
      slot.setAttribute('role', 'listitem');
      slot.setAttribute('tabindex', '0');
      slot.setAttribute('data-item-id', id);
      slot.setAttribute('aria-label', item.name + (state.selectedItem === id ? ' (selected)' : ''));

      slot.innerHTML =
        '<div class="inv-icon"><svg viewBox="0 0 48 48" aria-hidden="true">' + (item.iconInner || '') + '</svg></div>' +
        '<div class="inv-name">' + escapeHtml(item.name) + '</div>' +
        '<button type="button" class="inv-inspect" title="Inspect ' + escapeHtml(item.name) + '" aria-label="Inspect ' + escapeHtml(item.name) + '">?</button>';

      const inspectBtn = slot.querySelector('.inv-inspect');
      inspectBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        openItemInspectModal(id);
      });

      slot.addEventListener('click', function () {
        playSfx('unlock');
        selectItem(id);
      });
      slot.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          selectItem(id);
        }
      });

      slots.appendChild(slot);
    });
  }

  function renderMessageBar() {
    if (!hasDOM()) return;
    const bar = el('message-bar');
    const txt = el('message-text');
    if (bar && txt) {
      txt.textContent = state.lastMessage;
      bar.className = 'message-bar kind-' + (state.lastMessageKind || 'info');
    }
  }

  function renderAll() {
    renderHud();
    renderScene();
    renderInventory();
    renderMessageBar();
  }

  function toggleHotspots() {
    state.highlightHotspots = !state.highlightHotspots;
    saveState();
    playSfx('playClick');
    renderHud();
    const stage = el('scene-stage');
    if (stage) stage.classList.toggle('hotspots-highlighted', state.highlightHotspots);
  }

  function toggleSound() {
    state.muted = !state.muted;
    saveState();
    if (root.GameAudio) root.GameAudio.setMuted(state.muted);
    if (!state.muted) {
      playSfx('setRoomAmbience', state.currentRoom);
      playSfx('playClick');
    }
    renderHud();
  }

  function resetGame() {
    state = createFreshState();
    newlyAddedItemId = null;
    lastPointer = null;
    safeClearStorage();
    saveState();
    if (root.GameAudio) {
      root.GameAudio.setMuted(state.muted);
      root.GameAudio.setRoomAmbience(1);
    }
    renderAll();
    playSfx('playClick');
  }

  function bindGlobalUi() {
    if (!hasDOM()) return;
    const on = function (id, ev, fn) {
      const node = el(id);
      if (node) node.addEventListener(ev, fn);
    };

    on('btn-map', 'click', openMapModal);
    on('btn-journal', 'click', openJournalModal);
    on('btn-hint', 'click', openHintModal);
    on('btn-hotspots', 'click', toggleHotspots);
    on('btn-sound', 'click', toggleSound);
    on('btn-reset', 'click', openResetModal);
    on('btn-prev-room', 'click', function () {
      if (state.currentRoom > 1) goToRoom(state.currentRoom - 1);
    });
    on('btn-next-room', 'click', function () {
      goToRoom(state.currentRoom + 1);
    });
    on('btn-cancel-select', 'click', function () { selectItem(null); });
    on('message-dismiss', 'click', function () {
      const bar = el('message-bar');
      if (bar) bar.classList.add('hidden');
    });
    on('modal-close', 'click', closeModal);

    const overlay = el('modal-overlay');
    if (overlay) {
      overlay.addEventListener('click', function (ev) {
        if (ev.target === overlay) closeModal();
      });
    }

    root.document.addEventListener('pointerdown', function () {
      playSfx('setRoomAmbience', state.currentRoom);
      playSfx('unlock');
    }, { once: true });

    root.document.addEventListener('keydown', function (ev) {
      const tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
      if (ev.key === 'Escape') {
        if (modalOpen) {
          closeModal();
        } else if (state.selectedItem) {
          selectItem(null);
        }
        return;
      }
      if (tag === 'input' || tag === 'textarea' || modalOpen) return;
      const k = ev.key.toLowerCase();
      if (k === 'h') toggleHotspots();
      else if (k === 'j') openJournalModal();
      else if (k === 'm') openMapModal();
    });
  }

  function init(options) {
    const forceFresh = options && options.fresh;
    state = forceFresh ? createFreshState() : hydrateState(safeReadStorage());
    if (root.GameAudio) root.GameAudio.setMuted(state.muted);
    saveState();

    if (!initialized) {
      bindGlobalUi();
      initialized = true;
    }
    renderAll();
    return state;
  }

  root.EscapeEngine = {
    STORAGE_KEY: STORAGE_KEY,
    init: init,
    resetGame: resetGame,
    getState: function () { return state; },
    getLevels: getLevels,
    getLevelById: getLevelById,
    getItem: getItem,
    getSymbol: getSymbol,
    clickHotspot: clickHotspot,
    selectItem: selectItem,
    combineItems: combineItems,
    goToRoom: goToRoom,
    hasItem: hasItem,
    hasFlag: hasFlag,
    setFlag: setFlag,
    unlockRoom: unlockRoom,
    getActiveHint: getActiveHint,
    revealHintTier: revealHintTier,
    traceMirrorBeam: traceMirrorBeam,
    openHintModal: openHintModal,
    openJournalModal: openJournalModal,
    openMapModal: openMapModal,
    openVictoryModal: openVictoryModal,
    closeModal: closeModal,
    buildLevelApi: buildLevelApi,
    renderAll: renderAll
  };
})(typeof window !== 'undefined' ? window : globalThis);

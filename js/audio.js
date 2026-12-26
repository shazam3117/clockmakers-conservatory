/* Pure Web Audio API acoustic foley & per-room ambient soundscape engine — zero external files */
(function (root) {
  'use strict';

  let ctx = null;
  let masterGain = null;
  let reverbSend = null;
  let ambienceBus = null;
  let noiseBuffer = null;
  let muted = false;
  let currentRoom = 1;
  let activeAmbience = null;
  let lastHoverAt = 0;

  /* Create a warm conservatory acoustic chain:
     masterGain -> gentle low-pass (6500Hz) -> destination
     reverbSend -> slapback delay (130ms, 26% feedback through 2200Hz LP) -> masterGain */
  function ensureContext() {
    if (muted) return null;
    if (typeof root.AudioContext !== 'function' && typeof root.webkitAudioContext !== 'function') {
      return null;
    }
    try {
      if (!ctx) {
        const AudioCtx = root.AudioContext || root.webkitAudioContext;
        ctx = new AudioCtx();

        masterGain = ctx.createGain();
        masterGain.gain.value = 0.88;

        const warmth = ctx.createBiquadFilter();
        warmth.type = 'lowpass';
        warmth.frequency.value = 6500;
        warmth.Q.value = 0.5;
        masterGain.connect(warmth);
        warmth.connect(ctx.destination);

        /* Subtle glass-and-oak hall slapback reverb */
        reverbSend = ctx.createGain();
        reverbSend.gain.value = 0.24;
        const delay = ctx.createDelay(0.5);
        delay.delayTime.value = 0.135;
        const fbGain = ctx.createGain();
        fbGain.gain.value = 0.26;
        const damp = ctx.createBiquadFilter();
        damp.type = 'lowpass';
        damp.frequency.value = 2200;

        reverbSend.connect(delay);
        delay.connect(damp);
        damp.connect(fbGain);
        fbGain.connect(delay);
        damp.connect(masterGain);

        ambienceBus = ctx.createGain();
        ambienceBus.gain.value = 0.85;
        ambienceBus.connect(masterGain);

        /* Pre-generate a reusable 2-second soft pink-tinted noise buffer */
        const len = Math.max(1, Math.floor(ctx.sampleRate * 2));
        noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.048;
          b6 = white * 0.115926;
        }
      }
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        ctx.resume().catch(function () {});
      }
      return ctx;
    } catch (_err) {
      return null;
    }
  }

  function destNode(wet) {
    if (!masterGain) return null;
    return wet ? [masterGain, reverbSend] : [masterGain];
  }

  function connectOut(node, wetAmount) {
    if (!masterGain) return;
    node.connect(masterGain);
    if (wetAmount && reverbSend) {
      const send = ctx.createGain();
      send.gain.value = wetAmount;
      node.connect(send);
      send.connect(reverbSend);
    }
  }

  function tone(freq, duration, type, gainPeak, startOffset, freqEnd, wet) {
    const audio = ensureContext();
    if (!audio) return;
    try {
      const now = audio.currentTime + (startOffset || 0);
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (typeof freqEnd === 'number') {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainPeak || 0.12, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      connectOut(gain, wet === undefined ? 0.35 : wet);
      osc.start(now);
      osc.stop(now + duration + 0.04);
    } catch (_err) {
      /* no-op when audio output is unavailable */
    }
  }

  function noiseBurst(duration, filterType, freqStart, freqEnd, q, gainPeak, startOffset, wet) {
    const audio = ensureContext();
    if (!audio || !noiseBuffer) return;
    try {
      const now = audio.currentTime + (startOffset || 0);
      const src = audio.createBufferSource();
      src.buffer = noiseBuffer;
      const offset = Math.random() * Math.max(0, noiseBuffer.duration - duration - 0.05);
      const filter = audio.createBiquadFilter();
      filter.type = filterType || 'bandpass';
      filter.Q.value = q || 1.2;
      filter.frequency.setValueAtTime(freqStart || 1200, now);
      if (typeof freqEnd === 'number') {
        filter.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd), now + duration);
      }
      const gain = audio.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainPeak || 0.15, now + Math.min(0.025, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      src.connect(filter);
      filter.connect(gain);
      connectOut(gain, wet === undefined ? 0.2 : wet);
      src.start(now, offset, duration + 0.04);
    } catch (_err) {
      /* ignore */
    }
  }

  /* Soft clockwork tick helper for Rooms 1 & 3 */
  function softTick(high, peak) {
    const audio = ensureContext();
    if (!audio || !ambienceBus || muted) return;
    try {
      const now = audio.currentTime;
      const osc = audio.createOscillator();
      const g = audio.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(high ? 1180 : 880, now);
      osc.frequency.exponentialRampToValueAtTime(high ? 420 : 310, now + 0.028);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(peak || 0.032, now + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);
      osc.connect(g);
      g.connect(ambienceBus);
      osc.start(now);
      osc.stop(now + 0.045);

      if (noiseBuffer) {
        const ns = audio.createBufferSource();
        ns.buffer = noiseBuffer;
        const bp = audio.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = high ? 2600 : 1900;
        bp.Q.value = 3.0;
        const ng = audio.createGain();
        ng.gain.setValueAtTime(0.0001, now);
        ng.gain.linearRampToValueAtTime((peak || 0.032) * 1.15, now + 0.002);
        ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);
        ns.connect(bp);
        bp.connect(ng);
        ng.connect(ambienceBus);
        ns.start(now, Math.random() * 1.5, 0.03);
      }
    } catch (_err) {
      /* ignore */
    }
  }

  function stopAmbience() {
    if (!activeAmbience) return;
    const prev = activeAmbience;
    activeAmbience = null;
    prev.timers.forEach(function (id) {
      try { clearInterval(id); } catch (_e) {}
    });
    try {
      if (ctx && prev.gain) {
        const now = ctx.currentTime;
        prev.gain.gain.cancelScheduledValues(now);
        prev.gain.gain.setValueAtTime(Math.max(0.0001, prev.gain.gain.value), now);
        prev.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      }
      setTimeout(function () {
        prev.nodes.forEach(function (n) {
          try { if (typeof n.stop === 'function') n.stop(); } catch (_e) {}
          try { if (typeof n.disconnect === 'function') n.disconnect(); } catch (_e) {}
        });
        try { prev.gain.disconnect(); } catch (_e) {}
      }, 420);
    } catch (_err) {
      /* ignore */
    }
  }

  function startAmbience(roomId) {
    if (muted) return;
    const audio = ensureContext();
    if (!audio || !ambienceBus || !noiseBuffer) return;

    if (activeAmbience && activeAmbience.roomId === roomId) return;
    stopAmbience();

    try {
      const groupGain = audio.createGain();
      groupGain.gain.setValueAtTime(0.0001, audio.currentTime);
      groupGain.connect(ambienceBus);

      const nodes = [];
      const timers = [];

      function addLoopNoise(filterType, freq, q, vol, lfoHz, lfoDepth) {
        const src = audio.createBufferSource();
        src.buffer = noiseBuffer;
        src.loop = true;
        const flt = audio.createBiquadFilter();
        flt.type = filterType;
        flt.frequency.value = freq;
        flt.Q.value = q;
        const ng = audio.createGain();
        ng.gain.value = vol;
        src.connect(flt);
        flt.connect(ng);
        ng.connect(groupGain);
        nodes.push(src, flt, ng);
        if (lfoHz && lfoDepth) {
          const lfo = audio.createOscillator();
          const lg = audio.createGain();
          lfo.frequency.value = lfoHz;
          lg.gain.value = lfoDepth;
          lfo.connect(lg);
          lg.connect(flt.frequency);
          lfo.start();
          nodes.push(lfo, lg);
        }
        src.start(audio.currentTime, Math.random() * 1.2);
      }

      if (roomId === 1) {
        /* Entry Vestibule: warm hall air + distant slow grandfather tick-tock */
        addLoopNoise('lowpass', 360, 0.7, 0.11, 0.14, 70);
        let odd = true;
        timers.push(setInterval(function () {
          softTick(odd, 0.02);
          odd = !odd;
        }, 1250));
      } else if (roomId === 2) {
        /* Potting Gallery: gentle rain patter on conservatory glass + soft barrel drop */
        addLoopNoise('bandpass', 1420, 0.65, 0.19, 0.11, 320);
        addLoopNoise('lowpass', 420, 0.6, 0.10, 0.07, 90);
        timers.push(setInterval(function () {
          if (muted || Math.random() > 0.62) return;
          const f = 820 + Math.random() * 440;
          tone(f, 0.13, 'sine', 0.018, 0, f * 1.48, 0.55);
        }, 2300));
      } else if (roomId === 3) {
        /* Horology Workshop: cozy alternating escapement tick-tock */
        addLoopNoise('lowpass', 320, 0.6, 0.09, 0.09, 45);
        let tick = true;
        timers.push(setInterval(function () {
          softTick(tick, 0.036);
          tick = !tick;
        }, 680));
      } else if (roomId === 4) {
        /* Observatory: airy high-altitude glass-dome wind + faint crystal sparkle */
        addLoopNoise('bandpass', 620, 1.35, 0.14, 0.09, 240);
        timers.push(setInterval(function () {
          if (muted || Math.random() > 0.45) return;
          const notes = [1046.5, 1174.66, 1318.5, 1567.98];
          const f = notes[Math.floor(Math.random() * notes.length)];
          tone(f, 1.2, 'sine', 0.012, 0, undefined, 0.72);
        }, 3600));
      } else {
        /* Room 5 Garden Gate: warm twilight breeze + gentle evening shimmer */
        addLoopNoise('bandpass', 880, 0.85, 0.13, 0.12, 220);
        timers.push(setInterval(function () {
          if (muted || Math.random() > 0.5) return;
          const f = 659.25 + (Math.random() > 0.5 ? 130.8 : 0);
          tone(f, 1.4, 'sine', 0.014, 0, undefined, 0.65);
        }, 3400));
      }

      const targetVol = 0.36;
      groupGain.gain.exponentialRampToValueAtTime(targetVol, audio.currentTime + 0.65);
      activeAmbience = { roomId: roomId, gain: groupGain, nodes: nodes, timers: timers };
    } catch (_err) {
      /* ignore */
    }
  }

  function setRoomAmbience(roomId) {
    currentRoom = roomId || 1;
    if (!muted && ctx && ctx.state === 'running') {
      startAmbience(currentRoom);
    }
  }

  function setMuted(next) {
    muted = Boolean(next);
    if (muted) {
      stopAmbience();
    } else if (ctx) {
      ensureContext();
      startAmbience(currentRoom);
    }
  }

  function isMuted() {
    return muted;
  }

  function unlock() {
    const audio = ensureContext();
    if (audio && !muted) {
      startAmbience(currentRoom);
    }
  }

  /* Rich acoustic foley effects */
  function playClick() {
    noiseBurst(0.032, 'bandpass', 1800, 950, 1.6, 0.16, 0, 0.1);
    tone(340, 0.055, 'triangle', 0.08, 0, 180, 0.12);
  }

  function playHover() {
    if (muted) return;
    const nowMs = Date.now();
    if (nowMs - lastHoverAt < 95) return;
    lastHoverAt = nowMs;
    noiseBurst(0.018, 'bandpass', 2400, 1800, 2.5, 0.045, 0, 0.08);
    tone(680, 0.035, 'sine', 0.018, 0, 540, 0.08);
  }

  function playPaper() {
    noiseBurst(0.11, 'bandpass', 950, 2500, 1.1, 0.24, 0, 0.16);
    noiseBurst(0.14, 'bandpass', 2300, 1150, 1.2, 0.18, 0.075, 0.2);
  }

  function playMatchStrike() {
    noiseBurst(0.14, 'highpass', 3200, 1900, 0.9, 0.34, 0, 0.1);
    noiseBurst(0.28, 'lowpass', 420, 150, 0.7, 0.32, 0.11, 0.28);
    tone(190, 0.22, 'triangle', 0.05, 0.11, 110, 0.2);
  }

  function playWaterPour() {
    noiseBurst(0.42, 'bandpass', 1100, 1850, 1.0, 0.26, 0, 0.3);
    [520, 660, 740, 880, 960].forEach(function (f, i) {
      tone(f, 0.09, 'sine', 0.045, 0.06 + i * 0.07, f * 1.32, 0.38);
    });
  }

  function playGearTurn() {
    noiseBurst(0.036, 'bandpass', 2200, 1200, 2.4, 0.2, 0, 0.12);
    tone(420, 0.07, 'triangle', 0.085, 0, 240, 0.16);
    tone(980, 0.045, 'sine', 0.045, 0.006, 760, 0.2);
  }

  function playDoorCreak() {
    tone(125, 0.14, 'triangle', 0.11, 0, 72, 0.25);
    noiseBurst(0.07, 'lowpass', 620, 260, 1.5, 0.24, 0, 0.2);
    tone(295, 0.34, 'sine', 0.032, 0.06, 378, 0.45);
    tone(442, 0.26, 'triangle', 0.016, 0.1, 515, 0.45);
  }

  function playPrismBeam() {
    tone(880, 0.48, 'sine', 0.065, 0, undefined, 0.65);
    tone(1318.5, 0.42, 'sine', 0.045, 0.03, undefined, 0.72);
    tone(1760, 0.56, 'sine', 0.03, 0.05, undefined, 0.78);
  }

  function playPickup() {
    noiseBurst(0.08, 'bandpass', 1500, 2400, 1.1, 0.15, 0, 0.15);
    tone(587.33, 0.16, 'triangle', 0.11, 0.02, undefined, 0.35);
    tone(880, 0.26, 'sine', 0.11, 0.09, undefined, 0.5);
  }

  function playCombine() {
    playGearTurn();
    tone(392, 0.18, 'triangle', 0.1, 0.05, undefined, 0.4);
    tone(523.25, 0.22, 'triangle', 0.1, 0.13, undefined, 0.48);
    tone(659.25, 0.34, 'sine', 0.12, 0.22, undefined, 0.58);
  }

  function playUnlock() {
    tone(110, 0.14, 'triangle', 0.12, 0, 65, 0.2);
    noiseBurst(0.05, 'bandpass', 1800, 900, 2.0, 0.2, 0, 0.18);
    tone(329.63, 0.22, 'triangle', 0.11, 0.06, undefined, 0.42);
    tone(440, 0.26, 'triangle', 0.11, 0.13, undefined, 0.48);
    tone(554.37, 0.32, 'sine', 0.11, 0.2, undefined, 0.55);
    tone(659.25, 0.52, 'sine', 0.13, 0.28, undefined, 0.65);
  }

  /* Muted wooden double-knock / jammed latch rattle (no harsh sawtooth) */
  function playError() {
    noiseBurst(0.045, 'lowpass', 650, 280, 1.8, 0.26, 0, 0.14);
    tone(190, 0.09, 'triangle', 0.085, 0, 130, 0.15);
    noiseBurst(0.05, 'lowpass', 520, 220, 1.8, 0.22, 0.11, 0.14);
    tone(152, 0.12, 'triangle', 0.085, 0.11, 108, 0.15);
  }

  function playBloom() {
    noiseBurst(0.32, 'bandpass', 1600, 3200, 0.9, 0.18, 0, 0.3);
    [392, 493.88, 587.33, 783.99, 987.77, 1174.66].forEach(function (f, i) {
      tone(f, 0.55, 'sine', 0.075, i * 0.06, undefined, 0.62);
    });
  }

  /* Bell pitches strictly ordered by physical bell size:
     Index 0 (Bell I, Med-Large)   = D4 (293.66 Hz)
     Index 1 (Bell II, Smallest)   = B4 (493.88 Hz) — highest pitch
     Index 2 (Bell III, Largest)   = A3 (220.00 Hz) — deepest pitch
     Index 3 (Bell IV, Med-Small)  = G4 (392.00 Hz)
     Cast-bronze bell synthesis with clapper attack + inharmonic partials. */
  const BELL_FREQS = [293.66, 493.88, 220.0, 392.0];

  function playBell(index) {
    const base = BELL_FREQS[index] || 440;
    noiseBurst(0.025, 'bandpass', base * 4.5, base * 3.0, 3.0, 0.16, 0, 0.25);
    tone(base, 1.45, 'sine', 0.15, 0, undefined, 0.62);
    tone(base * 2.0, 0.85, 'sine', 0.055, 0, undefined, 0.55);
    tone(base * 2.76, 0.48, 'sine', 0.032, 0, undefined, 0.5);
    tone(base * 4.07, 0.26, 'sine', 0.018, 0, undefined, 0.42);
  }

  function playChime() {
    const seq = [523.25, 659.25, 587.33, 392.0];
    seq.forEach(function (f, i) {
      tone(f, 1.1, 'sine', 0.11, i * 0.28, undefined, 0.65);
      tone(f * 2.0, 0.48, 'sine', 0.03, i * 0.28, undefined, 0.58);
      tone(f * 0.5, 0.9, 'triangle', 0.035, i * 0.28, undefined, 0.45);
    });
  }

  function playVictory() {
    const notes = [
      { f: 523.25, t: 0.0, d: 0.36 },
      { f: 659.25, t: 0.16, d: 0.36 },
      { f: 783.99, t: 0.32, d: 0.42 },
      { f: 1046.5, t: 0.5, d: 0.95 },
      { f: 783.99, t: 0.72, d: 0.48 },
      { f: 1046.5, t: 0.94, d: 1.55 }
    ];
    notes.forEach(function (n) {
      tone(n.f, n.d, 'sine', 0.11, n.t, undefined, 0.72);
      tone(n.f * 2, n.d * 0.55, 'sine', 0.025, n.t, undefined, 0.65);
      tone(n.f * 0.5, n.d, 'triangle', 0.045, n.t, undefined, 0.45);
    });
  }

  function playCameraMove() {
    noiseBurst(0.14, 'bandpass', 580, 1150, 0.9, 0.14, 0, 0.12);
    tone(190, 0.11, 'sine', 0.03, 0, 140, 0.12);
  }

  function playScrewTurn() {
    noiseBurst(0.038, 'bandpass', 2600, 1600, 3.0, 0.18, 0, 0.15);
    tone(720, 0.055, 'triangle', 0.06, 0, 520, 0.15);
    noiseBurst(0.035, 'bandpass', 2900, 1800, 3.0, 0.16, 0.09, 0.15);
    tone(790, 0.055, 'triangle', 0.055, 0.09, 590, 0.15);
  }

  function playSnip() {
    noiseBurst(0.045, 'highpass', 3600, 2200, 1.4, 0.28, 0, 0.14);
    tone(1480, 0.05, 'triangle', 0.07, 0, 620, 0.1);
  }

  function playSpringWind(step) {
    const pitch = 360 + (step || 1) * 95;
    noiseBurst(0.04, 'bandpass', 2100, 1400, 2.2, 0.18, 0, 0.15);
    tone(pitch, 0.09, 'triangle', 0.085, 0, pitch * 1.18, 0.2);
    tone(pitch * 2, 0.06, 'sine', 0.03, 0.02, undefined, 0.22);
  }

  root.GameAudio = {
    unlock: unlock,
    setMuted: setMuted,
    isMuted: isMuted,
    setRoomAmbience: setRoomAmbience,
    playClick: playClick,
    playHover: playHover,
    playCameraMove: playCameraMove,
    playScrewTurn: playScrewTurn,
    playSnip: playSnip,
    playSpringWind: playSpringWind,
    playPaper: playPaper,
    playMatchStrike: playMatchStrike,
    playWaterPour: playWaterPour,
    playGearTurn: playGearTurn,
    playDoorCreak: playDoorCreak,
    playPrismBeam: playPrismBeam,
    playPickup: playPickup,
    playCombine: playCombine,
    playUnlock: playUnlock,
    playError: playError,
    playBloom: playBloom,
    playBell: playBell,
    playChime: playChime,
    playVictory: playVictory
  };
})(typeof window !== 'undefined' ? window : globalThis);

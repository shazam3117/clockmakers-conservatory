/* Pure Web Audio API synthesizer — zero external files */
(function (root) {
  'use strict';

  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (typeof root.AudioContext !== 'function' && typeof root.webkitAudioContext !== 'function') {
      return null;
    }
    try {
      if (!ctx) {
        const AudioCtx = root.AudioContext || root.webkitAudioContext;
        ctx = new AudioCtx();
      }
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        ctx.resume().catch(function () {});
      }
      return ctx;
    } catch (_err) {
      return null;
    }
  }

  function tone(freq, duration, type, gainPeak, startOffset, freqEnd) {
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
      gain.gain.linearRampToValueAtTime(gainPeak || 0.12, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    } catch (_err) {
      /* no-op when audio output is unavailable */
    }
  }

  function setMuted(next) {
    muted = Boolean(next);
  }

  function isMuted() {
    return muted;
  }

  function unlock() {
    ensureContext();
  }

  function playClick() {
    tone(520, 0.06, 'triangle', 0.08, 0, 380);
  }

  function playPickup() {
    tone(587.33, 0.12, 'triangle', 0.11, 0);
    tone(880, 0.18, 'sine', 0.12, 0.07);
  }

  function playCombine() {
    tone(392, 0.14, 'triangle', 0.1, 0);
    tone(523.25, 0.16, 'triangle', 0.1, 0.09);
    tone(659.25, 0.24, 'sine', 0.12, 0.18);
  }

  function playUnlock() {
    tone(329.63, 0.14, 'triangle', 0.12, 0);
    tone(440, 0.16, 'triangle', 0.12, 0.08);
    tone(554.37, 0.18, 'sine', 0.12, 0.16);
    tone(659.25, 0.34, 'sine', 0.14, 0.24);
  }

  function playError() {
    tone(220, 0.14, 'sawtooth', 0.05, 0, 175);
    tone(165, 0.18, 'triangle', 0.06, 0.09, 130);
  }

  function playBloom() {
    [392, 493.88, 587.33, 783.99, 987.77].forEach(function (f, i) {
      tone(f, 0.32, 'sine', 0.08, i * 0.065);
    });
  }

  /* Bell pitches strictly ordered by physical bell size:
     Index 0 (Bell I, Med-Large)   = D4 (293.66 Hz)
     Index 1 (Bell II, Smallest)   = B4 (493.88 Hz) — highest pitch
     Index 2 (Bell III, Largest)   = A3 (220.00 Hz) — deepest pitch
     Index 3 (Bell IV, Med-Small)  = G4 (392.00 Hz)
     Smallest→Largest sequence II, IV, I, III plays a descending musical chime. */
  const BELL_FREQS = [293.66, 493.88, 220.0, 392.0];

  function playBell(index) {
    const base = BELL_FREQS[index] || 440;
    tone(base, 0.85, 'sine', 0.15, 0);
    tone(base * 2.0, 0.45, 'triangle', 0.05, 0);
    tone(base * 3.01, 0.22, 'sine', 0.03, 0);
  }

  function playChime() {
    tone(523.25, 0.65, 'sine', 0.11, 0);
    tone(659.25, 0.65, 'sine', 0.1, 0.28);
    tone(587.33, 0.7, 'sine', 0.1, 0.56);
    tone(392.0, 1.0, 'sine', 0.12, 0.84);
  }

  function playVictory() {
    const notes = [
      { f: 523.25, t: 0.0, d: 0.22 },
      { f: 659.25, t: 0.16, d: 0.22 },
      { f: 783.99, t: 0.32, d: 0.24 },
      { f: 1046.5, t: 0.5, d: 0.62 },
      { f: 783.99, t: 0.72, d: 0.26 },
      { f: 1046.5, t: 0.94, d: 0.95 }
    ];
    notes.forEach(function (n) {
      tone(n.f, n.d, 'sine', 0.12, n.t);
      tone(n.f / 2, n.d, 'triangle', 0.05, n.t);
    });
  }

  root.GameAudio = {
    unlock: unlock,
    setMuted: setMuted,
    isMuted: isMuted,
    playClick: playClick,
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

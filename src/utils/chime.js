// Warm, gentle Web Audio API chimes (no harsh buzzers, zero external audio files)

let audioCtx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playNote(freq, startOffset, duration, volume = 0.08) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSoftTap(enabled = true) {
  if (!enabled) return;
  playNote(523.25, 0, 0.12, 0.05); // C5 soft wood-like chime
}

export function playGentleSuccess(enabled = true) {
  if (!enabled) return;
  playNote(523.25, 0, 0.18, 0.06); // C5
  playNote(659.25, 0.09, 0.22, 0.06); // E5
}

export function playScenarioComplete(enabled = true) {
  if (!enabled) return;
  playNote(523.25, 0, 0.22, 0.06); // C5
  playNote(659.25, 0.11, 0.24, 0.06); // E5
  playNote(783.99, 0.22, 0.32, 0.065); // G5
  playNote(1046.5, 0.34, 0.45, 0.06); // C6
}

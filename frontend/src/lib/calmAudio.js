// Procedural Web Audio API soundscape: soft meadow breeze + gentle pentatonic chime
let audioCtx = null;
let masterGain = null;
let chimeTimer = null;
let noiseSource = null;

const PENTATONIC_HZ = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];

function playSoftChime() {
  if (!audioCtx || !masterGain || audioCtx.state !== 'running') return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  const freq = PENTATONIC_HZ[Math.floor(Math.random() * PENTATONIC_HZ.length)];

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.035, now + 0.4);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.6);

  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(now);
  osc.stop(now + 3.8);
}

export function startCalmSoundscape() {
  if (typeof window === 'undefined') return false;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return false;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  masterGain = audioCtx.createGain();
  masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  masterGain.gain.exponentialRampToValueAtTime(0.5, audioCtx.currentTime + 1.2);
  masterGain.connect(audioCtx.destination);

  // Soft filtered brown-like noise for a calm meadow breeze
  const bufferSize = audioCtx.sampleRate * 3;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const output = buffer.getChannelData(0);
  let lastOut = 0.0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    output[i] = (lastOut + 0.02 * white) / 1.02;
    lastOut = output[i];
    output[i] *= 0.85;
  }

  noiseSource = audioCtx.createBufferSource();
  noiseSource.buffer = buffer;
  noiseSource.loop = true;

  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(360, audioCtx.currentTime);

  const breezeGain = audioCtx.createGain();
  breezeGain.gain.setValueAtTime(0.06, audioCtx.currentTime);

  noiseSource.connect(filter);
  filter.connect(breezeGain);
  breezeGain.connect(masterGain);
  noiseSource.start();

  playSoftChime();
  chimeTimer = window.setInterval(() => {
    if (Math.random() > 0.35) playSoftChime();
  }, 4200);

  return true;
}

export function stopCalmSoundscape() {
  if (chimeTimer) {
    clearInterval(chimeTimer);
    chimeTimer = null;
  }
  if (noiseSource) {
    try {
      noiseSource.stop();
    } catch {
      // ignore already stopped
    }
    noiseSource = null;
  }
  if (audioCtx && masterGain) {
    try {
      masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.35);
    } catch {
      // ignore
    }
  }
}

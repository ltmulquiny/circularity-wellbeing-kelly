// Procedurally generated ambient soundscape (a quiet, slowly-breathing
// low pad) — no licensed/sourced audio files, generated on-device via Web
// Audio so it works fully offline. Subtle and loopable by construction
// (oscillators run continuously until stopped).

let ctx = null;
let masterGain = null;
let nodes = [];

export function startAmbient() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    ctx = new Ctx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(ctx.destination);
    masterGain.gain.linearRampToValueAtTime(0.045, ctx.currentTime + 3);

    const freqs = [110, 164.81, 220]; // low open interval, calm and unresolved
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      const gain = ctx.createGain();
      gain.gain.value = 1 / freqs.length;
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start();
      nodes.push(osc);

      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.045 + i * 0.008;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.12;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      lfo.start();
      nodes.push(lfo);
    });
  } catch (e) {
    // Web Audio unavailable — session continues silently, text still shows.
  }
}

export function stopAmbient() {
  if (!ctx || !masterGain) return;
  try {
    const closingCtx = ctx;
    const closingNodes = nodes;
    masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2);
    setTimeout(() => {
      closingNodes.forEach((n) => {
        try {
          n.stop();
        } catch (e) {
          // already stopped
        }
      });
      try {
        closingCtx.close();
      } catch (e) {
        // ignore
      }
    }, 1300);
  } catch (e) {
    // ignore
  }
  ctx = null;
  masterGain = null;
  nodes = [];
}

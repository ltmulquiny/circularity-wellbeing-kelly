// Shared voice-guidance pipeline built on the browser's Speech Synthesis
// API (no server, no pre-generated files — see project notes on why).
// Used by guided Sit and, later, voice-guided wind-down.

export function isVoiceSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function pickVoice() {
  const voices = window.speechSynthesis.getVoices();
  return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) || voices[0] || null;
}

export function speakLine(text, { rate = 0.85, pitch = 1 } = {}) {
  return new Promise((resolve) => {
    if (!isVoiceSupported() || !text) {
      resolve();
      return;
    }
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = rate;
      utter.pitch = pitch;
      const voice = pickVoice();
      if (voice) utter.voice = voice;
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    } catch (e) {
      resolve();
    }
  });
}

export function cancelSpeech() {
  if (isVoiceSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      // ignore
    }
  }
}

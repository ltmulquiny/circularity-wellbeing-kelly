// Keeps the screen awake during active sessions (wind-down, breath
// protocols, in-progress workouts). Released on session end or when the
// tab is backgrounded; re-acquired automatically if the user returns to a
// still-active session. No effect anywhere else — normal phone lock
// behavior applies outside these sessions.

let wakeLock = null;
let sessionActive = false;

async function requestLock() {
  try {
    if ('wakeLock' in navigator) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => {
        wakeLock = null;
      });
    }
  } catch (e) {
    // Wake Lock unavailable or denied — fail silently, screen locks normally.
  }
}

export async function startWakeSession() {
  sessionActive = true;
  await requestLock();
}

export async function endWakeSession() {
  sessionActive = false;
  if (wakeLock) {
    try {
      await wakeLock.release();
    } catch (e) {
      // already released
    }
    wakeLock = null;
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && sessionActive && !wakeLock) {
      requestLock();
    }
  });
}

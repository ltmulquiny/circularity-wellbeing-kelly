// Applies an appearance choice ('system' | 'light' | 'dark') to the
// document and caches it in localStorage for an instant, flash-free
// theme on the next cold load (see the inline script in index.html).
export function applyTheme(theme) {
  if (theme === 'light' || theme === 'dark') {
    document.documentElement.setAttribute('data-theme', theme);
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  try {
    if (theme === 'light' || theme === 'dark') {
      localStorage.setItem('circularity-theme-kelly', theme);
    } else {
      localStorage.removeItem('circularity-theme-kelly');
    }
  } catch (e) {
    // localStorage unavailable — theme still applies for this session.
  }
}

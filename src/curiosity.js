import { getThemeForDate } from './content.js';
import { CURIOSITY_CARDS } from './curiosity-content.js';

// Cards tagged with the current week's Stoic theme get extra weight in the
// pool (shown up 4x as often as an untagged card), so the daily curiosity
// card leans toward what the week is already about without excluding the
// other categories.
function poolForTheme(themeId) {
  const weighted = [];
  CURIOSITY_CARDS.forEach((card) => {
    const weight = card.themeId === themeId ? 4 : 1;
    for (let i = 0; i < weight; i++) weighted.push(card);
  });
  return weighted;
}

export function getCuriosityCardForDate(date = new Date()) {
  const { theme, dayIdx } = getThemeForDate(date);
  const pool = poolForTheme(theme.id);
  const idx = ((dayIdx % pool.length) + pool.length) % pool.length;
  return pool[idx];
}

export function cardById(id) {
  return CURIOSITY_CARDS.find((c) => c.id === id);
}

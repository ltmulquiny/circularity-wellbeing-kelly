// Small original line-icon set, 24x24, stroke=currentColor.

function svg(inner) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

export const ICONS = {
  today: svg('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>'),
  journal: svg(
    '<rect x="5" y="4" width="14" height="16" rx="2"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>'
  ),
  nourish: svg(
    '<path d="M12 21c-4-1-7-5-7-10 0-3 2-6 7-7 5 1 7 4 7 7 0 5-3 9-7 10z"/><line x1="12" y1="21" x2="12" y2="6"/>'
  ),
  move: svg(
    '<circle cx="12" cy="5" r="2"/><line x1="12" y1="7" x2="12" y2="14"/><line x1="12" y1="9" x2="7" y2="12"/><line x1="12" y1="9" x2="17" y2="7"/><line x1="12" y1="14" x2="8" y2="20"/><line x1="12" y1="14" x2="16" y2="19"/>'
  ),
  breathe: svg('<circle cx="12" cy="12" r="8"/><path d="M8 12c1-3 2-3 4 0s3 3 4 0"/>'),
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>',
  progress: svg('<line x1="5" y1="19" x2="5" y2="11"/><line x1="12" y1="19" x2="12" y2="6"/><line x1="19" y1="19" x2="19" y2="14"/>'),
};

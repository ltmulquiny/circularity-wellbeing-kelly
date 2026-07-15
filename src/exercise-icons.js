// Compact line-art pose illustrations, one per movement pattern (not per
// exercise — many exercises share a pattern, e.g. Bench Press and a
// push-up are both a "push" pose). Simple, abstract, consistent style so
// any card can be understood in a glance.

function svg(inner) {
  return `<svg viewBox="0 0 100 80" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

export const POSES = {
  push: svg(
    '<circle cx="18" cy="24" r="7"/><line x1="24" y1="28" x2="72" y2="52"/><line x1="38" y1="34" x2="30" y2="54"/><line x1="72" y1="52" x2="88" y2="40"/><line x1="72" y1="52" x2="86" y2="58"/><line x1="8" y1="66" x2="92" y2="66"/>'
  ),
  pull: svg(
    '<line x1="15" y1="12" x2="85" y2="12"/><circle cx="50" cy="26" r="7"/><line x1="50" y1="33" x2="50" y2="55"/><line x1="50" y1="38" x2="30" y2="14"/><line x1="50" y1="38" x2="70" y2="14"/><line x1="50" y1="55" x2="38" y2="70"/><line x1="50" y1="55" x2="62" y2="70"/>'
  ),
  squat: svg(
    '<circle cx="50" cy="14" r="7"/><line x1="50" y1="21" x2="50" y2="40"/><line x1="50" y1="26" x2="34" y2="34"/><line x1="50" y1="26" x2="66" y2="34"/><line x1="50" y1="40" x2="34" y2="52"/><line x1="34" y1="52" x2="38" y2="70"/><line x1="50" y1="40" x2="66" y2="52"/><line x1="66" y1="52" x2="62" y2="70"/><line x1="8" y1="70" x2="92" y2="70"/>'
  ),
  hinge: svg(
    '<circle cx="24" cy="22" r="7"/><line x1="28" y1="27" x2="58" y2="46"/><line x1="58" y1="46" x2="58" y2="68"/><line x1="58" y1="52" x2="76" y2="52"/><line x1="28" y1="30" x2="14" y2="42"/><line x1="8" y1="70" x2="92" y2="70"/>'
  ),
  core: svg(
    '<circle cx="14" cy="30" r="7"/><line x1="20" y1="32" x2="86" y2="48"/><line x1="20" y1="32" x2="16" y2="50"/><line x1="86" y1="48" x2="90" y2="34"/><line x1="86" y1="48" x2="92" y2="60"/><line x1="8" y1="66" x2="92" y2="66"/>'
  ),
  hang: svg(
    '<line x1="15" y1="10" x2="85" y2="10"/><circle cx="50" cy="24" r="7"/><line x1="50" y1="12" x2="34" y2="10"/><line x1="50" y1="12" x2="66" y2="10"/><line x1="50" y1="31" x2="50" y2="60"/><line x1="50" y1="60" x2="40" y2="72"/><line x1="50" y1="60" x2="60" y2="72"/>'
  ),
  curl: svg(
    '<circle cx="30" cy="16" r="7"/><line x1="30" y1="23" x2="30" y2="50"/><line x1="30" y1="30" x2="52" y2="40"/><line x1="52" y1="40" x2="46" y2="18"/><circle cx="46" cy="14" r="5"/><line x1="30" y1="50" x2="22" y2="70"/><line x1="30" y1="50" x2="38" y2="70"/>'
  ),
  calf: svg(
    '<circle cx="50" cy="12" r="7"/><line x1="50" y1="19" x2="50" y2="50"/><line x1="50" y1="28" x2="34" y2="34"/><line x1="50" y1="28" x2="66" y2="34"/><line x1="50" y1="50" x2="44" y2="68"/><line x1="50" y1="50" x2="56" y2="68"/><line x1="40" y1="70" x2="60" y2="70"/>'
  ),
};

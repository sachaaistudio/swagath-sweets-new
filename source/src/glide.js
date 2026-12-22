// Gives the mouse wheel a soft glide over the whole page. Touch, the keyboard and the scrollbar keep the browser's own scrolling.
export function glider(calm) {
  let to = scrollY, at = scrollY, set = scrollY, on = false, trip = null;
  const end = () => document.documentElement.scrollHeight - innerHeight, put = y => { at = y; scrollTo({ top: y, behavior: 'instant' }); set = scrollY; };
  const inner = e => { for (let n = e.target; n && n !== document.body; n = n.parentElement) if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return true; };
  if (!calm) addEventListener('wheel', e => {
    if (e.ctrlKey || e.shiftKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || document.querySelector('dialog[open]') || inner(e)) return;
    e.preventDefault(); if (!on || trip) { trip = null; at = to = scrollY; set = scrollY; on = true; }
    to = Math.min(end(), Math.max(0, to + e.deltaY * (e.deltaMode === 1 ? 36 : e.deltaMode === 2 ? innerHeight : 1)));
  }, { passive: false });
  ['touchstart', 'pointerdown', 'keydown'].forEach(t => addEventListener(t, () => { on = false; trip = null; }, { passive: true }));
  return {
    get moving() { return on; },
    go(y) { // a planned trip, for buttons and links: leaves and arrives softly
      y = Math.min(end(), Math.max(0, y)); if (calm) return scrollTo({ top: y, behavior: 'instant' });
      trip = { from: scrollY, to: y, t: 0, len: Math.min(1.5, .55 + Math.abs(y - scrollY) / innerHeight * .13) }; set = scrollY; on = true;
    },
    update(dt) {
      if (!on) return; if (Math.abs(scrollY - set) > 2) { on = false; trip = null; return; } // something else moved the page: let it
      if (trip) { trip.t = Math.min(1, trip.t + dt / trip.len); const t = trip.t, k = t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2; put(trip.from + (trip.to - trip.from) * k); if (t === 1) { on = false; trip = null; } return; }
      const d = to - at; if (Math.abs(d) < .4) { put(to); on = false; return; } put(at + d * (1 - Math.exp(-dt * 8.5)));
    },
  };
}

// Scroll animation for everything below the 3D stage. All of it follows the scroll position, forwards and back.
import { clamp, step, mix } from './textures.js';

const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const out = t => 1 - (1 - t) ** 3;
const words = el => { el.innerHTML = el.textContent.split(' ').map(w => `<span class="w"><i>${w}</i></span>`).join(' '); return $$('i', el); };
export function motion(calm) {
  const shopH = $('.shophead h2'), shopP = $('.shophead p'); let cards = [];
  const best = $('.best'), bWords = words($('h2', best)), dishes = $$('li', best).map(el => ({ el, img: $('img', el) }));
  const visit = $('.visit'), room = $('.room'), vh2 = $('h2', visit), facts = $$('dl>div', visit), mark = $('.mark'), word = $('.word', mark), tag = $('.tag');
  let H = 1, W = 1, narrow = false, last = null;

  const top = el => { let y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y; }; // ignores transforms, so nothing measures its own movement
  function measure() {
    H = innerHeight; W = document.documentElement.clientWidth; narrow = W <= 820; last = null; cards = $$('.card').map(el => ({ el, photo: $('.photo', el), wide: !!el.closest('.wide') })); // the shop swaps its cards when another group is picked
    const base = $('.pin').clientHeight, extra = calm ? 0 : base * 1.15, h = room.offsetHeight; // base ignores a phone's address bar coming and going, so the page never changes length mid-scroll
    room.style.top = Math.min(0, base - h) + 'px'; visit.style.height = h + extra + 'px';
    shopH.y = top(shopH); cards.forEach(c => { c.y = top(c.el); c.h = c.el.offsetHeight; c.side = narrow ? 0 : clamp((c.el.offsetLeft + c.el.offsetWidth / 2) / W * 2 - 1, -1, 1); });
    best.y = top(best); dishes.forEach((d, i) => { d.y = top(d.el); d.h = d.el.offsetHeight; d.col = narrow ? i % 2 : i; });
    visit.y = top(visit); visit.run = extra; visit.lead = Math.max(0, h - base);
    word.h = word.offsetHeight; tag.h = tag.offsetHeight;
  }
  // 0 while `y` is still below `a` screens from the top, 1 once it has climbed to `b`
  const at = (Y, y, a, b) => calm ? 1 : clamp((a - (y - Y) / H) / (a - b));
  const rise = (els, p, spread = .5) => els.forEach((el, i) => { const t = out(clamp((p * (1 + spread) - i / els.length * spread))); el.style.transform = `translateY(${(1 - t) * 112}%) rotate(${(1 - t) * 7}deg)`; });

  function draw(Y) {
    if (Y === last) return; last = Y;
    const seen = (y, h) => y < Y + H * 1.3 && y + h > Y - H * .3;
    // Shop: the heading opens outwards, then the cards are dealt in and their photos drift inside the frames
    { const p = out(at(Y, shopH.y, 1, .55)); shopH.style.transform = `translateX(${(p - 1) * 30}vw)`; shopP.style.transform = narrow ? '' : `translateX(${(1 - p) * 30}vw)`; shopP.style.opacity = p; }
    cards.forEach((c, i) => {
      if (!seen(c.y, c.h)) return;
      const side = narrow ? (i % 2 ? 1 : -1) : c.side, p = out(at(Y, c.y + (narrow ? 0 : (side + 1) * H * .05), 1.08, .62)), k = 1 - p;
      c.el.style.transform = k ? `translate(${side * k * (narrow ? 40 : 120)}px,${k * H * .2}px) rotate(${(side || .35) * k * 9}deg)` : '';
      c.photo.style.translate = calm ? '' : `0 ${((c.y - Y + c.h / 2) / H - .5) * (c.wide ? -4 : -7)}%`;
      c.photo.style.scale = calm ? '' : c.wide ? mix(1.3, 1.09, p) : mix(1.4, 1.14, p);
    });
    // Bestsellers: the name climbs in, then the four are served one after another and keep tilting gently as you scroll past
    if (seen(best.y, best.offsetHeight)) {
      rise(bWords, at(Y, best.y, .85, .4));
      dishes.forEach((d, i) => {
        const p = out(at(Y, d.y + d.col * H * .07, 1.05, .55)), k = 1 - p, way = i % 2 ? 1 : -1;
        d.el.style.opacity = clamp(p * 2); d.el.style.transform = k ? `translateY(${k * H * .3}px)` : '';
        d.img.style.transform = calm ? '' : `rotate(${way * (k * 16 + ((d.y - Y + d.h / 2) / H - .5) * 7)}deg) scale(${mix(.7, 1, p)})`;
      });
    }
    // The end: the room holds still while the whole word Swagath slowly rises into place
    if (seen(visit.y, visit.offsetHeight)) {
      const a = out(at(Y, visit.y, .75, .1)); vh2.style.transform = `scale(${mix(.6, 1, a)})`; vh2.style.opacity = clamp(a * 1.5);
      facts.forEach((f, i) => { const t = out(clamp(at(Y, visit.y, .5, 0) * 1.5 - i * .25)); f.style.transform = `translateY(${(1 - t) * 50}px)`; f.style.opacity = t; });
      const q = calm ? 1 : clamp((Y - visit.y - visit.lead + H * .3) / (visit.run + H * .28));
      word.style.transform = `translateY(${(1 - q) ** 1.6 * (word.h * 1.05 + tag.h)}px)`; tag.style.opacity = clamp((q - .72) / .2); // follows the scroll closely, easing only as it settles
    }
  }
  let y = scrollY; measure(); draw(y);
  new ResizeObserver(measure).observe($('main')); addEventListener('resize', measure); document.fonts.ready.then(measure);
  return { update(dt) { y += (scrollY - y) * (calm ? 1 : 1 - Math.exp(-dt * 11)); if (Math.abs(scrollY - y) < .4) y = scrollY; draw(y); }, jump() { y = scrollY; draw(y); }, refresh() { measure(); draw(y); } };
}

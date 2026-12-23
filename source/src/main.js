import './style.css';
import * as THREE from 'three';
import { PRODUCTS, GROUPS, groupOf, BEST, packsOf, SHOP } from './products.js';
import laddu from './img/cut-laddu.webp';
import jamun from './img/cut-jamun.webp';
import katli from './img/cut-katli.webp';
import mysore from './img/cut-mysore.webp';
import logo from './img/swagath-logo.inline.webp';
import logoLight from './img/swagath-logo-light.inline.webp'; // cream lettering, for dark backgrounds
import { cart, change, onCart, money, priceOf, billNo, endBill } from './cart.js';
import { barcode } from './receipt.js';
import { favs, isFav, toggleFav, onFavs } from './favs.js';
import { search } from './search.js';
import { Stage } from './stage.js';
import { motion } from './motion.js';
import { glider } from './glide.js';
import { clamp, step, hex, mix, mix3 } from './textures.js';

const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lite = matchMedia('(max-width: 820px)').matches || (navigator.hardwareConcurrency || 8) <= 4;
const shown = PRODUCTS.filter(p => p.stage && p.model).sort((a, b) => (a.order || 0) - (b.order || 0));
const sets = GROUPS.filter(g => g.model).map(g => { // gift groups stand on the stage after the sweets; a click opens the group in the shop
  const all = PRODUCTS.filter(p => groupOf(p) === g.id), low = Math.min(...all.map(p => p.price || Infinity));
  return { ...g, set: g.id, bg: '#5A0F1E', ink: '#FFEFC9', pop: '#FFC72C', html: `<h3>${g.name}</h3><p>${g.line}</p><div class="buy"><span>${low < Infinity ? `From ${money(low)}<small>${all.length} to choose from</small>` : `Made to order<small>${all.length} styles</small>`}</span><button class="btn add" type="button" data-open="${g.id}">See ${g.id === 'hampers' ? 'hampers' : `all ${all.length}`}</button></div>` };
});
const acts = [...shown, ...sets]; // everything that takes a turn on the stage
const HEART = $('.favbtn .ic').outerHTML;
const heart = p => `<button class="heart" type="button" data-fav="${p.id}" aria-pressed="${isFav(p.id)}" aria-label="Favourite ${p.name}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2C5.6 15.6 3 12.6 3 9.1 3 6.4 5.1 4.4 7.6 4.4c1.8 0 3.4 1 4.4 2.7 1-1.7 2.6-2.7 4.4-2.7 2.5 0 4.6 2 4.6 4.7 0 3.5-2.6 6.5-9 11.1Z"/></svg></button>`;
const buy = p => `<div class="buy"><span>${money(p.price)}<small>for 250 g</small></span>${heart(p)}<button class="btn ${p.bg === '#FFC72C' ? '' : 'add'}" type="button" data-add="${p.id}:250">Add to cart</button></div>`;

/* ---------- Beats of the 3D scroll ---------- */
const beats = [
  { word: 'Swagath', bg: '#FFEFC9', ink: '#2B1A14', pop: '#5A0F1E', html: `<h1>Swagath Sweets</h1><p>Swagath means welcome. We say it with ghee, sugar and a warm plate.</p><a class="btn" href="#shop">Shop sweets</a>` },
  ...shown.map(p => ({ ...p, html: `<h3>${p.name}</h3><p>${p.line}</p>${buy(p)}` })), ...sets,
].map(b => ({ ...b, _bg: hex(b.bg), _ink: hex(b.ink), _glow: { '#5A0F1E': 1 }[b.bg] || 0 }));
const LAST = beats.length - 1, UNITS = LAST + .35;

const stageEl = $('.stage'), pin = $('.pin'), view = $('.view'), canvas = $('canvas'), wordsEl = $('.words'), copyEl = $('.copy'), picker = $('.picker');
const STEP = 120; // scroll (vh) from one item to the next: more means slower, the page only ever moves as far as the visitor scrolls
const MELT = 85; // extra scroll (vh) after the last sweet, while the dark stage turns into the white shop
stageEl.style.height = UNITS * STEP + MELT + 100 + 'vh';
const geo = { top: 0, h: 1, view: 1 }; // measured in fit(), so scrolling never has to ask the page for its layout. `view` ignores a phone's address bar coming and going
wordsEl.innerHTML = beats.map(b => `<span style="color:${b.pop}">${b.word}</span>`).join('');
copyEl.innerHTML = beats.map(b => `<div>${b.html}</div>`).join('');
picker.innerHTML = acts.map((p, i) => `<button type="button" data-beat="${i + 1}">${p.word}</button>`).join('');
const words = $$('span', wordsEl), copies = [...copyEl.children], picks = $$('button', picker);

const meltLength = () => geo.h * MELT / (UNITS * STEP + MELT + 100), scrollable = () => geo.h - geo.view - meltLength();
const glide = glider(calm), goBeat = i => glide.go(geo.top + i / UNITS * scrollable());
picker.addEventListener('click', e => { const b = e.target.closest('button'); if (b) goBeat(+b.dataset.beat); });
$$('a[href="#sweets"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); goBeat(1); }));

/* ---------- Shop ---------- */
const PEEK = 8; // a long group starts with this many, and a button shows the rest
const grid = $('.grid'), groups = $('.groups'), more = $('.more'); let group = 'sweets', full = false;
const img = p => `alt="${p.name}" src="${p.photo}" loading="lazy" decoding="async" style="object-position:${p.focus}"`;
const askFor = p => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(`Hi Swagath Sweets, I’d like to know the sizes and prices for: ${p.name} (gift hampers).`)}`;
const ask = p => `<a class="btn ask" href="${askFor(p)}" target="_blank" rel="noopener" aria-label="Ask about ${p.name} on WhatsApp">Ask on WhatsApp</a>`;
const cardOf = p => `<article class="card" data-id="${p.id}">
  <div class="shot" style="background:${p.bg || '#5A0F1E'}"><img class="photo" ${img(p)}>${heart(p)}</div>
  <div class="row"><h3>${p.name}</h3>${p.ask ? '' : `<b>${money(p.price)}</b>`}</div><p>${p.line}</p>
  <div class="act">${p.ask ? ask(p) : `<fieldset class="packs" aria-label="Pack size for ${p.name}">${packsOf(p).map((k, i) => `<label><input type="radio" name="pack-${p.id}" value="${k.id}" ${i ? '' : 'checked'}><span>${k.label}</span></label>`).join('')}</fieldset>
  <button class="btn add" type="button" data-card="${p.id}" aria-label="Add ${p.name} to cart">Add to cart</button>`}</div></article>`;
groups.innerHTML = GROUPS.map(g => `<button type="button" class="tile" data-group="${g.id}"><img alt="" loading="lazy" decoding="async" src="${g.photo}" style="object-position:${g.focus}"><span>${g.name}</span></button>`).join('');
function drawShop(id, all) {
  group = id; full = all; const g = GROUPS.find(x => x.id === id), list = PRODUCTS.filter(p => groupOf(p) === id), wide = id !== 'sweets', cut = wide && !all && list.length > PEEK + 3;
  grid.classList.toggle('wide', wide); grid.innerHTML = (cut ? list.slice(0, PEEK) : list).map(cardOf).join('');
  $('.ghead h3').textContent = g.name; $('.ghead p').textContent = g.note; more.hidden = !cut; more.textContent = 'See more';
  $$('button', groups).forEach(b => b.setAttribute('aria-pressed', b.dataset.group === id)); marks();
}
// A small number on each Add to cart button: how many of that product are in the cart, all pack sizes together
function marks() {
  const n = {}; for (const l of cart().list) n[l.p.id] = (n[l.p.id] || 0) + l.qty;
  $$('[data-add],[data-card]').forEach(b => {
    let i = $('.n', b); if (!i) { i = document.createElement('span'); i.className = 'n'; i.setAttribute('aria-hidden', 'true'); b.append(i); }
    i.textContent = n[(b.dataset.add || b.dataset.card).split(':')[0]] || ''; // hidden by the stylesheet while empty
  });
}
function plusOne(b) { // floats up from the button on each click
  const i = document.createElement('span'); i.className = 'plus'; i.setAttribute('aria-hidden', 'true'); i.textContent = '+1'; b.append(i); setTimeout(() => i.remove(), 900);
}
drawShop('sweets', false);
function openGroup(id) { drawShop(id, false); below.refresh(); let y = 0; for (let e = $('.ghead'); e; e = e.offsetParent) y += e.offsetTop; glide.go(y - 100); } // straight down to that section
groups.addEventListener('click', e => { const b = e.target.closest('button'); if (b) openGroup(b.dataset.group); });
copyEl.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openGroup(b.dataset.open); });
more.addEventListener('click', () => { drawShop(group, true); below.refresh(); $('.heart', grid.children[PEEK]).focus({ preventScroll: true }); });
const CUT = { laddu, jamun, katli, mysore }; // these stand free of a background; any other sweet shows its photo in a round frame
$('.best ul').innerHTML = BEST.map(id => PRODUCTS.find(p => p.id === id)).map(p => { const k = packsOf(p)[0], cut = CUT[p.model]; return `<li><div class="dish"><img ${cut ? '' : 'class="round" '}loading="lazy" decoding="async" alt="" src="${cut || p.photo}"></div>
  <h3>${p.name}</h3><p><b>${money(priceOf(p, k))}</b> for ${k.label}</p>
  <div class="act">${heart(p)}<button class="btn add" type="button" data-add="${p.id}:${k.id}" aria-label="Add ${p.name} to cart">Add to cart</button></div></li>`; }).join('');
grid.addEventListener('change', e => { const c = e.target.closest('.card'), p = PRODUCTS.find(x => x.id === c.dataset.id); if (p.photos) $('.photo', c).src = p.photos[e.target.value]; $('.row b', c).textContent = money(priceOf(p, packsOf(p).find(k => k.id === e.target.value))); });

$$('[data-logo]').forEach(i => i.src = i.dataset.logo ? logoLight : logo);

/* ---------- Cart ---------- */
const drawer = $('.drawer:not(.favs)'), favBox = $('.favs'), findBox = $('.find'), favBtn = $('.favbtn'), field = $('#q'), toast = $('.toast'), cartBtn = $('.cartbtn'); let toastT;
const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 1700); };
const addedBox = $('.added'); let addedT;
const hideAdded = () => addedBox.classList.remove('on'), waitAdded = () => { clearTimeout(addedT); addedT = setTimeout(hideAdded, 4500); };
function showAdded(key, box, full) { // sits inside an open window when there is one, so it is never hidden behind it
  const c = cart(), l = c.list.find(x => x.key === key); (box || document.body).append(addedBox); hideAdded();
  addedBox.innerHTML = `<img alt="" src="${l.p.photo}" style="object-position:${l.p.focus}"><div><p>${full ? 'You have the most we allow' : '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5 10 18 19.5 7"/></svg>Added to cart'}</p><strong>${l.p.name}</strong><span>${l.pack.label}, ${l.qty} in your cart</span></div><div class="go"><button type="button" class="stay">Keep shopping</button><button type="button" class="btn tocart">View cart</button></div>`;
  void addedBox.offsetWidth; addedBox.classList.add('on'); waitAdded();
}
addedBox.addEventListener('click', e => { const view = e.target.closest(".tocart"); if (!view && !e.target.closest('.stay')) return; hideAdded(); if (view) { const d = addedBox.closest('dialog'); if (d) d.close(); cartBtn.click(); } });
for (const t of ['pointerenter', 'focusin']) addedBox.addEventListener(t, () => clearTimeout(addedT)); // stays while someone is using it
for (const t of ['pointerleave', 'focusout']) addedBox.addEventListener(t, waitAdded);
function drawCart() {
  const c = cart(); $('b', cartBtn).textContent = c.count; cartBtn.setAttribute('aria-label', `Cart, ${c.count} ${c.count === 1 ? 'item' : 'items'}`);
  const full = c.list.length > 0, no = full ? billNo() : endBill();
  $('.billtop').innerHTML = `<p class="shopname">Swagath Sweets</p><p class="addr"><span>${SHOP.address[0]}</span><span>${SHOP.address[2]}</span><span>${SHOP.phone}</span></p>${full ? `<p class="when"><span>${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span><span>${c.count} ${c.count === 1 ? 'item' : 'items'}</span></p>` : ''}`;
  $('.lines', drawer).innerHTML = full ? c.list.map((l, i) => `<li><i aria-hidden="true">${String(i + 1).padStart(2, '0')}</i><strong>${l.p.name}</strong><b>${money(l.sum)}</b>
    <small>${l.pack.label}</small><div class="qty"><button type="button" data-q="${l.key}" data-by="-1" aria-label="Remove one ${l.p.name}, ${l.pack.label}">−</button><b>${l.qty}</b><button type="button" data-q="${l.key}" data-by="1" aria-label="Add one ${l.p.name}, ${l.pack.label}">+</button></div></li>`).join('')
    : `<li class="empty">Nothing in here yet.<br><button type="button" class="btn" data-shop>Shop sweets</button></li>`;
  $('.billend').innerHTML = full ? `<p class="sub"><span>Subtotal</span><span>${money(c.total)}</span></p><p class="tot"><span>Total</span><span>${money(c.total)}</span></p>${barcode(no)}<p class="no"><span class="hid">Order number </span>${no.slice(0, 6)} ${no.slice(6)}</p>` : '';
  $('.dfoot').innerHTML = c.list.length ? `<a class="btn" data-wa="cart" target="_blank" rel="noopener">Order on WhatsApp</a><button type="button" class="plain" data-checkout>Check out online</button><p class="note" role="status"></p>` : '';
  linkWa(); marks(); fitBill();
}
function fitBill() { // the whole bill is always in view and always runs down to the buttons: large when there is room, then with less air, then with the items side by side, then smaller
  if (!drawer.open) return; const roll = $('.roll', drawer), paper = $('.paper', drawer), n = cart().list.length, wide = innerWidth > 900, css = getComputedStyle(roll);
  const room = () => roll.clientHeight - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom);
  const fits = (cols, tight, z) => { drawer.dataset.cols = cols; drawer.classList.toggle('tight', tight); paper.style.minHeight = ''; paper.style.setProperty('--air', '0px'); paper.style.setProperty('--tall', '0px'); paper.style.zoom = z; return paper.getBoundingClientRect().height <= room(); };
  const search = () => {
    for (let z = wide ? 1.12 : 1; z >= .94; z -= .03) if (fits(1, false, z)) return;
    for (const cols of wide ? [1, 2, 3] : [1]) { if (cols > 1 && n < cols * 2) break; for (let z = wide ? 1.12 : 1; z >= (wide ? .86 : .8); z -= .03) if (fits(cols, true, z)) return; }
    const cols = wide ? Math.min(3, Math.max(1, n >> 1)) : 1; for (let z = .85; z >= .44; z -= .03) if (fits(cols, true, z)) return;
  };
  search(); const z = +paper.style.zoom, spare = Math.max(0, (room() - paper.getBoundingClientRect().height - 2) / z), rows = Math.ceil(n / drawer.dataset.cols) || 1, tall = Math.min(40, spare * .25), air = Math.min(12, Math.floor((spare - tall) / rows / 2)); // what is left over goes to the barcode, then between the items, then stays as blank paper above the total
  paper.style.setProperty('--tall', tall + 'px'); paper.style.setProperty('--air', air + 'px'); paper.style.minHeight = Math.floor((room() - 1) / z) + 'px';
}
addEventListener('resize', fitBill); document.fonts.addEventListener('loadingdone', fitBill);

/* ---------- WhatsApp ---------- */
function linkWa() {
  const c = cart(), order = `Hi Swagath Sweets, I’d like to order:\n${c.list.map(l => `${l.qty} × ${l.p.name}, ${l.pack.label}: ${money(l.sum)}`).join('\n')}\nTotal: ${money(c.total)}${c.list.length ? `\nOrder no. ${billNo()}` : ''}`;
  $$('[data-wa]').forEach(a => a.href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(a.dataset.wa === 'cart' ? order : 'Hi Swagath Sweets, I have a question.')}`);
}

/* ---------- Favourites and search ---------- */
const rowOf = p => { const k = !p.ask && packsOf(p)[0]; return `<li><img alt="" loading="lazy" src="${p.photo}" style="object-position:${p.focus}"><strong><button type="button" class="see" data-see="${p.id}">${p.name}</button><small>${k ? `${money(priceOf(p, k))} for ${k.label}` : 'Price on request'}</small></strong>${heart(p)}${k ? `<button class="btn add" type="button" data-add="${p.id}:${k.id}">Add to cart</button>` : ask(p)}</li>`; };
function drawFavs() {
  const n = favs().length, b = $('b', favBtn); b.textContent = n; b.hidden = !n; favBtn.setAttribute('aria-label', `Favourites, ${n} ${n === 1 ? 'sweet' : 'sweets'}`);
  $$('[data-fav]').forEach(h => h.setAttribute('aria-pressed', isFav(h.dataset.fav)));
  const list = favs().map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  $('.lines', favBox).innerHTML = list.map(rowOf).join('') || `<li class="empty" style="display:block">No favourites yet. Tap the heart on a sweet to keep it here.<br><button type="button" class="btn" data-shop>Shop sweets</button></li>`; marks();
}
function drawFound() {
  const q = field.value.trim(), list = search(q);
  $('.found').textContent = !q ? 'All our sweets and gift boxes' : list.length ? `${list.length} ${list.length === 1 ? 'result' : 'results'}` : `Nothing matches “${q}”. Try ladoo, burfi or kaju.`;
  $('.lines', findBox).innerHTML = list.map(rowOf).join(''); $('.lines', findBox).scrollTop = 0; marks();
}
function see(id) { // go straight to a sweet in the shop and point it out
  const g = groupOf(PRODUCTS.find(p => p.id === id)); if (g !== group || !$(`.card[data-id="${id}"]`)) { drawShop(g, true); below.refresh(); }
  const card = $(`.card[data-id="${id}"]`); let y = 0; for (let e = card; e; e = e.offsetParent) y += e.offsetTop;
  $$('dialog[open]').forEach(d => d.close()); scrollTo({ top: y - 100, behavior: 'instant' }); below.jump();
  $('.act .btn', card).focus({ preventScroll: true }); card.classList.add('spot'); setTimeout(() => card.classList.remove('spot'), 1800);
}
onFavs(drawFavs); drawFavs();
favBtn.addEventListener('click', () => favBox.showModal());
$('.findbtn').addEventListener('click', () => { field.value = ''; drawFound(); findBox.showModal(); field.focus(); });
field.addEventListener('input', drawFound);
$('form', findBox).addEventListener('submit', e => { e.preventDefault(); const p = field.value.trim() && search(field.value)[0]; if (p) see(p.id); });

document.addEventListener('click', e => {
  const t = e.target, box = t.closest('dialog'), fav = t.closest('[data-fav]'), look = t.closest('[data-see]'), add = t.closest('[data-add]'), card = t.closest('[data-card]'), q = t.closest('[data-q]');
  const key = add ? add.dataset.add : card ? `${card.dataset.card}:${$('input:checked', card.closest('.card')).value}` : null;
  if (key) { const had = cart().count; change(key, 1); const most = cart().count === had; showAdded(key, box, most); if (!most) plusOne(add || card); cartBtn.classList.remove('hop'); void cartBtn.offsetWidth; cartBtn.classList.add('hop'); }
  if (fav) { const id = fav.dataset.fav; toggleFav(id); if (!box) say(`${PRODUCTS.find(p => p.id === id).name} ${isFav(id) ? 'added to' : 'removed from'} favourites`); else if (!fav.isConnected) ($('.heart', box) || $('.close', box)).focus(); }
  if (look) see(look.dataset.see);
  if (q) { const { q: k, by } = q.dataset; change(k, +by); ($(`[data-q="${k}"][data-by="${by}"]`) || $('.close', drawer)).focus(); }
  if (t.closest('[data-shop]')) { box.close(); glide.go($('#shop').offsetTop); }
  if (t.closest('[data-checkout]')) { $('.note').textContent = 'This is a sample store, so checkout isn’t connected yet. No order has been placed.'; fitBill(); }
  if (box && (t.closest('.close') || t === box)) box.close();
});
cartBtn.addEventListener('click', () => { hideAdded(); drawCart(); drawer.showModal(); fitBill(); });
onCart(drawCart); drawCart();

const maps = q => `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Swagath Sweets, ' + q)}" target="_blank" rel="noopener">Get directions</a>`;
const call = s => `<a href="tel:${s.dial}">${s.phone}</a>`, two = SHOP.second;
$('.visit dl').innerHTML = [
  ['Hanamkonda', `${SHOP.address.join('<br>')}<br>${call(SHOP)} ${maps('Lashkar Bazaar, Hanamkonda, Telangana 506001')}`],
  ['Pochammaidan', two && `${two.address.join('<br>')}<br>${call(two)} ${maps(two.address.join(', '))}`],
  ['Open', SHOP.hours],
  ['Write to us', `<a href="mailto:${SHOP.email}">${SHOP.email}</a><br><a href="https://www.instagram.com/${SHOP.instagram}/" target="_blank" rel="noopener">Instagram</a> <a href="https://www.facebook.com/${SHOP.facebook}" target="_blank" rel="noopener">Facebook</a>`],
].filter(f => f[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');

/* ---------- Layout ---------- */
const sizes = []; let eased = false, slow = 0; // eased: this device was struggling, so draw the stage at its plain resolution
function fit(force) {
  const W = innerWidth, H = pin.clientHeight, tall = W / H < .85, h = stageEl.offsetHeight;
  if (force !== true && W === geo.w && H === geo.view && h === geo.h) return; // a phone's address bar sends resize events while scrolling: nothing here changed size
  Object.assign(geo, { w: W, view: H, h, top: stageEl.offsetTop });
  words.forEach((w, i) => { w.style.fontSize = '100px'; sizes[i] = Math.min(W * .82 / w.offsetWidth, H * (tall ? .21 : .315) / 100) * 100; w.style.fontSize = sizes[i] + 'px'; });
  const mark = $('.mark'); mark.style.fontSize = '100px'; mark.style.fontSize = W * .965 / $('.word').offsetWidth * 100 + 'px';
  sharpen();
}
function sharpen() { if (stage) { renderer.setPixelRatio(eased ? Math.min(devicePixelRatio, 1.25) : clamp(devicePixelRatio, 1.5, lite ? 1.75 : 2)); renderer.setSize(geo.w, geo.view, false); stage.size(geo.w, geo.view); } }
const css = c => `rgb(${c.map(v => Math.round(v * 255)).join()})`;
const follow = (o, to, w, dt) => { const x = o.x - to, k = (o.v + w * x) * dt, e = Math.exp(-w * dt); o.v = (o.v - w * k) * e; o.x = to + (x + k) * e; if (Math.abs(o.x - to) < .0004 && Math.abs(o.v) < .002) { o.x = to; o.v = 0; } return o.x; }; // a soft spring: eases into motion as well as out of it
const su = { x: 0, v: 0 }, st = { x: 0, v: 0 };
const sections = $$('main > section:not(.stage), footer').map(el => { const c = getComputedStyle(el); return { el, bg: c.backgroundColor, ink: c.color }; });
const place = () => sections.forEach(x => { x.y = x.el.offsetTop; x.h = x.el.offsetHeight; }); new ResizeObserver(place).observe($('main')); place(); // known in advance, so a scrolling frame never has to ask for the layout
const glow = $('.glow'), mist = $('.mist'); const put = (el, k, v) => { const c = el._was ||= {}; if (c[k] !== v) { c[k] = v; el.style[k] = v; } }; // writes only what changed
const nav = $('.nav');

const below = motion(calm);
let renderer, stage, u = 0, lastCur = -1, intro = calm ? 0 : 1, t0 = performance.now(), time = 0, lastNav = '', lastY = -1, still = 0, held = !calm;
const WHITE = hex('#FFFFFF'), WARM = hex('#FFC873'), MAROON = hex('#5A0F1E'); let tail = 0;
const tailNow = () => { const past = scrollY - geo.top - scrollable(), m = meltLength(); return past <= 0 ? 0 : past < m ? past / m : 1 + clamp((past - m) / geo.view); }; // 0-1: the colour melts, 1-2: the sweet leaves as the shop arrives
const target = () => clamp((scrollY - geo.top) / scrollable(), 0, 1) * UNITS;

function paint(s) {
  const i = Math.min(Math.floor(s), LAST), j = Math.min(i + 1, LAST), k = s - i, kc = step(.15, .85, k);
  const melt = step(.05, .95, tail), leave = calm ? 0 : clamp(tail - 1);
  const bg = css(mix3(mix3(mix3(beats[i]._bg, beats[j]._bg, kc), WARM, step(.02, .6, tail)), WHITE, step(.42, .98, tail))), ink = css(melt > .45 ? beats[0]._ink : k < .5 ? beats[i]._ink : beats[j]._ink);
  put(pin, 'backgroundColor', bg); put(glow, 'opacity', mix(beats[i]._glow, beats[j]._glow, kc) * (1 - melt)); put(mist, 'opacity', step(0, .3, leave)); put(pin, 'color', ink);
  const W = geo.w, H = geo.view, tall = W / H < .85, n = acts.length;
  put(view, 'transform', leave ? `translateY(${leave * H * .38}px)` : 'none'); put(view, 'opacity', 1 - step(.3, .85, leave));
  put(wordsEl, 'transform', leave ? `translateY(${leave * H * .16}px)` : 'none'); put(wordsEl, 'opacity', 1 - step(.25, .75, leave));
  put(copyEl, 'opacity', 1 - step(0, .28, leave)); put(picker, 'opacity', 1 - step(0, .28, leave)); put(words[LAST], 'color', css(mix3(hex(beats[LAST].pop), MAROON, melt)));
  words.forEach((w, b) => {
    const d = b - s, on = Math.abs(d) < .98; put(w, 'visibility', on ? 'visible' : 'hidden'); if (!on) return;
    const side = b >= 1 && b <= n, y = H * (tall ? .27 : .25), up = !side || (b === 1 && d > 0);
    const x = side && !(b === 1 && d > 0) ? d * W * 1.05 : 0, yy = up ? d * H * .75 : 0;
    const rise = b === 0 && intro > 0 ? intro ** 3 * H * .5 : 0;
    put(w, 'transform', `translate(-50%,-50%) translate(${x}px,${y + yy + rise}px)`);
    put(w, 'opacity', 1 - step(.35, .8, Math.abs(d)));
  });
  const cur = Math.round(s);
  copies.forEach((c, b) => { const o = 1 - step(.12, .42, Math.abs(b - s)); put(c, 'visibility', o ? 'visible' : 'hidden'); if (o) { put(c, 'opacity', o); put(c, 'transform', `translateY(${(b - s) * 40}px)`); } else put(c, 'opacity', 0); });
  if (cur !== lastCur) {
    copies.forEach((c, b) => c.inert = b !== cur); lastCur = cur;
    const on = cur >= 1 && cur <= n; picker.style.visibility = on ? 'visible' : 'hidden';
    picks.forEach((p, b) => p.setAttribute('aria-current', b + 1 === cur));
    if (on && picker.scrollWidth > picker.clientWidth) picker.scrollTo({ left: picks[cur - 1].offsetLeft - picker.clientWidth / 2 + 50, behavior: 'smooth' });
  }
  return { bg, ink };
}
function frame(now) {
  requestAnimationFrame(frame); tick(now);
}
function tick(now) {
  const gap = now - t0, dt = Math.min(.05, gap / 1000); t0 = now; time += calm ? 0 : dt;
  glide.update(dt); const Y = scrollY, vis = Y < geo.top + geo.h; let n;
  if (Math.abs(Y - lastY) > .5) { lastY = Y; still = 0; } else still += dt;
  for (const x of sections) if (x.y - Y <= 36 && x.y + x.h - Y > 36) n = { ink: x.ink, bg: x.bg, cb: x.bg };
  const inside = n; below.update(dt);
  if (vis) {
    const t = target(); su.x = u; u = calm ? t : follow(su, t, 22, dt);
    if (intro > 0 && !held) intro = Math.max(0, intro - dt / 1.5);
    const tt = tailNow(); st.x = tail; tail = calm ? tt : follow(st, tt, 22, dt);
    const s = Math.min(u, LAST), c = paint(s);
    if (stage) { stage.tail = clamp(tail); stage.update(s, dt, intro * intro * (3 - 2 * intro)); stage.render(); if (!eased && !held && !document.hidden && gap < 200) { slow = clamp(slow + (gap > 24 ? 1 : -1), 0, 60); if (slow === 60 && still > .5) { eased = true; sharpen(); } } } // never resized while the page is moving
    n = inside || { ink: c.ink, bg: 'transparent', cb: c.bg };
  }
  const k = n && n.ink + n.bg + n.cb; if (n && k !== lastNav) { lastNav = k; nav.style.setProperty('--nc', n.ink); nav.classList.toggle('lit', n.ink.match(/\d+/g).slice(0, 3).reduce((a, b) => a + +b, 0) > 380); nav.style.setProperty('--nb', n.bg); nav.style.setProperty('--cb', n.cb); }
}

/* ---------- Logo intro ---------- */
async function opening(ready) { // waits for the logo to finish drawing, then sends it to its place in the header while the stage makes its entrance
  const box = $('.intro'), mark = $('.ilogo', box), home = $('.logo'), away = () => { held = false; box.remove(); home.style.visibility = ''; };
  if (calm || scrollY > innerHeight * .5) return away(); // less motion asked for, or the page was reopened further down
  const skip = new Promise(r => ['wheel', 'pointerdown', 'keydown'].forEach(t => addEventListener(t, r, { once: true, passive: true })));
  const drawn = Promise.all(mark.getAnimations({ subtree: true }).map(a => a.finished)).then(() => new Promise(r => setTimeout(r, 220)));
  await Promise.race([Promise.all([drawn, ready]), skip, new Promise(r => setTimeout(r, 8000))]);
  mark.getAnimations({ subtree: true }).forEach(a => a.finish()); box.style.animation = 'none'; box.style.pointerEvents = 'none'; home.style.visibility = 'hidden';
  const a = mark.getBoundingClientRect(), b = $('img', home).getBoundingClientRect();
  held = false; // the sweets make their entrance while the logo is still on its way up
  $('.veil', box).animate([{ opacity: 1 }, { opacity: 0 }], { duration: 560, delay: 40, easing: 'ease-in-out', fill: 'both' });
  mark.animate([{ transform: 'none' }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width / a.width},${b.height / a.height})` }], { duration: 800, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'both' }).finished.then(away, away);
}

/* ---------- Start ---------- */
const wait = ms => new Promise(r => setTimeout(r, ms)), fontCss = $('#fonts');
const fonts = Promise.race([(fontCss.media === 'all' ? Promise.resolve() : new Promise(r => fontCss.addEventListener('load', r, { once: true }))).then(() => Promise.all([document.fonts.load('100px Abril Fatface'), document.fonts.load('700 100px Cinzel')])), wait(1200)]);
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  stage = new Stage(renderer, acts);
} catch (err) { console.error('3D is unavailable, showing the page without it', err); stage = null; }
fit(true); addEventListener('resize', fit); document.fonts.addEventListener('loadingdone', () => fit(true));
let px = null, from = null;
view.addEventListener('pointerdown', e => { px = e.clientX; from = [e.clientX, e.clientY]; });
const under = e => { const r = canvas.getBoundingClientRect(); return stage && tailNow() < .5 && stage.hit((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1); };
view.addEventListener('click', e => { if (from && Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 8) return; const p = under(e); if (p?.set) openGroup(p.set); }); // a drag turns it, a click opens it
view.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && px === null) view.style.cursor = under(e)?.set ? 'pointer' : ''; });
addEventListener('pointermove', e => {
  if (!stage) return; if (e.pointerType === 'mouse') { stage.mx = e.clientX / innerWidth * 2 - 1; stage.my = e.clientY / innerHeight * 2 - 1; }
  if (px !== null) { const d = e.clientX - px; px = e.clientX; stage.spin += d * .009; stage.vel = d * .25; }
});
['pointerup', 'pointercancel'].forEach(t => addEventListener(t, () => px = null));
const loaded = stage ? stage.load(Math.round(target()), i => (!held && intro > 0 && u < .2) || (still < .15 && Math.abs(i + 1 - u) > 1.6)) : { first: null, all: null }; // every picture is unpacked and drawn once behind the logo, so nothing is left to prepare while scrolling
await fonts; fit(true);
u = target(); t0 = performance.now(); requestAnimationFrame(frame); // the page is already running underneath, so it answers to scrolling at any moment
opening(loaded.first && loaded.first.then(() => Promise.race([loaded.all, wait(350)]))); // waits for the ladoo; the others get a moment, then keep arriving in the background
if (DEV) window.turn = (b, a) => { seek(b); stage.items.forEach(i => i.a = a); seek(b); };
if (DEV) window.go = y => { scrollTo({ top: y, behavior: 'instant' }); below.jump(); };
if (DEV) window.after = q => { seek(LAST); const m = meltLength(), y = geo.top + scrollable() + (q < 1 ? q * m : m + (q - 1) * geo.view); scrollTo({ top: y, behavior: 'instant' }); u = UNITS; tail = q; su.v = st.v = 0; below.jump(); t0 = performance.now(); tick(t0); };
if (DEV) window.seek = (b, t = 3) => { intro = 0; time = t; scrollTo({ top: geo.top + b / UNITS * scrollable(), behavior: 'instant' }); u = b; su.v = 0; t0 = performance.now(); for (let i = 0; i < 3; i++) tick(t0); };

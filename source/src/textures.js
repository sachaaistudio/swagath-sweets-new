import * as THREE from 'three';

const P = new Uint8Array(512);
{ let s = 7; const a = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  for (let i = 0; i < 512; i++) P[i] = a[i & 255]; }
const sm = t => t * t * (3 - 2 * t);
// Tileable value noise, 0..1
export function noise(u, v, f, seed = 0) {
  const x = u * f, y = v * f, xi = Math.floor(x), yi = Math.floor(y), tx = sm(x - xi), ty = sm(y - yi);
  const h = (a, b) => P[(P[(((a % f) + f) % f + seed) & 255] + ((b % f) + f) % f) & 255] / 255;
  const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
  return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
}
export function fbm(u, v, f, oct = 4, seed = 0) {
  let s = 0, a = .5, n = 0;
  for (let i = 0; i < oct; i++) { s += a * noise(u, v, f, seed + i * 17); n += a; a *= .5; f *= 2; }
  return s / n;
}
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const step = (a, b, x) => sm(clamp((x - a) / (b - a)));
export const mix = (a, b, t) => a + (b - a) * t;

// fn(u, v) returns [r,g,b] (0..1) or a single grey value
export function tex(w, h, fn, { color = true, rx = 1, ry = 1 } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) {
    const r = fn(x / w, 1 - y / h);
    if (typeof r === 'number') d[i] = d[i + 1] = d[i + 2] = clamp(r) * 255;
    else { d[i] = clamp(r[0]) * 255; d[i + 1] = clamp(r[1]) * 255; d[i + 2] = clamp(r[2]) * 255; }
    d[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
export const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
export const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

/* ---------- 3D noise, for detail that wraps a ball with no seams ---------- */
const h3 = (x, y, z, s) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647) ^ Math.imul(s + 1, 1274126177); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
export function noise3(x, y, z, s = 0) {
  const a = Math.floor(x), b = Math.floor(y), c = Math.floor(z), u = sm(x - a), v = sm(y - b), w = sm(z - c);
  const l = (k) => mix(mix(h3(a, b, c + k, s), h3(a + 1, b, c + k, s), u), mix(h3(a, b + 1, c + k, s), h3(a + 1, b + 1, c + k, s), u), v);
  return mix(l(0), l(1), w);
}
// Cells: f1/f2 = distance to the nearest two centres, dx..dz = offset from the nearest, id = its random number
export const cell = { f1: 0, f2: 0, dx: 0, dy: 0, dz: 0, id: 0 };
export function cells(x, y, z, s = 0) {
  const a = Math.floor(x), b = Math.floor(y), c = Math.floor(z); let f1 = 9, f2 = 9;
  for (let i = a - 1; i < a + 2; i++) for (let j = b - 1; j < b + 2; j++) for (let k = c - 1; k < c + 2; k++) {
    const dx = x - i - .15 - h3(i, j, k, s) * .7, dy = y - j - .15 - h3(i, j, k, s + 1) * .7, dz = z - k - .15 - h3(i, j, k, s + 2) * .7, d = dx * dx + dy * dy + dz * dz;
    if (d < f1) { f2 = f1; f1 = d; cell.dx = dx; cell.dy = dy; cell.dz = dz; cell.id = h3(i, j, k, s + 3); } else if (d < f2) f2 = d;
  }
  cell.f1 = Math.sqrt(f1); cell.f2 = Math.sqrt(f2); return cell;
}

// Finds sweets by name, description or other names for them (`also` in products.js), however people spell them
import { PRODUCTS } from './products.js';
const SPELL = [[/\bladd?[ou]+\b|\bladd?oos?\b/g, 'ladoo'], [/\bb[au]rf(i|ee|y)\b/g, 'burfi'], [/\bkath?l[iy]\b/g, 'katli'], [/\bka+ju\b/g, 'kaju'], [/\bjam(oo|u)n\b/g, 'jamun'], [/\bpa+k\b/g, 'pak'], [/\bras ?mala+i\b/g, 'rasmalai']];
const tidy = s => SPELL.reduce((t, [a, b]) => t.replace(a, b), s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim());
const index = PRODUCTS.map(p => ({ p, name: tidy(p.name), all: tidy([p.name, p.also || '', p.line].join(' ')) }));
export function search(q) {
  const parts = tidy(q).split(' ').filter(Boolean); if (!parts.length) return PRODUCTS;
  const starts = (text, w) => (' ' + text).includes(' ' + w);
  if (/\d/.test(q)) { const exact = index.filter(x => ` ${x.all} `.includes(` ${parts.join(' ')} `)); if (exact.length) return exact.map(x => x.p); } // a box code such as DF-1 finds that box only
  const whole = x => (' ' + x.name + ' ').includes(` ${parts.join(' ')} `);
  return index.filter(x => parts.every(w => starts(x.all, w))).sort((a, b) => whole(b) - whole(a) || parts.every(w => starts(b.name, w)) - parts.every(w => starts(a.name, w))).map(x => x.p);
}

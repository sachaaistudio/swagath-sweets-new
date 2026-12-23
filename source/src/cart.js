import { PRODUCTS, packsOf } from './products.js';
const KEY = 'swagath-cart';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
let lines = read(); const subs = [];
export const money = n => '₹' + n.toLocaleString('en-IN');
export const priceOf = (p, pack) => p.price * pack.times;
// Lines are keyed "productId:packId" -> quantity
export function cart() {
  const list = Object.entries(lines).map(([key, qty]) => { const [a, b] = key.split(':'), p = PRODUCTS.find(x => x.id === a), pack = p && packsOf(p).find(x => x.id === b); return p && pack && { key, qty, p, pack, sum: priceOf(p, pack) * qty }; }).filter(Boolean);
  return { list, count: list.reduce((n, l) => n + l.qty, 0), total: list.reduce((n, l) => n + l.sum, 0) };
}
export function change(key, by) {
  const q = Math.min(20, (lines[key] || 0) + by); if (q <= 0) delete lines[key]; else lines[key] = q;
  try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch {}
  subs.forEach(f => f(key, by));
}
export const onCart = f => subs.push(f);

// The bill keeps one number for as long as the cart has something in it: today's date, then six digits. The shop sees the same number in the WhatsApp order.
const BILL = 'swagath-bill'; let bill = null; try { bill = localStorage.getItem(BILL); } catch {}
export function billNo() {
  if (!/^\d{12}$/.test(bill || '')) { const d = new Date(), two = n => String(n % 100).padStart(2, '0'); bill = two(d.getDate()) + two(d.getMonth() + 1) + two(d.getFullYear()) + String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, '0'); try { localStorage.setItem(BILL, bill); } catch {} }
  return bill;
}
export function endBill() { bill = null; try { localStorage.removeItem(BILL); } catch {} }

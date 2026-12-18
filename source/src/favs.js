// Favourites: a list of product ids kept in this browser
const KEY = 'swagath-favourites';
let ids; try { ids = JSON.parse(localStorage.getItem(KEY)); } catch {} if (!Array.isArray(ids)) ids = [];
const subs = [];
export const favs = () => ids;
export const isFav = id => ids.includes(id);
export function toggleFav(id) {
  ids = isFav(id) ? ids.filter(x => x !== id) : [id, ...ids];
  try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch {}
  subs.forEach(f => f());
}
export const onFavs = f => subs.push(f);

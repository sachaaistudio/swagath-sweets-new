// The whole catalogue lives here. Add, remove or reprice products in this file.
// `price` is in rupees: for 250 g, or for one item when `per` is set ('pack', 'cup', 'box').
// Kaju katli, assorted sweets and dry fruit sweets have 2026 catalogue prices. THE OTHER SWEETS HERE STILL HAVE SAMPLE PRICES: replace with real ones.
// Gift boxes are in catalogue.js.
// `photo` is the shop picture and `focus` the part of it to keep in view ("50% 80%" = lower down).
// `stage: true` plus a `model` (a cutout picture in cutout.js) gives the product its own moment in the 3D scroll.
import kaju from './img/kaju-kathli-s.webp';
import milk from './img/milk-burfi-s.webp';
import almond from './img/almond-burfi-s.webp';
import kova from './img/kova-ladoo-s.webp';
import mysore from './img/mysore-pak-s.webp';
import poota from './img/pootarekulu-s.webp';
import kalakand from './img/kalakand-s.webp';
import dry from './img/dry-fruit-bites-s.webp';
import fruit from './img/fruit-bites-s.webp';
import rasmalai from './img/rasmalai-s.webp';
import jamun from './img/gulab-jamun-s.webp';
import ladoo from './img/motichoor-ladoo-s.webp';
import tub from './img/gift-tub-s.webp';
import { GIFTS, HAMPERS } from './catalogue.js';

export const PACKS = [
  { id: '250', label: '250 g', times: 1 },
  { id: '500', label: '500 g', times: 2 },
  { id: '1000', label: '1 kg', times: 4 },
];

export const PRODUCTS = [
  { id: 'laddu', model: 'laddu', stage: true, name: 'Motichoor ladoo', also: 'boondi', word: 'Ladoo', price: 140, photo: ladoo, focus: '50% 70%',
    line: 'Hundreds of tiny fried pearls, soaked in syrup and pressed together while warm.',
    bg: '#5A0F1E', ink: '#FFEFC9', pop: '#FFC72C' },
  { id: 'katli', model: 'katli', stage: true, order: 4, name: 'Kaju katli', also: 'cashew burfi', word: 'Kaju katli', price: 320, packs: ['250', '500'], photo: kaju, focus: '50% 78%',
    line: 'Pure ground cashews, sugar and delicate edible silver leaf.',
    bg: '#5A0F1E', ink: '#FFEFC9', pop: '#FFC72C' },
  { id: 'jamun', model: 'jamun', stage: true, order: 3, name: 'Gulab jamun', word: 'Gulab jamun', price: 130, photo: jamun, focus: '50% 88%',
    line: 'Milk dumplings fried to a deep brown, then left to drink up the syrup.',
    bg: '#5A0F1E', ink: '#FFEFC9', pop: '#FFC72C' },
  { id: 'mysore', model: 'mysore', stage: true, order: 5, name: 'Mysore pak', also: 'besan', word: 'Mysore pak', price: 160, photo: mysore, focus: '50% 92%',
    line: 'Gram flour, sugar and a frankly unreasonable amount of ghee.',
    bg: '#5A0F1E', ink: '#FFEFC9', pop: '#FFC72C' },
  { id: 'assorted', name: 'Assorted sweets', also: 'mix mithai box', price: 180, photo: 'img/assorted-500g.webp', photos: { 250: 'img/assorted-250g.webp', 500: 'img/assorted-500g.webp', 1000: 'img/assorted-1kg.webp' }, focus: '56% 50%', line: 'A mix of our everyday sweets, packed in a keepsake tub.' },
  { id: 'dry-sweets', name: 'Dry fruit sweets', also: 'mix mithai box kaju badam pista cashew almond', price: 420, photo: 'img/dry-1kg.webp', photos: { 250: 'img/dry-250g.webp', 500: 'img/dry-500g.webp', 1000: 'img/dry-1kg.webp' }, focus: '78% 50%', line: 'An assortment of our dry fruit sweets in a printed box.' },
  { id: 'kalakand', name: 'Kalakand', also: 'milk cake badam pista', price: 155, photo: kalakand, focus: '50% 88%', line: 'Grainy milk cake with saffron, almonds and pistachio.' },
  { id: 'milk-burfi', name: 'Milk burfi', also: 'khoya pista', price: 160, photo: milk, focus: '50% 88%', line: 'Two-tone milk burfi, lightly caramelised and topped with pistachio.' },
  { id: 'almond-burfi', name: 'Almond burfi', also: 'badam', price: 180, photo: almond, focus: '50% 88%', line: 'Roasted milk fudge studded with sliced almonds.' },
  { id: 'kova-ladoo', name: 'Kova ladoo', also: 'khoya khoa', price: 150, photo: kova, focus: '50% 92%', line: 'Smooth, creamy ladoos made from milk solids.' },
  { id: 'dry-fruit-bites', name: 'Dry fruit bites', also: 'nuts badam kaju pista chikki', price: 245, photo: dry, focus: '50% 80%', line: 'Crunchy jaggery bites packed with almonds, pistachios and cashews.' },
  { id: 'gift-tub', name: 'Heritage gift tub', also: 'box hamper assorted festival', price: 399, per: 'tub', photo: tub, focus: '85% 60%', line: 'Six different sweets in a keepsake tub with a temple on the lid.' },
  { id: 'fruit-bites', name: 'Assorted fruit bites', price: 450, per: 'box', photo: fruit, focus: '50% 80%', line: 'Wrapped orange, banana, coconut and rose bites. Box of 20.' },
  { id: 'pootarekulu', name: 'Pootarekulu', also: 'putharekulu jaggery', price: 240, per: 'pack', photo: poota, focus: '50% 62%', line: 'Paper-thin rice sheets rolled with bellam and ghee. Pack of 6.' },
  { id: 'rasmalai', name: 'Rasmalai', also: 'paneer kesar', price: 180, per: 'cup', photo: rasmalai, focus: '50% 92%', line: 'Soft chenna discs in chilled saffron milk, sealed in a cup.' },
  ...GIFTS, ...HAMPERS,
];
// The groups in the shop, in order. Products without a `cat` are sweets. `note` shows under the group's heading, `photo` and `focus` are its picture tile.
// A `model` gives the group its own moment in the 3D scroll, after the sweets, with `word` behind it and `line` beside it.
export const GROUPS = [
  { id: 'sweets', name: 'Sweets', photo: jamun, focus: '50% 88%', note: 'Kaju katli, assorted and dry fruit sweets are at 2026 catalogue prices. The rest are sample prices for now.' },
  { id: 'boxes', name: 'Sweet boxes', model: 'boxes', word: 'Sweet boxes', line: 'Assorted sweets, burfi and namkeen in printed boxes, ready to gift.', photo: 'img/s-14.webp', focus: '46% 50%', note: 'Ready to gift. 2026 catalogue prices, box included.' },
  { id: 'premium', name: 'Premium boxes', model: 'premium', word: 'Premium boxes', line: 'Sweets, namkeen and dry fruit, packed in our finest keepsake boxes.', photo: 'img/mdf-11.webp', focus: '56% 50%', note: 'Sweets and namkeen in our finest boxes. 2026 catalogue prices, box included.' },
  { id: 'dryfruit', name: 'Dry fruit boxes', model: 'dryfruit', word: 'Dry fruits', line: 'Cashews, almonds, walnuts and raisins in decorated boxes and trays.', photo: 'img/df-35.webp', focus: '50% 50%', note: '2026 catalogue prices, box or tray included.' },
  { id: 'hampers', name: 'Gift hampers', model: 'hampers', word: 'Gift hampers', line: 'Baskets and chocolate towers, dressed with net, flowers and ribbon.', photo: 'img/hamper-4.webp', focus: '50% 60%', note: 'Message us for sizes and prices.' },
];
export const groupOf = p => p.cat || 'sweets';
// The four in the Bestsellers section, in order. Confirmed by the shop; change the ids here if that changes.
export const BEST = ['laddu', 'katli', 'jamun', 'mysore'];
// Pack choices for one product
export const packsOf = p => p.per ? [{ id: 'pc', label: `1 ${p.per}${p.weight ? ', ' + p.weight : ''}`, times: 1 }] : PACKS.filter(k => !p.packs || p.packs.includes(k.id));

// Shop details. Leave a value empty and the page shows a labelled gap instead.
// `whatsapp` is the number with country code and no spaces or +, like '919876543210'. Until it is filled in, WhatsApp opens with the message ready and asks who to send it to.
export const SHOP = {
  address: ['Main Road, Lashkar Bazaar', 'Just opposite the petrol pump, NH 202', 'Hanamkonda, Telangana 506001'],
  hours: '', // left off the page until it is filled in
  phone: '072078 75526', dial: '+917207875526', whatsapp: '917207875526',
  second: { address: ['Vasavi Colony, Kothawada', 'Beside Reliance Smart', 'Pochammaidan, Warangal'], phone: '077804 86695', dial: '+917780486695' },
  email: 'support@swagathsweets.com', instagram: 'swagath_sweets', facebook: 'swagathsweethouse',
};

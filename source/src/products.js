// The whole catalogue lives here. Add, remove or reprice products in this file.
// `price` is in rupees: for 250 g, or for one item when `per` is set ('pack', 'cup', 'box').
// SAMPLE PRICES: replace with real ones.
// `photo` is the shop picture and `focus` the part of it to keep in view ("50% 80%" = lower down).
// `stage: true` plus a `model` (a cutout picture in cutout.js) gives the product its own moment in the 3D scroll.
import kaju from './img/kaju-kathli.webp';
import milk from './img/milk-burfi.webp';
import almond from './img/almond-burfi.webp';
import kova from './img/kova-ladoo.webp';
import mysore from './img/mysore-pak.webp';
import poota from './img/pootarekulu.webp';
import kalakand from './img/kalakand.webp';
import dry from './img/dry-fruit-bites.webp';
import fruit from './img/fruit-bites.webp';
import rasmalai from './img/rasmalai.webp';
import jamun from './img/gulab-jamun.webp';
import ladoo from './img/motichoor-ladoo.webp';
import tub from './img/gift-tub.webp';

export const PACKS = [
  { id: '250', label: '250 g', times: 1 },
  { id: '500', label: '500 g', times: 2 },
  { id: '1000', label: '1 kg', times: 4 },
];

export const PRODUCTS = [
  { id: 'laddu', model: 'laddu', stage: true, name: 'Motichoor ladoo', also: 'boondi', word: 'Ladoo', price: 140, photo: ladoo, focus: '50% 70%',
    line: 'Hundreds of tiny fried pearls, soaked in syrup and pressed together while warm.',
    bg: '#5A0F1E', ink: '#FFEFC9', pop: '#FFC72C' },
  { id: 'katli', model: 'katli', stage: true, order: 4, name: 'Kaju katli', also: 'cashew burfi', word: 'Kaju katli', price: 300, photo: kaju, focus: '50% 78%',
    line: 'Pure ground cashews, sugar and delicate edible silver leaf.',
    bg: '#5A0F1E', ink: '#FFEFC9', pop: '#FFC72C' },
  { id: 'jamun', model: 'jamun', stage: true, order: 3, name: 'Gulab jamun', word: 'Gulab jamun', price: 130, photo: jamun, focus: '50% 88%',
    line: 'Milk dumplings fried to a deep brown, then left to drink up the syrup.',
    bg: '#5A0F1E', ink: '#FFEFC9', pop: '#FFC72C' },
  { id: 'mysore', model: 'mysore', stage: true, order: 5, name: 'Mysore pak', also: 'besan', word: 'Mysore pak', price: 160, photo: mysore, focus: '50% 92%',
    line: 'Gram flour, sugar and a frankly unreasonable amount of ghee.',
    bg: '#5A0F1E', ink: '#FFEFC9', pop: '#FFC72C' },
  { id: 'kalakand', name: 'Kalakand', also: 'milk cake badam pista', price: 155, photo: kalakand, focus: '50% 88%', line: 'Grainy milk cake with saffron, almonds and pistachio.' },
  { id: 'milk-burfi', name: 'Milk burfi', also: 'khoya pista', price: 160, photo: milk, focus: '50% 88%', line: 'Two-tone milk burfi, lightly caramelised and topped with pistachio.' },
  { id: 'almond-burfi', name: 'Almond burfi', also: 'badam', price: 180, photo: almond, focus: '50% 88%', line: 'Roasted milk fudge studded with sliced almonds.' },
  { id: 'kova-ladoo', name: 'Kova ladoo', also: 'khoya khoa', price: 150, photo: kova, focus: '50% 92%', line: 'Smooth, creamy ladoos made from milk solids.' },
  { id: 'dry-fruit-bites', name: 'Dry fruit bites', also: 'nuts badam kaju pista chikki', price: 245, photo: dry, focus: '50% 80%', line: 'Crunchy jaggery bites packed with almonds, pistachios and cashews.' },
  { id: 'gift-tub', name: 'Heritage gift tub', also: 'box hamper assorted festival', price: 399, per: 'tub', photo: tub, focus: '85% 60%', line: 'Six different sweets in a keepsake tub with a temple on the lid.' },
  { id: 'fruit-bites', name: 'Assorted fruit bites', price: 450, per: 'box', photo: fruit, focus: '50% 80%', line: 'Wrapped orange, banana, coconut and rose bites. Box of 20.' },
  { id: 'pootarekulu', name: 'Pootarekulu', also: 'putharekulu jaggery', price: 240, per: 'pack', photo: poota, focus: '50% 62%', line: 'Paper-thin rice sheets rolled with bellam and ghee. Pack of 6.' },
  { id: 'rasmalai', name: 'Rasmalai', also: 'paneer kesar', price: 180, per: 'cup', photo: rasmalai, focus: '50% 92%', line: 'Soft chenna discs in chilled saffron milk, sealed in a cup.' },
];
// The four in the Bestsellers section, in order. Confirmed by the shop; change the ids here if that changes.
export const BEST = ['laddu', 'katli', 'jamun', 'mysore'];
// Pack choices for one product
export const packsOf = p => p.per ? [{ id: 'pc', label: `1 ${p.per}`, times: 1 }] : PACKS;

// Shop details. Leave a value empty and the page shows a labelled gap instead.
// `whatsapp` is the number with country code and no spaces or +, like '919876543210'. Until it is filled in, WhatsApp opens with the message ready and asks who to send it to.
export const SHOP = {
  address: ['Main Road, Lashkar Bazaar', 'Just opposite the petrol pump, NH 202', 'Hanamkonda, Telangana 506001'],
  hours: '', // left off the page until it is filled in
  phone: '072078 75526', dial: '+917207875526', whatsapp: '917207875526',
};

# Swagath Sweets

3D shop website for Swagath Sweets & Namkeen, Hanamkonda.

- `site/`: the finished website. Upload the whole folder to any web host. `site/img` has the gift box photos, named by code (`df-1.webp`).
- `source/`: the code it is built from. Sweets, prices and shop details are in `source/src/products.js`; the gift boxes from the 2026 catalogues are in `source/src/catalogue.js`.

## Rebuild after a change

Needs [Node.js](https://nodejs.org).

```
cd source
npm ci
npm run build
```

Gift boxes, kaju katli, assorted sweets and dry fruit sweets have 2026 catalogue prices. The other sweets still have sample prices, and "Check out online" is not connected yet. Orders go through WhatsApp.

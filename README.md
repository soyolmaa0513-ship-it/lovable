# 1409LAB® — React + Vite + Tailwind

Single-page storefront (home, shop, collections, product, checkout, contact, account, admin) built as a normal Vite React app, ready to import into Lovable.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve the build
```

## Stack

- **Vite 5 + React 18 + TypeScript** — one page state machine, no router dependency (`#shop`, `#product` hashes + `history.pushState`).
- **Tailwind 3** — configured in `tailwind.config.js` (brand palette: `ink`/`blue` `#0000DD`, `paper`, `milk`, `line`, `mute`, `text`). Utilities are available for new components.
- **`src/site.css`** — the original design system (type scale, 4/5 image tiles, nav, PDP, footer) kept 1:1 so the site looks exactly as it did. Loaded after Tailwind so its rules win.

## Layout

```
src/
  main.tsx            entry — wraps App in ShopProvider
  App.tsx             shell: header, pages, footer, bag drawer, toast
  site.css            design system (from the original single-file build)
  index.css           Tailwind directives
  lib/
    shop.tsx          store: products, cart, orders, subscribers, page state,
                      localStorage persistence, cart/order/admin actions
    format.ts         asset() image paths, money(), media list, colour swatches
    types.ts          Product / CartLine / Order / ProductInput
  data/seedProducts.ts  the five catalogue items
  components/         Header, MenuPanel, CartDrawer, ProductCard, Footer
  pages/              Home, Shop, Collections, About, Contact, Account,
                      ProductDetail (incl. "You may also like"), Checkout, Admin
public/images/        photos + the wine clip used by the storefront
```

Data persists in `localStorage` under the same keys as before (`lab_products`, `lab_cart`, `lab_orders`, `lab_subscribers`).

## Import into Lovable

1. Push this folder to a GitHub repo (files at the repo root — `package.json` must be top level).
2. In Lovable: **New project → Import from GitHub**, authorise GitHub, pick the repo.
3. Lovable runs `npm install` and `npm run dev`; the site appears in its preview and you can keep editing there.

Lovable's AI works best when asked in terms of the components above, e.g. "change the Coming soon tiles in `src/pages/Home.tsx`".

## Notes

- Images live in `public/images/` and are resolved through `asset()` so they work in dev, after `vite build`, and on any host path.
- Checkout and account are front-end demos — no payment or auth backend is connected.

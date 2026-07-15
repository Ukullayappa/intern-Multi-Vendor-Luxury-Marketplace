# Marketa — Multi-Vendor Luxury Marketplace

A responsive multi-vendor marketplace web app built for the Sqrock IT
Solutions Web Development Internship — Phase 2, Task 3.

Positioned as a **curated luxury marketplace**: six independent "maisons"
(vendors) each specialising in a premium product line — fine watches,
jewellery, fragrances, designer fashion, leather goods & eyewear, and fine
interiors.

Task 3 has no "Technologies Allowed" list of its own in the brief, so this
follows the same stack the other tasks specify: **HTML, CSS, JavaScript,
React.js, Bootstrap, and LocalStorage.** No external backend.

## Tech stack
- **React 18 + Vite**
- **React Bootstrap / Bootstrap 5** for UI
- **React Router v6** for navigation
- **LocalStorage** for the cart, accounts, and order history
- Live product catalog + real photography from the free
  [DummyJSON Products API](https://dummyjson.com/docs/products) — matches
  the brief's "static data or JSON data" allowance

## Features
- Homepage with hero, shop-by-category tiles, top vendors, featured products
- Product catalog with search, category filter, price-range filter, and sort
- Product details page with an image gallery, pulled live per-product
- Vendor directory + individual vendor storefronts (auto-filtered by category)
- Cart with add/remove/increase/decrease quantity, live totals, and
  **LocalStorage persistence** — survives a page refresh
- Checkout form with validation, saves the order to LocalStorage
- Order confirmation screen
- Auth: sign up / log in / log out — a LocalStorage-backed mock account
  system (see security note below)
- "My Orders" page (protected route) reading from LocalStorage, itemised
  by vendor
- Fully responsive (mobile, tablet, desktop)

## Currency
All prices are shown in Indian Rupees (₹) with Indian-style digit grouping
(e.g. ₹47,500). DummyJSON (the live product source) returns prices in USD —
`src/lib/currency.js` converts them once, at the data layer
(`useProducts.js` and `ProductDetails.jsx`), so every screen already deals
in rupees.

## How persistence works (no backend)
Everything is stored client-side in the browser's LocalStorage:

| Key | What it holds |
|---|---|
| `marketa_cart` | Current cart items |
| `marketa_users` | Registered accounts (demo only — see note below) |
| `marketa_session` | Which account is currently logged in |
| `marketa_orders` | All placed orders, across all local accounts |

The product catalog itself is **not** stored anywhere locally — it's
fetched live from DummyJSON every time, so storefronts always show real,
working product photos. Only vendors (static data), accounts, and orders
live on the client.

**Security note on the login/signup system:** this is a **UI demo, not
real security**. Passwords are stored in plain text in the browser's
LocalStorage — anyone with access to that browser (or devtools) can read
them. Fine for a frontend-only student project; never do this for a real
product — a real app needs a server that hashes passwords and never sends
them back to the client.

## Getting started

```bash
npm install
npm run dev
```

No environment variables, no external services to configure.

## Project structure

```
src/
├── components/       # Reusable UI (product/vendor cards, navbar, footer, route guard)
├── context/           # Auth (LocalStorage mock) + Cart (LocalStorage-persisted)
├── data/               # Static vendor data
├── hooks/              # useProducts — live catalog fetch + vendor tagging
├── lib/                 # Currency (INR) formatting helper
├── pages/               # Route-level pages
├── App.jsx
└── main.jsx
```

## Deployment
Build with `npm run build`, then deploy the `dist/` folder to Vercel,
Netlify, or GitHub Pages — no server-side setup required.

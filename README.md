# Nyelphie Pet Supplies

A working demo storefront for a fictional Quezon City pet shop: a full product
catalogue with cart and simulated checkout, service pages with a request form, and a
password-protected back office for products, orders and messages.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and TypeScript. No UI
library, no database server, no paid services.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

Checks:

```bash
npm run lint         # tsc --noEmit
npm run shots        # admin screenshots at 1440 and 760 (needs a server running)
```

## Back office

`/admin` — password from `ADMIN_PASSWORD`.

| Environment | Password |
| --- | --- |
| Local (no `.env.local`) | `nyelphie-demo` (development fallback in `lib/auth.ts`) |
| Bundled `.env.local` | `nyelphie-demo` |
| Production without `ADMIN_PASSWORD` | no working login, by design |

Copy `.env.example` to `.env.local` for a fresh checkout. Never reuse the demo secret.

Env vars:

- `ADMIN_PASSWORD` — back office password.
- `ADMIN_SECRET` — signs the admin cookie.
- `NEXT_PUBLIC_SITE_URL` — absolute URL for canonical tags, sitemap and Open Graph.

## What works

- **Catalogue** — 15 products across six categories, search, category filter, sort and
  per-product detail pages with sizes, notes and related items.
- **Cart** — add from cards or product pages, change quantities, per-line totals, free
  delivery progress. Saved to `localStorage`, so it survives a refresh on that device.
- **Checkout** — pickup or delivery, date and time-slot pickers that respect opening
  hours and the Monday closure, payment preference, notes, and server-side validation of
  every field. Prices are always recalculated from the catalogue, never trusted from the
  client.
- **Order confirmation and tracking** — confirmation at `/order/NYL-XXXXX` (kept in the
  browser it was placed from) and a lookup at `/track` that reads status from the server
  using reference + email.
- **Services** — grooming, nutrition consults and local delivery, each with a request
  form whose message lands in the back office.
- **Back office** — overview stats, product create/edit/delete plus live and featured
  toggles, order status workflow, and a message inbox with handled/new states. Product
  and order changes reach the public site immediately.
- Responsive at 390 / 760 / 1440 with no horizontal scrolling, keyboard-accessible
  controls, skip link, focus states, JSON-LD, sitemap, robots rules and reduced-motion
  support.

## What is simulated

- **No real payments.** Checkout records an order; it never charges anything. Payment is
  a preference label only.
- **No real delivery, stock or fulfilment.** Nothing ships.
- **In-memory data.** Products, orders and messages live in the server process
  (`lib/db.ts`), seeded on first read and lost on restart. That is fine for a demo and
  deploys to Vercel as-is; a production version would swap `lib/db.ts` for a real
  database without touching the pages.
- **Demo content.** The shop, its address, phone, email, socials, reviews, testimonials
  and stock levels are fictional and labelled as such on the credits, reviews, FAQ and
  footer.
- **Images.** Product artwork is original SVG drawn for this demo (`components/product-art.tsx`).
  Pet photography is licensed stock from Unsplash, credited at `/credits`.

## Layout

```
app/            routes: public pages, /admin, /api route handlers
components/     UI, incl. product-art.tsx (illustration system) and admin/*
data/           content.json, products.json, faqs.json, testimonials.json
lib/            db (in-memory store), auth, validation, product input parsing, formatting
scripts/        shots.mjs (admin screenshots)
```

## Adding a product

Add an object to `data/products.json` (or use the back office form) with a `details`
and `notes` array, an `art` key from `lib/image-options.ts`, and at least one variant.
Unknown slugs 404; the admin form validates slugs, prices and required fields.

## Known limits

- In-memory data resets when the server process recycles.
- The product illustrations are generic shapes per product type, not photos of real
  products, and are labelled on the product page as demo artwork.
- Order confirmation details are read from `localStorage`; use `/track` on another device.
- `npm run shots` downloads Playwright on first use; it is not needed for the app itself.

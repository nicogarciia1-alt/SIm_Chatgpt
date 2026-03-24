# SimMarket — P2P Digital Sim Racing Marketplace

A modern dark-mode marketplace platform where private individuals buy and sell sim racing digital products (telemetry, setups, strategies, liveries, mods, tools, championships, training packs).

## Stack

- **Frontend:** Next.js (React) + Tailwind CSS
- **Backend:** Next.js API Routes (Node.js runtime)
- **Database:** PostgreSQL + Prisma ORM
- **Authentication:** JWT (register/login endpoints)
- **Payments:** Stripe-ready purchase flow with platform commission (currently mocked)
- **Storage:** S3-ready env configuration for digital file uploads/downloads

## Key Features Implemented

- Registration + login API with JWT token issuance.
- Seller dashboard UI and API endpoint with product management surface.
- Marketplace homepage with:
  - category browsing,
  - featured products,
  - trending products,
  - search/filter-ready API.
- Nested category structure for all requested core taxonomy branches.
- Digital file type support modeled for: `.json`, `.csv`, `.xlsx`, `.pdf`, `.zip`, and `external_link`.
- Purchase endpoint with commission split calculation and post-purchase download URL output.
- PostgreSQL schema for users, seller ratings/reviews, products, purchases, and nested categories.
- Support-ready UX extensions: tags, featured products, trending section, wishlist-ready data model path.

## Category Taxonomy

The category model is nested and scalable using a self-referencing `Category` table (`parentId`). See `prisma/schema.prisma` and `lib/data.ts`.

## Quick Start

```bash
npm install
cp .env.example .env
npx prisma generate
npm run dev
```

Open `http://localhost:3000`.

## API Summary

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/categories`
- `GET /api/products?q=&category=&tag=`
- `GET /api/seller/dashboard`
- `POST /api/purchase`

## Notes / Next Steps

- Replace mock arrays with Prisma queries.
- Add Stripe Checkout/PaymentIntents webhook flow.
- Add secure signed S3 URLs for purchased downloads only.
- Add full review creation + moderation and wishlist persistence.

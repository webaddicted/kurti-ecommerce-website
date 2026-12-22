<div align="center">

# Jina Fashion Hub

**Fashion for a Beautiful You — Indian Ethnic Wear E-Commerce Storefront**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?logo=vercel)](https://kurti-ecommerce-website.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.5.3-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.1-61dafb?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![ESLint](https://img.shields.io/badge/ESLint-10-4b32c3?logo=eslint)](https://eslint.org/)

<br />

<img src="./public/assets/logo/jina-fashion-hub-wide-logo-2026-09-15_66ab0f66-6786-44f7-99b6-5fcd389dc0b2.png" alt="Jina Fashion Hub Logo" width="340" />

<br />

<p>
  <code>#Ecommerce</code>
  <code>#IndianEthnicWear</code>
  <code>#KurtiStore</code>
  <code>#FashionStorefront</code>
  <code>#AnarkaliSuit</code>
  <code>#LehengaCholi</code>
  <code>#SareeCollection</code>
  <code>#NextJS</code>
  <code>#NextJS16</code>
  <code>#React19</code>
  <code>#TypeScript</code>
  <code>#TailwindCSS</code>
  <code>#Turbopack</code>
  <code>#AppRouter</code>
  <code>#ResponsiveDesign</code>
  <code>#PredictiveSearch</code>
  <code>#MultiAddressCheckout</code>
  <code>#ShoppingCart</code>
</p>

</div>

---

## Important URLs

| Resource | Link |
| :--- | :--- |
| **Live Demo** | [https://kurti-ecommerce-website.vercel.app](https://kurti-ecommerce-website.vercel.app) |
| **GitHub Repository** | [https://github.com/webaddicted/kurti-ecommerce-website](https://github.com/webaddicted/kurti-ecommerce-website) |
| **Reference Website** | [https://jinafashionhub.com/](https://jinafashionhub.com/) |
| **Documentation** | [Installation & Setup](#installation--setup) · [Technical Details](#technical-details) |
| **API Documentation** | [API Endpoints](#api-endpoints) · [Live `/api/products`](https://kurti-ecommerce-website.vercel.app/api/products) · [Live `/api/search`](https://kurti-ecommerce-website.vercel.app/api/search) |
| **Support / Contact** | [Contact Page](https://kurti-ecommerce-website.vercel.app/pages/contact) · [info.jinafashionhub@gmail.com](mailto:info.jinafashionhub@gmail.com) |

---

## Short Description

A responsive, full-featured **Next.js 16** e-commerce storefront inspired by [jinafashionhub.com](https://jinafashionhub.com/) for browsing and shopping Indian ethnic wear — Anarkali Suit Sets, Lehenga Cholis, Sarees, Shararas, and Festive Gowns — backed by a 122-product local JSON catalog, smooth CSS animations, predictive search, wishlist, detailed product pages, and multi-address checkout.

---

## Long Description

**Jina Fashion Hub** brings the warm, festive shopping experience of a boutique Indian fashion label into a fast, modern **Next.js App Router (Turbopack)** web application built with **React 19**, **TypeScript (`strict: true`)**, **Tailwind CSS 4**, and scoped CSS Modules.

### Purpose
To provide a polished, zero-dependency storefront architecture that faithfully reproduces a real-world Indian ethnic wear catalog (`122` products, `13` collections, `INR` pricing) without requiring an external database, CMS, or paid SaaS backend to run locally or deploy on Vercel.

### Functionality & Benefits
- **Editorial Discovery:** Rotating promotional announcement bar, first-visit `FIRSTORDER25` welcome offer modal, primary (6-slide) and secondary (2-slide) hero carousels with ambient blurred framing for portrait artwork, 5 gold-ringed category circles, 4 distinct 8-product homepage grids, and an interactive **Watch & Shop** lookbook carousel with lightbox size selection.
- **Smart Browsing & Search:** Collection pages with availability and INR price-range filters, 6 sort modes, **Default (3-col) / Zoom out (6-col)** density toggle, and progressive **Load More** pagination, plus an uncached predictive search modal (`/api/search?v=2`, `no-store`) and server-rendered `/search?q=` page.
- **Complete Product Evaluation:** Rich Product Detail Pages featuring zoomable galleries and lightbox, an interactive **Size Chart** modal (Standard Suit & Pent measurement tables), `XS–3XL` size variant pills, quantity stepper, Wishlist toggle, `Add to cart` / `Buy it now`, 2×2 trust badges, dynamic EMI calculator, collapsible specification & shipping accordions, local customer reviews with submission form, related products, and a scroll-triggered sticky bottom Add-to-Cart bar.
- **Cart, Multi-Address Book & Local Checkout:** Persistent slide-over Cart Drawer and 2-column `/cart` page with coupon support (`FIRSTORDER25`, `PREPAID10`), plus a shared reactive **multi-address store** (`Home` / `Work` / `Other`) to manage addresses at `/account/addresses`, choose them **before checkout** on `/cart`, and **switch or add addresses directly on the checkout screen**.
- **Accessible & Production-Ready:** Single keyboard tab stop per product card, Escape/outside-click handling across overlays, high-contrast white footer links on maroon, `prefers-reduced-motion` support, genuine HTTP `404` responses, and clean `next build` output deployed live on Vercel.

---

## Screenshots

### Homepage & Navigation

| Homepage Desktop & Watch & Shop Reels | Desktop `Shop by Category` Dropdown |
| :---: | :---: |
| ![Homepage desktop product grid and Watch & Shop reels](./docs/screenshots/home-desktop.png) | ![Desktop Shop by Category dropdown menu](./docs/screenshots/home-category-dropdown.png) |

| Gold-Ringed Category Circles | Secondary Festive Banner & Best Sellers |
| :---: | :---: |
| ![Five gold-ringed category circles](./docs/screenshots/home-category-circles.png) | ![Secondary Ganesh Chaturthi hero banner and Best Sellers grid](./docs/screenshots/home-secondary-banner.png) |

| `Watch & Shop` Lookbook Lightbox | Newsletter & Maroon Footer |
| :---: | :---: |
| ![Watch & Shop interactive lightbox with size picker](./docs/screenshots/home-reels-lightbox.png) | ![Newsletter section, gold divider, and maroon footer](./docs/screenshots/home-footer.png) |

### Shopping, Search, Product & Collections

| Product Detail Page (PDP) | Cart Drawer over PDP (Z-Index Verified) |
| :---: | :---: |
| ![Product Detail Page with gallery, sizes, and price](./docs/screenshots/pdp-top.png) | ![Cart Drawer overlapping sticky bottom Add-to-Cart bar](./docs/screenshots/pdp-cart-drawer.png) |

| Predictive Search Modal | Search Results (`/search?q=Anarkali`) |
| :---: | :---: |
| ![Predictive search modal with sale prices and single clear button](./docs/screenshots/search-modal.png) | ![Full search results page showing 58 Anarkali items](./docs/screenshots/search-results.png) |

| Navratri Collection (`/collections/navratri-sell`) | Cart & Demo Checkout Modal |
| :---: | :---: |
| ![Navratri collection grid with all 7 product images rendered](./docs/screenshots/collection-navratri.png) | ![Cart checkout confirmation modal](./docs/screenshots/cart-checkout.png) |

### Multi-Address Book & Checkout Switching

| Saved Delivery Addresses (`/account/addresses`) | Change Address on Checkout Screen |
| :---: | :---: |
| ![Multiple saved delivery addresses management page](./docs/screenshots/account-addresses.png) | ![Switching delivery address directly inside the checkout modal](./docs/screenshots/checkout-change-address.png) |

### Responsive Mobile & Error Handling

| Mobile Storefront (`390×844`) | Styled HTTP `404` Page |
| :---: | :---: |
| ![Mobile hero framing with bottom control strip and category circles](./docs/screenshots/mobile-hero.png) | ![Custom 404 Not Found page with product recommendations](./docs/screenshots/not-found-404.png) |

---

## Demo Video

Recorded directly from the actual running application (`http://localhost:3000/`) covering the homepage hero carousel, category circles, `Watch & Shop` lookbook lightbox, secondary festive banner, maroon footer, predictive search, product detail page, `Size Chart` modal, Cart Drawer, `/account/addresses`, and switching delivery addresses inside the Checkout modal.

[![Watch Jina Fashion Hub Demo Video](./docs/demo-preview.gif)](./docs/demo.mp4)

> **Video File:** [Watch / Download `docs/demo.mp4`](./docs/demo.mp4) (H.264, `960×540`, ~24s, **1.6 MB**) · Inline preview: `docs/demo-preview.gif` (`640×360`, **1.6 MB**)

---

## Features

### Design System, Chrome & Animations
- Official brand logo and favicon (`public/favicon.png`).
- Google Fonts via `next/font/google`: `Playfair Display` (headings), `Noto Serif` (editorial copy), `Inter` (UI/prices/badges).
- Brand color palette: maroon `#841413`, cream header `#FFFAF0`, price maroon `#9B2335`, gold `#C9A227`, surface `#FAF7F2`.
- Rotating `AnnouncementBar` with prev/next arrows, auto-advance, and pause-on-hover.
- Sticky warm-cream `Header` with scroll elevation, hover + click `Shop by Category` dropdown (7 categories + `Shop All Collections`), and Escape/outside/link dismissal.
- Mobile header layout (Hamburger + Search left, centered logo, Account + Cart right) with animated slide-out drawer and expandable category accordion.
- First-visit `WelcomePopup` offering `FIRSTORDER25` with one-click copy and toast feedback.
- Standalone `NewsletterSection` plus maroon `#841413` `Footer` with 8px solid gold top divider and high-contrast white links.
- CSS keyframe animations (`fadeIn`, `slideInRight`, `scaleIn`, `slpProgressBar`, `kenBurns`, `toastIn`, `announcementIn`), `ScrollReveal` intersection observer, and `@media (prefers-reduced-motion: reduce)` support.

### Merchandising & Discovery
- Reusable `HeroCarousel` (`primary` 6 slides, `secondary` 2 slides) with crossfade, arrows, dot progress bar, touch swipe, pause-on-hover, ambient blurred backdrop for portrait artwork, and mobile-safe `2:1` framing with a bottom control strip (`<` dots `>`).
- 5 gold-ringed `CategoryCircles` loaded eagerly so all thumbnails paint immediately.
- 4 distinct curated homepage product grids (8 products each, zero overlap between `Premium Design` and `New Arrival`) with ornamental gold-dotted headings and `View All` buttons.
- `ReelsCarousel` (`Watch & Shop`) featuring 8 vertical lookbook cards and an interactive lightbox modal with keyboard navigation, `StarRating`, `S–XL` size picker, `Add to cart`, `WishlistButton`, and `View product` link.
- `ProductCard` with `Sale` pill, `% OFF` badge, Wishlist heart toggle, Quick Add button, star ratings, hover zoom, single keyboard tab stop, and `compact` mode.

### Collections, Search & Product Detail Pages
- 13 collection definitions in `data/collections.json` with smart matchers and accurate item counts (no silent 48-item cap).
- `CollectionBrowser` with Availability (`All` / `In Stock`), Min/Max `₹` price filters, 6-option sorting, `Default` (3-col) / `Zoom out` (6-col) density toggle, and progressive `Load more` pagination (24 items per batch).
- Live uncached predictive `SearchModal` (`/api/search?v=2`, `no-store`) with quick chips, single clear `×` button, `Sale` pills, and strikethrough compare-at prices, plus server-rendered `/search?q=` page.
- Rich `ProductDetailClient` with breadcrumbs, zoomable gallery + lightbox, `SizeChartModal` (Standard Suit & Pent measurement tables), `XS–3XL` size pills, quantity stepper, `Add to cart`, `Buy it now`, Wishlist toggle, 2×2 trust badges, dynamic EMI estimate + tap-to-copy promo chips, expandable `Product Details` & `Shipping Information` accordions, local Customer Reviews with submission form (`localStorage`), `You may also like` related grid, and scroll-triggered sticky bottom Add-to-Cart bar.

### Cart, Multi-Address Book, Account & Store Pages
- Slide-over `CartDrawer` (smooth slide + backdrop fade, free shipping bar, promo tip, variant size, qty stepper, trash remove, `View cart`, `Check out` → `/cart?checkout=1`) layered properly above the PDP sticky bar.
- 2-column `/cart` page with coupon accordion (`FIRSTORDER25` 25% off, `PREPAID10` 10% off), removable chip, `Estimated total ... INR`, and `You may also like` grid.
- Shared `address-store.ts` (`localStorage` + `useSyncExternalStore`) supporting multiple saved addresses (`Home`, `Work`, `Other`) with Add, Edit, Delete, Set Default, and live selection across tabs:
  - `/account/addresses` — dedicated Saved Addresses management page.
  - `/account/login` — signed-in Account dashboard showing address count, default preview, and `Manage / Change` link.
  - `/cart` — pre-checkout `Delivery Address` card right above `Check out` with `Change / Add` modal.
  - Checkout modal — `1. Delivering To` section with `Change address` button to switch or add addresses inline; order confirmation shows the selected delivery address and Order ID.
- Persistent `/wishlist` page with Move to Cart and Remove actions.
- Local demo Sign In / Register / Sign Out with validation and persistent session card.
- Validated Contact form (`/pages/contact` → `POST /api/contact` → `data/contact-submissions.json`) and Newsletter form (`POST /api/newsletter` → `data/newsletter-subscribers.json`).
- Four policy pages under `/policies/[handle]` (`contact-information`, `privacy-policy`, `refund-policy`, `terms-of-service` tailored to Surat, Gujarat, India).
- Styled `src/app/not-found.tsx` returning genuine **HTTP 404** status (including unknown `/collections/*`, `/products/*`, `/policies/*`) and `src/app/error.tsx` client recovery boundary.

---

## Feature Checklist

### Implemented & Verified (`[x]`)

- [x] Official brand logo, favicon & `Playfair Display` / `Noto Serif` / `Inter` fonts (`src/app/layout.tsx`)
- [x] Exact maroon / cream / gold design tokens & `@layer base` CSS resets (`src/app/globals.css`)
- [x] Rotating `AnnouncementBar` with prev/next controls & pause-on-hover
- [x] Sticky `Header` with hover + click category dropdown (Escape/outside/link close)
- [x] Mobile header alignment & animated slide-out drawer with category accordion
- [x] First-visit `WelcomePopup` with `FIRSTORDER25` copy & toast
- [x] Standalone `NewsletterSection` & maroon `Footer` with 8px gold divider and white links
- [x] CSS keyframes, `ScrollReveal`, toast notifications & `prefers-reduced-motion` guard
- [x] Primary (6-slide) & secondary (2-slide) `HeroCarousel` with arrows, progress bar, swipe & mobile-safe framing
- [x] 5 eager-loaded gold-ringed `CategoryCircles`
- [x] 4 distinct homepage `ProductGrid` sections (8 items each) with `View All` pills
- [x] `ReelsCarousel` (`Watch & Shop`) with 8 vertical cards & animated lightbox modal
- [x] `ProductCard` with `Sale` pill, `% OFF`, `StarRating`, `WishlistButton`, `QuickAddButton`, single tab stop & `compact` mode
- [x] Predictive `SearchModal` (single clear icon, compare-at prices, `no-store`) & `/search?q=` page
- [x] `CollectionBrowser` with availability/price filters, 6 sort options, Default/Zoom-out toggle & Load More pagination
- [x] Full `ProductDetailClient` (gallery + lightbox, `SizeChartModal`, `XS–3XL` pills, qty, `Add to cart` / `Buy it now`, trust badges, EMI/offers, accordions, local reviews, related grid, sticky bottom ATC bar)
- [x] Slide-over `CartDrawer` properly layered above PDP sticky bar (`z-index: 100/110` vs `30`)
- [x] 2-column `/cart` page with `FIRSTORDER25` / `PREPAID10` discount accordion & local Demo Checkout modal
- [x] Auto-open checkout modal via `/cart?checkout=1`
- [x] Shared multi-address store (`src/lib/address-store.ts`) with Add / Edit / Delete / Set Default / Select
- [x] `/account/addresses` management page & Account dashboard address summary
- [x] Pre-checkout delivery address selector card on `/cart`
- [x] Change / Add address picker directly inside Checkout modal + address shown on Order Confirmation
- [x] Persistent `/wishlist` page with Move to Cart & Remove
- [x] Local demo login / register / sign-out with form validation (`src/components/AccountLoginForm.tsx`, `AccountRegisterForm.tsx`)
- [x] REST API routes (`/api/site`, `/api/homepage`, `/api/products`, `/api/products/[handle]`, `/api/collections`, `/api/collections/[handle]`, `/api/search`, `/api/contact`, `/api/newsletter`)
- [x] Contact & newsletter submissions persisted locally to JSON (gitignored)
- [x] Fixed 100× price bug in `data/products.json` & `scripts/fetch-shopify-products.py` (`Rs. 1,979–4,999`)
- [x] Clean Surat, Gujarat Indian store terms in `data/policies/terms-of-service.json`
- [x] Styled `not-found.tsx` returning real HTTP `404` & `error.tsx` recovery boundary
- [x] Per-route `generateMetadata` on dynamic & core pages
- [x] Production `next build` verified & deployed live on Vercel (`https://kurti-ecommerce-website.vercel.app`)
- [x] Unused starter SVGs removed from `public/`

### Pending / Missing / Suggested Features (`[ ]`)

- [ ] **Real Payment Gateway:** Integrate Razorpay / Stripe live checkout, UPI, cards, NetBanking & COD verification
- [ ] **Database Backend:** Replace local JSON catalog & `localStorage` state with PostgreSQL / Prisma / Supabase (or Shopify Storefront API)
- [ ] **Production Authentication:** Real user auth (NextAuth / Clerk / Shopify Customer Accounts) with server-side sessions & password reset
- [ ] **Server-Side Orders & History:** Persist orders in a database with `/account/orders`, tracking status & downloadable invoice PDFs
- [ ] **Live Shipping & Pincode Check:** Real-time ETA and COD serviceability check on PDP via Shiprocket / Delhivery API
- [ ] **Hosted Multi-Image & Video Assets:** Sync full multi-angle product image galleries and real MP4/HLS shoppable videos
- [ ] **Verified Reviews Backend:** Database-backed / Judge.me reviews with photo uploads, ratings aggregation & moderation
- [ ] **Admin Dashboard:** Manage products, inventory, banners, coupons, orders, addresses & subscribers
- [ ] **Category PNG Optimization:** Compress `public/assets/categories/*.png` (currently ~11 MB) to WebP/AVIF (<1 MB)
- [ ] **Notifications & Support:** Transactional email/SMS/WhatsApp order confirmations & floating WhatsApp support widget
- [ ] **SEO & Analytics Extras:** Dynamic `sitemap.xml`, `robots.txt`, JSON-LD `Product` schema & GA4 / Meta Pixel
- [ ] **Automated CI / E2E Testing:** Add GitHub Actions workflow with Playwright regression tests and Vercel Git auto-deploy link
- [ ] **Multi-Currency Support:** Optional USD/GBP currency selector alongside INR
- [ ] **Project License File:** Add an explicit `LICENSE` file if publishing open-source

---

## Technical Details

### Technology Stack

| Layer | Technology | Version |
| :--- | :--- | :--- |
| Framework | Next.js (App Router, Turbopack) | `16.5.3` |
| UI Library | React / React DOM | `19.3.1` |
| Language | TypeScript (`strict: true`) | `^5` |
| Styling | Tailwind CSS + `@tailwindcss/turbopack` + CSS Modules | `4.3.3` |
| Linting | ESLint + `eslint-config-next` | `^10` / `16.5.3` |
| Fonts | `Playfair Display`, `Noto Serif`, `Inter` (`next/font/google`) | Built-in |
| Data / Persistence | Local JSON (`data/*.json`) + `localStorage` (`useSyncExternalStore`) | Zero external DB |
| Hosting | Vercel (Production) | Live |
| Sync Scripts | Python 3 + Bash (`scripts/`) | Optional |

### Dependencies (`package.json`)

- **Runtime:** `next` (`16.5.3`), `react` (`19.3.1`), `react-dom` (`19.3.1`) — zero third-party UI, icon, state, or animation libraries.
- **Dev:** `@tailwindcss/turbopack` (`4.3.3`), `tailwindcss` (`4.3.3`), `typescript` (`^5`), `eslint` (`^10`), `eslint-config-next` (`16.5.3`), `@types/node` (`^20`), `@types/react` (`^19`), `@types/react-dom` (`^19`).

### Architecture & Integrations

- **Catalog Layer (`src/lib/catalog.ts`):** Singleton in-memory JSON loader reading `site.json`, `products.json` (`122` items, `197900–499900` minor paise), `collections.json` (`13` definitions), `homepage.json`, and `navigation.json`. Exports `isKnownCollectionHandle`, `getProductsForCollection`, `resolveSectionProducts`, `getRelatedProducts`, and `getFeaturedProducts`.
- **Client State (`ShopProvider.tsx`, `cart-types.ts`, `address-store.ts`):**
  - Cart items keyed by `handle::variant` persisted in `localStorage` (`jina-fashion-hub-cart`).
  - Wishlist persisted in `localStorage` (`jina-fashion-hub-wishlist`).
  - Saved addresses persisted in `localStorage` (`jina-saved-addresses`, `jina-selected-address-id`) via `useSyncExternalStore` + custom event sync.
  - Demo account persisted in `localStorage` (`jina-demo-account`).
  - Local product reviews persisted per product handle (`jina-reviews::<handle>`).
  - Welcome popup dismissal flag (`jina-welcome-dismissed`).
- **Next.js Config (`next.config.ts`):** Uses `images.unoptimized: isDev` for fast local development, `deviceSizes: [640, 828, 1200]`, `imageSizes: [128, 256, 384]`, and Turbopack CSS loader `@tailwindcss/turbopack`. Production prerendering runs cleanly without experimental `cacheComponents`/`partialPrefetching` blocking dynamic routes.
- **Asset Footprint (`public/assets/`):** `products/` (~32 MB, 122 images), `categories/` (~11 MB, 5 PNGs), `hero/` (~2.0 MB, 6 banners), `logo/` (~12 KB).

### Folder Structure

```text
jinafashionhub/
├── data/
│   ├── collections.json            # 13 collection definitions
│   ├── contact.json                # Contact page content & email
│   ├── footer.json                 # Footer blurb, links & newsletter config
│   ├── homepage.json               # Hero slides, categories & 4×8 curated sections
│   ├── navigation.json             # 7 primary nav items + 7 category submenu links
│   ├── policies/                   # contact-information, privacy, refund, terms JSON
│   ├── products.json               # 122 products (INR minor units: 197900–499900)
│   └── site.json                   # Brand metadata, announcements & theme colors
├── docs/
│   ├── demo.mp4                    # Compressed live-app demo video (1.6 MB)
│   ├── demo-preview.gif            # Inline README GIF preview (1.6 MB)
│   └── screenshots/                # 16 verified desktop & mobile PNG screenshots
├── public/
│   ├── assets/                     # categories/, hero/, logo/, products/
│   └── favicon.png
├── scripts/
│   ├── download-product-images.py  # Downloads missing product assets locally
│   ├── fetch-shopify-products.py   # Fetches Shopify sitemap & .js product pricing
│   └── sync-catalog.sh             # Runs fetch + image download scripts
└── src/
    ├── app/
    │   ├── account/                # login, register, addresses, redirect page
    │   ├── api/                    # collections, contact, homepage, newsletter, products, search, site
    │   ├── cart/                   # Cart page, CartPageClient & CSS Module
    │   ├── collections/[handle]/   # Dynamic collection browser
    │   ├── contact/                # Redirects to /pages/contact
    │   ├── pages/contact/          # Contact page
    │   ├── policies/[handle]/      # Store policy pages
    │   ├── products/[handle]/      # Product Detail Pages
    │   ├── search/                 # Search results page
    │   ├── wishlist/               # Saved wishlist page
    │   ├── error.tsx               # Client error boundary
    │   ├── globals.css             # Tailwind v4 + @layer base tokens & animations
    │   ├── layout.tsx              # Root layout, Google Fonts & ShopProvider
    │   ├── not-found.tsx           # Styled HTTP 404 page
    │   └── page.tsx                # Full homepage assembly
    ├── components/                 # Reusable UI components & scoped *.module.css
    │   └── icons/ThemeIcons.tsx    # Inline SVG icon set
    └── lib/                        # address-store, cart-types, catalog, contact, footer, money, policies
```

### API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/site` | Returns `{ site, navigation }` |
| `GET` | `/api/homepage` | Returns hero slides, secondary slides, categories & resolved sections |
| `GET` | `/api/products` | Returns all 122 products |
| `GET` | `/api/products/[handle]` | Returns single product or `404` |
| `GET` | `/api/collections` | Returns all 13 collections |
| `GET` | `/api/collections/[handle]` | Returns collection + matched products or strict `404` |
| `GET` | `/api/search` | Returns search index with compare-at prices (`Cache-Control: no-store, must-revalidate`) |
| `POST` | `/api/contact` | Validates and appends message to `data/contact-submissions.json` (local/gitignored) |
| `POST` | `/api/newsletter` | Validates and deduplicates email into `data/newsletter-subscribers.json` (local/gitignored) |

---

## Installation & Setup

### Prerequisites
- **Node.js** `20+` (verified on `v24.22.1`)
- **npm** `10+`
- **Python 3** (optional, only for catalog sync scripts)

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/webaddicted/kurti-ecommerce-website.git
cd kurti-ecommerce-website
npm install
```

### 2. Configuration

No `.env` variables or external API keys are required for local development — all catalog data, policies, and navigation load from `data/*.json`, and cart/wishlist/address/demo-account state persists in browser `localStorage`.

> Note: `src/lib/catalog.ts` caches JSON files in memory. Restart `npm run dev` after editing files under `data/`.

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Verify, Build & Start Production Server

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

### 5. Optional: Sync Catalog Data

```bash
bash scripts/sync-catalog.sh
```

---

## Roadmap & License

### Roadmap
1. **Payments & Orders:** Integrate Razorpay checkout, webhook verification, and persistent order tracking (`/account/orders`).
2. **Backend Migration:** Move JSON files and `localStorage` stores into PostgreSQL (Prisma/Supabase) or Shopify Storefront API.
3. **Media Optimization:** Compress `public/assets/categories/*.png` to WebP/AVIF and support multi-image CDN galleries + MP4/HLS shoppable reels.
4. **Auth & Verified Reviews:** Replace local demo login and reviews with authenticated user accounts and verified buyer reviews.
5. **CI/CD & Observability:** Connect Vercel GitHub App for auto-deploy on push, add Playwright E2E checks, and enable error monitoring.

### License

No `LICENSE` file is currently present in this repository. The project is marked `"private": true` in `package.json`. Add a license (e.g., MIT) before distributing or publishing code openly. Brand logo, product photography, and store copy belong to their respective owner (**Jina Fashion Hub**).

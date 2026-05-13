# White Pigeon — Headless Storefront

Next.js 15 + React 19 + TypeScript storefront for white-pigeon.tn.
WooCommerce remains the admin backend (wp.white-pigeon.tn); this app
renders the public-facing site at www.white-pigeon.tn.

---

## Quick start

```bash
npm install
# .env.local is already filled in with your real keys (gitignored)
npm run dev
```

Open http://localhost:3000.

---

## Architecture

**Headless WordPress.** WooCommerce stays as CMS/admin. This Next.js app
reads products via the WC REST API and renders the storefront.

- **Browse / view products**: Next.js (this app), `www.white-pigeon.tn`
- **Cart**: Next.js, client-side localStorage (Zustand persist)
- **Checkout**: redirects to `wp.white-pigeon.tn/checkout` (WP handles
  payment+order creation+email confirmation)
- **Account**: redirects to `wp.white-pigeon.tn/my-account`
- **Admin**: WP admin, unchanged

Why hybrid: WooCommerce solves 18 years of commerce edge cases (taxes,
shipping zones, refunds, COD, email templates). Replacing that is months
of work. Better to put our energy into a fast, beautiful storefront.

---

## Environment

All keys live in `.env.local` (gitignored).

| Var | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL, used in metadata + sitemap |
| `NEXT_PUBLIC_WP_URL` | WP base, used for checkout/account redirects |
| `WC_API_URL` | WooCommerce REST API base |
| `WC_CONSUMER_KEY` / `WC_CONSUMER_SECRET` | Read-only API auth |
| `NEXT_PUBLIC_META_PIXEL_ID` | Facebook Pixel for tracking |
| `NEXT_PUBLIC_CRISP_WEBSITE_ID` | Crisp chat widget |
| `MAILCHIMP_API_KEY` / `_SERVER` / `_AUDIENCE_ID` | Newsletter subs |

### Rotate the WC keys

The Consumer Key/Secret were shared in chat. Before going to production:
WP admin → WooCommerce → Settings → Advanced → REST API → revoke +
regenerate. Update `.env.local`. The MailChimp key + Crisp ID are
lower-risk but you can rotate them too.

---

## Project structure

```
src/
├── app/                       # Routes (App Router)
│   ├── layout.tsx             # Root layout, fonts, theme, header/footer
│   ├── page.tsx               # Homepage (Hero, Carousel, Featured...)
│   ├── femme/homme/garcon/fillette/  # Category pages
│   ├── produit/[slug]/        # Product detail page
│   ├── compte/                # Account redirect to WP
│   ├── favoris/               # Wishlist page
│   └── panier/                # Cart page (opens drawer + redirects)
│
├── components/
│   ├── analytics/meta-pixel.tsx     # Facebook Pixel + event helpers
│   ├── home/                  # Hero, carousel, lookbook, etc.
│   ├── layout/                # Header, footer, search overlay, cart drawer
│   ├── product/               # Gallery, detail panel, reviews
│   └── ui/logo.tsx            # Brand logo (uses /public/logo.webp)
│
├── data/
│   ├── mock.ts                # Mock products (swap for WC API calls)
│   └── product-detail.ts      # Mock single-product data
│
├── lib/
│   ├── woocommerce.ts         # WC REST client (server-only)
│   ├── types.ts               # Shared types
│   └── utils.ts               # cn, formatPrice, etc.
│
├── store/
│   ├── cart.ts                # Zustand cart store (persisted)
│   └── wishlist.ts            # Zustand wishlist store (persisted)
│
└── providers/theme-provider.tsx   # next-themes wrapper
```

---

## Going from mock → live WooCommerce data

Right now `src/data/mock.ts` provides homepage/category/product data.
The WC client at `src/lib/woocommerce.ts` is wired and ready.

To switch a section to live data, e.g. homepage featured products:

```tsx
// src/app/page.tsx
import { wc } from "@/lib/woocommerce";

export default async function HomePage() {
  const featured = await wc.products({ featured: true, per_page: 4 });
  return <FeaturedProducts products={featured} />;
}
```

Use ISR (Incremental Static Regeneration) for speed + freshness:

```tsx
export const revalidate = 900;  // re-fetch every 15 min
```

### Variable products with color/size

Your products are **variable** (confirmed). The detail page reads
variations via `GET /wc/v3/products/{id}/variations`. When the user
picks a color, we look up the variation by attribute combo and swap
the image, price, stock, and the cart line variation ID.

---

## Analytics tracking (Meta Pixel)

Base code fires `PageView` automatically on every route. For e-commerce
events, import the helpers:

```tsx
import { trackViewContent, trackAddToCart, trackInitiateCheckout, trackSearch } from "@/components/analytics/meta-pixel";

// in product detail:
trackViewContent({ contentId: p.id, contentName: p.name, value: p.price });

// in cart store .add():
trackAddToCart({ contentId, contentName, value, quantity });

// in cart drawer "Passer la commande":
trackInitiateCheckout({ value: total, numItems, contentIds: items.map(i => i.productId) });

// in search overlay submit:
trackSearch(query);
```

`Purchase` events fire from WP checkout — no work needed here, your
existing Meta plugin handles it.

---

## Crisp chat

Drop the Crisp script into `ChatBubble`. The website ID is already in
`.env.local`. The placeholder bubble is currently visible; once you wire
the Crisp embed it auto-replaces.

---

## Deployment (OVH Windows VPS)

The plan from earlier conversations:

1. WordPress moves to `wp.white-pigeon.tn` (same VPS, IIS rewrite or
   separate site binding)
2. Next.js builds and runs under PM2 on port 3000
3. IIS reverse-proxies `www.white-pigeon.tn` → `127.0.0.1:3000`

```bash
# On the VPS:
git pull
npm ci --production
npm run build
pm2 restart white-pigeon
```

Make sure `.env.local` is on the VPS (it's gitignored, so copy it via
SCP / paste in deployment script).

---

## Things still on the roadmap

- [ ] Replace mock data with real WC API calls (next session)
- [ ] Newsletter subscribe API route → MailChimp
- [ ] Real `/recherche?q=...` results page (search overlay just stores
      recent searches right now)
- [ ] Instagram section: custom WP post type + custom REST endpoint
- [ ] Contact form via Contact Form 7 REST submission
- [ ] CookieYes banner reimplementation
- [ ] Static pages (CGV, Mentions légales) via WP REST or rebuild
- [ ] Replace Unsplash placeholder images in `mock.ts` with real WC photos
- [ ] Drop a real campaign video at `/public/hero.mp4` (auto-detected)

---

## Files you'll want to drop in `/public/`

- `logo.webp` — DONE, your real logo
- `hero.mp4` / `hero.webm` — campaign video (optional, falls back to image)
- `favicon.svg` — DONE
- `og-default.jpg` — social share fallback image (1200×630)

---

## Notes

- `preview.html` in the project root is a standalone single-file demo of
  the homepage design. Open it in any browser without running Next.js.
  Delete it once you're comfortable with the real build.
- Dark mode is wired and works. The toggle is in the header.
- Mobile-first: every page works at 380px and up.
- All copy is in French; switching locales is a v2 concern.

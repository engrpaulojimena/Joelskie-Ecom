# Joelski Computer Trading — E-Commerce Frontend

A premium, responsive PC-parts storefront built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## What's included

- **Homepage** — sticky header/nav, animated hero, trust features, shop-by-category grid, featured products, promo countdown banner, brand-partner marquee, newsletter.
- **Pages** — `/products`, `/products/[slug]`, `/categories`, `/categories/[slug]`, `/promotions`, `/builder-pc` (interactive step-by-step PC builder with a live running total), `/about`, `/contact`, `/login`, `/register`, `/cart`, `/wishlist`, `/checkout`, `/account`.
- **Design system** — colors, type scale, and the "spec rail" motif are defined in `tailwind.config.ts` and `app/globals.css`. Brand blue is `#3B5BFF`.
- **Mock data** — all products, categories, and brand names live in `lib/data.ts`. Edit this file to add, remove, or reprice items.

## Replacing the placeholder product images

Every product/category card currently renders `components/PlaceholderArt.tsx` — a gradient tile with a Lucide icon — sized consistently at a 1:1 aspect ratio (`aspect-square`, `object-contain` behavior by design) so real photography drops in without any layout shift.

To swap in your real photos once they're ready:

1. Drop optimized images into `public/images/` (recommended: transparent PNG or WebP, product centered, consistent padding).
   - Category tiles: 220×220
   - Product cards: 500×500
   - Hero / builder art: 1000×1000
2. Add an `image` field to the relevant entries in `lib/data.ts`, e.g. `image: "/images/products/rtx-4060.webp"`.
3. In `components/ProductCard.tsx` and `components/CategoryCard.tsx`, replace the `<PlaceholderArt ... />` element with:

```tsx
import Image from "next/image";

<Image
  src={product.image}
  alt={product.name}
  fill
  className="object-contain p-6 transition duration-500 group-hover:scale-105"
  sizes="(max-width: 768px) 50vw, 25vw"
/>
```

Because every card already wraps the art in a `relative aspect-square` container, `fill` + `object-contain` will keep every image the same visual size regardless of its native dimensions.

## Notes

- Cart/wishlist state in this build is local component state for demonstration — wire up a real cart store (Zustand/Context) or your backend before going live.
- Contact, login, register, and checkout forms are UI-complete but not yet wired to a backend or auth provider.
- Replace the `brands` marquee strings in `lib/data.ts` with real brand logo images when available.

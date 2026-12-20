# COZY VINTAGE VIBES LLC — React storefront redesign

A responsive Vite + React storefront inspired by the polished, boutique visual storytelling of the bakery website reference, but branded for COZY VINTAGE VIBES LLC. It uses the existing Etsy-export catalog in the repository's root `data.js` (112 listing records as of the current shop snapshot), preserving Etsy listing names, price, categories, descriptions and listing image URLs.

## Design and behavior
- Warm cream, sage, rose and antique-gold palette; editorial serif headlines; responsive product cards and category chips.
- Search and category filtering; progressive product reveal.
- Child Murugan illustration in a jasmine/marigold floral cart as the flower-cart mascot.
- Selecting a print adds/removes it from a persistent browser cart; cart shows selected items, images and subtotal.
- Etsy remains the purchase and digital-download destination. The cart opens Etsy search pages for selected items; this is a curated selection/cart, not a single Etsy multi-item checkout.

## Run locally
1. Keep the existing repository `data.js` file in the project root. It contains the Etsy product catalog and should not be deleted.
2. Install Node.js 20+.
3. Run `npm install` then `npm run dev`.
4. Run `npm run build` to create `dist/` for Cloudflare Pages.

## Cloudflare Pages build settings
- Root directory: `/`
- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

The build script copies the existing root `data.js` into Vite's public folder so the React app can use the same live-in-repository catalog without manually duplicating the 112 listing records.

## Product purchase routing

- Digital print listings are eligible for the site's Child Murugan flower cart.
- Physical merchandise (including T-shirts, frames, vanity plates, mugs, and other physical products) shows **Buy on Etsy** and opens an Etsy search for that product.
- The flower cart is a selection/cart preview for digital prints for now; checkout remains on Etsy.
- Later, Stripe can be integrated to provide direct checkout and digital delivery on the website.

Product routing is determined from the Etsy catalog's `digital` flag and listing text/category. Physical-item keywords take priority so merchandise is kept out of the flower cart.

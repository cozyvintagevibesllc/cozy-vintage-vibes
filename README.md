# Cozy Vintage Vibes: storefront

cozyvintagevibes.com storefront built from the Etsy listings export (108 designs).
Pick a print and it flies into the flower cart beside Child Muruga. Checkout stays on Etsy.
Plain HTML, CSS and JS, no build step. Open `public/index.html`.

## How it works
- `public/data.js` holds all 108 listings (name, price, category, image, digital or physical).
  It is generated from the CSV, never edited by hand.
- `public/app.js` has the shop grid, search, collections, the cart and the fly-in animation.
- `public/assets/muruga-cart.webp` is the artwork (transparent background). The print cards sit
  *behind* the image, so the flowers and peacock feather overlap them. Up to 5 show in
  the cart; the rest show as a "+N" chip. The cart drawer lists everything.
- Each print links to your Etsy shop searched by its exact listing title.

## Update the catalog
1. In Etsy Shop Manager, export listings to CSV.
2. Save it as `data/EtsyListings.csv`.
3. Run `python3 tools/build_data.py data/EtsyListings.csv > public/data.js` and commit.
Categories are set by keywords in `tools/build_data.py` (see `category()`).

## Limits to know
- Etsy has no multi-item cart link, so shoppers buy each listing on Etsy.
  The cart is a wish list with a total and a "copy my list" button.
- Images load from Etsy's image server. For the live site, save copies into
  `public/assets/img/` and update `public/data.js` so they cannot break.
- Direct listing links need listing IDs, which the CSV does not include.
  Add an `id` per listing to link straight to etsy.com/listing/ID.
- The old site's 3D home tour is not included in this version.

## Deploy on Cloudflare (Workers)
Only `public/` is published; `data/`, `tools/` and this README stay private.
In the Cloudflare project, Settings, Builds:
- Build command: leave empty
- Deploy command: `npx wrangler deploy`
- Root directory: `/`
The `name` in `wrangler.jsonc` must match the project name (`cozy-vintage-vibes`).
end

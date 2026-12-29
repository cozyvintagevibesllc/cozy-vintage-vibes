# Cozy Vintage Vibes storefront

Static responsive storefront source in this folder.

- index.html — storefront page and layout
- style.css — responsive styles
- app.js — category filtering, product search, cart preview
- products.json — catalog data file (currently empty; full 109-item Etsy CSV catalog is in the generated storefront ZIP and still needs to be committed here)

## Local preview
Run a static server from this folder, e.g. `python -m http.server 8000`, then open http://localhost:8000. Opening index.html directly may prevent products.json from loading due to browser file access restrictions.

## Deploy
Compatible with GitHub Pages, Cloudflare Pages, and Netlify as a static site. The existing repository's Next.js app remains separate. Checkout/payment is not integrated; cart is only a UI preview.

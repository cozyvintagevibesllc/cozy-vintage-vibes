# Cozy Vintage Vibes — boutique storefront

Responsive React + Vite storefront for Cozy Vintage Vibes digital art.

- Editorial hero and featured artwork
- Category browsing, collection filters, and product search
- Responsive Etsy catalog product grid
- Product quick-view modal with Etsy purchase links
- Brand story and digital-download information
- Supabase-ready live product catalog with local JSON fallback

## Supabase setup

1. Create a Supabase project at https://supabase.com.
2. In the Supabase SQL Editor, run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local` and fill in your project's URL and publishable/anon key from Project Settings → API.
4. Install dependencies and run `npm run dev`.
5. Import the current Etsy product catalog from `src/catalog.json` into `public.products` (map `etsyUrl` to `etsy_url`, and add `active=true`, `sort_order` values). The app reads active rows from Supabase when configured; if the connection is not configured or the query fails/returns no rows, it continues using the bundled JSON catalog.
6. Add the same `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` variables in Cloudflare Pages → Settings → Environment variables, then redeploy.

Only the public anon/publishable key belongs in the browser. Never expose a Supabase service-role key in frontend code. The provided RLS policy allows public reads of active product records only; administrative changes should be made through Supabase Dashboard or a protected server-side function.

## Local development

Run `npm install`, then `npm run dev`. Build production assets with `npm run build`; Vite outputs to `dist/`. Cloudflare Pages build command: `npm run build`; output directory: `dist`.

Catalog fallback data is in `src/catalog.json`; Etsy images and purchase destinations are external URLs.

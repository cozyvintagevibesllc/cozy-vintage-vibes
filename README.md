# Cozy Vintage Vibes LLC — Supabase-powered storefront

The main Next.js app at the repository root loads the live product catalog from the existing Supabase project. Products, descriptions, pricing, categories, tags, and image galleries are managed in `public.products`; the site does not hardcode a product list.

## Supabase connection

- Project URL: `https://ljdkfcgfvzraasyxibws.supabase.co`
- Table: `public.products`
- Public client configuration: `.env.example`
- Required environment variables: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Copy `.env.example` to `.env.local` for local development. Add both variables to the production deployment environment (Cloudflare Pages/Workers or other host) and redeploy. The frontend uses a publishable/anon key only; never add a Supabase service-role key to client code. The `products` table has RLS enabled with public SELECT restricted to active listings.

## Local development

`npm install`

`npm run dev`

`npm run build`

## Product data

Manage products in Supabase. The storefront fetches active products ordered by `sort_order`, uses `image` / `images` for the product card and detail gallery, and reads `description`, `price`, `currency`, `category`, `tags`, and Etsy listing links from the same row. Etsy remains the purchase/checkout destination; the cart is currently a front-end preview.

## Deployment

Deploy the Next.js app from the repository root. Set the two Supabase public environment variables in the host's deployment settings before publishing the updated site.

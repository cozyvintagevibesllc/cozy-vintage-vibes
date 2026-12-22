# Cozy Vintage Vibes — Scroll 3D Storefront

The active website is the immersive Next.js / React Three Fiber gallery at the repository root. It uses Three.js, GSAP ScrollTrigger, and Lenis for scroll-driven movement through five gallery spaces.

## Supabase product database

1. Create/open your Supabase project.
2. Run `supabase/schema.sql` in Supabase SQL Editor.
3. Run `supabase/seed-products.sql` to load the supplied catalog.
4. Copy `.env.example` to `.env.local` and add your Supabase Project URL and publishable/anon key.
5. Set the same `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` variables in Cloudflare's deployment environment, then redeploy.

The browser connection uses only the public anon/publishable key. Row Level Security permits public reads of active products; never put a service-role key in frontend code.

## Run locally

`npm install`

`npm run dev`

`npm run build`

## Cloudflare

Deploy this Next.js app using Cloudflare's supported Next.js Workers setup. The project root is the repository root; do not set `scroll3d-next` as the build root anymore.

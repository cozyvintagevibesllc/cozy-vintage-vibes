# Cozy Vintage Vibes mobile app (iOS + Android)

Expo / React Native companion app matching the website's cream, forest-green, gold, and serif brand style. Uses the same Supabase `public.products` catalog and Etsy listing/shop links. Features product browsing, category filters, search, product details, favorites (session-only), bag preview, Etsy checkout handoff, branded header, and the Child Muruga floating art.

## Run locally
1. Install Node.js LTS.
2. `cd mobile`
3. `npm install`
4. Copy `.env.example` to `.env` and add the Supabase publishable/anon key.
5. `npx expo start` and test in Expo Go or simulators.

## Build stores
Use Expo Application Services (EAS) with Apple and Google developer accounts:
- Configure `eas.json` and EAS project ID.
- Add an approved exact brand icon asset at `assets/app-icon.png` (current app uses the website logo remotely for in-app imagery).
- Configure Apple bundle signing and Android package signing.
- Build iOS archive / TestFlight and Android AAB; submit through App Store Connect and Google Play Console.
- Store submission and approval require account-owner action and store review.

## Notes
- App is an initial native mobile storefront scaffold; it is not yet store-ready. Validate all screens on real devices, add persisted favorites/cart, accessibility, privacy policy and data disclosure, error/empty states, offline handling, app icon/splash binaries, and Apple/Google store metadata before release.
- Etsy remains the checkout provider; the app hands purchases off to Etsy listing/shop URLs.
- Only use the Supabase public publishable key in the app. Never embed a service-role secret.

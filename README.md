# Cozy Vintage Vibes — upgraded 3D boutique

A React + Vite + Three.js storefront concept using the real Etsy listings in `src/catalog.json`.

## Upgraded experience
- Ten-sided sunlit seaside courtyard with golden-hour lighting, warm materials and sea horizon
- Five distinct gallery wings / walk-in themed room spaces with room names, wall partitions, arches and room lighting
- Real catalog artwork texture-loaded into framed 3D displays
- Central circular rotating artwork rail; drag in gallery mode to rotate, and it slowly turns on its own
- Walk mode with WASD / arrow keys; pointer drag adjusts view
- Click an artwork to open its detail and Etsy purchase link
- Catalog grid with category filter and search

## Run locally
```bash
npm install
npm run dev
```
Then open the local Vite URL. For a production build:
```bash
npm run build
npm run preview
```

This is a source project, not a deployed live site. Etsy images are remote URLs and require internet access in the browser. The room layout and display rail are generated with Three.js primitives; this is an immersive shop concept, not a photogrammetric replica of a physical building.

# Cozy Vintage Vibes — Scroll-driven 3D Gallery (Next.js)

## Stack
Next.js + React + Three.js / React Three Fiber + GSAP ScrollTrigger + Lenis + TypeScript + Tailwind-ready CSS styling.

## Run locally
1. Install Node.js 20+.
2. Extract this ZIP and open the project folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open `http://localhost:3000`

## Scroll behavior
The page is a long scroll narrative. GSAP ScrollTrigger measures overall scroll progress, Lenis smooths scrolling, and the Three.js camera moves down a gallery corridor as progress changes. Artwork frames are rendered on both walls in the 3D scene. React section copy transitions over the fixed canvas.

## Important
This is a new stack-based starter implementation inspired by the described working effect, not a recovered exact copy of the old private project code. The sample paintings are generated canvas textures; replace them with your licensed product art textures. Add clickable artwork hotspots, product detail modal/cart integration and production asset loading next. For production, tune camera path, mobile performance, accessibility, reduced-motion fallback and image texture optimization.
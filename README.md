# AKSHANU site

Marketing site for AKSHANU, a sister-founded chocolate house in Bengaluru. One Three.js scene sits behind the page and a scroll-driven camera moves through seven chapters: hero, craft, one heart (seam repaint), the edit, build a box, story, enquire.

Stack: Vite, React 18, TypeScript, Three.js, GSAP ScrollTrigger. Deployed on Netlify (`netlify.toml`).

## Commands

```sh
npm install        # once
npm run dev        # http://localhost:5173
npm run check      # lint, type-check, tests
npm run build      # type-check and production build into dist/
npm run preview    # serve dist/ at http://localhost:4173
```

## Layout

| Path | What it holds |
| --- | --- |
| `src/app/` | `App.tsx`: composes the layers, nav, sections and shared state |
| `src/sections/` | One component (and stylesheet) per scroll chapter |
| `src/components/` | Shared UI: nav, mobile menu, footer, icons, cursor, scene layers |
| `src/features/enquiry/` | Box builder, its options, and the enquiry message (with tests) |
| `src/content/` | Copy and catalogue data (`catalog.ts`) and shared types (`types.ts`) |
| `src/hooks/` | React glue: theme, 3D world lifecycle, scroll triggers, reveals |
| `src/lib/` | Framework-free helpers: storage, clipboard, motion, theme tokens, GSAP setup |
| `src/three/` | The 3D world. `World.ts` orchestrates; `objects/` holds each scene object; `kit/` builds geometry, materials, pieces and textures; `cameraKeys.ts` sets one camera key per chapter |
| `src/styles/` | `tokens.css` (Cocoa Atelier colours and fonts, light and dark) and `base.css` (layout, type, buttons) |

## How the parts talk

- Scroll position flows one way: `useScrollScene` writes `sceneState` (chapter progress, seam progress, edit progress), and `World.tick` reads it every frame. React re-renders only when a whole chapter, seam step or product changes.
- The 3D world never imports React. React calls `world.applyTheme()` when the theme changes and `world.setBox()` when the builder changes.
- Colours live in `src/styles/tokens.css`. The 3D scene reads the same tokens through `readSceneTokens()`, so a palette change there updates both.

## Editing content

- Product names, descriptions and builder presets: `src/content/catalog.ts` (`CONCEPTS`).
- The three seam states (chocolate and toppings): `SEAM_STATES` in the same file.
- Builder options and occasions: `src/features/enquiry/options.ts`.
- WhatsApp number (country code first, digits only), Instagram link and city: `BRAND` in `src/content/catalog.ts`.
- 3D colours for chocolate and toppings: `src/three/palette.ts`.

## Adding a backend or login later

- Put API calls in `src/services/` (for example `services/api.ts`) and keep components calling those functions, not `fetch` directly.
- The builder already produces a typed `EnquiryDraft` (`src/content/types.ts`); a submit endpoint can take that object as its request body.
- Auth state belongs in a provider under `src/features/auth/`, wrapped around `<App />` in `src/main.tsx`.
- When the site gains more than one page, add a router in `src/app/` and move the current chapters into a `HomePage` component.
- Keep secrets out of the repo: Vite exposes only `VITE_*` variables to the browser, so server keys stay on the backend.

## Known gaps

- `three` is imported as a namespace, so the Three.js chunk is about 510 kB (130 kB gzipped) and Vite prints a size warning. Importing named classes would let the bundler drop unused parts.

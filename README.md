# BurnKit landing page

The landing page for [BurnKit](https://github.com/solderdemon/BurnKit), built with Next.js and TypeScript.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run build` before deployment.

## Release downloads

Publish installers in [BurnKit Releases](https://github.com/solderdemon/BurnKit/releases). In `src/app/burnkit.ts`, set each platform's `asset` to the exact uploaded filename. The platform button appears as soon as its entry is configured and points to GitHub's `releases/latest/download/<asset>` URL. Keep those filenames stable across releases, or update the config when an asset name changes. The release must be marked latest on GitHub. If a platform needs separate builds for different architectures, give each build its own entry with a unique label, such as “macOS (Apple silicon)”.

## Chip support

The support list in `src/app/burnkit.ts` mirrors the Status section of the BurnKit README. Update both together.

## Screenshots

The images in `public/screenshots/` come from BurnKit's demo mode (`http://localhost:1420/?demo=1`) in dark theme at 1280 × 800, 2x scale. The demo control bar is hidden; the status bar keeps "firmware demo" and the page states that the captures are from demo mode. Capture them again when the app's interface changes.

## Metadata and site link

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin at build time so canonical and social image URLs use the production domain. The favicon is the original BurnKit app icon. The share card is `src/app/opengraph-image.png` (1200 × 630).

Once the public URL is set, link to this page from the Software section of the main SolderDemon site. The landing page footer links back to SolderDemon.

## Asset credits

Platform icons are from [Devicon](https://github.com/devicons/devicon) under the [MIT license](public/platforms/LICENSE). The programmer photograph is from [XGecu's T48 listings](https://xgecu.myshopify.com/collections/xgecu-t48-tl866ii-3g-programmer).

## Languages

The landing page is available in English at `/` and in Ukrainian at `/uk`; `/en` redirects to `/`. On the first visit to `/`, the browser’s preferred supported language is selected using `Accept-Language`; the language switch saves the choice in a cookie. Translations and localized metadata are stored in `src/app/dictionaries/en.json` and `src/app/dictionaries/uk.json`. Keep both dictionaries in sync when changing the copy.

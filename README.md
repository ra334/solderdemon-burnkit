# BurnKit landing page

The landing page for [BurnKit](https://github.com/solderdemon/BurnKit), built with Next.js and TypeScript.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run build` before deployment.

## Release downloads

The download buttons point to the assets of one [BurnKit release](https://github.com/solderdemon/BurnKit/releases). After publishing a new release, update `version` in `src/app/burnkit.ts`; the asset names follow `BurnKit_<version>_<file>`. If the set of builds or their names change, update `platforms` in the same file.

## Compatibility

The counts in `src/app/burnkit.ts` come from BurnKit's T48 catalog: for each chip category, the entries whose support allows Read and Program. Count them again when the support rules change.

## Screenshots

The images in `public/screenshots/` come from BurnKit's demo mode (`http://localhost:1420/?demo=1`) in dark theme at 1280 × 800 (920 × 600 for the logic test), 2x scale. The demo control bar is hidden; the status bar keeps "firmware demo". Capture them again when the app's interface changes.

## Metadata and site link

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin at build time so canonical and social image URLs use the production domain. The favicon is the original BurnKit app icon. The share card is `src/app/opengraph-image.png` (1200 × 630).

Once the public URL is set, link to this page from the Software section of the main SolderDemon site. The landing page footer links back to SolderDemon.

## Asset credits

Platform icons are from [Devicon](https://github.com/devicons/devicon) under the [MIT license](public/platforms/LICENSE). The programmer photograph is from [XGecu's T48 listings](https://xgecu.myshopify.com/collections/xgecu-t48-tl866ii-3g-programmer).

## Languages

The landing page is available in English at `/` and in Ukrainian at `/uk`; `/en` redirects to `/`. On the first visit to `/`, the browser’s preferred supported language is selected using `Accept-Language`; the language switch saves the choice in a cookie. Translations and localized metadata are stored in `src/app/dictionaries/en.json` and `src/app/dictionaries/uk.json`. Keep both dictionaries in sync when changing the copy.

/**
 * Web App Manifest — served at /manifest.webmanifest.
 *
 * This covers the "installed app" surfaces that <link rel="icon"> cannot: the
 * Android home screen, the Chrome task switcher, and the desktop PWA window.
 *
 * Note: `theme_color` is intentionally identical to `viewport.themeColor` in
 * layout.tsx — if the two disagree, an installed PWA flashes one colour on the
 * splash screen and another once the page paints.
 *
 * The icon is the brand mark in `public/galva-mark.svg`. It is an SVG on
 * purpose: the mark is simple geometry plus a gradient, so one file serves
 * every size crisply instead of needing a generated raster set. `purpose`
 * is left at the default ("any") rather than claiming "maskable" — a maskable
 * icon must keep its artwork inside a centred safe-zone circle 80% of the
 * canvas wide, and declaring it without designing for it is how a launcher
 * ends up cropping the mark.
 */
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'GALVA.AI — The Electroplating Assistant',
    short_name: 'GALVA.AI',
    description:
      'Specialised AI for electroplating: diagnose coating defects, solve bath chemistry and train your team, grounded in a verified surface-finishing library.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f9f8ff',
    theme_color: '#f9f8ff',
    icons: [
      {
        src: '/galva-mark.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}

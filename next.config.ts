import type { NextConfig } from 'next';

/**
 * When content moves to Strapi, media is served from the Strapi host, so it has
 * to be allowlisted before `next/image` will optimise it. Derived from the same
 * env var the content layer uses, so a CMS domain change is one edit.
 */
const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

const strapiPattern = (() => {
  if (!strapiUrl) return [];
  try {
    const url = new URL(strapiUrl);
    return [
      {
        protocol: url.protocol.replace(':', '') as 'http' | 'https',
        hostname: url.hostname,
        port: url.port || undefined,
        pathname: '/uploads/**',
      },
    ];
  } catch {
    // A malformed URL should not take the build down — the site runs on local
    // content either way, and an unoptimised remote image is a better failure
    // than a crash.
    return [];
  }
})();

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [...strapiPattern],
  },

  /**
   * Keep a platform deploy URL out of the search index.
   *
   * A preview deploy serves a byte-identical copy of the production site on a
   * `*.vercel.app` host, and that host returns no `X-Robots-Tag` by default —
   * so it is fully crawlable and competes with the real domain for the same
   * content.
   *
   * The self-referencing canonical tags every page emits are the primary
   * consolidation signal; this header is the belt-and-braces version, because
   * a `noindex` on the duplicate is unambiguous where a canonical is only a
   * hint a crawler may override.
   *
   * Matching on host rather than an env var means it stays correct on preview
   * deploys too, each of which gets its own hostname.
   */
  async headers() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: '(?<deployHost>.*\\.vercel\\.app)',
          },
        ],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        // The lead magnet is a static asset that rarely changes and is linked
        // from several pages; a long cache saves re-downloading it per visit.
        source: '/downloads/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

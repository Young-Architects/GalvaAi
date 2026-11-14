/**
 * robots.txt
 *
 * The `Sitemap:` line is the single most important thing here — it is how a
 * crawler that arrives without any prior knowledge of the site discovers every
 * URL worth indexing. Both it and `host` are built from the normalised,
 * pinned origin in `lib/site.ts`, so neither can end up naming a preview host
 * or carrying a double slash.
 *
 * Non-production deploys serve a fully disallowing robots.txt, so a preview URL
 * can't be crawled into the index as a duplicate of the live site.
 */
import type { MetadataRoute } from 'next';
import { SITE_URL, IS_INDEXABLE_DEPLOY, absoluteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  if (!IS_INDEXABLE_DEPLOY) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        // No indexable content, and crawling them just burns crawl budget.
        '/api/',
        // Outbound redirects into the product — see src/app/go/[target].
        '/go/',
      ],
    },
    sitemap: absoluteUrl('/sitemap.xml'),
    host: SITE_URL,
  };
}

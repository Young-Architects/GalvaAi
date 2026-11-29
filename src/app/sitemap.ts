/**
 * sitemap.xml — every indexable route on the site.
 *
 * Static marketing routes are listed explicitly; the three resource libraries
 * are derived from their own data, so adding a whitepaper, scenario or post
 * lists it here automatically with its real `modified` date.
 *
 * Two routes are deliberately absent:
 *  - `/book-a-demo/thank-you`, which is `noindex`. Listing a noindex URL in a
 *    sitemap is a contradiction Search Console reports as an error.
 *  - `/go/*`, which are outbound redirects rather than pages.
 */

import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';
import type { ResourceItem } from '@/types/resource';
import { posts } from './resources/blogs/_data/posts';
import { caseStudies } from './resources/case-studies/_data/case-studies';
import { whitepapers } from './resources/whitepapers/_data/whitepapers';

/** Newest `modified` date across a library, for the listing page's own entry. */
function newestModified(items: readonly ResourceItem[]): Date {
  const times = items.map((item) => new Date(item.modified).getTime());
  return times.length ? new Date(Math.max(...times)) : new Date();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  // Every URL goes through `absoluteUrl` rather than `${SITE_URL}${path}`, so
  // a trailing slash on the origin can never produce a double-slashed URL.
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    // The brand entity page. Priority sits just under the home page because
    // for the query that matters most — the bare brand name — it is the page
    // most likely to satisfy the search.
    {
      url: absoluteUrl('/about'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: absoluteUrl('/pricing'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    // The "why" page: the comparison, the benefits, the capability list and
    // the product tour, all lifted off the home page. It carries the product
    // tour's `VideoObject`, so it is the page a video result would land on.
    {
      url: absoluteUrl('/why-galva'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    // The platform page: multi-model routing, projects, skills, plugins and
    // MCP. It is the only page on the site that answers the technical
    // evaluation questions, and the deepest content here, so it sits with the
    // other 0.9s rather than with the solution pages.
    {
      url: absoluteUrl('/platform'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: absoluteUrl('/solutions'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/solutions/electroplating-job-shops'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/solutions/surface-finishing'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: absoluteUrl('/solutions/training-academies'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // Funnel entry. The thank-you page that follows it is noindex and so is
    // deliberately not listed.
    {
      url: absoluteUrl('/book-a-demo'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/contact-us'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: absoluteUrl('/contact-sales'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: absoluteUrl('/resources'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // Legal pages. Indexable but low priority: they are trust signals a real
    // business is expected to have, not pages anyone searches for. All six are
    // linked from the footer on every page.
    ...(
      [
        '/legal/terms',
        '/legal/privacy',
        '/legal/cookies',
        '/legal/acceptable-use',
        '/legal/disclaimer',
        '/legal/copyright',
      ] as const
    ).map((path) => ({
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ];

  /** A library's listing page plus one entry per item. */
  const library = (
    basePath: string,
    items: readonly ResourceItem[],
    listingPriority: number,
  ): MetadataRoute.Sitemap => [
    {
      url: absoluteUrl(basePath),
      lastModified: newestModified(items),
      changeFrequency: 'weekly' as const,
      priority: listingPriority,
    },
    ...items.map((item) => ({
      url: absoluteUrl(`${basePath}/${item.slug}`),
      lastModified: new Date(item.modified),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];

  return [
    ...staticRoutes,
    ...library('/resources/blogs', posts, 0.8),
    ...library('/resources/whitepapers', whitepapers, 0.7),
    ...library('/resources/case-studies', caseStudies, 0.7),
  ];
}

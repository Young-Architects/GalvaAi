/**
 * All copy for the /resources/whitepapers routes, plus the wiring that tells
 * the shared resource components (src/components/resources/) how this library
 * is labelled and where it lives. Nothing inline in components.
 */

import type { ResourceLibraryConfig } from '@/types/resource';
import type { ResourceListingContent } from '@/components/resources/ResourceListing';
import type { ResourceArticleContent } from '@/components/resources/ResourceArticle';
import type { ResourceSidebarContent } from '@/components/resources/ResourceSidebar';

export const library: ResourceLibraryConfig = {
  basePath: '/resources/whitepapers',
  featuredLabel: 'Featured',
  readLabel: 'Read whitepaper',
  paginationLabel: 'Whitepaper pages',
  fallbackAuthor: 'GALVA.AI',
  readTimeSuffix: 'min read',
};

export const listing: ResourceListingContent = {
  eyebrow: 'Resources',
  heading: 'Technical notes on',
  headingAccent: 'plating practice',
  intro:
    'Longer pieces on the parts of surface finishing that are hard to write down — diagnostic reasoning, process knowledge, and training the next intake.',
  latestLabel: 'More whitepapers',
  categoryLabel: 'Topic',
  clearFilter: 'View all whitepapers',
  search: {
    placeholder: 'Search whitepapers…',
    label: 'Search whitepapers',
    clearLabel: 'Clear search',
  },
  searchLabel: 'Search',
  clearSearch: 'Clear search',
  emptyState: {
    heading: 'No whitepapers yet',
    body: 'New technical notes will appear here as soon as they are published.',
  },
  noResults: {
    heading: 'Nothing matched that search',
    body: 'Try a broader term — a process name like “nickel”, or a topic like “adhesion”.',
  },
};

export const metaTitle = 'Whitepapers';
export const metaDescription =
  'Technical notes on electroplating practice from GALVA.AI: defect diagnosis, capturing process knowledge, and shortening the ramp-up for new platers.';

export const sidebar: ResourceSidebarContent = {
  cta: {
    heading: 'Put this reasoning on every shift',
    body: 'GALVA.AI supplies the diagnostic reasoning in these notes on demand, grounded in a verified electroplating library.',
    button: 'Book a Demo',
    buttonHref: '/book-a-demo',
    secondary: 'Talk to our team',
    secondaryHref: '/contact-sales',
  },
  recentHeading: 'More whitepapers',
  categoriesHeading: 'Topics',
};

export const article: ResourceArticleContent = {
  backLink: 'Back to all whitepapers',
  updatedPrefix: 'Updated',
  tagsLabel: 'Tags:',
  shareLabel: 'Share this:',
};

export const notFound = {
  eyebrow: '404',
  heading: 'Whitepaper not found',
  body: 'This whitepaper may have been unpublished or moved.',
  cta: 'Browse all whitepapers',
} as const;

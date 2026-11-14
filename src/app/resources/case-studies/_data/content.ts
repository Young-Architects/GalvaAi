/**
 * All copy for the /resources/case-studies routes, plus the wiring that tells
 * the shared resource components how this library is labelled and where it
 * lives.
 *
 * Note the deliberately honest framing: until there are real customer stories,
 * this library holds worked scenarios and the listing says so in the intro
 * rather than only in a code comment. See `./case-studies.ts`.
 */

import type { ResourceLibraryConfig } from '@/types/resource';
import type { ResourceListingContent } from '@/components/resources/ResourceListing';
import type { ResourceArticleContent } from '@/components/resources/ResourceArticle';
import type { ResourceSidebarContent } from '@/components/resources/ResourceSidebar';

export const library: ResourceLibraryConfig = {
  basePath: '/resources/case-studies',
  featuredLabel: 'Featured',
  readLabel: 'Read scenario',
  paginationLabel: 'Case study pages',
  fallbackAuthor: 'GALVA.AI',
  readTimeSuffix: 'min read',
};

export const listing: ResourceListingContent = {
  eyebrow: 'Resources',
  heading: 'Worked scenarios from',
  headingAccent: 'the shop floor',
  intro:
    'Detailed walkthroughs of situations GALVA.AI is built for — what goes wrong, how the assistant is used, and what it does not solve. These are illustrative scenarios rather than named customer stories; real ones will replace them as customers agree to be named.',
  latestLabel: 'More scenarios',
  categoryLabel: 'Setting',
  clearFilter: 'View all scenarios',
  search: {
    placeholder: 'Search scenarios…',
    label: 'Search case studies',
    clearLabel: 'Clear search',
  },
  searchLabel: 'Search',
  clearSearch: 'Clear search',
  emptyState: {
    heading: 'No scenarios yet',
    body: 'New walkthroughs will appear here as soon as they are published.',
  },
  noResults: {
    heading: 'Nothing matched that search',
    body: 'Try a broader term — a setting like “job shop”, or a topic like “training”.',
  },
};

export const metaTitle = 'Case Studies';
export const metaDescription =
  'Worked scenarios showing how GALVA.AI is used in plating shops, multi-site finishing operations and training providers — including what it does not solve.';

export const sidebar: ResourceSidebarContent = {
  cta: {
    heading: 'Does this sound like your shop?',
    body: 'Bring your three hardest recurring problems to a demo. It is the fastest way to find out whether the library covers them.',
    button: 'Book a Demo',
    buttonHref: '/book-a-demo',
    secondary: 'Talk to our team',
    secondaryHref: '/contact-sales',
  },
  recentHeading: 'More scenarios',
  categoriesHeading: 'Settings',
};

export const article: ResourceArticleContent = {
  backLink: 'Back to all scenarios',
  updatedPrefix: 'Updated',
  tagsLabel: 'Tags:',
  shareLabel: 'Share this:',
};

export const notFound = {
  eyebrow: '404',
  heading: 'Scenario not found',
  body: 'This scenario may have been unpublished or moved.',
  cta: 'Browse all scenarios',
} as const;

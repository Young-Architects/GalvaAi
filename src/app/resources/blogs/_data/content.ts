/**
 * All copy for the /resources/blogs routes, plus the wiring that tells the
 * shared resource components how this library is labelled and where it lives.
 */

import type { ResourceLibraryConfig } from '@/types/resource';
import type { ResourceListingContent } from '@/components/resources/ResourceListing';
import type { ResourceArticleContent } from '@/components/resources/ResourceArticle';
import type { ResourceSidebarContent } from '@/components/resources/ResourceSidebar';

export const library: ResourceLibraryConfig = {
  basePath: '/resources/blogs',
  featuredLabel: 'Latest',
  readLabel: 'Read article',
  paginationLabel: 'Blog pages',
  fallbackAuthor: 'GALVA.AI',
  readTimeSuffix: 'min read',
};

export const listing: ResourceListingContent = {
  eyebrow: 'Resources',
  heading: 'Notes from',
  headingAccent: 'the tank line',
  intro:
    'Short pieces on electroplating practice and on using AI sensibly in a finishing shop — including where it does not help.',
  latestLabel: 'More articles',
  categoryLabel: 'Category',
  clearFilter: 'View all articles',
  search: {
    placeholder: 'Search articles…',
    label: 'Search the blog',
    clearLabel: 'Clear search',
  },
  searchLabel: 'Search',
  clearSearch: 'Clear search',
  emptyState: {
    heading: 'No articles yet',
    body: 'New posts will appear here as soon as they are published.',
  },
  noResults: {
    heading: 'Nothing matched that search',
    body: 'Try a broader term — a process name like “nickel”, or a topic like “adhesion”.',
  },
};

export const metaTitle = 'Blog';
export const metaDescription =
  'Articles on electroplating practice from GALVA.AI: defect diagnosis, pretreatment, the Hull cell, and using AI sensibly on a finishing line.';

export const sidebar: ResourceSidebarContent = {
  cta: {
    heading: 'Ask it your own question',
    body: 'GALVA.AI answers electroplating questions from a verified library, with the reasoning and the source shown.',
    button: 'Book a Demo',
    buttonHref: '/book-a-demo',
    secondary: 'Talk to our team',
    secondaryHref: '/contact-sales',
  },
  recentHeading: 'More articles',
  categoriesHeading: 'Categories',
};

export const article: ResourceArticleContent = {
  backLink: 'Back to all articles',
  updatedPrefix: 'Updated',
  tagsLabel: 'Tags:',
  shareLabel: 'Share this:',
};

export const notFound = {
  eyebrow: '404',
  heading: 'Article not found',
  body: 'This article may have been unpublished or moved.',
  cta: 'Browse all articles',
} as const;

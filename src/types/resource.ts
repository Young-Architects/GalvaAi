/**
 * Shape of a single item in any of the site's resource libraries — blog posts,
 * case studies and whitepapers.
 *
 * All three libraries share one shape on purpose: the listing, card, article
 * and sidebar components in `src/components/resources/` then render every
 * library with no per-library branching, which is what guarantees the three
 * cannot drift into three different designs as they grow.
 *
 * `content` is the same `ContentBlock[]` format described in `types/content.ts`,
 * so a hand-authored whitepaper and a Strapi-sourced blog post go through
 * exactly the same renderer and the same `.article-content` typography.
 */

import type { ContentBlock } from './content';

export interface ResourceAuthor {
  name: string;
}

export interface ResourceImage {
  url: string | null;
  alt: string;
}

export interface ResourceItem {
  /** Stable, unique within its own library — used as a React key. */
  id: number;
  /** URL segment, e.g. `/resources/case-studies/<slug>`. */
  slug: string;
  title: string;
  excerpt: string;
  /** ISO 8601. */
  date: string;
  /** ISO 8601. Equal to `date` when the item has never been revised. */
  modified: string;
  author: ResourceAuthor;
  categories: string[];
  tags: string[];
  featured_image: ResourceImage | null;
  content: ContentBlock[];
}

/**
 * One resource library, as consumed by the shared components.
 *
 * Everything that differs between Blogs, Case Studies and Whitepapers — the
 * URL prefix and every visible string — lives here, so the components carry no
 * per-library branching.
 */
export interface ResourceLibraryConfig {
  /** URL prefix with no trailing slash, e.g. `/resources/case-studies`. */
  basePath: string;
  /** Pill on the featured card, e.g. `Featured`. */
  featuredLabel: string;
  /** Link/button label on cards, e.g. `Read case study`. */
  readLabel: string;
  /** Accessible name for the pagination nav, e.g. `Case study pages`. */
  paginationLabel: string;
  /** Byline shown when an item has no usable author name. */
  fallbackAuthor: string;
  /** Suffix after the reading-time number, e.g. `min read`. */
  readTimeSuffix: string;
}

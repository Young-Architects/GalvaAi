/**
 * Helpers for the resource libraries (blogs, case studies, whitepapers).
 *
 * All three libraries are arrays shipped with the build today, so slicing a
 * page, filtering by category, searching and counting categories all happen
 * in-process here. When a library moves to Strapi, only its `_data` module
 * changes — these helpers operate on `ResourceItem[]` either way.
 *
 * Everything is pure and synchronous: no fetching, no caching, no `async`.
 */

import type { ResourceItem } from '@/types/resource';

/** One date format for every resource library, so dates read identically
 *  across blogs, case studies and whitepapers. */
export function formatResourceDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Every word in a block, including the ones nested inside a list.
 *
 * A list block has no top-level `text` — its words live in `items[].text` — so
 * counting only `block.text` silently drops them. In these libraries lists
 * carry a large share of the prose, which was enough to report a six-minute
 * whitepaper as a one-minute read.
 */
function blockText(block: ResourceItem['content'][number]): string {
  const parts: string[] = [];
  if ('text' in block && block.text) parts.push(block.text);
  if (block.type === 'list') parts.push(...block.items.map((i) => i.text));
  if (block.type === 'table') parts.push(...block.rows.flat());
  if (block.type === 'image' && block.caption) parts.push(block.caption);
  if (block.type === 'quote' && block.cite) parts.push(block.cite);
  return parts.join(' ');
}

/** Rough reading-time estimate from the item's content blocks, at the
 *  conventional 220 words per minute. */
export function estimateResourceReadingTime(
  item: Pick<ResourceItem, 'content'>,
): number {
  const words = item.content
    .map(blockText)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Falls back to a brand byline when an item has no usable author name. */
export function displayResourceAuthor(
  name: string | undefined,
  fallback: string,
): string {
  const trimmed = name?.trim() ?? '';
  if (!trimmed || trimmed.includes('@')) return fallback;
  return trimmed;
}

/** Newest first. Returns a new array; the source order is never mutated. */
export function sortByNewest(items: readonly ResourceItem[]): ResourceItem[] {
  return [...items].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function findBySlug(
  items: readonly ResourceItem[],
  slug: string,
): ResourceItem | null {
  return items.find((item) => item.slug === slug) ?? null;
}

/** Case-insensitive category filter. */
export function filterByCategory(
  items: readonly ResourceItem[],
  category: string,
): ResourceItem[] {
  const wanted = category.trim().toLowerCase();
  return items.filter((item) =>
    item.categories.some((c) => c.toLowerCase() === wanted),
  );
}

/**
 * Free-text search across the fields a reader would expect to match: title,
 * excerpt, categories, tags, and the text of every content block.
 *
 * Deliberately a plain substring match on a lower-cased haystack rather than
 * anything fuzzy. These libraries hold tens of items, not thousands; a
 * tokenised index would be more machinery than the problem needs, and fuzzy
 * matching on a technical vocabulary ("nickel", "nickle", "Ni") produces
 * confident wrong answers rather than no answer.
 */
export function searchItems(
  items: readonly ResourceItem[],
  query: string,
): ResourceItem[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [...items];

  return items.filter((item) => {
    const haystack = [
      item.title,
      item.excerpt,
      ...item.categories,
      ...item.tags,
      ...item.content.map(blockText),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(needle);
  });
}

/** Category name → number of items carrying it, in first-seen order. */
export function collectCategories(
  items: readonly ResourceItem[],
): Map<string, number> {
  const counts = new Map<string, number>();
  for (const item of items) {
    for (const category of item.categories) {
      counts.set(category, (counts.get(category) ?? 0) + 1);
    }
  }
  return counts;
}

export interface Paginated {
  items: ResourceItem[];
  page: number;
  totalPages: number;
}

/**
 * Slice one page out of a library.
 *
 * `page` is clamped into range rather than trusted, because it arrives from a
 * user-controlled `?page=` query string: `?page=99` on a 2-page library shows
 * the last page instead of an empty grid.
 */
export function paginate(
  items: readonly ResourceItem[],
  page: number,
  perPage: number,
): Paginated {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    page: current,
    totalPages,
  };
}

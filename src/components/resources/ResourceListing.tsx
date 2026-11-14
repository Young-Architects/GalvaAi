/**
 * ResourceListing — the full listing page body for a resource library
 * (blogs, case studies, whitepapers).
 *
 * Gradient hero header with a search field → featured (newest) item on page 1
 * → responsive card grid → pagination, with `?q=` searching and `?category=`
 * filtering the grid. Keeping it in one component is what guarantees the three
 * libraries stay visually identical as any one of them grows.
 *
 * All filtering happens here on the server, from the URL, so a search or a
 * filter is shareable and crawlable rather than trapped in client state.
 */

import Link from 'next/link';
import type { ResourceItem, ResourceLibraryConfig } from '@/types/resource';
import {
  filterByCategory,
  paginate,
  searchItems,
  sortByNewest,
} from '@/lib/resource-library';
import FeaturedResource from './FeaturedResource';
import ResourceCard from './ResourceCard';
import ResourceHero from './ResourceHero';
import ResourcePagination from './ResourcePagination';
import type { ResourceSearchCopy } from './ResourceSearch';

export interface ResourceListingContent {
  eyebrow: string;
  heading: string;
  headingAccent: string;
  intro: string;
  latestLabel: string;
  categoryLabel: string;
  clearFilter: string;
  search: ResourceSearchCopy;
  searchLabel: string;
  clearSearch: string;
  emptyState: { heading: string; body: string };
  noResults: { heading: string; body: string };
}

interface Props {
  config: ResourceLibraryConfig;
  content: ResourceListingContent;
  /** The whole library; ordering, searching and paging are handled here. */
  items: readonly ResourceItem[];
  /** 1-based, straight from `?page=`. Out-of-range values are clamped. */
  page: number;
  /** Raw `?category=` value, if any. */
  category?: string;
  /** Raw `?q=` value, if any. */
  query?: string;
  perPage: number;
}

function StateCard({ heading, body }: { heading: string; body: string }) {
  return (
    <div className="rounded-3xl bg-slate-50 p-14 text-center ring-1 ring-slate-200/80">
      <h2 className="text-lg font-bold text-slate-900">{heading}</h2>
      <p className="mt-2 text-slate-600">{body}</p>
    </div>
  );
}

export default function ResourceListing({
  config,
  content,
  items,
  page,
  category,
  query,
  perPage,
}: Props) {
  const ordered = sortByNewest(items);

  // A search or a filtered view shows every match on one page — these
  // libraries are small, and paginating a filter would need the filter carried
  // through every page link for no practical gain.
  const searched = query ? searchItems(ordered, query) : ordered;
  const filtered = category ? filterByCategory(searched, category) : searched;

  const isNarrowed = Boolean(query || category);
  const paged = isNarrowed
    ? { items: filtered, page: 1, totalPages: 1 }
    : paginate(filtered, page, perPage);

  // Featured hero on the unfiltered first page whenever there is anything to
  // feature. A single item reads far better as the hero than as one lonely
  // card in a three-column grid, which is why there is no two-item minimum.
  const showFeatured = !isNarrowed && paged.page === 1 && paged.items.length > 0;
  const featured = showFeatured ? paged.items[0] : null;
  const gridItems = featured ? paged.items.slice(1) : paged.items;

  const emptyState = query ? content.noResults : content.emptyState;

  return (
    <main className="relative">
      <ResourceHero
        eyebrow={content.eyebrow}
        heading={content.heading}
        headingAccent={content.headingAccent}
        intro={content.intro}
        search={{
          basePath: config.basePath,
          initialQuery: query ?? '',
          copy: content.search,
        }}
      />

      <div className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        {/* Active search / category chips */}
        {isNarrowed && (
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
            {query && (
              <span className="rounded-full bg-grad-deep px-4 py-1.5 text-sm font-semibold text-white">
                {content.searchLabel}: {query}
              </span>
            )}
            {category && (
              <span className="rounded-full bg-galva-100 px-4 py-1.5 text-sm font-semibold text-galva-700 ring-1 ring-galva-200">
                {content.categoryLabel}: {category}
              </span>
            )}
            <span className="text-sm text-slate-400">
              {filtered.length}{' '}
              {filtered.length === 1 ? 'result' : 'results'}
            </span>
            <Link
              href={config.basePath}
              className="text-sm font-medium text-galva-600 underline-offset-4 hover:underline"
            >
              {query ? content.clearSearch : content.clearFilter}
            </Link>
          </div>
        )}

        {paged.items.length === 0 ? (
          <StateCard heading={emptyState.heading} body={emptyState.body} />
        ) : (
          <>
            {featured && (
              <div className="mb-14">
                <FeaturedResource item={featured} config={config} />
              </div>
            )}

            {featured && gridItems.length > 0 && (
              <div className="mb-8 flex items-center gap-4">
                <h2 className="text-xl font-bold tracking-tight text-slate-900">
                  {content.latestLabel}
                </h2>
                <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
              </div>
            )}

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {gridItems.map((item) => (
                <ResourceCard key={item.id} item={item} config={config} />
              ))}
            </div>

            {!isNarrowed && (
              <ResourcePagination
                currentPage={paged.page}
                totalPages={paged.totalPages}
                basePath={config.basePath}
                label={config.paginationLabel}
              />
            )}
          </>
        )}
      </div>
    </main>
  );
}

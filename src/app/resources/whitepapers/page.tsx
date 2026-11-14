/**
 * /resources/whitepapers — whitepaper listing page.
 *
 * Layout and components are shared with the blog and case-study listings (see
 * components/resources/ResourceListing), so the three libraries cannot drift
 * apart visually. Content is local, so this page is fully static apart from
 * the query string.
 */

import type { Metadata } from 'next';
import ResourceListing from '@/components/resources/ResourceListing';
import { whitepapers } from './_data/whitepapers';
import { library, listing, metaDescription, metaTitle } from './_data/content';

const PER_PAGE = 9;

interface Props {
  searchParams: Promise<{ page?: string; category?: string; q?: string }>;
}

/**
 * Per-request metadata, because the query string produces several crawlable
 * URLs for near-identical content.
 *
 *  - `?page=N` is a distinct slice of the archive, so it canonicals to itself.
 *  - `?category=X` and `?q=…` are filtered views of items all reachable from
 *    the unfiltered listing, so they canonical to the bare listing. A search
 *    results page is also `noindex`: it is user-generated, effectively
 *    unbounded, and exactly the kind of thin duplicate a crawler should not
 *    spend budget on.
 */
export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { page, category, q } = await searchParams;
  const pageNumber = Number.parseInt(page ?? '1', 10);
  const isValidPage = Number.isFinite(pageNumber) && pageNumber > 1;

  const canonical =
    category || q
      ? library.basePath
      : isValidPage
        ? `${library.basePath}?page=${pageNumber}`
        : library.basePath;

  return {
    title: isValidPage ? `${metaTitle} — Page ${pageNumber}` : metaTitle,
    description: metaDescription,
    alternates: { canonical },
    ...(q ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function WhitepapersPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const category = params.category?.trim() || undefined;
  const query = params.q?.trim() || undefined;

  return (
    <ResourceListing
      config={library}
      content={listing}
      items={whitepapers}
      page={page}
      category={category}
      query={query}
      perPage={PER_PAGE}
    />
  );
}

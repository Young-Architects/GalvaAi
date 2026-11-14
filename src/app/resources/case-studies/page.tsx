/**
 * /resources/case-studies — case study (scenario) listing page.
 *
 * Layout and components are shared with the blog and whitepaper listings, so
 * the three libraries cannot drift apart visually. Content is local, so this
 * page is fully static apart from the query string.
 */

import type { Metadata } from 'next';
import ResourceListing from '@/components/resources/ResourceListing';
import { caseStudies } from './_data/case-studies';
import { library, listing, metaDescription, metaTitle } from './_data/content';

const PER_PAGE = 9;

interface Props {
  searchParams: Promise<{ page?: string; category?: string; q?: string }>;
}

/**
 * Per-request metadata, because the query string produces several crawlable
 * URLs for near-identical content. See the whitepaper listing for the full
 * reasoning on canonicals and on noindexing search results.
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

export default async function CaseStudiesPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const category = params.category?.trim() || undefined;
  const query = params.q?.trim() || undefined;

  return (
    <ResourceListing
      config={library}
      content={listing}
      items={caseStudies}
      page={page}
      category={category}
      query={query}
      perPage={PER_PAGE}
    />
  );
}

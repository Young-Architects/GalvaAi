/**
 * ResourcePagination — numbered pager shared by every resource listing.
 * Pure links, so it works without JavaScript and each page is crawlable.
 */

import Link from 'next/link';

interface Props {
  currentPage: number;
  totalPages: number;
  /** URL prefix the page links hang off, with no trailing slash. */
  basePath: string;
  /** Accessible name for the nav landmark, e.g. `Case study pages`. */
  label: string;
}

function pageHref(basePath: string, page: number): string {
  return page <= 1 ? basePath : `${basePath}?page=${page}`;
}

const INACTIVE =
  'rounded-full px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-galva-50 hover:text-galva-700 hover:ring-galva-200';

export default function ResourcePagination({
  currentPage,
  totalPages,
  basePath,
  label,
}: Props) {
  if (totalPages <= 1) return null;

  // First, last, and the window around the current page. Everything else
  // collapses to an ellipsis, so a long archive stays one readable row.
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1,
  );

  const items: (number | 'gap')[] = [];
  pages.forEach((p, i) => {
    if (i > 0 && p - pages[i - 1] > 1) items.push('gap');
    items.push(p);
  });

  return (
    <nav
      aria-label={label}
      className="mt-12 flex items-center justify-center gap-2"
    >
      {currentPage > 1 && (
        <Link href={pageHref(basePath, currentPage - 1)} className={INACTIVE}>
          Previous
        </Link>
      )}

      {items.map((item, i) =>
        item === 'gap' ? (
          <span key={`gap-${i}`} className="px-1 text-slate-400">
            …
          </span>
        ) : (
          <Link
            key={item}
            href={pageHref(basePath, item)}
            aria-current={item === currentPage ? 'page' : undefined}
            className={
              item === currentPage
                ? 'rounded-full bg-grad-deep px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(126,54,232,0.7)]'
                : INACTIVE
            }
          >
            {item}
          </Link>
        ),
      )}

      {currentPage < totalPages && (
        <Link href={pageHref(basePath, currentPage + 1)} className={INACTIVE}>
          Next
        </Link>
      )}
    </nav>
  );
}

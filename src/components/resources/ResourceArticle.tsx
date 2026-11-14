/**
 * ResourceArticle — the full detail page body for one item in a resource
 * library (blog post, case study or whitepaper).
 *
 * One layout for all three: back link → category pills → title →
 * author/date/reading-time rule → cover → body → tags + share footer, with the
 * sticky sidebar alongside.
 */

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import type { ResourceItem, ResourceLibraryConfig } from '@/types/resource';
import {
  collectCategories,
  displayResourceAuthor,
  estimateResourceReadingTime,
  formatResourceDate,
  sortByNewest,
} from '@/lib/resource-library';
import { absoluteUrl } from '@/lib/site';
import { jsonLd } from '@/lib/structured-data';
import ResourceContent from './ResourceContent';
import ResourceSidebar, { type ResourceSidebarContent } from './ResourceSidebar';
import ShareLinks from './ShareLinks';

export interface ResourceArticleContent {
  backLink: string;
  updatedPrefix: string;
  tagsLabel: string;
  shareLabel: string;
}

interface Props {
  config: ResourceLibraryConfig;
  item: ResourceItem;
  /** The whole library — drives the sidebar's recent list and category counts. */
  allItems: readonly ResourceItem[];
  content: ResourceArticleContent;
  sidebarContent: ResourceSidebarContent;
  /** schema.org @type for the JSON-LD, e.g. `Article` or `Report`. */
  schemaType: string;
}

export default function ResourceArticle({
  config,
  item,
  allItems,
  content,
  sidebarContent,
  schemaType,
}: Props) {
  const recentItems = sortByNewest(allItems)
    .filter((other) => other.slug !== item.slug)
    .slice(0, 4);
  const categories = collectCategories(allItems);

  const author = displayResourceAuthor(item.author.name, config.fallbackAuthor);
  const readingTime = estimateResourceReadingTime(item);
  const itemUrl = absoluteUrl(`${config.basePath}/${item.slug}`);

  const schema = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    headline: item.title,
    description: item.excerpt,
    datePublished: item.date,
    dateModified: item.modified,
    author: { '@type': 'Organization', name: author },
    image: item.featured_image?.url
      ? absoluteUrl(item.featured_image.url)
      : undefined,
    keywords: item.tags.join(', ') || undefined,
    mainEntityOfPage: itemUrl,
  };

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        // Safe: `schema` is built exclusively from the serialisable fields
        // above, and `jsonLd` escapes angle brackets so no value can break out
        // of the script element.
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />

      <nav className="mb-10">
        <Link
          href={config.basePath}
          className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-galva-50 hover:text-galva-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {content.backLink}
        </Link>
      </nav>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
        {/* ── Article column ── */}
        <article className="min-w-0">
          <header className="mb-10">
            {item.categories.length > 0 && (
              <div className="mb-5 flex flex-wrap gap-2">
                {item.categories.map((category) => (
                  <Link
                    key={category}
                    href={`${config.basePath}?category=${encodeURIComponent(category)}`}
                    className="rounded-full bg-galva-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-galva-700 ring-1 ring-galva-100 transition-colors hover:bg-galva-100"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            )}

            <h1 className="break-words text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
              {item.title}
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-slate-100 py-4 text-sm text-slate-500">
              <span className="flex items-center gap-2.5 font-semibold text-slate-800">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-grad-deep text-sm font-bold text-white shadow-[0_6px_16px_-6px_rgba(126,54,232,0.6)]">
                  {author.charAt(0)}
                </span>
                {author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-galva-400" aria-hidden />
                <time dateTime={item.date}>{formatResourceDate(item.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-galva-400" aria-hidden />
                {readingTime} {config.readTimeSuffix}
              </span>
              {item.modified !== item.date && (
                <span className="text-slate-400">
                  {content.updatedPrefix} {formatResourceDate(item.modified)}
                </span>
              )}
            </div>
          </header>

          {item.featured_image?.url && (
            <figure className="relative mb-12 aspect-[16/9] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-[0_20px_50px_-25px_rgba(29,16,56,0.3)]">
              <Image
                src={item.featured_image.url}
                alt={item.featured_image.alt || item.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
              />
            </figure>
          )}

          <ResourceContent content={item.content} />

          {/* Tags + share */}
          <footer className="mt-14 rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-200/70 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-slate-500">
                  {content.tagsLabel}
                </span>
                {(item.tags.length > 0 ? item.tags : item.categories).map(
                  (label) => (
                    <span
                      key={label}
                      className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200"
                    >
                      {item.tags.length > 0 ? `#${label}` : label}
                    </span>
                  ),
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-500">
                  {content.shareLabel}
                </span>
                <ShareLinks url={itemUrl} title={item.title} />
              </div>
            </div>
          </footer>
        </article>

        {/* ── Sidebar ── */}
        <aside className="mt-14 lg:mt-0">
          <ResourceSidebar
            basePath={config.basePath}
            recentItems={recentItems}
            categories={categories}
            content={sidebarContent}
          />
        </aside>
      </div>
    </main>
  );
}

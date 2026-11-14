/**
 * ResourceSidebar — the sticky right rail on any resource article page:
 *  1. Brand CTA card (Book a Demo) — the library's conversion surface.
 *  2. Recent items — latest in the same library, excluding the one being read.
 *  3. Categories — aggregated from the library, linking to the filtered
 *     listing (`<basePath>?category=…`).
 *
 * Server Component: receives already-resolved items so the page controls
 * caching; renders nothing it doesn't have data for.
 */

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, ChevronRight } from 'lucide-react';
import MagneticButton from '@/components/ui/MagneticButton';
import type { ResourceItem } from '@/types/resource';
import { formatResourceDate } from '@/lib/resource-library';

export interface ResourceSidebarContent {
  cta: {
    heading: string;
    body: string;
    button: string;
    buttonHref: string;
    secondary: string;
    secondaryHref: string;
  };
  recentHeading: string;
  categoriesHeading: string;
}

interface Props {
  /** URL prefix for the library, with no trailing slash. */
  basePath: string;
  /** Recent items to feature (already excludes the current article). */
  recentItems: ResourceItem[];
  /** Category name → number of items. */
  categories: Map<string, number>;
  /** All visible copy for the rail. */
  content: ResourceSidebarContent;
}

function CtaCard({ cta }: { cta: ResourceSidebarContent['cta'] }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-bolt-600 via-peri-600 to-galva-700 p-7 text-white shadow-[0_20px_50px_-20px_rgba(126,54,232,0.7)]">
      {/* soft glow accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-galva-300/20 blur-2xl"
      />

      <h3 className="relative text-xl font-bold leading-snug">{cta.heading}</h3>
      <p className="relative mt-3 text-sm leading-relaxed text-galva-100">
        {cta.body}
      </p>

      {/* Ghost variant = no gradient layers, so the white pill survives; the
          magnetic pull, scale spring and shimmer still apply. */}
      <div className="relative mt-6">
        <MagneticButton
          href={cta.buttonHref}
          variant="ghost"
          fullWidth
          icon={<ArrowRight className="h-4 w-4" aria-hidden />}
          className="rounded-full bg-white px-5 py-3 font-bold text-galva-700! shadow-lg focus-visible:ring-white/70 focus-visible:ring-offset-0"
        >
          {cta.button}
        </MagneticButton>
      </div>

      <Link
        href={cta.secondaryHref}
        className="relative mt-3 inline-flex w-full items-center justify-center text-sm font-medium text-galva-100 underline-offset-4 hover:text-white hover:underline"
      >
        {cta.secondary}
      </Link>
    </div>
  );
}

function RecentItems({
  basePath,
  items,
  heading,
}: {
  basePath: string;
  items: ResourceItem[];
  heading: string;
}) {
  if (items.length === 0) return null;
  return (
    <div className="rounded-3xl bg-white p-7 ring-1 ring-slate-200/80">
      <h3 className="text-lg font-bold text-slate-900">{heading}</h3>
      <div className="mt-5 space-y-5">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`${basePath}/${item.slug}`}
            className="group flex gap-4"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-galva-50 to-bolt-50 ring-1 ring-slate-100">
              {item.featured_image?.url ? (
                <Image
                  src={item.featured_image.url}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              ) : (
                <span className="flex h-full items-center justify-center text-xl font-black text-galva-200">
                  {item.title.charAt(0)}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar className="h-3 w-3 text-galva-400" aria-hidden />
                <time dateTime={item.date}>{formatResourceDate(item.date)}</time>
              </p>
              <p className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-slate-800 transition-colors group-hover:text-galva-600">
                {item.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Categories({
  basePath,
  categories,
  heading,
}: {
  basePath: string;
  categories: Map<string, number>;
  heading: string;
}) {
  if (categories.size === 0) return null;
  return (
    <div className="rounded-3xl bg-white p-7 ring-1 ring-slate-200/80">
      <h3 className="text-lg font-bold text-slate-900">{heading}</h3>
      <ul className="mt-4 divide-y divide-slate-100">
        {[...categories.entries()].map(([name, count]) => (
          <li key={name}>
            <Link
              href={`${basePath}?category=${encodeURIComponent(name)}`}
              className="group flex items-center justify-between py-2.5 text-sm text-slate-700 transition-colors hover:text-galva-600"
            >
              <span className="flex items-center gap-2">
                <ChevronRight
                  className="h-4 w-4 text-galva-400 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                />
                <span className="font-medium">{name}</span>
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-500 transition-colors group-hover:bg-galva-50 group-hover:text-galva-600">
                {count}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ResourceSidebar({
  basePath,
  recentItems,
  categories,
  content,
}: Props) {
  return (
    <div className="space-y-6 lg:sticky lg:top-28">
      <CtaCard cta={content.cta} />
      <RecentItems
        basePath={basePath}
        items={recentItems}
        heading={content.recentHeading}
      />
      <Categories
        basePath={basePath}
        categories={categories}
        heading={content.categoriesHeading}
      />
    </div>
  );
}

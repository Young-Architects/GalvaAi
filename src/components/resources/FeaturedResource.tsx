/**
 * FeaturedResource — large split hero card for the newest item in a resource
 * library, shown at the top of page 1 of its listing.
 */

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { CTA_TEXT, CTA_NOWRAP } from '@/components/ui/MagneticButton';
import type { ResourceItem, ResourceLibraryConfig } from '@/types/resource';
import {
  displayResourceAuthor,
  estimateResourceReadingTime,
  formatResourceDate,
} from '@/lib/resource-library';

interface Props {
  item: ResourceItem;
  config: ResourceLibraryConfig;
}

export default function FeaturedResource({ item, config }: Props) {
  const image = item.featured_image?.url;
  const author = displayResourceAuthor(item.author.name, config.fallbackAuthor);

  return (
    <article className="group relative overflow-hidden rounded-[2rem] bg-white ring-1 ring-slate-200/80 shadow-[0_2px_16px_rgba(29,16,56,0.05)] transition-shadow duration-300 hover:shadow-[0_28px_60px_-20px_rgba(126,54,232,0.35)]">
      <Link
        href={`${config.basePath}/${item.slug}`}
        className="grid md:grid-cols-2"
      >
        {/* Cover */}
        <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-galva-50 via-slate-50 to-bolt-50 md:aspect-auto md:min-h-[340px]">
          {image ? (
            <Image
              src={image}
              alt={item.featured_image?.alt || item.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full min-h-[240px] items-center justify-center">
              <span className="bg-gradient-to-br from-galva-400 to-bolt-500 bg-clip-text text-8xl font-black text-transparent opacity-40">
                {item.title.charAt(0)}
              </span>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-col justify-center gap-4 p-8 sm:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-grad-deep px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {config.featuredLabel}
            </span>
            {item.categories.slice(0, 1).map((category) => (
              <span
                key={category}
                className="rounded-full bg-galva-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-galva-600"
              >
                {category}
              </span>
            ))}
          </div>

          <h2 className="break-words text-2xl font-extrabold leading-tight tracking-tight text-slate-900 transition-colors group-hover:text-galva-600 sm:text-3xl">
            {item.title}
          </h2>

          {item.excerpt && (
            <p className="line-clamp-3 leading-relaxed text-slate-600">
              {item.excerpt}
            </p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
            <span className="flex items-center gap-2 font-medium text-slate-700">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-grad-deep text-xs font-bold text-white">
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
              {estimateResourceReadingTime(item)} {config.readTimeSuffix}
            </span>
          </div>

          <span
            className={`mt-2 inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-galva-950 px-5 py-3 font-semibold leading-tight text-white transition-all duration-300 group-hover:bg-galva-600 group-hover:shadow-[0_10px_25px_-8px_rgba(126,54,232,0.6)] ${CTA_TEXT} ${CTA_NOWRAP}`}
          >
            {config.readLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden
            />
          </span>
        </div>
      </Link>
    </article>
  );
}

/**
 * /resources/whitepapers/[slug] — individual whitepaper page.
 *
 * Content is local, so every page is pre-rendered at build time and unknown
 * slugs 404 rather than being rendered on demand.
 */

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ResourceArticle from '@/components/resources/ResourceArticle';
import { findBySlug } from '@/lib/resource-library';
import { absoluteUrl } from '@/lib/site';
import { breadcrumbStructuredData, jsonLd } from '@/lib/structured-data';
import { whitepapers } from '../_data/whitepapers';
import { article, library, sidebar } from '../_data/content';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return whitepapers.map(({ slug }) => ({ slug }));
}

/** The library ships with the build, so there is nothing to render on demand. */
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = findBySlug(whitepapers, slug);
  if (!item) return { title: 'Whitepaper not found' };

  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: `${library.basePath}/${item.slug}` },
    openGraph: {
      title: item.title,
      description: item.excerpt,
      type: 'article',
      publishedTime: item.date,
      modifiedTime: item.modified,
      tags: item.tags,
      images: item.featured_image?.url
        ? [
            {
              url: absoluteUrl(item.featured_image.url),
              alt: item.featured_image.alt,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: item.title,
      description: item.excerpt,
    },
  };
}

export default async function WhitepaperPage({ params }: Props) {
  const { slug } = await params;
  const item = findBySlug(whitepapers, slug);
  if (!item) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbStructuredData([
              { name: 'Resources', path: '/resources' },
              { name: 'Whitepapers', path: library.basePath },
              { name: item.title, path: `${library.basePath}/${item.slug}` },
            ]),
          ),
        }}
      />
      <ResourceArticle
        config={library}
        item={item}
        allItems={whitepapers}
        content={article}
        sidebarContent={sidebar}
        // `Report` rather than `Article`: these are standalone technical
        // documents, which is what the type is for.
        schemaType="Report"
      />
    </>
  );
}

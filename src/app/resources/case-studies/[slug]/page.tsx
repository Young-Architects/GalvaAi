/**
 * /resources/case-studies/[slug] — individual case study (scenario) page.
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
import { caseStudies } from '../_data/case-studies';
import { article, library, sidebar } from '../_data/content';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

/** The library ships with the build, so there is nothing to render on demand. */
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = findBySlug(caseStudies, slug);
  if (!item) return { title: 'Scenario not found' };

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

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const item = findBySlug(caseStudies, slug);
  if (!item) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbStructuredData([
              { name: 'Resources', path: '/resources' },
              { name: 'Case Studies', path: library.basePath },
              { name: item.title, path: `${library.basePath}/${item.slug}` },
            ]),
          ),
        }}
      />
      <ResourceArticle
        config={library}
        item={item}
        allItems={caseStudies}
        content={article}
        sidebarContent={sidebar}
        /**
         * `Article`, not `CaseStudy` — and deliberately NOT any schema type
         * that implies a verified customer outcome. These are illustrative
         * scenarios; marking them up as customer results would make the
         * structured data assert something the page explicitly denies.
         */
        schemaType="Article"
      />
    </>
  );
}

/**
 * IndustryRoute — the server half of an industry landing page.
 *
 * Each `/solutions/<slug>/page.tsx` still has to exist (Next requires the
 * `metadata` export and the default export to live in the route file), but
 * everything below that is identical across all of them: the page metadata, a
 * `Service` node, a `WebPage` node and a `BreadcrumbList`. Centralising it here
 * means each route file is a dozen lines rather than four copies of the same
 * JSON-LD plumbing drifting apart.
 */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {
  breadcrumbStructuredData,
  serviceStructuredData,
  webPageStructuredData,
  jsonLd,
} from "@/lib/structured-data";
import IndustryPage from "./IndustryPage";
import type { IndustryPageContent } from "./types";

/** Builds the route's `metadata` export from the same content object. */
export function industryMetadata(content: IndustryPageContent): Metadata {
  return pageMetadata({
    path: content.path,
    title: content.meta.title,
    description: content.meta.description,
    socialDescription: content.meta.socialDescription,
  });
}

export default function IndustryRoute({
  content,
}: {
  content: IndustryPageContent;
}) {
  const serviceSchema = serviceStructuredData({
    path: content.path,
    name: `GALVA.AI for ${content.navLabel}`,
    serviceType: "Electroplating AI assistant",
    description: content.meta.description,
    audience: content.audience,
    capabilities: content.capabilities,
  });

  const webPageSchema = webPageStructuredData({
    path: content.path,
    name: content.meta.title,
    description: content.meta.description,
    // `about: "software"` — an industry page is about the product as applied to
    // a sector, not about the company. /about is the page about the company.
    about: "software",
  });

  /**
   * Breadcrumb runs Home → Solutions → <industry>. The intermediate crumb is
   * included because `/solutions` is a real, reachable hub page — a
   * BreadcrumbList item pointing at a URL that 404s is worse than a shorter
   * trail, but one pointing at a page that exists is strictly better.
   */
  const breadcrumbSchema = breadcrumbStructuredData([
    { name: "Solutions", path: "/solutions" },
    { name: content.navLabel, path: content.path },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
      />
      <IndustryPage content={content} />
    </>
  );
}

/**
 * /solutions — the industry hub.
 *
 * Indexable and substantive, deliberately. The Navbar mega panel, the footer
 * "Industries" link and every industry page's breadcrumb all point here, so a
 * placeholder would be a dead end in three places at once — and a breadcrumb
 * crumb pointing at a "coming soon" screen is worse than no crumb.
 *
 * Copy lives in `./_data/content.ts`; the body is `./_components/SolutionsHub`.
 */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {
  breadcrumbStructuredData,
  webPageStructuredData,
  jsonLd,
} from "@/lib/structured-data";
import { absoluteUrl } from "@/lib/site";
import SolutionsHub from "./_components/SolutionsHub";
import { solutionsHub } from "./_data/content";

export const metadata: Metadata = pageMetadata({
  path: "/solutions",
  title: solutionsHub.meta.title,
  description: solutionsHub.meta.description,
  socialDescription: solutionsHub.meta.socialDescription,
});

/**
 * An `ItemList` of the three industry pages, in the order the page renders
 * them.
 *
 * This is the right shape for a hub: it tells a crawler that this page's
 * purpose is to index three others, and it names them, which helps all three
 * get discovered from one crawl of the hub rather than relying on the nav.
 */
const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "GALVA.AI solutions by industry",
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  numberOfItems: solutionsHub.industries.length,
  itemListElement: solutionsHub.industries.map((industry, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: industry.label,
    description: industry.tagline,
    url: absoluteUrl(industry.href),
  })),
};

export default function SolutionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            webPageStructuredData({
              path: "/solutions",
              name: "GALVA.AI Solutions",
              description: solutionsHub.meta.description,
              about: "software",
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbStructuredData([
              { name: "Solutions", path: "/solutions" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(itemListSchema) }}
      />
      <SolutionsHub />
    </>
  );
}

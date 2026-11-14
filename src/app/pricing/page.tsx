/**
 * /pricing — the plans & pricing page.
 *
 * Sections (top → bottom):
 *   - PricingPlansSection     → Personal / Personal Pro / Corporate cards
 *   - PricingHeroSection      → the positioning block + talk-to-us CTA
 *   - PricingFaqSection       → "Have Questions? Get some Insights" accordion
 *   - PricingFinalCtaSection  → "Start with one seat. Scale to the whole shop."
 *
 * The cards come FIRST on purpose. Someone who clicked "Pricing" has one
 * question, and making them scroll past a headline to reach the answer is the
 * most common way a pricing page loses a visitor. The positioning copy is the
 * thing that can wait, so it sits underneath.
 *
 * Sections live in `./_components`, copy in `./_data/content.ts`.
 */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {
  breadcrumbStructuredData,
  webPageStructuredData,
  jsonLd,
} from "@/lib/structured-data";
import PricingHeroSection from "./_components/PricingHeroSection";
import PricingPlansSection from "./_components/PricingPlansSection";
import PricingFaqSection from "./_components/PricingFaqSection";
import PricingFinalCtaSection from "./_components/PricingFinalCtaSection";

const DESCRIPTION =
  "GALVA.AI pricing: Personal from CHF 50/month, Personal Pro with voice chat from CHF 55/month, and a Corporate plan for teams and multi-site plants.";

// `pageMetadata` derives og:url from `path`, so it always matches the
// canonical. Declaring `alternates` alone would leave og:url inheriting the
// root layout's home-page URL — see lib/page-metadata.ts.
export const metadata: Metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing",
  description: DESCRIPTION,
  socialDescription:
    "Three plans for the electroplating assistant: Personal (CHF 50/month), Personal Pro with hands-free voice chat (CHF 55/month), and Corporate for teams, multi-line plants and training providers. Monthly or yearly billing, no minimum commitment.",
});

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* `about: "software"` — this page's subject is the product and what it
          costs, not the company. /about is the page about the company. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            webPageStructuredData({
              path: "/pricing",
              name: "GALVA.AI Pricing",
              description: DESCRIPTION,
              about: "software",
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbStructuredData([{ name: "Pricing", path: "/pricing" }]),
          ),
        }}
      />

      <PricingPlansSection />
      <PricingHeroSection />
      <PricingFaqSection />
      <PricingFinalCtaSection />
    </main>
  );
}

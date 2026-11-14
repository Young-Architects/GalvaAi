/**
 * /book-a-demo — step 1 of the demo funnel.
 *
 * Every "Book a Demo" CTA on the site enters here. See ./_data/content.ts for
 * the funnel map.
 *
 * Indexable: it is a real landing page with substantive copy, and it is the
 * page a "galva.ai demo" search should find. The thank-you page that follows
 * it is noindex — see that route.
 */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {
  breadcrumbStructuredData,
  webPageStructuredData,
  jsonLd,
} from "@/lib/structured-data";
import DemoFormSection from "./_components/DemoFormSection";

const DESCRIPTION =
  "Book a 30-minute GALVA.AI demo. Bring your three hardest recurring plating problems and we put them to the assistant, live. No obligation.";

export const metadata: Metadata = pageMetadata({
  path: "/book-a-demo",
  title: "Book a Demo",
  description: DESCRIPTION,
  socialDescription:
    "A GALVA.AI demo is not a slide deck. Bring the defects your shop argues about and the questions new starters always ask; we put them to the assistant unrehearsed and show you where the verified library is strong — and where it is still growing. Thirty minutes, online, no obligation.",
});

export default function BookADemoPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            webPageStructuredData({
              path: "/book-a-demo",
              name: "Book a GALVA.AI Demo",
              description: DESCRIPTION,
              type: "ContactPage",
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
              { name: "Book a Demo", path: "/book-a-demo" },
            ]),
          ),
        }}
      />
      <DemoFormSection />
    </main>
  );
}

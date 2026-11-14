/**
 * /contact-sales — the general contact page, reached from the "Contact" links
 * in the navbar and footer.
 *
 * Demo bookings enter the funnel at /book-a-demo instead; this page is for a
 * question, a corporate enquiry, or anyone who would rather write than pick a
 * slot.
 */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {
  breadcrumbStructuredData,
  webPageStructuredData,
  jsonLd,
} from "@/lib/structured-data";
import ContactSalesSection from "./_components/ContactSalesSection";

const DESCRIPTION =
  "Talk to the electroplater who built GALVA.AI. Ask whether the library covers your processes, or enquire about a Corporate plan — a reply within one business day.";

export const metadata: Metadata = pageMetadata({
  path: "/contact-sales",
  title: "Contact Us",
  description: DESCRIPTION,
  socialDescription:
    "GALVA.AI is a small Swiss company, not a sales floor. The person who answers is the one who spent a decade on a plating line and then built the assistant — so bring the technical question, and expect a straight answer about what the library does and does not cover yet.",
});

export default function ContactSalesPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* `ContactPage` is the correct subtype, and `about: null` is deliberate:
          this page is about getting in touch, not about the company. /about is
          the page about the company. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            webPageStructuredData({
              path: "/contact-sales",
              name: "Contact GALVA.AI",
              description: DESCRIPTION,
              type: "ContactPage",
              about: null,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbStructuredData([
              { name: "Contact", path: "/contact-sales" },
            ]),
          ),
        }}
      />
      <ContactSalesSection />
    </main>
  );
}

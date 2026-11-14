/**
 * /contact-us — the booking calendar, **step 3 of the demo funnel**.
 *
 * Demo CTAs across the site enter at /book-a-demo (the qualifying form);
 * visitors arrive here from the thank-you page that follows it, or directly if
 * they already hold the link. General enquiries go to /contact-sales.
 *
 * The title is "Schedule Your Demo", not "Book a Demo": /book-a-demo already
 * owns that phrase, and two pages competing on one title makes the pair
 * indistinguishable in a result list.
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
import BookingCalendarSection from "./_components/BookingCalendarSection";
import CalendarDetailsSection from "./_components/CalendarDetailsSection";

const DESCRIPTION =
  "Pick a date and time for your GALVA.AI demo — a 30-minute online session with the founder, built around your own plating problems.";

export const metadata: Metadata = pageMetadata({
  path: "/contact-us",
  title: "Schedule Your Demo",
  description: DESCRIPTION,
  socialDescription:
    "Thirty minutes, online, with the electroplater who built GALVA.AI. Bring three problems your shop has argued about in the last month — that list is the whole agenda, and it is the only honest way to find out whether the assistant is any use to you.",
});

export default function ContactUsPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            webPageStructuredData({
              path: "/contact-us",
              name: "Schedule a GALVA.AI Demo",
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
              { name: "Schedule", path: "/contact-us" },
            ]),
          ),
        }}
      />
      <BookingCalendarSection />
      <CalendarDetailsSection />
    </main>
  );
}

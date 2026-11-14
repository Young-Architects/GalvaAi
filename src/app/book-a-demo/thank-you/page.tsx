/**
 * /book-a-demo/thank-you — step 2 of the demo funnel.
 *
 * ── Why this is noindex ──
 *
 * A thank-you page has no value to anyone arriving from a search result: it
 * confirms an action they did not take. Indexed, it also leaks into brand
 * queries and competes with the page that actually converts. It stays
 * `follow` so the links on it still pass signal, and it is deliberately absent
 * from the sitemap — listing a noindex URL in a sitemap is a contradiction
 * Search Console reports as an error.
 */
import type { Metadata } from "next";
import ThankYouSection from "./_components/ThankYouSection";

export const metadata: Metadata = {
  title: "Thank you",
  description:
    "Your GALVA.AI demo request has been received. Download the free electroplating knowledge guide while you wait.",
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-white">
      <ThankYouSection />
    </main>
  );
}

/**
 * /legal/terms — Terms and Conditions.
 *
 * Policy text lives in `./_data/content.ts`. Entity details and
 * cross-document links come from `../_data/company.ts` — never hardcode the
 * registered address or another policy's path.
 *
 * Indexable, deliberately. Legal pages are sometimes reflexively `noindex`-ed
 * as "not marketing content". They should not be here: published terms, a
 * privacy policy and a cookie policy are among the cheapest trust signals a
 * young domain has, and they are what a cautious buyer checks before putting
 * their process questions into someone else's tool. They sit at low priority
 * in the sitemap rather than being hidden from it.
 */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import LegalDocumentPage from "../_components/LegalDocumentPage";
import { termsAndConditions } from "./_data/content";

const DESCRIPTION =
  "The terms governing your use of the GALVA.AI website and electroplating assistant — plans and billing, acceptable use, your inputs and our outputs, liability and governing law.";

export const metadata: Metadata = pageMetadata({
  path: "/legal/terms",
  title: "Terms and Conditions",
  description: DESCRIPTION,
});

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentPage
      doc={termsAndConditions}
      path="/legal/terms"
      description={DESCRIPTION}
    />
  );
}

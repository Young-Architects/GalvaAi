/**
 * /legal/privacy — Privacy Policy.
 *
 * Policy text lives in `./_data/content.ts`. Entity details and the data
 * contact come from `../_data/company.ts`.
 */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import LegalDocumentPage from "../_components/LegalDocumentPage";
import { privacyPolicy } from "./_data/content";

const DESCRIPTION =
  "What GALVA.AI collects when you use the website and the electroplating assistant, why, how long it is kept, who it is shared with, and your rights under Swiss and EU data-protection law.";

export const metadata: Metadata = pageMetadata({
  path: "/legal/privacy",
  title: "Privacy Policy",
  description: DESCRIPTION,
});

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      doc={privacyPolicy}
      path="/legal/privacy"
      description={DESCRIPTION}
    />
  );
}

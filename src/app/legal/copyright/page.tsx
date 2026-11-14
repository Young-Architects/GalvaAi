/**
 * /legal/copyright — Copyright and Takedown Policy.
 *
 * Policy text lives in `./_data/content.ts`.
 */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import LegalDocumentPage from "../_components/LegalDocumentPage";
import { copyrightPolicy } from "./_data/content";

const DESCRIPTION =
  "What GALVA.AI owns, what you may do with it, and how to report material you believe infringes your copyright — with a stated response time.";

export const metadata: Metadata = pageMetadata({
  path: "/legal/copyright",
  title: "Copyright & Takedown",
  description: DESCRIPTION,
});

export default function CopyrightPolicyPage() {
  return (
    <LegalDocumentPage
      doc={copyrightPolicy}
      path="/legal/copyright"
      description={DESCRIPTION}
    />
  );
}

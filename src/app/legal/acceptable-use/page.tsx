/**
 * /legal/acceptable-use — Acceptable Use Policy.
 *
 * Policy text lives in `./_data/content.ts`.
 */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import LegalDocumentPage from "../_components/LegalDocumentPage";
import { acceptableUsePolicy } from "./_data/content";

const DESCRIPTION =
  "What you may and may not do with the GALVA.AI assistant — safety-critical use, content restrictions, fair use of capacity, and how the policy is enforced.";

export const metadata: Metadata = pageMetadata({
  path: "/legal/acceptable-use",
  title: "Acceptable Use Policy",
  description: DESCRIPTION,
});

export default function AcceptableUsePolicyPage() {
  return (
    <LegalDocumentPage
      doc={acceptableUsePolicy}
      path="/legal/acceptable-use"
      description={DESCRIPTION}
    />
  );
}

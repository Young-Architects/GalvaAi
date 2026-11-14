/**
 * /legal/cookies — Cookie Policy.
 *
 * Policy text lives in `./_data/content.ts`. Note the comment at the top of
 * that file: this document makes claims about how the site loads third
 * parties, and those claims have to be kept true in code.
 */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import LegalDocumentPage from "../_components/LegalDocumentPage";
import { cookiePolicy } from "./_data/content";

const DESCRIPTION =
  "The cookies and similar technologies used on galva.ai, who sets them, how long they last, and how to refuse the ones that are not necessary. No advertising cookies, no cross-site tracking.";

export const metadata: Metadata = pageMetadata({
  path: "/legal/cookies",
  title: "Cookie Policy",
  description: DESCRIPTION,
});

export default function CookiePolicyPage() {
  return (
    <LegalDocumentPage
      doc={cookiePolicy}
      path="/legal/cookies"
      description={DESCRIPTION}
    />
  );
}

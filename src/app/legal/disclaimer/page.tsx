/**
 * /legal/disclaimer — Disclaimer.
 *
 * Policy text lives in `./_data/content.ts`. See the note at the top of that
 * file: this is the one legal page on the site doing substantive work rather
 * than carrying boilerplate, and it should not be softened.
 */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import LegalDocumentPage from "../_components/LegalDocumentPage";
import { disclaimer } from "./_data/content";

const DESCRIPTION =
  "The limits of what GALVA.AI tells you: it is an information tool, not a process authority. Safety, the limitations of automated output, and where your responsibility begins.";

export const metadata: Metadata = pageMetadata({
  path: "/legal/disclaimer",
  title: "Disclaimer",
  description: DESCRIPTION,
});

export default function DisclaimerPage() {
  return (
    <LegalDocumentPage
      doc={disclaimer}
      path="/legal/disclaimer"
      description={DESCRIPTION}
    />
  );
}

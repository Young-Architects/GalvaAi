/**
 * /solutions/electroplating-job-shops — the flagship industry landing page.
 *
 * One of three sibling pages under `solutions/`, linked from the Navbar
 * "Solutions" mega panel. Copy lives in `./_data/content.ts`; the layout and
 * all structured data come from the shared template in `../_components`.
 * Prerendered as static HTML at build.
 */
import type { Metadata } from "next";
import IndustryRoute, {
  industryMetadata,
} from "../_components/IndustryRoute";
import { content } from "./_data/content";

export const metadata: Metadata = industryMetadata(content);

export default function ElectroplatingJobShopsPage() {
  return <IndustryRoute content={content} />;
}

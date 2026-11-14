/**
 * /solutions/surface-finishing — industry landing page for captive finishing
 * lines inside larger manufacturers.
 *
 * Copy lives in `./_data/content.ts`; the layout and all structured data come
 * from the shared template in `../_components`.
 */
import type { Metadata } from "next";
import IndustryRoute, { industryMetadata } from "../_components/IndustryRoute";
import { content } from "./_data/content";

export const metadata: Metadata = industryMetadata(content);

export default function SurfaceFinishingPage() {
  return <IndustryRoute content={content} />;
}

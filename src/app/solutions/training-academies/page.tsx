/**
 * /solutions/training-academies — industry landing page for colleges,
 * apprenticeship programmes and in-house academies.
 *
 * Copy lives in `./_data/content.ts`; the layout and all structured data come
 * from the shared template in `../_components`.
 */
import type { Metadata } from "next";
import IndustryRoute, { industryMetadata } from "../_components/IndustryRoute";
import { content } from "./_data/content";

export const metadata: Metadata = industryMetadata(content);

export default function TrainingAcademiesPage() {
  return <IndustryRoute content={content} />;
}

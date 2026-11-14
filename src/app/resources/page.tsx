/**
 * /resources — the resources hub.
 *
 * A real index rather than a placeholder: the Navbar dropdown, the footer and
 * every article breadcrumb point here. It lists the three libraries and
 * surfaces the newest item from each, so the hub is worth landing on rather
 * than being a menu rendered as a page.
 *
 * Server component — the newest item from each library is resolved at build
 * time, and there is nothing interactive here.
 */
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Calendar,
  Clock,
  FileText,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import {
  breadcrumbStructuredData,
  webPageStructuredData,
  jsonLd,
} from "@/lib/structured-data";
import { absoluteUrl } from "@/lib/site";
import MagneticButton from "@/components/ui/MagneticButton";
import {
  estimateResourceReadingTime,
  formatResourceDate,
  sortByNewest,
} from "@/lib/resource-library";
import type { ResourceItem } from "@/types/resource";
import { posts } from "./blogs/_data/posts";
import { caseStudies } from "./case-studies/_data/case-studies";
import { whitepapers } from "./whitepapers/_data/whitepapers";

const DESCRIPTION =
  "Whitepapers, worked scenarios and articles on electroplating practice — defect diagnosis, process knowledge, training, and using AI sensibly on a finishing line.";

export const metadata: Metadata = pageMetadata({
  path: "/resources",
  title: "Resources",
  description: DESCRIPTION,
  socialDescription:
    "Everything GALVA.AI publishes in one place: technical whitepapers on plating practice, worked scenarios showing how the assistant is used (and what it does not solve), and shorter articles from the tank line.",
});

/** One library card, with the newest item from that library surfaced below it. */
interface LibraryCard {
  href: string;
  icon: LucideIcon;
  label: string;
  description: string;
  cta: string;
  count: number;
  newest: ResourceItem | null;
  readTimeSuffix: string;
  accentFrom: string;
  accentTo: string;
  glowColor: string;
}

const LIBRARIES: LibraryCard[] = [
  {
    href: "/resources/whitepapers",
    icon: FileText,
    label: "Whitepapers",
    description:
      "Longer technical notes on the parts of surface finishing that are hard to write down — diagnostic reasoning, process knowledge, training.",
    cta: "Browse whitepapers",
    count: whitepapers.length,
    newest: sortByNewest(whitepapers)[0] ?? null,
    readTimeSuffix: "min read",
    accentFrom: "#7e36e8",
    accentTo: "#ab7cf7",
    glowColor: "rgba(126,54,232,0.18)",
  },
  {
    href: "/resources/case-studies",
    icon: Briefcase,
    label: "Case Studies",
    description:
      "Worked scenarios showing how the assistant is used in a job shop, across two plants, and in a training programme — including the limits.",
    cta: "Browse scenarios",
    count: caseStudies.length,
    newest: sortByNewest(caseStudies)[0] ?? null,
    readTimeSuffix: "min read",
    accentFrom: "#1e55bc",
    accentTo: "#77aaff",
    glowColor: "rgba(30,85,188,0.16)",
  },
  {
    href: "/resources/blogs",
    icon: BookOpen,
    label: "Blog",
    description:
      "Shorter pieces on electroplating practice and on using AI sensibly in a finishing shop, including where it does not help.",
    cta: "Browse articles",
    count: posts.length,
    newest: sortByNewest(posts)[0] ?? null,
    readTimeSuffix: "min read",
    accentFrom: "#047857",
    accentTo: "#00d9a5",
    glowColor: "rgba(4,120,87,0.16)",
  },
];

/**
 * An `ItemList` of the three libraries. The right shape for a hub: it says the
 * page's purpose is to index others, and names them, so all three are
 * discoverable from one crawl of the hub rather than only through the nav.
 */
const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "GALVA.AI resource libraries",
  numberOfItems: LIBRARIES.length,
  itemListElement: LIBRARIES.map((lib, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: lib.label,
    description: lib.description,
    url: absoluteUrl(lib.href),
  })),
};

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            webPageStructuredData({
              path: "/resources",
              name: "GALVA.AI Resources",
              description: DESCRIPTION,
              about: null,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbStructuredData([
              { name: "Resources", path: "/resources" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(itemListSchema) }}
      />

      {/* ── Header ── */}
      <header className="relative overflow-hidden bg-gradient-to-b from-galva-50/80 via-bolt-50/40 to-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-galva-200/40 via-peri-200/40 to-bolt-200/40 blur-3xl"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-28 text-center sm:px-6 lg:px-8">
          <p className="text-[16px] font-bold uppercase tracking-[0.2em] text-galva-600">
            Resources
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Everything we publish,{" "}
            <span className="bg-grad-tri bg-clip-text text-transparent">
              in one place
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            {DESCRIPTION}
          </p>
        </div>
      </header>

      {/* ── Library cards ── */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-5">
          {LIBRARIES.map((lib) => {
            const Icon = lib.icon;
            return (
              <div
                key={lib.href}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-slate-200/80 shadow-[0_2px_12px_rgba(29,16,56,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-galva-200 hover:shadow-[0_24px_56px_-20px_rgba(74,26,140,0.30)]"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px]"
                  style={{
                    background: `linear-gradient(90deg, ${lib.accentFrom}, ${lib.accentTo})`,
                  }}
                />

                <div className="flex items-start justify-between gap-3">
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background: `linear-gradient(135deg, ${lib.accentFrom}, ${lib.accentTo})`,
                      boxShadow: `0 8px 20px ${lib.glowColor}`,
                    }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.1} />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-500">
                    {lib.count} {lib.count === 1 ? "piece" : "pieces"}
                  </span>
                </div>

                <h2 className="mt-5 text-[19px] font-extrabold tracking-tight text-slate-900">
                  <Link href={lib.href} className="hover:text-galva-600">
                    {lib.label}
                  </Link>
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-500">
                  {lib.description}
                </p>

                {/* Newest item — makes the hub worth landing on. */}
                {lib.newest && (
                  <Link
                    href={`${lib.href}/${lib.newest.slug}`}
                    className="mt-5 block rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/70 transition-colors hover:bg-galva-50/60 hover:ring-galva-200"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-galva-500">
                      Newest
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-[13.5px] font-bold leading-snug text-slate-800">
                      {lib.newest.title}
                    </p>
                    <p className="mt-2 flex items-center gap-3 text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" aria-hidden />
                        <time dateTime={lib.newest.date}>
                          {formatResourceDate(lib.newest.date)}
                        </time>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden />
                        {estimateResourceReadingTime(lib.newest)}{" "}
                        {lib.readTimeSuffix}
                      </span>
                    </p>
                  </Link>
                )}

                <Link
                  href={lib.href}
                  className="mt-auto flex items-center gap-1.5 pt-6 text-[13px] font-bold text-galva-600 transition-colors hover:text-galva-700"
                >
                  {lib.cta}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            );
          })}
        </div>

        {/* FAQ pointer — the fourth item in the Resources menu, which lives on
            the home page rather than in its own library. */}
        <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-3xl bg-slate-50 px-6 py-6 ring-1 ring-slate-200/70 sm:flex-row sm:px-8">
          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-grad-deep text-white shadow-lg shadow-galva-500/25">
              <HelpCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[15px] font-extrabold tracking-tight text-slate-900">
                Frequently asked questions
              </p>
              <p className="mt-0.5 text-[12.5px] font-medium text-slate-500">
                What GALVA.AI is, how it differs from a general chatbot, and
                what it costs.
              </p>
            </div>
          </div>
          <MagneticButton
            href="/#faq"
            variant="primary"
            className="shrink-0 rounded-full px-6 py-3"
            icon={<ArrowRight className="h-4 w-4" />}
          >
            Read the FAQ
          </MagneticButton>
        </div>
      </section>
    </main>
  );
}

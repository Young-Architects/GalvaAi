/**
 * Home page — composes the marketing landing page from independent sections.
 *
 * Rendering strategy (performance):
 *  - `HeroSection` is the only section imported statically, because it is the
 *    only one on screen before the page has hydrated. Everything it needs has
 *    to be in the first chunk; nothing else does.
 *  - Every other band is loaded with `next/dynamic`, which splits its client
 *    JavaScript into a separate chunk. `ssr: true` (the default) still renders
 *    the band's HTML on the server, so the whole page is in the markup for
 *    crawlers and for first paint — only the hydration is deferred.
 *
 *    An earlier version of this file described LeadMagnet, Testimonials and
 *    WhyGalva as above-the-fold and imported them statically. They are not:
 *    they are the seventh, eighth and ninth bands. All three now split with
 *    the rest, which is most of a megabyte of parse work moved off the
 *    critical path.
 *
 * Section order here is the visual order on the page. Each section is fully
 * self-contained and reads its copy from `src/data/sections/<name>.json`.
 */
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import dynamic from "next/dynamic";
import { pageMetadata } from "@/lib/page-metadata";
import { videoStructuredData, jsonLd } from "@/lib/structured-data";
import { absoluteUrl } from "@/lib/site";
import featuresData from "@/data/sections/features.json";
import HeroSection from "@/components/sections/HeroSection";
import AmbientGate from "@/components/layout/AmbientGate";

// Below-fold bands: server-rendered, client JS split into its own chunk.
const ProblemSection = dynamic(
  () => import("@/components/sections/ProblemSection"),
  { loading: () => <div className="min-h-50" /> },
);

const SolutionSection = dynamic(
  () => import("@/components/sections/SolutionSection"),
  { loading: () => <div className="min-h-50" /> },
);

const BenefitsSection = dynamic(
  () => import("@/components/sections/BenefitsSection"),
  { loading: () => <div className="min-h-50" /> },
);

const FeaturesVideo = dynamic(
  () => import("@/components/sections/FeaturesVideo"),
  { loading: () => <div className="min-h-50" /> },
);

const HowItWorksSection = dynamic(
  () => import("@/components/sections/HowItWorksSection"),
  { loading: () => <div className="min-h-50" /> },
);

const LeadMagnetSection = dynamic(
  () => import("@/components/sections/LeadMagnetSection"),
  { loading: () => <div className="min-h-50" /> },
);

const TestimonialsSection = dynamic(
  () => import("@/components/sections/TestimonialsSection"),
  { loading: () => <div className="min-h-50" /> },
);

const WhyGalva = dynamic(() => import("@/components/sections/WhyGalva"), {
  loading: () => <div className="min-h-50" />,
});

const FaqSection = dynamic(() => import("@/components/sections/FaqSection"), {
  loading: () => <div className="min-h-50" />,
});

/**
 * Home page metadata.
 *
 * ── On the title, and why the brand is written out in full here ──
 *
 * The brand suffix is spelled out literally instead of relying on the root
 * layout's `template: "%s — GALVA.AI"`. That template does **not** apply to
 * this file: Next only applies `title.template` to titles declared in *child*
 * route segments, and `app/page.tsx` is the page for the same root segment that
 * declares the template. A bare title here renders verbatim, with no suffix.
 *
 * That is easy to miss and expensive to get wrong on a site whose central SEO
 * problem is a coined brand name competing with every company called "Galva".
 * Every other route gets the suffix automatically; this one must carry it in
 * the string.
 */
export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Electroplating AI Assistant — GALVA.AI",
  // The social title omits the suffix: OpenGraph cards render `og:site_name`
  // ("GALVA.AI") next to the title already, so repeating it reads as a stutter.
  socialTitle: "The Electroplating Assistant",
  description:
    "Specialised AI for electroplating. Diagnose coating defects, solve bath chemistry and train your team — grounded in a verified surface-finishing library.",
  /**
   * Longer copy for link previews only. `description` above is written to
   * Google's ~155-character budget; WhatsApp renders roughly 300 in a link
   * card and LinkedIn around 200, so reusing the short string there throws
   * away half the space a shared link gets.
   */
  socialDescription:
    "GALVA.AI puts electroplating expertise on every shift. Describe a defect, a bath or a process question in plain language and get an answer grounded in a verified surface-finishing library — with the chemistry worked through and the sources cited. Built by a qualified electroplater after a decade on the shop floor.",
});

/**
 * `VideoObject` for the product tour embedded in the FeaturesVideo section.
 *
 * Every value is read from `features.json`, and the file it describes ships in
 * `public/Video`. If the tour is replaced, update that data — a duration or a
 * date that is close but wrong is still wrong, and marking up a video that is
 * not there earns a Search Console error and nothing on the results page.
 */
const { video } = featuresData.featuresVideo;

const videoSchema = videoStructuredData({
  name: video.title,
  description: video.description,
  contentUrl: absoluteUrl(video.src),
  thumbnailUrl: absoluteUrl(video.poster),
  uploadDate: video.uploadDate,
});

/**
 * Wraps one band so the browser can skip rendering it until it is scrolled
 * near — see `.gv-defer` in `globals.css`.
 *
 * `h` and `hLg` are the band's measured height at 390px and at 1440px. They
 * are what the layout engine uses to size the band *before* it has ever been
 * rendered, which is the whole scroll height of the page on a cold load and
 * therefore how accurately a `#section` link lands. They are measurements, so
 * they go stale: if a band gains or loses a screen of content, re-measure with
 * `document.getElementById(id).getBoundingClientRect().height` at both widths.
 * Being out by a couple of hundred pixels costs nothing; being out by a
 * screenful is visible.
 */
function Band({
  h,
  hLg,
  children,
}: {
  h: number;
  hLg: number;
  children: ReactNode;
}) {
  return (
    <div
      className="gv-defer"
      style={{ "--gv-h": `${h}px`, "--gv-h-lg": `${hLg}px` } as CSSProperties}
    >
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0a0318] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(videoSchema) }}
      />
      <AmbientGate />
      <HeroSection />

      <Band h={1509} hLg={1456}>
        <ProblemSection />
      </Band>
      <Band h={2920} hLg={2032}>
        <SolutionSection />
      </Band>
      <Band h={991} hLg={1371}>
        <BenefitsSection />
      </Band>
      {/* FeaturesVideo renders two sections: the tour and the sector picker. */}
      <Band h={2931} hLg={2195}>
        <FeaturesVideo />
      </Band>
      <Band h={1351} hLg={878}>
        <HowItWorksSection />
      </Band>
      <Band h={1282} hLg={890}>
        <LeadMagnetSection />
      </Band>
      <Band h={1197} hLg={1187}>
        <TestimonialsSection />
      </Band>
      <Band h={1482} hLg={1610}>
        <WhyGalva />
      </Band>
      <Band h={1597} hLg={1512}>
        <FaqSection />
      </Band>
    </main>
  );
}

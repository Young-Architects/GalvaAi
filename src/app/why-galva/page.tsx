/**
 * /why-galva — the "why" page.
 *
 * Four bands lifted off the home page, which had grown to ten bands and about
 * 13,000px of scroll at desktop widths. These four answer one question between
 * them rather than moving a visitor through the funnel, so they belong
 * together on a page of their own:
 *
 *   1. WhyGalva            "Why Plating Shops Choose GALVA.AI"
 *   2. BenefitsSection     "Deep Expertise. Simple Conversation."
 *   3. CapabilitiesSection "With GALVA.AI, You Can:"
 *   4. FeaturesVideo       the product tour, then "Designed for the way
 *                          plating shops actually run."
 *
 * ── On the order ──
 *
 * It reads why -> what you gain -> what you can ask -> see it / who it suits,
 * and it is also the order that keeps every section background joining without
 * a visible step:
 *
 *   WhyGalva        white        -> galva-100  (#f0e6ff)
 *   Benefits        flat #F4F2FE (canvas-100)
 *   Capabilities    canvas-100   -> canvas-50
 *   FeaturesVideo   canvas-50    -> canvas-200, then back to canvas-50
 *
 * The tour and the sector picker are one component on purpose: they share a
 * hairline divider and butt together at canvas-200. Splitting them to slot
 * another band between would break that seam, which is why "With GALVA.AI, You
 * Can:" sits before the tour rather than between the two.
 *
 * ── Rendering ──
 *
 * Mirrors the home page: the hero is a static server component because it is
 * the only thing above the fold, every band below is `next/dynamic` so its
 * client JavaScript splits into its own chunk, and each is wrapped in `Band`
 * (`content-visibility: auto`) so the browser skips rendering it until it is
 * scrolled near. `AmbientGate` pauses the CSS loops inside bands that are off
 * screen.
 */
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import dynamic from "next/dynamic";
import { pageMetadata } from "@/lib/page-metadata";
import {
  breadcrumbStructuredData,
  webPageStructuredData,
  videoStructuredData,
  jsonLd,
} from "@/lib/structured-data";
import { absoluteUrl } from "@/lib/site";
import featuresData from "@/data/sections/features.json";
import AmbientGate from "@/components/layout/AmbientGate";
import WhyGalvaHero from "./_components/WhyGalvaHero";
import { whyGalvaPage } from "./_data/content";

const WhyGalva = dynamic(() => import("@/components/sections/WhyGalva"), {
  loading: () => <div className="min-h-50" />,
});

const BenefitsSection = dynamic(
  () => import("@/components/sections/BenefitsSection"),
  { loading: () => <div className="min-h-50" /> },
);

const CapabilitiesSection = dynamic(
  () => import("@/components/sections/CapabilitiesSection"),
  { loading: () => <div className="min-h-50" /> },
);

const FeaturesVideo = dynamic(
  () => import("@/components/sections/FeaturesVideo"),
  { loading: () => <div className="min-h-50" /> },
);

export const metadata: Metadata = pageMetadata({
  path: "/why-galva",
  title: whyGalvaPage.meta.title,
  description: whyGalvaPage.meta.description,
  socialDescription: whyGalvaPage.meta.socialDescription,
});

/**
 * `VideoObject` for the product tour.
 *
 * This moved here with the FeaturesVideo band. It has to live on the page that
 * actually embeds the video — markup describing a video that is not on the
 * page earns a Search Console error and nothing on the results page.
 *
 * Every value is read from `features.json`, and the file it describes ships in
 * `public/Video`. If the tour is replaced, update that data: a duration or a
 * date that is close but wrong is still wrong.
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
 * are measurements, so they go stale: if a band gains or loses a screen of
 * content, re-measure with
 * `document.getElementById(id).getBoundingClientRect().height` at both widths.
 * A stale height is what makes a cold load to a `#hash` land in the wrong
 * place.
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

export default function WhyGalvaRoute() {
  /*
   * Light canvas, not the dark body colour.
   *
   * `body` is #0a0318 site-wide (globals.css) so the dark footer and the dark
   * final-CTA panels blend into it. `main` used to repeat that colour, which
   * put near-black directly behind a stack of light sections.
   *
   * Consecutive sections butt at exactly 0px in layout, but their heights are
   * fractional (the problem band ends at y=2623.5), so at some scroll
   * positions Chrome rasterises a single pixel row that neither section
   * covers. Against #0a0318 that row painted as a hard black hairline across
   * the full viewport width, which read as a broken section divider.
   *
   * canvas-100 sits within ~8 RGB of every section edge, so the same bleed row
   * is now invisible. The resource layouts already do this — see
   * src/app/resources/blogs/layout.tsx.
   */
  return (
    <main className="min-h-screen overflow-hidden bg-canvas-100 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            webPageStructuredData({
              path: "/why-galva",
              name: whyGalvaPage.meta.title,
              description: whyGalvaPage.meta.description,
              about: "software",
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbStructuredData([
              { name: "Why GALVA.AI", path: "/why-galva" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(videoSchema) }}
      />

      <AmbientGate />
      <WhyGalvaHero />

      <Band h={1588} hLg={1627}>
        <WhyGalva />
      </Band>
      <Band h={991} hLg={1371}>
        <BenefitsSection />
      </Band>
      <Band h={563} hLg={535}>
        <CapabilitiesSection />
      </Band>
      {/* FeaturesVideo renders two sections: the tour and the sector picker. */}
      <Band h={2932} hLg={2195}>
        <FeaturesVideo />
      </Band>
    </main>
  );
}

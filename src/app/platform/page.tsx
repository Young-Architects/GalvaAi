/**
 * /platform — what GALVA.AI is underneath the plating knowledge.
 *
 * ── Why this page exists, and why it is not on the home page ──
 *
 * The rest of this site sells the expertise: it knows electroplating, the
 * answers cite their source, it was built by a qualified plater. That is the
 * right pitch and it stops one question short. A shop standardising on an
 * assistant also has to know which model is answering, whether it can keep
 * separate workspaces per line, whether it can be taught the house procedure,
 * whether it reaches the systems the work lives in, and whether picking it is
 * a one-way door.
 *
 * Those five answers are long, and the home page was cut from ten bands to six
 * precisely because it was too long. So they live here, one band each, in the
 * order a buyer asks them:
 *
 *   1. MultiModelSection  routing across models, chosen per task
 *   2. ProjectsSection    a workspace per line / customer / standard
 *   3. SkillsSection      reusable procedures, built in and custom
 *   4. PluginsSection     plugins and plugin connectors
 *   5. McpSection         MCP both ways, including GALVA.AI's own server
 *   6. RoadmapSection     what has shipped, plus the closing CTA
 *
 * ── On the background chain ──
 *
 * Every band opens on `canvas-50` and closes on `canvas-100` or `canvas-200`,
 * which is the convention the home page sections follow, and each carries a
 * `ScrollBeamDivider` at its top edge to cover the step. The exception is
 * `MultiModelSection`, which opens on white to meet the hero's fade and so
 * passes `divider={false}` — there is no step there to cover.
 *
 * Both dark panels on this page (the MCP kicker and the closing CTA) are
 * rounded cards *inside* light sections. Nothing on this page is a dark
 * section butted against a light one: that is the arrangement that produced
 * the black hairline bug on the home page, where a fractional section height
 * left a 1px rasterisation row showing the near-black `<main>` behind it.
 *
 * ── Rendering ──
 *
 * Mirrors `/why-galva`: the hero is a static server component because it is
 * the only thing above the fold, every band below is `next/dynamic` so its
 * client JavaScript splits into its own chunk, and each is wrapped in `Band`
 * (`content-visibility: auto`) so the browser skips rendering it until it is
 * scrolled near. `AmbientGate` pauses the CSS loops inside off-screen bands.
 */
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import dynamic from "next/dynamic";
import { pageMetadata } from "@/lib/page-metadata";
import {
  breadcrumbStructuredData,
  webPageStructuredData,
  jsonLd,
} from "@/lib/structured-data";
import AmbientGate from "@/components/layout/AmbientGate";
import PlatformHero from "./_components/PlatformHero";
import { platformPage } from "./_data/content";

const MultiModelSection = dynamic(
  () => import("./_components/MultiModelSection"),
  { loading: () => <div className="min-h-50" /> },
);

const ProjectsSection = dynamic(() => import("./_components/ProjectsSection"), {
  loading: () => <div className="min-h-50" />,
});

const SkillsSection = dynamic(() => import("./_components/SkillsSection"), {
  loading: () => <div className="min-h-50" />,
});

const PluginsSection = dynamic(() => import("./_components/PluginsSection"), {
  loading: () => <div className="min-h-50" />,
});

const McpSection = dynamic(() => import("./_components/McpSection"), {
  loading: () => <div className="min-h-50" />,
});

const RoadmapSection = dynamic(() => import("./_components/RoadmapSection"), {
  loading: () => <div className="min-h-50" />,
});

export const metadata: Metadata = pageMetadata({
  path: "/platform",
  title: platformPage.meta.title,
  description: platformPage.meta.description,
  socialDescription: platformPage.meta.socialDescription,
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
 * place, and this page is navigated by hash more than any other — the hero
 * carries six jump links and the roadmap band links back to all five.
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

export default function PlatformRoute() {
  /*
   * Light canvas, not the dark body colour — same reasoning as the home page
   * and /why-galva. `body` is #0a0318 site-wide so the dark footer blends
   * into it, but repeating that behind a stack of light sections puts
   * near-black in the 1px rasterisation row that appears between sections
   * with fractional heights. `canvas-100` sits within a few RGB of every
   * section edge here, so that row is invisible.
   */
  return (
    <main className="min-h-screen overflow-hidden bg-canvas-100 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            webPageStructuredData({
              path: "/platform",
              name: platformPage.meta.title,
              description: platformPage.meta.description,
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
              { name: "Platform", path: "/platform" },
            ]),
          ),
        }}
      />

      <AmbientGate />
      <PlatformHero />

      <Band h={2429} hLg={1273}>
        <MultiModelSection />
      </Band>
      <Band h={1986} hLg={848}>
        <ProjectsSection />
      </Band>
      <Band h={2205} hLg={1209}>
        <SkillsSection />
      </Band>
      <Band h={2212} hLg={1330}>
        <PluginsSection />
      </Band>
      <Band h={2419} hLg={1258}>
        <McpSection />
      </Band>
      <Band h={1565} hLg={1229}>
        <RoadmapSection />
      </Band>
    </main>
  );
}

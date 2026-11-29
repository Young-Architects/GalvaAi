import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { CSSProperties } from "react";
import MagneticButton, {
  CTA_TEXT,
  CTA_NOWRAP,
} from "@/components/ui/MagneticButton";
import { platformPage } from "../_data/content";

/**
 * PlatformHero — the page header for `/platform`.
 *
 * A **server component**, for the same reason `WhyGalvaHero` is one: this is
 * the only thing above the fold, and animating it with Framer Motion would
 * make the whole block a client island and gate first paint on hydration. It
 * uses the CSS entrance kit from `globals.css` instead (`.gv-rise`,
 * `.gv-rise-solid`, `--gv-delay`), so the markup paints immediately and the
 * only JavaScript above the fold is the magnetic CTA.
 *
 * `.gv-rise-solid` on the paragraph is load-bearing, not a style choice: that
 * paragraph is this page's Largest Contentful Paint, and Chrome records a text
 * LCP when the fade *finishes*, not when it starts. It rises into place with
 * everything else but never fades. Do not swap it for `.gv-rise`.
 *
 * Copy comes from `../_data/content.ts`.
 */

const { hero, jumpLinks } = platformPage;

const delay = (seconds: number) =>
  ({ "--gv-delay": `${seconds}s` }) as CSSProperties;

export default function PlatformHero() {
  return (
    <section
      id="platform-hero"
      aria-labelledby="platform-hero-heading"
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(158deg,#F4F0FF 0%,#FAF9FF 42%,#E9F0FF 100%)",
      }}
    >
      {/* Ambient wash — purely decorative, never interactive. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 55% at 16% 22%, rgba(126,54,232,0.11) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 62% 52% at 86% 68%, rgba(46,111,230,0.11) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Dot field, masked to the upper middle so it never fights the copy. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(126,54,232,0.14) 1.2px, transparent 1.2px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 18%, #000 10%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 18%, #000 10%, transparent 72%)",
        }}
      />

      {/*
        Bottom fade to white.

        This hero resolves to #E9F0FF at its foot and the band below it opens
        on white. Butted together that is a visible horizontal line across the
        page, which is the same class of seam the home page had. This strip
        carries the tint into white over the last ~110px so the two read as one
        surface.

        If the first band on this page is ever reordered, check what colour it
        starts on and match this to it.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[110px] bg-gradient-to-b from-transparent to-white"
      />

      {/*
        Vertical rhythm follows the other two heroes: every `svh` term is
        capped by the value a tall display gets, so only short viewports
        tighten. The top padding clears the 78px fixed navbar at every size.
      */}
      <div
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center lg:px-8"
        style={{
          paddingTop: "clamp(104px, min(14vw, 16svh), 160px)",
          paddingBottom: "clamp(48px, 7svh, 88px)",
        }}
      >
        <span
          className="gv-rise inline-flex items-center rounded-full border border-galva-200/70 bg-white/70 px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.22em] text-galva-500 shadow-sm backdrop-blur-sm"
          style={delay(0.03)}
        >
          {hero.eyebrow}
        </span>

        <h1
          id="platform-hero-heading"
          className="gv-rise mt-6 max-w-3xl text-balance text-[clamp(1.95rem,min(6vw,7.2svh),3rem)] font-extrabold leading-[1.08] tracking-tight text-slate-900"
          style={delay(0.07)}
        >
          {hero.heading.lead}
          <span className="bg-grad-tri bg-clip-text text-transparent">
            {hero.heading.accent}
          </span>
        </h1>

        <p
          className="gv-rise-solid mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg"
          style={delay(0.12)}
        >
          {hero.description}
        </p>

        <div
          className="gv-rise mt-8 flex w-full max-w-2xl flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
          style={delay(0.2)}
        >
          <MagneticButton
            href={hero.cta.href}
            variant="primary"
            className="w-full rounded-full px-7 py-3.5 shadow-lg shadow-galva-500/30 sm:w-auto"
            icon={<ArrowRight className="h-4 w-4" />}
          >
            {hero.cta.label}
          </MagneticButton>
          <Link
            href={hero.secondaryCta.href}
            className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white/70 px-6 py-3.5 text-center font-semibold leading-tight text-slate-600 shadow-sm backdrop-blur-sm transition-colors hover:border-galva-300 hover:text-galva-600 ${CTA_TEXT} ${CTA_NOWRAP}`}
          >
            {hero.secondaryCta.label}
          </Link>
        </div>

        <ul
          className="gv-rise mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5"
          style={delay(0.26)}
        >
          {hero.trustPoints.map((point) => (
            <li
              key={point}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-[13px]"
            >
              <Check className="h-3.5 w-3.5 text-galva-500" strokeWidth={3} />
              {point}
            </li>
          ))}
        </ul>

        {/*
          Jump links. Plain anchors, so they work with JavaScript disabled and
          are picked up by `ScrollToHash` for the offset scroll when it is on.
          Six of them on a six-band page — this is the table of contents, and
          without it a visitor has to scroll the whole routing band to discover
          the MCP one exists.
        */}
        <nav
          aria-label="On this page"
          className="gv-rise mt-9 w-full"
          style={delay(0.3)}
        >
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {jumpLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex items-center rounded-full border border-galva-200/70 bg-white/60 px-4 py-2 text-[13px] font-semibold text-slate-600 backdrop-blur-sm transition-colors hover:border-galva-300 hover:bg-white hover:text-galva-600"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

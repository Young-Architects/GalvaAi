"use client";

/**
 * PlatformSection — the compact platform band on the HOME page (id="platform").
 *
 * ── Why it is this short ──
 *
 * The home page was cut from ten bands to six because it had grown to roughly
 * 13,000px of scroll, and four of those bands moved to `/why-galva`. Adding a
 * full platform argument back onto it would undo that work. So this band does
 * one job: tell a visitor that the thing they have just read about is a
 * platform and not a single chat box, then hand them to `/platform`, where
 * each of the six capabilities gets a band of its own.
 *
 * Every tile links to the matching anchor on that page rather than expanding
 * in place, which is also what makes the band worth its height for search —
 * six internal links from the home page into the deepest content on the site.
 *
 * ── Position in the page ──
 *
 * It sits between `SolutionSection` and `HowItWorksSection`. That is the beat
 * where the reader has just accepted "it knows plating" and has not yet been
 * told how to get it, which is exactly when "and it connects to everything
 * else you run" is persuasive rather than premature.
 *
 * Background follows the home-page convention: open on `canvas-50`, close on
 * `canvas-200`, with a `ScrollBeamDivider` as the first child of a `pt-0`
 * section so it lands exactly on the seam above.
 *
 * Copy comes from `src/data/sections/platform.json`.
 */

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowRight,
  FolderTree,
  Puzzle,
  Route,
  SlidersHorizontal,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import ScrollBeamDivider from "../ui/ScrollBeamDivider";
import platformData from "@/data/sections/platform.json";

/**
 * Icon registry for this band.
 *
 * Deliberately local and tiny. It is the site's fourth `iconKey` registry
 * (navbar, solution.json, the /platform page, this), and the keys are not
 * portable between them — see the `_iconKeyNote` in `platform.json`.
 */
const PLATFORM_ICON_MAP: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  folders: FolderTree,
  sliders: SlidersHorizontal,
  puzzle: Puzzle,
  "arrow-left-right": ArrowLeftRight,
  route: Route,
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" } as const,
  transition: {
    duration: 0.55,
    delay,
    ease: [0.25, 0.46, 0.45, 0.94] as const,
  },
});

export default function PlatformSection() {
  return (
    <section
      id="platform"
      aria-labelledby="platform-title"
      className="relative w-full overflow-hidden bg-gradient-to-b from-canvas-50 via-canvas-100 to-canvas-200 pb-20 pt-0 md:pb-28"
    >
      <ScrollBeamDivider />

      {/* Ambient blobs — decorative, paused off screen by AmbientGate. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-1/3 h-[22rem] w-[22rem] rounded-full bg-galva-300/10 blur-[90px]" />
        <div className="absolute -right-24 bottom-0 h-[20rem] w-[20rem] rounded-full bg-bolt-300/10 blur-[90px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 md:pt-20 lg:px-8">
        <motion.div {...fadeUp(0)} className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-galva-200/80 bg-white/70 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-galva-600 shadow-sm backdrop-blur-sm">
            {platformData.eyebrow}
          </span>

          <h2
            id="platform-title"
            className="mt-5 text-balance text-3xl font-black tracking-tight text-slate-900 sm:text-4xl"
          >
            {platformData.headingParts.pre}
            <span className="bg-grad-tri bg-clip-text text-transparent">
              {platformData.headingParts.accent}
            </span>
          </h2>

          <p className="mx-auto mt-4 text-pretty text-[15px] leading-[1.7] text-slate-600 sm:text-[16px]">
            {platformData.subheading}
          </p>
        </motion.div>

        <div className="mt-11 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {platformData.items.map((item, i) => {
            const IconCmp = PLATFORM_ICON_MAP[item.iconKey] ?? Puzzle;

            return (
              <motion.div key={item.title} {...fadeUp(0.04 + i * 0.055)}>
                <Link
                  href={item.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-900/[0.06] bg-white/75 p-5 shadow-[0_2px_14px_rgba(29,16,56,0.05)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-galva-300/60 hover:shadow-[0_16px_38px_-20px_rgba(126,54,232,0.45)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-galva-400/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-galva-500/12 to-bolt-600/5 text-galva-600 ring-1 ring-inset ring-slate-900/[0.04] transition-transform duration-300 group-hover:scale-110">
                    <IconCmp className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <h3 className="mt-3.5 text-[15px] font-bold leading-snug text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-500">
                    {item.desc}
                  </p>

                  {/*
                    `mt-auto` pins this to the bottom of the card. Without it
                    the three cards in a row end at different heights, because
                    their descriptions run to two or three lines, and the
                    "Read more" links stop lining up across the row.
                  */}
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[12.5px] font-bold text-galva-600">
                    Read more
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div {...fadeUp(0.1)} className="mt-10 text-center">
          <Link
            href={platformData.cta.href}
            className="inline-flex items-center gap-2 rounded-full bg-grad-deep px-7 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-galva-500/25 transition-transform duration-200 hover:scale-[1.03] sm:text-[16px]"
          >
            {platformData.cta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

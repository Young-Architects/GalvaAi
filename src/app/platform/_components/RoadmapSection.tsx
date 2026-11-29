"use client";

/**
 * RoadmapSection — "What is live, and what is next." (id="roadmap")
 *
 * ── Why a marketing site publishes a status list at all ──
 *
 * Because the alternative is worse. A page describing six capabilities with no
 * indication of which have shipped invites the buyer to assume all six have,
 * and the correction arrives in the demo — which is the single most expensive
 * place to lose trust. Saying "Rolling out" costs a little enthusiasm on the
 * page and buys the right to be believed about the other four.
 *
 * ── The single source ──
 *
 * Statuses are NOT authored in the roadmap data. Each row looks its status up
 * from the capability object that owns it, via `STATUS_BY_KEY` below, so the
 * chip in this band and the chip in the band it describes are literally the
 * same value. Editing `multiModel.status` moves both. The `satisfies` check
 * means a typo in a roadmap `key` is a build error, not a silently missing
 * chip.
 *
 * This band also carries the page's closing CTA, as a dark rounded panel
 * inside a light section — never a dark section, which is the seam that
 * produced the black hairline bug on the home page.
 */

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MagneticButton, {
  CTA_TEXT,
  CTA_NOWRAP,
} from "@/components/ui/MagneticButton";
import { platformPage, type Status } from "../_data/content";
import { Band, BandHeader, StatusChip, fadeUp } from "./shared";

const { roadmap } = platformPage;

/**
 * Where each roadmap row reads its status from.
 *
 * Keys must match `roadmap.items[].key`, which are also the band anchors. The
 * `satisfies` keeps the two in step: add a roadmap row with a key that is not
 * in this map and TypeScript rejects it.
 */
const STATUS_BY_KEY = {
  "multi-model": platformPage.multiModel.status,
  projects: platformPage.projects.status,
  skills: platformPage.skills.status,
  plugins: platformPage.plugins.status,
  mcp: platformPage.mcp.status,
} satisfies Record<(typeof roadmap.items)[number]["key"], Status>;

export default function RoadmapSection() {
  return (
    <Band
      id="roadmap"
      className="bg-gradient-to-b from-canvas-50 via-canvas-100 to-canvas-50"
      decor={
        <div className="absolute left-1/2 top-0 h-[22rem] w-[30rem] -translate-x-1/2 rounded-full bg-peri-300/10 blur-[110px]" />
      }
    >
      <BandHeader
        id="roadmap"
        eyebrow={roadmap.eyebrow}
        heading={roadmap.heading}
        lede={roadmap.lede}
      />

      {/* ── Status list ────────────────────────────────────────────────── */}
      <ol className="mx-auto mt-12 max-w-3xl">
        {roadmap.items.map((item, i) => (
          <motion.li
            key={item.key}
            {...fadeUp(0.04 + i * 0.06)}
            className="relative pl-8 sm:pl-10"
          >
            {/*
              The rail. Drawn per row rather than as one absolute element
              behind the list, so it cannot fall out of step with rows of
              different heights. The last row stops the line at its marker.
            */}
            <span
              aria-hidden="true"
              className={`absolute left-[7px] top-2 w-px bg-gradient-to-b from-galva-300/60 to-galva-300/15 sm:left-[9px] ${
                i === roadmap.items.length - 1 ? "h-0" : "h-full"
              }`}
            />
            <span
              aria-hidden="true"
              className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-galva-400/60 bg-white sm:left-0.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-galva-500" />
            </span>

            <Link
              href={item.href}
              className="group block rounded-xl px-3 py-3 transition-colors duration-200 hover:bg-white/70 sm:px-4"
            >
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="text-[15px] font-bold leading-snug text-slate-900 sm:text-base">
                  {item.name}
                </span>
                <StatusChip status={STATUS_BY_KEY[item.key]} />
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-slate-300 transition-all duration-200 group-hover:translate-x-1 group-hover:text-galva-500"
                />
              </span>
              <span className="mt-1 block text-[13.5px] leading-relaxed text-slate-500">
                {item.desc}
              </span>
            </Link>
          </motion.li>
        ))}
      </ol>

      {/* ── Closing CTA ────────────────────────────────────────────────── */}
      <motion.div
        {...fadeUp(0.08)}
        className="relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl p-7 text-center sm:p-10"
        style={{ backgroundImage: "var(--grad-dark-surface)" }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 80% 110% at 50% 0%, rgba(126,54,232,0.4) 0%, transparent 70%)",
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-galva-300/60 to-transparent"
        />

        <h3 className="relative text-balance text-[22px] font-black tracking-tight text-white sm:text-[28px]">
          {roadmap.cta.title}
        </h3>
        <p className="relative mx-auto mt-4 max-w-2xl text-pretty text-[14.5px] leading-[1.75] text-white/70 sm:text-[15.5px]">
          {roadmap.cta.desc}
        </p>

        <div className="relative mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <MagneticButton
            href={roadmap.cta.primary.href}
            variant="primary"
            className="w-full rounded-full px-7 py-3.5 shadow-lg shadow-galva-600/35 sm:w-auto"
            icon={<ArrowRight className="h-4 w-4" />}
          >
            {roadmap.cta.primary.label}
          </MagneticButton>
          <Link
            href={roadmap.cta.secondary.href}
            className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-center font-semibold leading-tight text-white/85 backdrop-blur-sm transition-colors hover:border-galva-300/60 hover:bg-white/10 hover:text-white ${CTA_TEXT} ${CTA_NOWRAP}`}
          >
            {roadmap.cta.secondary.label}
          </Link>
        </div>

        <p className="relative mt-6 text-[12.5px] font-medium text-white/45">
          {roadmap.cta.footnote}
        </p>
      </motion.div>
    </Band>
  );
}

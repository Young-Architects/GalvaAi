"use client";

/**
 * SolutionsHub — the body of /solutions.
 *
 * A real index rather than a placeholder: the Navbar mega panel, the footer and
 * every industry breadcrumb point here, so three separate places would dead-end
 * on a "coming soon" screen.
 *
 * Three blocks: hero, the three industry cards, and a process strip that states
 * coverage without pretending each process has its own landing page. Closes
 * with the same dark CTA bookend every marketing page uses.
 */

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FlaskConical,
  Factory,
  GraduationCap,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import ScrollBeamDivider from "@/components/ui/ScrollBeamDivider";
import MagneticButton, {
  CTA_TEXT,
  CTA_NOWRAP,
} from "@/components/ui/MagneticButton";
import { solutionsHub } from "../_data/content";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ICONS: Record<string, LucideIcon> = {
  FlaskConical,
  Factory,
  GraduationCap,
};

const CONTAINER: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const ITEM: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/** `ITEM` without the fade — see the note at the hero paragraph that uses it. */
const ITEM_SOLID: Variants = {
  hidden: { y: 18 },
  visible: { y: 0, transition: { duration: 0.55, ease: EASE } },
};

export default function SolutionsHub() {
  const { hero, industries, sectors, finalCta } = solutionsHub;

  return (
    <main className="min-h-screen bg-white">
      {/* ════ HERO ════ */}
      <section
        aria-labelledby="solutions-hero-heading"
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(155deg,#F5F1FF 0%,#FAF9FF 45%,#EEE2FF 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 55% at 14% 24%, rgba(126,54,232,0.10) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 88% 70%, rgba(119,170,255,0.10) 0%, transparent 70%)",
            }}
          />
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(126,54,232,0.14) 1.2px, transparent 1.2px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 20%, #000 10%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 20%, #000 10%, transparent 72%)",
          }}
        />

        <motion.div
          variants={CONTAINER}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pb-20 pt-32 text-center sm:pb-24 sm:pt-36 lg:px-8"
        >
          <motion.span
            variants={ITEM}
            className="inline-flex items-center rounded-full border border-galva-200/70 bg-white/70 px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.22em] text-galva-500 shadow-sm backdrop-blur-sm"
          >
            {hero.eyebrow}
          </motion.span>

          <motion.h1
            id="solutions-hero-heading"
            variants={ITEM}
            className="mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl"
          >
            {hero.heading.lead}
            <span className="bg-grad-tri bg-clip-text text-transparent">
              {hero.heading.accent}
            </span>
          </motion.h1>

          {/* Opaque from the first frame: this paragraph is the page's
              Largest Contentful Paint, and Chrome times a text LCP to the
              moment a fade ends rather than when it starts. It still rises
              with the rest of the hero. */}
          <motion.p
            variants={ITEM_SOLID}
            className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            {hero.description}
          </motion.p>

          <motion.div
            variants={ITEM}
            className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
          >
            <MagneticButton
              href={hero.cta.href}
              variant="primary"
              className="rounded-full px-7 py-3.5 shadow-lg shadow-galva-500/30"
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
          </motion.div>

          <motion.ul
            variants={ITEM}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5"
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
          </motion.ul>
        </motion.div>
      </section>

      {/* ════ INDUSTRY CARDS ════ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-canvas-50 via-canvas-100 to-canvas-200 pb-20 pt-0">
        <ScrollBeamDivider />

        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-1/4 h-[26rem] w-[26rem] rounded-full bg-galva-300/10 blur-[100px]" />
          <div className="absolute -right-24 bottom-0 h-[22rem] w-[22rem] rounded-full bg-bolt-300/10 blur-[90px]" />
        </div>

        <motion.div
          variants={CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative z-10 mx-auto max-w-6xl px-5 pt-16 sm:px-6 md:pt-20 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-5">
            {industries.map((industry) => {
              const Icon = ICONS[industry.icon] ?? FlaskConical;
              return (
                <motion.div key={industry.id} variants={ITEM} className="h-full">
                  <Link
                    href={industry.href}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/80 bg-white/85 p-7 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_56px_-20px_rgba(74,26,140,0.30)]"
                    style={{ borderColor: undefined }}
                  >
                    {/* Top accent — each card carries its own industry colour. */}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-[3px]"
                      style={{
                        background: `linear-gradient(90deg, ${industry.accentFrom}, ${industry.accentTo})`,
                      }}
                    />

                    {/* Hover glow */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-400 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${industry.glowColor}, transparent 70%)`,
                      }}
                    />

                    <div className="relative z-10 flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-105"
                          style={{
                            background: `linear-gradient(135deg, ${industry.accentFrom}, ${industry.accentTo})`,
                            boxShadow: `0 8px 20px ${industry.glowColor}`,
                          }}
                        >
                          <Icon className="h-5.5 w-5.5" strokeWidth={2.1} />
                        </span>

                        {industry.badge && (
                          <span
                            className="rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                            style={{
                              color: industry.accentFrom,
                              borderColor: `${industry.accentFrom}33`,
                              background: `${industry.accentFrom}0f`,
                            }}
                          >
                            {industry.badge}
                          </span>
                        )}
                      </div>

                      <h2 className="mt-5 text-[19px] font-extrabold tracking-tight text-slate-900">
                        {industry.label}
                      </h2>
                      <p
                        className="mt-1 text-[12.5px] font-semibold"
                        style={{ color: industry.accentFrom }}
                      >
                        {industry.tagline}
                      </p>

                      <p className="mt-3 text-[13.5px] leading-relaxed text-slate-500">
                        {industry.description}
                      </p>

                      <ul className="mt-5 space-y-2">
                        {industry.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-[13px] font-medium text-slate-600"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint-600"
                              strokeWidth={3}
                            />
                            {point}
                          </li>
                        ))}
                      </ul>

                      <span className="mt-auto flex items-center gap-1.5 pt-6 text-[13px] font-bold text-galva-600 transition-colors group-hover:text-galva-700">
                        Explore this solution
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ════ PROCESS COVERAGE ════ */}
      <section className="relative overflow-hidden bg-white pb-20 pt-0">
        <ScrollBeamDivider />

        <motion.div
          variants={CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative z-10 mx-auto max-w-4xl px-6 pt-16 text-center md:pt-20"
        >
          <motion.div
            variants={ITEM}
            className="inline-flex items-center gap-2 rounded-full border border-galva-200/60 bg-galva-100/50 px-4 py-1.5 shadow-sm backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4 text-galva-600" />
            <span className="text-[14px] font-bold tracking-wide text-galva-800">
              Coverage
            </span>
          </motion.div>

          <motion.h2
            variants={ITEM}
            className="mt-5 text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
          >
            {sectors.heading}
          </motion.h2>

          <motion.p
            variants={ITEM}
            className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-slate-500 sm:text-base"
          >
            {sectors.description}
          </motion.p>

          {/* Not links: these are processes, not pages. */}
          <motion.ul
            variants={ITEM}
            className="mt-9 flex flex-wrap items-center justify-center gap-2"
          >
            {sectors.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50/80 px-3.5 py-1.5 text-[12.5px] font-semibold text-slate-600"
              >
                {item}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </section>

      {/* ════ FINAL CTA ════ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-galva-950 via-[#120620] to-[#0a0318] py-20 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="gb-grain pointer-events-none absolute inset-0 opacity-[0.05]"
        />
        <div
          aria-hidden="true"
          className="gb-orb-1 pointer-events-none absolute -right-24 -top-16 h-72 w-72 rounded-full bg-galva-600/22 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="gb-orb-2 pointer-events-none absolute -left-20 -bottom-24 h-64 w-64 rounded-full bg-bolt-600/18 blur-[110px]"
        />

        <motion.div
          variants={CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative z-10 mx-auto max-w-3xl px-6 text-center lg:px-8"
        >
          <motion.h2
            variants={ITEM}
            className="text-balance text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl"
          >
            {finalCta.heading}
          </motion.h2>

          <motion.p
            variants={ITEM}
            className="mx-auto mt-3 max-w-lg text-[16px] font-bold leading-snug sm:text-[19px]"
          >
            <span className="bg-gradient-to-r from-galva-300 via-peri-300 to-bolt-300 bg-clip-text text-transparent">
              {finalCta.subheading}
            </span>
          </motion.p>

          <motion.p
            variants={ITEM}
            className="mx-auto mt-4 max-w-md text-[14.5px] font-medium leading-relaxed text-galva-200/65 sm:text-[15px]"
          >
            {finalCta.body}
          </motion.p>

          <motion.div
            variants={ITEM}
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
          >
            {finalCta.highlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[11.5px] font-semibold text-galva-100/80 backdrop-blur-sm"
              >
                <Check
                  className="h-3 w-3 shrink-0 text-mint-400"
                  strokeWidth={3}
                />
                {h}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={ITEM}
            className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <MagneticButton
              href={finalCta.cta.href}
              variant="primary"
              className="w-full rounded-full px-7 py-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:w-auto"
              icon={<ArrowRight className="h-4 w-4" strokeWidth={2.6} />}
            >
              {finalCta.cta.label}
            </MagneticButton>
            <MagneticButton
              href={finalCta.secondaryCta.href}
              variant="secondary"
              className="w-full rounded-full px-6 py-3.5 text-galva-100 sm:w-auto"
            >
              {finalCta.secondaryCta.label}
            </MagneticButton>
          </motion.div>

          <motion.p
            variants={ITEM}
            className="mt-6 text-[12px] font-medium text-galva-300/50"
          >
            {finalCta.note}
          </motion.p>
        </motion.div>
      </section>
    </main>
  );
}

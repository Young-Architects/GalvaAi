"use client";

/**
 * IndustryPage — the shared body for every `/solutions/<slug>` route.
 *
 * Renders an `IndustryPageContent` object top to bottom, skipping any optional
 * block the data omits. The blocks reuse the home page's visual vocabulary —
 * light violet canvas, badge pill, gradient accent headline, glass cards,
 * beam divider at every seam, dark closing CTA — so an industry page reads as
 * part of the same site rather than a microsite.
 *
 * The one interactive block is `AssessmentBlock`: a short self-assessment whose
 * score lands the reader in a named band. It is client state only; nothing is
 * submitted anywhere, which is deliberate — a quiz that silently harvests
 * answers is a different thing from a quiz that helps someone think.
 */

import { useMemo, useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  ArrowRight,
  Check,
  Plus,
  RotateCcw,
  Sparkles,
  X,
  // Icon registry
  SearchCheck,
  Atom,
  Library,
  GraduationCap,
  ShieldCheck,
  Gauge,
  FlaskConical,
  Factory,
  Wrench,
  HardHat,
  Users,
  Timer,
  Eye,
  BookOpen,
  Mic,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import ScrollBeamDivider from "@/components/ui/ScrollBeamDivider";
import ComingSoonSection from "@/components/ui/ComingSoonSection";
import MagneticButton, {
  CTA_TEXT,
  CTA_NOWRAP,
} from "@/components/ui/MagneticButton";
import Link from "next/link";
import type { IndustryPageContent } from "./types";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ICONS: Record<string, LucideIcon> = {
  SearchCheck,
  Atom,
  Library,
  GraduationCap,
  ShieldCheck,
  Gauge,
  FlaskConical,
  Factory,
  Wrench,
  HardHat,
  Users,
  Timer,
  Eye,
  BookOpen,
  Mic,
  AlertTriangle,
};

const icon = (name: string): LucideIcon => ICONS[name] ?? FlaskConical;

const CONTAINER: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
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

/* ───────────────────────── shared header ───────────────────────── */

function SectionHeader({
  badge,
  lead,
  accent,
  description,
}: {
  badge: string;
  lead: string;
  accent: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <motion.div
        variants={ITEM}
        className="inline-flex items-center gap-2 rounded-full border border-galva-200/60 bg-galva-100/50 px-4 py-1.5 shadow-sm backdrop-blur-md"
      >
        <Sparkles className="h-4 w-4 text-galva-600" />
        <span className="text-[14px] font-bold tracking-wide text-galva-800">
          {badge}
        </span>
      </motion.div>

      <motion.h2
        variants={ITEM}
        className="mt-5 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl"
      >
        {lead}
        <span className="bg-grad-tri bg-clip-text text-transparent">
          {accent}
        </span>
      </motion.h2>

      {description && (
        <motion.p
          variants={ITEM}
          className="mx-auto mt-4 max-w-xl text-pretty text-sm font-medium leading-relaxed text-slate-500 sm:text-base"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

/* ───────────────────────── hero ───────────────────────── */

function HeroBlock({ hero }: { hero: IndustryPageContent["hero"] }) {
  return (
    <section
      aria-labelledby="industry-hero-heading"
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(155deg,#F5F1FF 0%,#FAF9FF 45%,#EEE2FF 100%)",
      }}
    >
      {/* Ambient glows — the product's blurred-blob backdrop, restated. */}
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

      {/* Masked dot grid */}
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
          id="industry-hero-heading"
          variants={ITEM}
          className="mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl"
        >
          {hero.headline.pre}{" "}
          <span className="bg-grad-tri bg-clip-text text-transparent">
            {hero.headline.accent}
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

          {hero.secondaryCta && (
            <Link
              href={hero.secondaryCta.href}
              className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white/70 px-6 py-3.5 text-center font-semibold leading-tight text-slate-600 shadow-sm backdrop-blur-sm transition-colors hover:border-galva-300 hover:text-galva-600 ${CTA_TEXT} ${CTA_NOWRAP}`}
            >
              {hero.secondaryCta.label}
            </Link>
          )}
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
  );
}

/* ───────────────────────── problem ───────────────────────── */

function ProblemBlock({ problem }: { problem: IndustryPageContent["problem"] }) {
  if (!problem) return null;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-canvas-50 via-canvas-100 to-canvas-200 pb-16 pt-0 md:pb-20">
      <ScrollBeamDivider />

      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-1/4 h-[24rem] w-[24rem] rounded-full bg-rose-300/10 blur-[100px]" />
        <div className="absolute -right-24 bottom-0 h-[20rem] w-[20rem] rounded-full bg-galva-300/10 blur-[90px]" />
      </div>

      <motion.div
        variants={CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative z-10 mx-auto max-w-5xl px-5 pt-16 sm:px-6 md:pt-20 lg:px-8"
      >
        <SectionHeader
          badge={problem.badge}
          lead={problem.heading.lead}
          accent={problem.heading.accent}
          description={problem.description}
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {problem.items.map((item) => {
            const Icon = icon(item.icon);
            return (
              <motion.div
                key={item.id}
                variants={ITEM}
                className="group relative overflow-hidden rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-rose-200/80 hover:shadow-[0_16px_40px_rgba(244,63,94,0.10)]"
              >
                {/* Left accent — rose, because this block is the cost side. */}
                <span className="absolute inset-y-5 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-rose-400 to-galva-400 opacity-0 transition-opacity duration-300 group-hover:opacity-80" />

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-500 ring-1 ring-rose-100">
                  <Icon className="h-5 w-5" strokeWidth={2.1} />
                </div>

                <h3 className="mt-4 text-[15.5px] font-bold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-500">
                  {item.body}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          variants={ITEM}
          className="mx-auto mt-10 max-w-2xl text-center text-[17px] font-bold leading-snug tracking-tight text-slate-800 sm:text-[19px]"
        >
          {problem.closingLine}
        </motion.p>
      </motion.div>
    </section>
  );
}

/* ───────────────────────── solution ───────────────────────── */

function SolutionBlock({
  solution,
}: {
  solution: IndustryPageContent["solution"];
}) {
  if (!solution) return null;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-canvas-200 via-canvas-100 to-canvas-50 pb-16 pt-0 md:pb-20">
      <ScrollBeamDivider />

      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 top-1/4 h-[26rem] w-[26rem] rounded-full bg-galva-300/12 blur-[100px]" />
        <div className="absolute -left-24 bottom-0 h-[20rem] w-[20rem] rounded-full bg-bolt-300/12 blur-[90px]" />
      </div>

      <motion.div
        variants={CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative z-10 mx-auto max-w-5xl px-5 pt-16 sm:px-6 md:pt-20 lg:px-8"
      >
        <SectionHeader
          badge={solution.badge}
          lead={solution.heading.lead}
          accent={solution.heading.accent}
          description={solution.description}
        />

        <div className="mt-12 flex flex-col gap-3">
          {solution.shifts.map((shift) => {
            const Icon = icon(shift.icon);
            return (
              <motion.div
                key={shift.id}
                variants={ITEM}
                className="group relative overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-galva-200 hover:shadow-[0_16px_40px_rgba(126,54,232,0.12)] sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-grad-deep text-white shadow-lg shadow-galva-500/25">
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>

                  {/* before → after */}
                  <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-2">
                    <div className="flex-1 rounded-xl bg-rose-50 px-3.5 py-2.5 ring-1 ring-rose-100">
                      <span className="block text-[8.5px] font-bold uppercase tracking-wider text-rose-400">
                        Today
                      </span>
                      <span className="mt-1 flex items-start gap-1.5 text-[13px] font-semibold leading-snug text-slate-500 line-through decoration-rose-500">
                        <X
                          className="mt-[2px] h-3 w-3 shrink-0 text-rose-500"
                          strokeWidth={3}
                        />
                        {shift.before}
                      </span>
                    </div>

                    <span className="hidden shrink-0 items-center text-galva-300 sm:flex">
                      <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                    </span>

                    <div className="flex-1 rounded-xl bg-gradient-to-br from-galva-50 to-bolt-50 px-3.5 py-2.5 ring-1 ring-galva-200">
                      <span className="block bg-gradient-to-r from-galva-700 to-bolt-600 bg-clip-text text-[8.5px] font-bold uppercase tracking-wider text-transparent">
                        With GALVA.AI
                      </span>
                      <span className="mt-1 flex items-start gap-1.5 text-[13px] font-bold leading-snug text-slate-800">
                        <Check
                          className="mt-[2px] h-3 w-3 shrink-0 text-mint-600"
                          strokeWidth={3}
                        />
                        {shift.after}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-[13px] font-medium leading-relaxed text-slate-500 sm:pl-[60px]">
                  {shift.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

/* ───────────────────────── self-assessment ───────────────────────── */

const TONE_STYLES = {
  calm: {
    ring: "ring-mint-500/30",
    bg: "bg-mint-400/10",
    text: "text-mint-700",
    bar: "from-mint-500 to-mint-300",
  },
  watch: {
    ring: "ring-amber-200",
    bg: "bg-amber-50",
    text: "text-amber-700",
    bar: "from-amber-500 to-amber-300",
  },
  urgent: {
    ring: "ring-rose-200",
    bg: "bg-rose-50",
    text: "text-rose-700",
    bar: "from-rose-500 to-galva-400",
  },
} as const;

function AssessmentBlock({
  assessment,
}: {
  assessment: IndustryPageContent["assessment"];
}) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const total = assessment?.statements.length ?? 0;
  const score = useMemo(
    () => Object.values(checked).filter(Boolean).length,
    [checked],
  );

  if (!assessment) return null;

  const band =
    assessment.bands.find((b) => score <= b.upTo) ??
    assessment.bands[assessment.bands.length - 1];
  const tone = TONE_STYLES[band.tone];

  const toggle = (id: string) =>
    setChecked((cur) => ({ ...cur, [id]: !cur[id] }));

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-canvas-50 via-white to-canvas-50 pb-16 pt-0 md:pb-20">
      <ScrollBeamDivider />

      {/* Masked dot grid behind the header */}
      <div aria-hidden className="cc-dot-grid pointer-events-none absolute inset-0 opacity-50" />

      <motion.div
        variants={CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative z-10 mx-auto max-w-3xl px-5 pt-16 sm:px-6 md:pt-20 lg:px-8"
      >
        <SectionHeader
          badge={assessment.badge}
          lead={assessment.heading.lead}
          accent={assessment.heading.accent}
          description={assessment.description}
        />

        <motion.div
          variants={ITEM}
          className="relative mt-12 overflow-hidden rounded-[28px] p-[2px]"
          style={{
            boxShadow:
              "0 4px 6px rgba(29,16,56,0.04), 0 30px 70px -28px rgba(74,26,140,0.28)",
          }}
        >
          {/* The rotating conic ring, shared with WhyGalva's comparison panel. */}
          <span
            aria-hidden="true"
            className="gb-beam-new pointer-events-none absolute -inset-[50%] z-0"
          />

          <div className="relative z-10 rounded-[26px] bg-white p-6 sm:p-8">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-galva-500">
              {assessment.prompt}
            </p>

            <ul className="mt-5 flex flex-col gap-2">
              {assessment.statements.map((s) => {
                const isOn = Boolean(checked[s.id]);
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => toggle(s.id)}
                      aria-pressed={isOn}
                      className={[
                        "flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left outline-none transition-all duration-250 focus-visible:ring-2 focus-visible:ring-galva-400/60",
                        isOn
                          ? "border-galva-200 bg-gradient-to-r from-galva-50 to-bolt-50/60 shadow-sm"
                          : "border-slate-200 bg-white hover:border-galva-200/70 hover:bg-galva-50/40",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md transition-all duration-250",
                          isOn
                            ? "bg-grad-deep text-white shadow-sm"
                            : "bg-slate-100 text-transparent ring-1 ring-slate-200",
                        ].join(" ")}
                      >
                        <Check className="h-3 w-3" strokeWidth={3.2} />
                      </span>
                      <span
                        className={[
                          "text-[13.5px] font-medium leading-snug transition-colors duration-200 sm:text-[14.5px]",
                          isOn ? "text-slate-900" : "text-slate-600",
                        ].join(" ")}
                      >
                        {s.text}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Score + verdict */}
            <div className="mt-6 border-t border-slate-100 pt-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black tabular-nums text-slate-900">
                    {score}
                  </span>
                  <span className="text-[13px] font-semibold text-slate-400">
                    of {total}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setChecked({})}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-500 transition-colors hover:border-galva-300 hover:text-galva-600"
                >
                  <RotateCcw className="h-3 w-3" />
                  {assessment.resetLabel}
                </button>
              </div>

              {/* Progress bar */}
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${tone.bar}`}
                  animate={{ width: `${total ? (score / total) * 100 : 0}%` }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={band.label}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE }}
                  className={`mt-4 rounded-2xl px-4 py-3.5 ring-1 ${tone.bg} ${tone.ring}`}
                >
                  <p
                    className={`text-[11px] font-bold uppercase tracking-[0.16em] ${tone.text}`}
                  >
                    {band.label}
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium leading-relaxed text-slate-600">
                    {band.verdict}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Nothing is submitted — say so, rather than leaving a reader to
                  wonder what a page did with their answers. */}
              <p className="mt-3 text-center text-[11px] text-slate-400">
                Answers stay in your browser. Nothing is sent anywhere.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ───────────────────────── benefits ───────────────────────── */

function BenefitsBlock({
  benefits,
}: {
  benefits: IndustryPageContent["benefits"];
}) {
  return (
    <section className="relative overflow-hidden bg-white pb-20 pt-0">
      <ScrollBeamDivider />

      <motion.div
        variants={CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative z-10 mx-auto max-w-5xl px-6 pt-16 md:pt-20"
      >
        <motion.h2
          variants={ITEM}
          className="mb-10 text-balance text-center text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
        >
          {benefits.heading}
        </motion.h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.items.map((item) => {
            const Icon = icon(item.icon);
            return (
              <motion.div
                key={item.title}
                variants={ITEM}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-galva-200 hover:shadow-[0_16px_40px_rgba(126,54,232,0.10)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-galva-50 text-galva-600 ring-1 ring-galva-100 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" strokeWidth={2.1} />
                </div>
                <h3 className="mb-2 mt-4 text-base font-semibold text-slate-800">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

/* ───────────────────────── faq ───────────────────────── */

function FaqBlock({ faq }: { faq: IndustryPageContent["faq"] }) {
  const [openIndex, setOpenIndex] = useState(0);
  if (!faq) return null;

  const toggle = (i: number) => setOpenIndex((cur) => (cur === i ? -1 : i));

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-canvas-50 to-galva-100 pb-16 pt-0 md:pb-20">
      <ScrollBeamDivider />

      <motion.div
        variants={CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative z-10 mx-auto max-w-3xl px-5 pt-16 sm:px-6 md:pt-20 lg:px-8"
      >
        <SectionHeader
          badge={faq.badge}
          lead={faq.heading.lead}
          accent={faq.heading.accent}
        />

        <div className="mt-10 flex flex-col gap-3">
          {faq.items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={item.id}
                variants={ITEM}
                className={[
                  "relative overflow-hidden rounded-2xl border backdrop-blur-xl transition-all duration-300",
                  isOpen
                    ? "border-galva-200/80 bg-white/95 shadow-[0_10px_36px_rgba(126,54,232,0.12)]"
                    : "border-white/80 bg-white/70 shadow-sm hover:border-galva-200/50 hover:bg-white/85",
                ].join(" ")}
              >
                <div
                  className="absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full transition-opacity duration-300"
                  style={{
                    background: "linear-gradient(180deg, #7e36e8, #1e55bc)",
                    opacity: isOpen ? 1 : 0,
                  }}
                />

                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={`industry-faq-${item.id}`}
                  className="flex w-full items-center gap-3 px-4 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-galva-400/60 sm:gap-4 sm:px-6 sm:py-5"
                >
                  <span
                    className={[
                      "flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-[10.5px] font-black transition-all duration-300 sm:h-8 sm:w-8 sm:rounded-xl sm:text-[11.5px]",
                      isOpen
                        ? "bg-grad-deep text-white shadow-md"
                        : "bg-galva-50 text-galva-500 ring-1 ring-galva-100",
                    ].join(" ")}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={[
                      "flex-1 text-[13.5px] font-bold leading-snug tracking-tight sm:text-[15.5px]",
                      isOpen ? "text-slate-900" : "text-slate-700",
                    ].join(" ")}
                  >
                    {item.question}
                  </span>

                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className={[
                      "flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full transition-colors duration-300 sm:h-8 sm:w-8",
                      isOpen
                        ? "bg-galva-100 text-galva-600"
                        : "bg-slate-100/80 text-slate-400",
                    ].join(" ")}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.6} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      id={`industry-faq-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-5 pl-[52px] text-[13px] font-medium leading-relaxed text-slate-500 sm:px-6 sm:pb-6 sm:pl-[72px] sm:text-[14.5px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

/* ───────────────────────── final CTA ───────────────────────── */

function FinalCtaBlock({
  finalCta,
}: {
  finalCta: IndustryPageContent["finalCta"];
}) {
  return (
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
              <Check className="h-3 w-3 shrink-0 text-mint-400" strokeWidth={3} />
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

          {finalCta.secondaryCta && (
            <MagneticButton
              href={finalCta.secondaryCta.href}
              variant="secondary"
              className="w-full rounded-full px-6 py-3.5 text-galva-100 sm:w-auto"
              icon={<BookOpen className="h-4 w-4" strokeWidth={2.2} />}
            >
              {finalCta.secondaryCta.label}
            </MagneticButton>
          )}
        </motion.div>

        <motion.p
          variants={ITEM}
          className="mt-6 text-[12px] font-medium text-galva-300/50"
        >
          {finalCta.note}
        </motion.p>
      </motion.div>
    </section>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function IndustryPage({
  content,
}: {
  content: IndustryPageContent;
}) {
  return (
    <main className="min-h-screen bg-white">
      <HeroBlock hero={content.hero} />
      <ProblemBlock problem={content.problem} />
      <SolutionBlock solution={content.solution} />
      <AssessmentBlock assessment={content.assessment} />
      {content.comingSoon && (
        <ComingSoonSection
          title={content.comingSoon.title}
          message={content.comingSoon.message}
        />
      )}
      <BenefitsBlock benefits={content.benefits} />
      <FaqBlock faq={content.faq} />
      <FinalCtaBlock finalCta={content.finalCta} />
    </main>
  );
}

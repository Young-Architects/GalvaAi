"use client";

/**
 * ThankYouSection — the whole of /book-a-demo/thank-you.
 *
 * Rather than a lone PDF cover filling the middle of the page, the resource
 * block is split: a cover mock-up on the left and "what's inside" plus the
 * primary CTA on the right. A cover image on its own gives a reader nothing to
 * act on; the split puts the reasons and the button side by side.
 *
 * The cover is CSS, not an image — the same construction the home page's
 * LeadMagnetSection uses, so there is one book to maintain and no asset to
 * keep in sync with the title.
 */

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, BookOpen, Check, Download } from "lucide-react";
import { openLeadMagnet } from "@/lib/lead-magnet";
import {
  nextReading,
  resource,
  secondaryExit,
  thankYouHero,
} from "../_data/content";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CONTAINER: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

const ITEM: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/** A compact version of the home page's CSS ebook cover. */
function GuideCover() {
  return (
    <div
      className="relative mx-auto flex w-full max-w-[220px] flex-col overflow-hidden"
      style={{
        aspectRatio: "66 / 87",
        borderRadius: "0.4em 1.2em 1.2em 0.4em",
        background:
          "linear-gradient(150deg, #3f1578 0%, #26095a 48%, #180526 100%)",
        boxShadow:
          "2px 0 0 rgba(255,255,255,0.06) inset, -3px 0 6px rgba(0,0,0,0.35) inset, 0 24px 64px rgba(15,7,48,0.45), 0 6px 20px rgba(126,54,232,0.32)",
        padding: "1.6rem 1.4rem 1.2rem",
      }}
    >
      {/* Corner glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(161,159,255,0.32), transparent 70%)",
        }}
      />
      {/* Fine grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "1.6rem 1.6rem",
        }}
      />

      <span
        className="relative z-10 self-start rounded-full px-3 py-1 text-[9px] font-extrabold uppercase tracking-widest text-white"
        style={{ background: "linear-gradient(135deg, #a19fff, #77aaff)" }}
      >
        {resource.eyebrow}
      </span>

      <div className="relative z-10 mt-auto">
        <div
          className="mb-3 rounded-sm"
          style={{
            width: "2.6rem",
            height: "4px",
            background: "linear-gradient(90deg, #c39fff, #77aaff)",
          }}
        />
        <p className="text-[15px] font-extrabold leading-snug text-white">
          {resource.title}
        </p>
        <p className="mt-3 text-[9px] font-medium uppercase tracking-[0.16em] text-white/40">
          GALVA.AI
        </p>
      </div>
    </div>
  );
}

export default function ThankYouSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-galva-50 via-canvas-50 to-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-20 h-[24rem] w-[24rem] rounded-full bg-galva-300/12 blur-[110px]" />
        <div className="absolute -right-28 top-1/2 h-[20rem] w-[20rem] rounded-full bg-bolt-300/12 blur-[100px]" />
      </div>

      <motion.div
        variants={CONTAINER}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-5xl px-5 pb-20 pt-24 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8"
      >
        {/* ── Confirmation ── */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            variants={ITEM}
            className="mb-3 inline-flex items-center gap-2 rounded-full bg-mint-400/15 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-widest text-mint-700 ring-1 ring-mint-500/30"
          >
            <Check aria-hidden className="h-4 w-4" strokeWidth={3} />
            {thankYouHero.eyebrow}
          </motion.span>

          <motion.h1
            variants={ITEM}
            className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-[2.1rem] lg:leading-[1.15]"
          >
            {thankYouHero.heading}
          </motion.h1>

          <motion.div variants={ITEM} className="mx-auto mt-4 max-w-2xl space-y-2">
            {thankYouHero.lines.map((line) => (
              <p
                key={line}
                className="text-[15px] leading-relaxed text-slate-600 sm:text-base"
              >
                {line}
              </p>
            ))}
          </motion.div>
        </div>

        {/* ── The guide ── */}
        <motion.div
          variants={ITEM}
          className="mt-12 grid items-center gap-8 rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_4px_24px_rgba(126,54,232,0.06)] sm:p-9 lg:grid-cols-[40%_minmax(0,1fr)] lg:gap-12"
        >
          <GuideCover />

          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              {resource.title}
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">
              {resource.description}
            </p>

            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-galva-500">
              {resource.insideLabel}
            </p>
            <ul className="mt-3 space-y-2">
              {resource.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <Check
                    aria-hidden
                    className="mt-[3px] h-4 w-4 shrink-0 text-galva-600"
                    strokeWidth={2.6}
                  />
                  <span className="text-[14px] leading-relaxed text-slate-600">
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              {resource.meta.map((m) => (
                <li
                  key={m}
                  className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500"
                >
                  {m}
                </li>
              ))}
            </ul>

            {/* Primary exit */}
            <motion.button
              type="button"
              onClick={() => openLeadMagnet()}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-grad-deep px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_10px_30px_rgba(87,79,224,0.35)] outline-none focus-visible:ring-2 focus-visible:ring-galva-400 focus-visible:ring-offset-2 sm:w-auto"
            >
              <Download className="h-4 w-4" />
              {resource.ctaLabel}
            </motion.button>
          </div>
        </motion.div>

        {/* ── Secondary exit, deliberately subordinate ── */}
        <motion.div variants={ITEM} className="mt-8 text-center">
          <p className="text-[13.5px] font-medium text-slate-500">
            {secondaryExit.prompt}
          </p>
          <Link
            href={secondaryExit.href}
            className="group mt-2 inline-flex items-center gap-2 text-[15px] font-bold text-galva-600 transition-colors hover:text-galva-700"
          >
            {secondaryExit.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <p className="mt-1 text-[12px] text-slate-400">
            {secondaryExit.note}
          </p>
        </motion.div>

        {/* ── While you wait ── */}
        <motion.div variants={ITEM} className="mt-14">
          <h2 className="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-galva-500">
            {nextReading.heading}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {nextReading.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-galva-200 hover:shadow-[0_12px_32px_rgba(126,54,232,0.10)]"
              >
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-galva-500">
                  <BookOpen className="h-3 w-3" aria-hidden />
                  {item.kind}
                </span>
                <span className="mt-2 text-[13.5px] font-bold leading-snug text-slate-800 transition-colors group-hover:text-galva-700">
                  {item.label}
                </span>
                <ArrowRight className="mt-auto h-3.5 w-3.5 translate-y-2 text-galva-400 opacity-0 transition-all duration-300 group-hover:translate-y-3 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

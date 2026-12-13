"use client";

/**
 * PricingPlansSection — the three plan cards (Personal / Personal Pro /
 * Corporate).
 *
 * Layout:
 *   - Mobile: cards stack in a single centred column.
 *   - md and up: 3-column grid; the highlighted "Personal Pro" card is raised
 *     slightly on lg and carries a gradient ring + "Most Popular" badge.
 *
 * Tiers above Personal show an "Everything in X, plus:" lead-in before their
 * feature list, so the cards read as a ladder rather than three unrelated
 * products.
 *
 * ── On rendering the prices ──
 *
 * The price row is rendered, not hidden. These are the figures GALVA.AI
 * publishes, and a pricing page that makes a visitor book a call to learn the
 * price of a single-seat plan loses the visitor. Corporate is the one tier
 * genuinely scoped in conversation, so it alone renders "Custom".
 *
 * All plan data lives in ../_data/content.ts; this file is presentation only.
 */

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import {
  pricingPlans,
  pricingPlansHeader,
  type PricingPlan,
} from "../_data/content";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const CONTAINER_VARIANTS: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

/* ------------------------------------------------------------------ */
/* Plan card                                                           */
/* ------------------------------------------------------------------ */

function PlanCard({ plan }: { plan: PricingPlan }) {
  const headingId = `plan-${plan.id}-heading`;

  return (
    <motion.div
      variants={ITEM_VARIANTS}
      aria-labelledby={headingId}
      className={[
        "group relative flex h-full flex-col rounded-3xl bg-white p-[clamp(1.125rem,2.4svh,2rem)] text-left transition-all duration-300",
        plan.highlighted
          ? "border-2 border-transparent shadow-[0_24px_60px_rgba(126,54,232,0.18),0_8px_24px_rgba(0,0,0,0.06)] [background:linear-gradient(#fff,#fff)_padding-box,linear-gradient(135deg,#1e55bc,#574fe0,#7e36e8)_border-box] lg:-translate-y-3 lg:hover:-translate-y-4"
          : "border border-slate-200/80 shadow-[0_4px_24px_rgba(126,54,232,0.06),0_1px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 hover:border-galva-200 hover:shadow-[0_20px_48px_rgba(126,54,232,0.14),0_6px_20px_rgba(0,0,0,0.05)]",
      ].join(" ")}
    >
      {/* "Most Popular" badge on the highlighted card */}
      {plan.highlighted && (
        <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-grad-deep px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_8px_20px_rgba(87,79,224,0.4)]">
          <Sparkles className="h-3 w-3" />
          Most Popular
        </span>
      )}

      <h3
        id={headingId}
        className={[
          "text-lg font-bold tracking-tight sm:text-xl",
          plan.highlighted ? "text-galva-600" : "text-slate-900",
        ].join(" ")}
      >
        {plan.name}
      </h3>

      <p className="mt-1.5 min-h-[40px] text-[13px] leading-relaxed text-slate-500">
        {plan.tagline}
      </p>

      {/* Price row */}
      <div className="mt-5">
        {plan.price.custom ? (
          <span className="text-4xl font-extrabold tracking-tight text-slate-900">
            Custom
          </span>
        ) : (
          <span className="flex items-baseline gap-1">
            <span className="text-4xl font-extrabold tracking-tight text-slate-900">
              {plan.price.amount}
            </span>
            <span className="text-sm font-medium text-slate-400">
              {plan.price.period}
            </span>
          </span>
        )}
        <p className="mt-1.5 text-[11.5px] font-medium text-slate-400">
          {plan.price.note}
        </p>
      </div>

      <div className="my-[clamp(0.7rem,1.7svh,1.5rem)] h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      {/* Feature list */}
      {plan.inheritsLabel && (
        <p className="mb-3 text-[12.5px] font-bold text-slate-700">
          {plan.inheritsLabel}
        </p>
      )}
      <ul className="flex flex-col gap-[clamp(0.375rem,1svh,0.625rem)]">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-[13px] leading-relaxed text-slate-600"
          >
            <span
              className={[
                "mt-0.5 flex h-4.5 w-4.5 flex-shrink-0 items-center justify-center rounded-full",
                plan.highlighted
                  ? "bg-grad-deep text-white"
                  : "bg-galva-50 text-galva-500 ring-1 ring-galva-100",
              ].join(" ")}
            >
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA — pinned to the card's bottom edge */}
      <div className="mt-auto pt-[clamp(0.8rem,1.9svh,1.75rem)]">
        <MagneticButton
          href={plan.ctaHref}
          external={plan.ctaExternal}
          variant="ghost"
          fullWidth
          icon={<ArrowRight className="h-4 w-4" />}
          className={
            plan.highlighted
              ? "rounded-full bg-grad-deep py-3 font-bold shadow-[0_10px_28px_rgba(87,79,224,0.35)]"
              : "rounded-full bg-galva-950 py-3 font-bold shadow-[0_8px_20px_rgba(24,5,38,0.22)]"
          }
        >
          {plan.ctaLabel}
        </MagneticButton>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function PricingPlansSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      id="plans"
      ref={sectionRef}
      aria-labelledby="pricing-plans-heading"
      className="relative overflow-hidden bg-white pb-16 pt-[clamp(88px,12svh,128px)] sm:pb-20 lg:pb-24"
    >
      {/* Ambient blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-1/3 h-[22rem] w-[22rem] rounded-full bg-galva-300/10 blur-[100px]" />
        <div className="absolute -right-28 bottom-10 h-[20rem] w-[20rem] rounded-full bg-bolt-300/10 blur-[90px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 rounded-full border border-galva-200/60 bg-galva-100/50 px-4 py-1.5 shadow-sm backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4 text-galva-600" />
            <span className="text-[14px] font-bold tracking-wide text-galva-800">
              {pricingPlansHeader.badge}
            </span>
          </motion.div>

          <motion.h2
            id="pricing-plans-heading"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.55, ease: EASE }}
            className="mt-3 text-balance text-[clamp(1.3rem,2.9svh,1.875rem)] font-extrabold leading-[1.1] tracking-tight text-slate-900"
          >
            {pricingPlansHeader.heading.lead}
            <span className="bg-grad-tri bg-clip-text text-transparent">
              {pricingPlansHeader.heading.accent}
            </span>
          </motion.h2>

          {/* Opaque from the first frame, by deliberate exception: this
              paragraph is the page's Largest Contentful Paint, and Chrome
              times a text element's LCP to the moment a fade *ends*, not when
              it starts. It still rises into place; it just does not fade while
              doing it. See `.gv-rise-solid` in `globals.css`. */}
          <motion.p
            initial={{ y: 10 }}
            animate={inView ? { y: 0 } : {}}
            transition={{ delay: 0.16, duration: 0.5, ease: EASE }}
            className="mx-auto mt-[clamp(0.5rem,1.6svh,1rem)] max-w-lg text-sm leading-relaxed text-slate-500 sm:text-base"
          >
            {pricingPlansHeader.subheading}
          </motion.p>
        </div>

        <motion.div
          variants={CONTAINER_VARIANTS}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mx-auto mt-[clamp(1.25rem,3.6svh,3.5rem)] grid max-w-sm grid-cols-1 gap-6 md:max-w-none md:grid-cols-3 md:gap-5 lg:gap-7"
        >
          {pricingPlans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </motion.div>

        {/* Currency note — the plans are priced in Swiss francs, and a visitor
            reading "50" without a currency will assume their own. */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-8 text-center text-[12.5px] text-slate-400"
        >
          All prices in Swiss francs (CHF), excluding any applicable VAT.
        </motion.p>
      </div>
    </section>
  );
}

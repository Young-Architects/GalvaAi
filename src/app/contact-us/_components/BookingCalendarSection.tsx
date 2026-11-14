"use client";

/**
 * BookingCalendarSection — the /contact-us centrepiece.
 *
 * Centred heading block (eyebrow pill → H1 with gradient accent → sub copy)
 * followed by the booking widget in a white card. The widget itself is
 * `BookingEmbed`, which loads the third-party calendar only on a click — see
 * that component for why.
 *
 * Same soft violet canvas as the solutions heroes so the page feels native to
 * the rest of the site. Copy lives in ../_data/content.ts.
 */

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import BookingEmbed from "@/components/ui/BookingEmbed";
import {
  bookingAlternative,
  bookingHero,
  bookingMeeting,
  bookingReassurance,
} from "../_data/content";

/* ------------------------------------------------------------------ */
/* Entrance choreography                                               */
/* ------------------------------------------------------------------ */

const CONTAINER_VARIANTS: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function BookingCalendarSection() {
  return (
    <section
      aria-labelledby="booking-hero-heading"
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(155deg,#F5F1FF 0%,#FAFAFF 45%,#EEE2FF 100%)",
      }}
    >
      {/* Ambient background glows (static — no scroll cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 15% 20%, rgba(126,54,232,0.09) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 88% 75%, rgba(119,170,255,0.09) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* max-w-5xl: wide enough for the calendar's two-pane layout, and the
          heading blocks cap their own width so only the card actually widens. */}
      <motion.div
        variants={CONTAINER_VARIANTS}
        initial="hidden"
        animate="visible"
        className="relative mx-auto flex max-w-5xl flex-col items-center px-4 pb-16 pt-32 text-center sm:px-6 sm:pb-20 sm:pt-36 lg:px-8"
      >
        <motion.span
          variants={ITEM_VARIANTS}
          className="inline-flex items-center rounded-full border border-galva-200/70 bg-white/70 px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.22em] text-galva-500 shadow-sm backdrop-blur-sm"
        >
          {bookingHero.eyebrow}
        </motion.span>

        <motion.h1
          id="booking-hero-heading"
          variants={ITEM_VARIANTS}
          className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl"
        >
          {bookingHero.heading.lead}{" "}
          <span className="block bg-grad-tri bg-clip-text text-transparent">
            {bookingHero.heading.accent}
          </span>
        </motion.h1>

        <motion.p
          variants={ITEM_VARIANTS}
          className="mx-auto mt-5 max-w-xl text-pretty text-sm font-semibold leading-relaxed text-slate-600 sm:text-base"
        >
          {bookingHero.subheading}
        </motion.p>

        <motion.p
          variants={ITEM_VARIANTS}
          className="mx-auto mt-2.5 max-w-2xl text-pretty text-sm leading-relaxed text-slate-500 sm:text-base"
        >
          {bookingHero.description}
        </motion.p>

        {/* Calendar card */}
        <motion.div variants={ITEM_VARIANTS} className="mt-12 w-full">
          <BookingEmbed meeting={bookingMeeting} />
        </motion.div>

        {/* Reassurance row */}
        <motion.ul
          variants={ITEM_VARIANTS}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5"
        >
          {bookingReassurance.map((item) => (
            <li
              key={item}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-[13px]"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-galva-500" />
              {item}
            </li>
          ))}
        </motion.ul>

        {/* Alternative route for visitors not ready to book */}
        <motion.div variants={ITEM_VARIANTS} className="mt-7">
          <Link
            href={bookingAlternative.href}
            className="group inline-flex items-center gap-2 text-[13px] font-semibold text-galva-600 transition-colors duration-200 hover:text-peri-600"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-galva-100 bg-white/80 text-galva-500 shadow-sm transition-colors duration-200 group-hover:border-galva-200 group-hover:text-peri-600">
              <MessageCircle className="h-3.5 w-3.5" />
            </span>
            {bookingAlternative.label}
            <ArrowRight className="h-3.5 w-3.5 -translate-x-0.5 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

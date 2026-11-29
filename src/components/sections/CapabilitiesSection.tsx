"use client";

/**
 * CapabilitiesSection — "With GALVA.AI, You Can:" (id="capabilities").
 *
 * Lifted verbatim out of `SolutionSection`, where it used to sit between two
 * hairline dividers, when the home page was split and this block moved to
 * `/why-galva`. The carousel, the icon set and the card markup are unchanged;
 * only the wrapper is new, because the block now has to supply its own
 * section background instead of inheriting SolutionSection's.
 *
 * Background note: this sits between the Benefits band (flat #F4F2FE, which is
 * canvas-100) and the product tour (which opens on canvas-50), so it runs
 * canvas-100 -> canvas-50 to join them without a visible step.
 *
 * Copy comes from `solution.json -> featuresSection`, the same key it always
 * read, so no content moved.
 */

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useActiveInView, useIsNarrow } from "@/hooks/useEnvironment";
import solutionData from "@/data/sections/solution.json";

// ─── Icons ────────────────────────────────────────────────────────────────────

const IconSearch = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
    <path d="m8.5 11 2 2 3.5-3.5" />
  </svg>
);
const IconAtom = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <circle cx="12" cy="12" r="1.6" />
    <ellipse cx="12" cy="12" rx="10" ry="4.2" />
    <ellipse
      cx="12"
      cy="12"
      rx="10"
      ry="4.2"
      transform="rotate(60 12 12)"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="10"
      ry="4.2"
      transform="rotate(120 12 12)"
    />
  </svg>
);
const IconShield = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const IconLibrary = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <path d="M3 4v16" />
    <path d="M7 4v16" />
    <rect x="11" y="4" width="5" height="16" rx="1" />
    <path d="m19.5 5 2 14" />
  </svg>
);
const IconGauge = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <path d="M12 14 15.5 9.5" />
    <path d="M3.5 18a9 9 0 1 1 17 0" />
    <circle cx="12" cy="14" r="1.2" />
  </svg>
);
const IconGraduation = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <path d="M22 9 12 4 2 9l10 5 10-5Z" />
    <path d="M6 11.5V17c0 1.1 2.7 2.5 6 2.5s6-1.4 6-2.5v-5.5" />
  </svg>
);
const IconMic = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <rect x="9" y="2" width="6" height="11" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0" />
    <path d="M12 18v4" />
  </svg>
);

// ─── Icon map — React components keyed by iconKey string in JSON ─────────────

const FEATURE_ICON_MAP: Record<string, React.ReactNode> = {
  search: <IconSearch />,
  atom: <IconAtom />,
  gauge: <IconGauge />,
  library: <IconLibrary />,
  graduation: <IconGraduation />,
  shield: <IconShield />,
  mic: <IconMic />,
};

// ─── Data — imported from @/data/sections/solution.json ──────────────────────

const features = solutionData.featuresSection.features.map((f) => ({
  ...f,
  icon: FEATURE_ICON_MAP[f.iconKey] ?? null,
}));

// ─── Capability carousel (auto-scroll on mobile/tablet, grid on desktop) ─────

function FeaturesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const posRef = useRef(0);
  const [isPaused, setIsPaused] = React.useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const onScreen = useActiveInView(viewportRef, "200px");
  const narrow = useIsNarrow();

  /**
   * Auto-scroll, on narrow viewports only — at `lg` and up the same cards are
   * a static grid.
   *
   * The width test used to live *inside* the frame callback, which meant the
   * loop itself ran on every device: sixty wake-ups a second on a desktop to
   * re-check a breakpoint and do nothing. It is a condition for starting the
   * loop now, not a condition inside it, and the same goes for whether the
   * carousel is on screen at all.
   *
   * `scrollWidth` is read once per start rather than once per frame; it only
   * changes when the track does, and reading it in the callback forced a
   * layout on every single frame.
   */
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !narrow || !onScreen) return;

    const SPEED = 0.38; // slow enough to read
    let half = track.scrollWidth / 2;

    const remeasure = () => {
      half = track.scrollWidth / 2;
    };
    const observer = new ResizeObserver(remeasure);
    observer.observe(track);

    const step = () => {
      if (!pausedRef.current && half > 0) {
        posRef.current += SPEED;
        if (posRef.current >= half) posRef.current -= half;
        track.style.transform = `translateX(-${posRef.current}px)`;
      }
      animRef.current = requestAnimationFrame(step);
    };

    animRef.current = requestAnimationFrame(step);
    return () => {
      observer.disconnect();
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [narrow, onScreen]);

  const pause = () => {
    pausedRef.current = true;
    setIsPaused(true);
  };
  const resume = () => {
    pausedRef.current = false;
    setIsPaused(false);
  };

  // Duplicated cards for a seamless loop
  const allCards = [...features, ...features];

  return (
    <>
      {/* ── Mobile / Tablet: auto-scroll carousel ── */}
      <div className="lg:hidden">
        {/* Pause hint pill — tells users they can hold to read */}
        <div className="flex justify-center mb-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-all duration-300 ${
              isPaused
                ? "bg-galva-100 text-galva-700 border border-galva-200"
                : "bg-slate-100 text-slate-400 border border-slate-200"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                isPaused ? "bg-galva-500" : "bg-slate-300"
              }`}
            />
            {isPaused
              ? "Paused — release to continue"
              : "Hold any card to pause & read"}
          </span>
        </div>

        <div
          ref={viewportRef}
          className="relative overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
          }}
        >
          <div
            ref={trackRef}
            className="flex gap-3 py-1"
            style={{ width: "max-content", willChange: "transform" }}
          >
            {allCards.map((feat, i) => (
              <div
                key={i}
                onPointerDown={pause}
                onPointerUp={resume}
                onPointerLeave={resume}
                onTouchStart={pause}
                onTouchEnd={resume}
                className={`group relative cursor-pointer rounded-2xl p-4 flex-shrink-0 flex flex-col transition-all duration-200 select-none ${feat.border}`}
                style={{
                  width: "168px",
                  background: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(0,0,0,0.05)",
                  backdropFilter: "blur(12px)",
                  boxShadow: isPaused
                    ? "0 4px 20px rgba(126,54,232,0.12)"
                    : "0 2px 12px rgba(0,0,0,0.04)",
                  transform: isPaused ? "scale(1.02)" : "scale(1)",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
              >
                <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-galva-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Icon */}
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 flex-shrink-0 bg-gradient-to-br ${feat.color}`}
                  style={{ border: "1px solid rgba(0,0,0,0.04)" }}
                >
                  <span className={feat.iconColor}>{feat.icon}</span>
                </div>
                {/* Dot */}
                <div
                  className={`w-1.5 h-1.5 rounded-full ${feat.dot} mb-2 opacity-60 flex-shrink-0`}
                />
                {/* Title */}
                <h4 className="text-slate-900 font-bold text-[12.5px] leading-snug mb-1.5 flex-shrink-0">
                  {feat.title}
                </h4>
                {/* Description */}
                <p className="text-slate-500 text-[11px] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Desktop: 7-col grid ── */}
      <div className="hidden lg:grid grid-cols-4 xl:grid-cols-7 gap-3 sm:gap-4">
        {features.map((feat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              delay: i * 0.07,
              duration: 0.5,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className={`group relative cursor-default rounded-2xl p-4 flex flex-col transition-all duration-300 ${feat.border}`}
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(0,0,0,0.05)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            }}
          >
            <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-galva-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 flex-shrink-0 transition-transform duration-300 group-hover:scale-110 bg-gradient-to-br ${feat.color}`}
              style={{ border: "1px solid rgba(0,0,0,0.04)" }}
            >
              <span className={feat.iconColor}>{feat.icon}</span>
            </div>
            <div
              className={`w-1.5 h-1.5 rounded-full ${feat.dot} mb-2 opacity-60 flex-shrink-0`}
            />
            <h4 className="text-slate-900 font-bold text-[12.5px] leading-snug mb-1.5 flex-shrink-0">
              {feat.title}
            </h4>
            <p className="text-slate-500 text-[11px] leading-relaxed">
              {feat.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" } as const,
  transition: {
    duration: 0.6,
    delay,
    ease: [0.25, 0.46, 0.45, 0.94] as const,
  },
});

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="relative w-full overflow-hidden bg-gradient-to-b from-canvas-100 to-canvas-50"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div {...fadeUp(0)} className="mb-12 text-center">
          <h2
            id="capabilities-title"
            className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl"
          >
            {solutionData.featuresSection.headingParts.pre}
            <span
              style={{
                background: "linear-gradient(135deg,#7e36e8,#1e55bc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {solutionData.featuresSection.headingParts.brand}
            </span>
            {solutionData.featuresSection.headingParts.post}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[15px] text-slate-500">
            {solutionData.featuresSection.subheading}
          </p>
        </motion.div>

        {/* Carousel on mobile/tablet, grid on desktop */}
        <FeaturesSection />
      </div>
    </section>
  );
}

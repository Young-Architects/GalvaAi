"use client";

/**
 * MultiModelSection — "Stop picking a model. Describe the job." (id="multi-model")
 *
 * The flagship band of `/platform`, and the only one with a continuously
 * running animation.
 *
 * ── What the visual has to prove ──
 *
 * "Multi-model with auto-detection" is an abstraction, and a bullet list about
 * it reads as a spec sheet. What makes it land is watching one concrete
 * plating question arrive, a router read it, and a *specific* capability light
 * up for a stated reason. So the visual cycles five real questions a plater
 * would type, and for each one it names both the archetype it routed to and
 * why. The claim is the demo.
 *
 * ── Why the loop is gated three ways ──
 *
 * This band sits a long way down a long page, and an interval that keeps
 * firing while nobody is looking costs a re-render every few seconds for the
 * rest of the session.
 *
 *   1. `useActiveInView` — the timer only runs while the band is near the
 *      viewport AND the tab is visible. `.gv-defer` stops the band *rendering*
 *      off screen but does not stop a JS timer, so this is not redundant.
 *   2. `prefersReducedMotion` — no auto-advance at all. The visual becomes a
 *      static diagram with working manual controls, which is the whole
 *      content, not a degraded version of it.
 *   3. Pointer hover / keyboard focus — pauses, so the thing you are reading
 *      does not change under you mid-sentence.
 *
 * The chips are real buttons rather than decoration: the same information is
 * reachable by keyboard and by anyone who would rather drive it themselves.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CornerDownLeft, Sparkles } from "lucide-react";
import { useActiveInView, usePrefersReducedMotion } from "@/hooks/useEnvironment";
import { platformPage } from "../_data/content";
import { Band, BandHeader, PointGrid, fadeUp } from "./shared";

const { multiModel } = platformPage;
const ROUTES = multiModel.routes;

/** How long each route is shown, in milliseconds. */
const DWELL = 4200;

/**
 * Accent classes per route, written out in full.
 *
 * Tailwind resolves class names at build time by scanning source text, so a
 * constructed string like `bg-${accent}-500` produces no CSS at all. Every
 * variant has to appear literally somewhere, which is what this map is.
 */
const ACCENT = {
  galva: {
    fill: "from-galva-500/14 to-galva-600/4",
    text: "text-galva-700",
    dot: "bg-galva-500",
    ring: "ring-galva-400/55",
    bar: "bg-galva-500",
    glow: "shadow-[0_10px_34px_-12px_rgba(126,54,232,0.5)]",
  },
  peri: {
    fill: "from-peri-500/14 to-peri-600/4",
    text: "text-peri-700",
    dot: "bg-peri-500",
    ring: "ring-peri-400/55",
    bar: "bg-peri-500",
    glow: "shadow-[0_10px_34px_-12px_rgba(87,79,224,0.5)]",
  },
  bolt: {
    fill: "from-bolt-500/14 to-bolt-600/4",
    text: "text-bolt-700",
    dot: "bg-bolt-500",
    ring: "ring-bolt-400/55",
    bar: "bg-bolt-500",
    glow: "shadow-[0_10px_34px_-12px_rgba(46,111,230,0.5)]",
  },
  mint: {
    fill: "from-mint-500/14 to-mint-600/4",
    text: "text-mint-700",
    dot: "bg-mint-500",
    ring: "ring-mint-500/55",
    bar: "bg-mint-500",
    glow: "shadow-[0_10px_34px_-12px_rgba(0,163,125,0.45)]",
  },
} as const;

type AccentKey = keyof typeof ACCENT;

export default function MultiModelSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const onScreen = useActiveInView(stageRef, "200px");
  const reducedMotion = usePrefersReducedMotion();

  const running = onScreen && !paused && !reducedMotion;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % ROUTES.length),
      DWELL,
    );
    return () => window.clearInterval(id);
  }, [running]);

  const route = ROUTES[active];
  const accent = ACCENT[route.accent as AccentKey] ?? ACCENT.galva;

  return (
    <Band
      id="multi-model"
      divider={false}
      className="bg-gradient-to-b from-white via-canvas-50 to-canvas-100"
      decor={
        <>
          <div className="absolute -left-28 top-1/4 h-[26rem] w-[26rem] rounded-full bg-galva-300/10 blur-[100px]" />
          <div className="absolute -right-24 bottom-1/4 h-[22rem] w-[22rem] rounded-full bg-bolt-300/10 blur-[90px]" />
        </>
      }
    >
      <BandHeader
        id="multi-model"
        eyebrow={multiModel.eyebrow}
        status={multiModel.status}
        heading={multiModel.heading}
        lede={multiModel.lede}
        body={multiModel.body}
      />

      {/* ── The router stage ───────────────────────────────────────────── */}
      <motion.div
        {...fadeUp(0.08)}
        ref={stageRef}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className="relative mt-12 overflow-hidden rounded-3xl border border-slate-900/[0.07] bg-white/75 p-4 shadow-[0_18px_60px_-28px_rgba(29,16,56,0.35)] backdrop-blur-md sm:p-6 lg:p-8"
      >
        {/* Grid paper, to read as a diagram rather than a card. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(126,54,232,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(126,54,232,0.055) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 50%, #000 20%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 50%, #000 20%, transparent 85%)",
          }}
        />

        <div className="relative grid items-center gap-5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-6">
          {/* ── 1. The question ──────────────────────────────────────── */}
          <div className="min-w-0">
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              What someone on the floor types
            </p>

            <div className="relative min-h-[138px] rounded-2xl border border-slate-900/[0.07] bg-white p-4 shadow-sm sm:min-h-[132px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: "easeOut" }}
                  className="text-pretty text-[15px] font-medium leading-relaxed text-slate-800 sm:text-base"
                >
                  {route.prompt}
                </motion.p>
              </AnimatePresence>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-400">
                  <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  No model chosen
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br px-2.5 py-1 text-[11px] font-bold ${accent.fill} ${accent.text}`}
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {multiModel.visualLabel}
                </span>
              </div>

              {/*
                Dwell progress. Rendered only while the timer is actually
                running, so a paused or reduced-motion stage does not show a
                bar that is going nowhere. `key` restarts the CSS transition
                on every route change.
              */}
              {running ? (
                <motion.span
                  key={`bar-${active}`}
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: DWELL / 1000, ease: "linear" }}
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-left rounded-b-2xl ${accent.bar} opacity-60`}
                />
              ) : null}
            </div>
          </div>

          {/* ── 2. The router core ───────────────────────────────────── */}
          <div className="flex items-center justify-center py-1 lg:px-2">
            <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
              {/*
                Two expanding rings. `.gv-ripple` is the shared CSS loop, so
                AmbientGate stops it when the band is off screen along with
                every other ambient animation on the site.
              */}
              <span
                aria-hidden="true"
                className="gv-ripple absolute inset-0 rounded-full border border-galva-400/35"
              />
              <span
                aria-hidden="true"
                className="gv-ripple absolute inset-0 rounded-full border border-bolt-400/30"
                style={{ "--gv-delay": "1.3s" } as CSSProperties}
              />
              <span
                aria-hidden="true"
                className="absolute inset-[18%] rounded-full bg-grad-deep opacity-[0.14] blur-xl"
              />

              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-grad-deep text-white shadow-lg shadow-galva-600/25 sm:h-[4.25rem] sm:w-[4.25rem]">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </div>

            </div>
          </div>

          {/* ── 3. Where it went ─────────────────────────────────────── */}
          <div className="min-w-0">
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Where GALVA.AI sent it
            </p>

            <ul className="flex flex-col gap-1.5">
              {ROUTES.map((r, i) => {
                const a = ACCENT[r.accent as AccentKey] ?? ACCENT.galva;
                const isActive = i === active;

                return (
                  <li key={r.model}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-pressed={isActive}
                      className={`group flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all duration-300 ${
                        isActive
                          ? `border-transparent bg-white ring-1 ${a.ring} ${a.glow}`
                          : "border-transparent bg-white/45 hover:bg-white/80"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 rounded-full transition-opacity duration-300 ${a.dot} ${
                          isActive ? "opacity-100" : "opacity-30"
                        }`}
                      />
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-[13.5px] font-bold leading-snug transition-colors duration-300 ${
                            isActive ? a.text : "text-slate-500"
                          }`}
                        >
                          {r.model}
                        </span>
                        {/*
                          The reason line is only rendered for the active
                          route. Showing all five at once turns the column
                          into a wall of small grey text and loses the point,
                          which is that one of them was chosen.
                        */}
                        <AnimatePresence initial={false}>
                          {isActive ? (
                            <motion.span
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.28, ease: "easeOut" }}
                              className="block overflow-hidden text-[12px] leading-relaxed text-slate-500"
                            >
                              <span className="block pt-1">{r.why}</span>
                            </motion.span>
                          ) : null}
                        </AnimatePresence>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <p className="relative mt-5 text-center text-[12px] leading-relaxed text-slate-400">
          Capability archetypes, not a fixed list of model names — when a better
          model joins the fleet, it joins the routing and nothing on your floor
          changes.
        </p>
      </motion.div>

      <PointGrid points={multiModel.points} columns={4} />
    </Band>
  );
}

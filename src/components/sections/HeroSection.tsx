"use client";

/**
 * HeroSection — the first, above-the-fold section (id="hero").
 *
 * Pieces:
 *  - An interactive `<canvas>` dot grid that repels/brightens around the cursor.
 *  - A cursor-following blurred glow driven by Framer Motion springs.
 *  - `Counter` — counts a stat up from 0 once it scrolls into view.
 *  - The docked `AssistantDock` in the right column.
 *  - Floating badges, CTAs, feature cards and a metals strip.
 *
 * All copy comes from `src/data/sections/hero.json`; string `iconKey`s map to
 * Lucide icons via the `FEATURE_CARD_ICONS` registry below.
 *
 * ── Why the entrance animations are CSS and not Framer Motion ──
 *
 * This is the only section that is on screen before React has hydrated, and
 * that makes it the only section where a mount animation is a performance
 * decision rather than a styling one. A Framer Motion `initial={{ opacity: 0 }}`
 * cannot start until the component is alive, so the whole first screen stayed
 * invisible until hydration finished — Largest Contentful Paint landed at 4.4s
 * on a throttled phone against a 1.4s First Contentful Paint, 3.9s of it spent
 * waiting on JavaScript.
 *
 * The same reveal is declared in `globals.css` (`.gv-rise` and friends, same
 * easing, same distances, same stagger) so the browser starts it at first
 * paint. Below the fold, where nothing is waiting on the paint, scroll-linked
 * Framer Motion reveals are still the right tool and are used throughout.
 *
 * ── Why the canvas waits ──
 *
 * The dot grid is a pointer interaction. On a touch device there is no pointer,
 * so an animation loop would repaint an unchanging field sixty times a second
 * forever; there, one static frame is drawn and the loop never starts. Even
 * with a mouse it is decorative, so it yields until the browser is idle and
 * stops whenever the hero scrolls away or the tab is hidden.
 */

import { motion, useMotionValue, useSpring, useInView } from "framer-motion";
import {
  ArrowUpRight,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  SearchCheck,
  Atom,
  Library,
  GraduationCap,
  Gauge,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  useActiveInView,
  useAfterIdle,
  usePointerIsFine,
  usePrefersReducedMotion,
} from "@/hooks/useEnvironment";
import heroData from "@/data/sections/hero.json";
import MagneticButton, {
  CTA_TEXT_SM,
  CTA_NOWRAP,
} from "@/components/ui/MagneticButton";
import AssistantDock from "@/components/ui/AssistantDock";
import { WATCH_VIDEO_IS_EXTERNAL, WATCH_VIDEO_URL } from "@/lib/site";

/* ─────────────────────── helpers ─────────────────────── */

type CounterProps = {
  to: number;
  suffix?: string;
  duration?: number;
};

function Counter({ to, suffix = "", duration = 1.5 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = to / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= to) {
        setCount(to);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/* ─────────────────────── icon maps ─────────────────────── */

const FEATURE_CARD_ICONS: Record<string, React.ElementType> = {
  "search-check": SearchCheck,
  "atom": Atom,
  "library": Library,
  "graduation-cap": GraduationCap,
  "gauge": Gauge,
};

/* ─────────────────────── main component ─────────────────────── */

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rawMouse = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 });

  /* Set by the canvas effect, called by the pointer effect. The dot field
     stops drawing once everything has come to rest; this is how a new mouse
     movement starts it again. */
  const wakeCanvas = useRef<(() => void) | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 22, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 22, mass: 0.5 });

  const pointerIsFine = usePointerIsFine();
  const reducedMotion = usePrefersReducedMotion();
  const idle = useAfterIdle();
  const heroActive = useActiveInView(containerRef, "120px");

  /* Both pointer effects — the glow and the dot grid — are driven by this one
     flag, so they can never disagree about whether a pointer exists. */
  const pointerEffects = pointerIsFine && !reducedMotion;

  /* Mouse tracking. `getBoundingClientRect` inside a mousemove handler forces a
     layout on every event, so the hero's offset is cached and only re-read when
     the page actually resizes or scrolls. */
  useEffect(() => {
    if (!pointerEffects || !idle) return;

    let originX = 0;
    let originY = 0;

    const readOrigin = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      originX = rect.left;
      originY = rect.top;
    };
    readOrigin();

    const move = (e: MouseEvent) => {
      const x = e.clientX - originX;
      const y = e.clientY - originY;
      mouseX.set(x);
      mouseY.set(y);
      rawMouse.current = { x, y };
      wakeCanvas.current?.();
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("scroll", readOrigin, { passive: true });
    window.addEventListener("resize", readOrigin);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("scroll", readOrigin);
      window.removeEventListener("resize", readOrigin);
    };
  }, [mouseX, mouseY, pointerEffects, idle]);

  /* Canvas dot grid ── full-section coverage, repels and brightens near the
     cursor. The tint near the pointer is the brand violet, so the field reads
     as an electrolyte lighting up rather than as a generic particle toy.

     Three conditions decide how hard this works, and all three are checked
     rather than assumed:

       * `idle`        ─ nothing starts until hydration is out of the way.
       * `animate`     ─ a pointer exists and motion is wanted, so the field can
                         respond. Without it the grid is drawn exactly once: the
                         same picture, at zero ongoing cost.
       * `heroActive`  ─ the hero is on screen and the tab is in front. A loop
                         that keeps running after the visitor has scrolled to the
                         footer is pure heat. */
  useEffect(() => {
    if (!idle) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const animate = pointerEffects;
    if (animate && !heroActive) return;

    let rafId = 0;
    let settled = false;
    let stillFrames = 0;
    let particles: Array<{
      baseX: number;
      baseY: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      opacity: number;
    }> = [];
    const GAP = 28;

    const init = () => {
      particles = [];
      const rect = canvas.parentElement?.getBoundingClientRect() || {
        width: window.innerWidth,
        height: window.innerHeight,
      };
      canvas.width = Math.ceil(rect.width);
      canvas.height = Math.ceil(rect.height);

      for (let x = GAP / 2; x < canvas.width; x += GAP) {
        for (let y = GAP / 2; y < canvas.height; y += GAP) {
          particles.push({
            baseX: x,
            baseY: y,
            x,
            y,
            vx: 0,
            vy: 0,
            opacity: 0.14 + Math.random() * 0.04,
          });
        }
      }
    };

    init();

    const draw = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const mouse = rawMouse.current;
      let motion = 0;
      const ATTRACT = 140; // glow attract radius
      const REPEL = 60; // push radius

      for (const p of particles) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (animate) {
          /* repel */
          if (dist < REPEL && mouse.x > 0) {
            const force = ((REPEL - dist) / REPEL) * 5;
            p.vx -= (dx / dist) * force;
            p.vy -= (dy / dist) * force;
          }

          /* spring back */
          p.vx += (p.baseX - p.x) * 0.07;
          p.vy += (p.baseY - p.y) * 0.07;
          p.vx *= 0.8;
          p.vy *= 0.8;
          p.x += p.vx;
          p.y += p.vy;

          motion = Math.max(motion, Math.abs(p.vx), Math.abs(p.vy));
        }

        /* brightness by proximity */
        const proximity = Math.max(0, 1 - dist / ATTRACT);
        const alpha = p.opacity + proximity * 0.5;
        const radius = 1.2 + proximity * 1.2;

        /* brand violet tint near the cursor, cool ink elsewhere */
        if (proximity > 0.1) {
          const r = Math.round(126 + (1 - proximity) * 40);
          const g = Math.round(54 + (1 - proximity) * 50);
          const b = Math.round(232);
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        } else {
          ctx.fillStyle = `rgba(29, 16, 56, ${p.opacity})`;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!animate) return;

      /* Come to a stop.
       *
       * With the cursor away from the field every particle is sitting on its
       * base position and each frame paints the identical picture. Half a
       * second of that is enough to be sure the springs have finished, after
       * which the loop ends and the last frame simply stays on the canvas —
       * the same pixels, at no cost, until the pointer moves again and
       * `wakeCanvas` starts it back up.
       *
       * Measured on the hero with an untouched mouse: 35% of a throttled
       * CPU before, nothing after. */
      stillFrames = motion < 0.02 ? stillFrames + 1 : 0;
      if (stillFrames > 30) {
        settled = true;
        rafId = 0;
        return;
      }

      rafId = requestAnimationFrame(draw);
    };

    const wake = () => {
      if (!animate || !settled) return;
      settled = false;
      stillFrames = 0;
      rafId = requestAnimationFrame(draw);
    };
    wakeCanvas.current = wake;

    draw();

    /* A resize re-lays the grid out. Nothing redraws it on its own if the
       loop is not currently running — either because there is no pointer and
       only one frame was ever drawn, or because the field had settled. */
    const onResize = () => {
      init();
      if (!animate) draw();
      else if (settled) wake();
    };

    window.addEventListener("resize", onResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      if (wakeCanvas.current === wake) wakeCanvas.current = null;
    };
  }, [idle, pointerEffects, heroActive]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-canvas-50 via-canvas-100 to-canvas-300"
      /*
        The hero's vertical rhythm is driven by viewport HEIGHT as well as
        width, so the CTA pair stays above the fold on a laptop.

        Measured before: the CTA row's bottom edge sat at a fixed 862px, so it
        was cut off on every common laptop — by 270px at 1280x620, 202px at
        1366x660 and 122px at 1600x740 — and only cleared on a 900px-tall
        viewport. A visitor landing on the page saw the headline and the copy
        but no buttons until they scrolled.

        Each `vh` term below is capped by the original fixed value, so a tall
        display (1040px+) renders what it always did and only short viewports
        tighten. See the matching clamps on the headline, the description and
        the CTA row.
      */
      style={{
        paddingTop: "clamp(84px, min(14vw, 13svh), 152px)",
        paddingBottom: "clamp(60px, 8vw, 120px)",
      }}
    >
      {/* ── Canvas dot grid ── */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* ── Mouse glow ──

           Only rendered where there is a cursor for it to follow. On a touch
           device it never moved, so it sat parked in the top-left corner — a
           500px layer with a 100px blur, composited on every frame, for a
           smudge nobody could have recognised as a cursor glow. */}
      {pointerEffects && (
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          className="pointer-events-none absolute z-0 h-[500px] w-[500px] rounded-full bg-galva-500/[0.05] blur-[100px]"
        />
      )}

      {/* ── Static ambient glows — the product's own blurred-blob backdrop,
           restated at marketing-site scale. ── */}
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-galva-300/[0.18] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-[10%] h-[300px] w-[300px] rounded-full bg-peri-300/[0.14] blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-[10%] h-[260px] w-[260px] rounded-full bg-bolt-300/[0.16] blur-[100px]" />

      {/* ── Subtle horizontal lines ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[15, 40, 65, 87].map((t) => (
          <div
            key={t}
            className="absolute left-0 right-0 h-px bg-black/[0.02]"
            style={{ top: `${t}%` }}
          />
        ))}
      </div>

      {/* ── Fine grain overlay ── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.012] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "180px",
        }}
      />

      {/* ── Main content grid ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-8 xl:gap-16">
          {/* ════ LEFT COLUMN ════ */}
          <div className="flex w-full flex-col items-center text-center lg:items-start lg:text-left lg:flex-1">
            {/* Badge */}
            <div
              className="gv-rise mb-[clamp(0.5rem,1.9svh,1.5rem)] inline-flex items-center gap-2 rounded-full border border-galva-500/15 bg-galva-500/[0.05] px-4 py-1.5 backdrop-blur-md"
              style={{ "--gv-delay": "0.03s" } as React.CSSProperties}
            >
              <Sparkles className="h-4 w-4 text-galva-600" />
              <span className="text-[13.5px] font-semibold tracking-wide text-galva-700">
                {heroData.badge.text}
              </span>
              <span className="ml-1 rounded-full bg-galva-600/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-galva-700">
                {heroData.badge.tag}
              </span>
            </div>

            {/* Headline */}
            <h1
              className="gv-rise max-w-2xl text-[clamp(1.95rem,min(6vw,7.2svh),4.5rem)] font-black leading-[1.06] tracking-tight text-slate-900"
              style={{ "--gv-delay": "0.07s" } as React.CSSProperties}
            >
              {heroData.headlineParts.pre}{" "}
              <span className="relative inline-block bg-grad-tri bg-clip-text text-transparent">
                {heroData.headlineParts.accent}
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 200 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path
                    d="M0 3 Q50 0 100 3 Q150 6 200 3"
                    stroke="url(#heroUnderline)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="heroUnderline"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#7e36e8" />
                      <stop offset="100%" stopColor="#1e55bc" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>{" "}
              <br className="hidden sm:block" />
              <span className="text-slate-700"> {heroData.headlineParts.post}</span>
            </h1>

            {/* Description */}
            <div
              /*
                NO viewport-HEIGHT units on this block, deliberately.

                This is the LCP element, and its metrics must not depend on
                `vh`. Chrome's mobile emulation settles the viewport height
                during load; when a `vh` term feeds this element's own
                font-size or line-height, the box resizes, Chrome re-files it
                as a fresh LCP candidate and records the later paint. Measured
                cost of doing exactly that: LCP 2.86s -> 3.96s and performance
                94 -> 82, with the same element reported both times.

                The height this block gives back is therefore taken
                statically, from leading 1.85 -> 1.6 and tighter margins.
                `2vw` in the font-size is fine — width does not change.
              */
              className="gv-rise-solid mt-5 max-w-xl text-[clamp(0.875rem,2vw,1.0625rem)] leading-[1.6] text-slate-600 font-medium text-left"
              style={{ "--gv-delay": "0.12s" } as React.CSSProperties}
            >
              <span className="mb-4">{heroData.description}</span>

              <div className="font-bold text-[clamp(0.875rem,2vw,1.0625rem)] my-2.5 bg-grad-tri bg-clip-text text-transparent">
                {heroData.highlightText}
              </div>

              <span>{heroData.subDescription}</span>
            </div>

            {/*
              CTAs

              `max-w-2xl` ties this row to the headline's measure. Without it
              the pair rendered 677px wide — wider than the h1 (672px) and
              101px wider than the paragraph (`max-w-xl`, 576px) — so the
              button group was the widest element in the column and overhung
              every line of copy above it.

              Direction is switched explicitly per breakpoint rather than left
              to `flex-wrap`, because a wrapped row leaves the two buttons at
              their content widths: a 234px button on one line and a stray
              400px pill on the next. Switching to a column instead makes both
              full-width, which reads as intentional.

              The breakpoints are the measured widths of THIS column, which is
              not a simple function of the viewport — the hero becomes two
              columns at `lg`, so the left column is 720px at a 768px viewport
              but only 548px at 1024px:

                  <768    col 288-592   stacked  (the pair needs 630px)
                 768-1023 col 720-786   side by side
                1024-1179 col 548-624   stacked
                  1180+   col 704-752   side by side

              The 1024-1179 band is written as `lg:max-[1179px]:` rather than
              `lg:` plus `min-[1180px]:` because Tailwind sorts an arbitrary
              `min-[…]` variant BEFORE `lg`, so `lg:flex-col` would win at
              every width above 1024 and the row would never come back.

              Re-measure these if the hero grid or either label changes.
            */}
            <div
              className="gv-rise mt-[clamp(0.8rem,2.5svh,2rem)] flex w-full max-w-2xl flex-col items-stretch gap-[clamp(0.625rem,1.6svh,0.875rem)] md:flex-row md:items-center md:justify-center lg:justify-start lg:max-[1179px]:flex-col lg:max-[1179px]:items-stretch"
              style={{ "--gv-delay": "0.2s" } as React.CSSProperties}
            >
              <MagneticButton
                href={heroData.ctas.primary.href}
                variant="primary"
                /*
                  `w-full` in the stacked ranges, matching the row's
                  breakpoints above. MagneticButton's flex item is its
                  motion wrapper, not the <Link>; `items-stretch` therefore
                  stretches the wrapper while the inline-flex <Link> inside
                  stays at its content width, which left a 243px pill above
                  a full-width one. Widening the <Link> makes the stacked
                  pair equal.
                */
                className="w-full px-7 py-[clamp(0.7rem,1.6svh,0.875rem)] rounded-xl shadow-[0_10px_30px_rgba(87,79,224,0.25)] md:w-auto lg:max-[1179px]:w-full"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                {heroData.ctas.primary.label}
              </MagneticButton>

              {/*
                "Watch how it works", per the 11-12-2026 feedback. It replaced
                the guide download here; the guide keeps its own band further
                down the page, which is where a gated lead magnet belongs.

                The destination comes from WATCH_VIDEO_URL rather than from
                hero.json, so this and the closing panel on /why-galva cannot
                drift apart. `target` is applied only once that value is an
                absolute URL — opening an in-page anchor in a new tab would be
                a bug.
              */}
              <a
                href={WATCH_VIDEO_URL}
                {...(WATCH_VIDEO_IS_EXTERNAL
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-black/[0.06] bg-white/60 px-6 py-[clamp(0.7rem,1.6svh,0.875rem)] text-center font-semibold leading-tight text-slate-700 backdrop-blur-sm shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition-all duration-300 hover:border-galva-500/30 hover:bg-white hover:text-slate-900 ${CTA_TEXT_SM} ${CTA_NOWRAP}`}
              >
                <PlayCircle className="h-4 w-4 shrink-0 text-galva-600" strokeWidth={2.2} />
                {heroData.ctas.secondary.label}
              </a>
            </div>

            {/* Stats row */}
            <div
              className="gv-rise mt-10 flex items-center gap-6 divide-x divide-black/[0.06]"
              style={{ "--gv-delay": "0.26s" } as React.CSSProperties}
            >
              {heroData.stats.map(({ value, suffix, label }, i) => (
                <div key={label} className={`${i > 0 ? "pl-6" : ""} flex flex-col`}>
                  <span className="text-2xl font-bold text-slate-900 tabular-nums">
                    <Counter to={value} suffix={suffix} duration={1.4} />
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-slate-500">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ════ RIGHT COLUMN — the docked assistant ════ */}
          <div
            className="gv-drift relative flex w-full shrink-0 justify-center lg:w-[380px] lg:justify-end xl:w-[400px]"
            style={{ "--gv-delay": "0.17s" } as React.CSSProperties}
          >
            {/* Glow halo behind the dock */}
            <div
              className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 80% 70% at 50% 50%,rgba(126,58,237,0.14) 0%,transparent 72%)",
                filter: "blur(24px)",
              }}
            />

            <div className="relative w-full max-w-[420px]">
              <AssistantDock />
            </div>
          </div>
        </div>

        {/* ════ FEATURE CARDS ROW ════ */}
        <div
          className="gv-rise-far mt-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
          style={{ "--gv-delay": "0.33s" } as React.CSSProperties}
        >
          {heroData.featureCards.map((card, i) => {
            const Icon = FEATURE_CARD_ICONS[card.iconKey] ?? ShieldCheck;
            return (
              <div
                key={card.title}
                style={
                  { "--gv-delay": `${0.36 + i * 0.05}s` } as React.CSSProperties
                }
                className={`gv-rise-sm group relative overflow-hidden rounded-2xl border border-black/[0.04] bg-white/60 p-5 backdrop-blur-xl transition-[background-color,border-color,box-shadow,translate] duration-300 ease-out ${card.borderHover} hover:bg-white hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(0,0,0,0.04)]`}
              >
                {/* hover top glow */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-galva-500/40 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

                <div
                  className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${card.gradientColor} border border-black/[0.02]`}
                >
                  <Icon className={`h-4.5 w-4.5 ${card.iconColor}`} />
                </div>

                <h3 className="text-[14px] font-bold leading-snug text-slate-900">
                  {card.title}
                </h3>

                {/* Corner accent */}
                <div className="absolute right-3 top-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4 text-galva-600" />
                </div>
              </div>
            );
          })}
        </div>

        {/* ════ METALS STRIP ════
             The social-proof slot, filled with something true. Rather than a
             customer count the business cannot yet evidence, it names the
             coatings the assistant covers — which is the reassurance a plating
             shop is actually looking for at this point on the page. */}
        <div
          className="gv-fade mt-12 flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-center sm:gap-8"
          style={{ "--gv-delay": "0.54s" } as React.CSSProperties}
        >
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {heroData.socialProof.avatarInitials.map((initials, i) => (
                <div
                  key={initials}
                  className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-canvas-100 bg-gradient-to-br from-galva-500/20 to-bolt-500/20 text-[9px] font-bold text-galva-700"
                  style={{ zIndex: 4 - i }}
                >
                  {initials}
                </div>
              ))}
            </div>
            <span className="text-[12px] font-medium text-slate-500">
              <span className="font-bold text-slate-700">
                {heroData.socialProof.businessCount}
              </span>{" "}
              {heroData.socialProof.businessText}
            </span>
          </div>

          <div className="hidden h-4 w-px bg-black/[0.08] sm:block" />

          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-mint-600" />
            <span className="text-[12px] font-medium text-slate-500">
              Answers grounded in a{" "}
              <span className="font-semibold text-slate-700">
                verified plating library
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

/**
 * ScrollBeamDivider — the shared "laser line" that marks the seam between
 * sections. Most sections render it flush at their top edge (with `pt-0`) so it
 * sits exactly on the boundary with the previous section.
 *
 * ── Why there is a resting line as well as an animated one ──
 *
 * Consecutive sections do not share an edge colour: nearly every one runs
 * `canvas-50 -> canvas-200` and then the next restarts at `canvas-50`, so the
 * boundary is a real step in the background — about 14 RGB values at the
 * problem/solution seam, which paints as a hard hairline across the full
 * viewport width.
 *
 * The animated beam covers that step, but only once it has fired. It is a
 * `whileInView` animation, so before it triggers the element sits at
 * `opacity: 0` and the bare step is what the visitor sees. Two situations
 * reliably showed it:
 *
 *   - The seam resting near the bottom edge of the viewport. The trigger used
 *     `margin: "-100px"`, which shrinks the detection box, so a divider in the
 *     bottom 100px counted as off-screen and stayed invisible.
 *   - Any moment before hydration, since the animation needs JavaScript.
 *
 * So the divider now paints a faint gradient hairline unconditionally, in CSS,
 * with no animation and no dependency on hydration. That is the state the seam
 * falls back to, and it reads as a deliberate divider rather than as a seam
 * that failed to render. The beam and its focal dot still animate on top as
 * the flourish they were always meant to be.
 *
 * The trigger margin is positive now (`100px`), so the beam fires just *before*
 * the seam reaches the viewport rather than 100px after it. `viewport.once` is
 * still false, so it re-animates on every re-entry.
 */

import { motion } from "framer-motion";

export default function ScrollBeamDivider() {
  return (
    <div className="relative flex w-full justify-center py-0">
      <div className="relative flex w-full max-w-4xl items-center justify-center overflow-hidden">
        {/*
          Resting hairline. Always painted, never animated — this is what makes
          the seam look intentional before the beam fires. Same gradient and
          same width as the beam, at a fraction of the strength, so the beam
          reads as the resting line brightening rather than as a second line.
        */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-peri-400/40 to-transparent"
        />

        {/* The core animated line (shoots out from the center) */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: false, margin: "100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[2px] w-full origin-center bg-gradient-to-r from-transparent via-peri-500 to-transparent"
        />

        {/* A tiny concentrated dot in the center for a sharp "laser" feel */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, margin: "100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="absolute left-1/2 top-1/2 h-[2px] w-16 -translate-x-1/2 -translate-y-1/2 bg-peri-300 blur-[1px]"
        />
      </div>
    </div>
  );
}

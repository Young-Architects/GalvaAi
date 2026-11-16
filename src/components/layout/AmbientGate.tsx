"use client";

/**
 * AmbientGate ─ pauses the decorative animation in every band that is not
 * near the viewport.
 *
 * `content-visibility: auto` does less than it looks like it does here. It
 * stops the engine *rendering* an off-screen band, which is most of the win,
 * but an animation's timeline keeps running inside a skipped subtree — so the
 * marquees, the shimmer sweeps, the drifting gradients and the orbiting glows
 * all carried on ticking for the whole session no matter where the visitor
 * had scrolled. Measured on a throttled phone, parked halfway down the home
 * page: 47 running animations and roughly 57 style recalculations a second,
 * every one of them for a band nobody was looking at.
 *
 * One observer, one attribute, and the rule in `globals.css` that keys off it
 * does the rest. This handles every CSS animation in a band at once, including
 * ones written long before this file existed, which is the point — the
 * alternative was a visibility check threaded through two dozen components
 * that would be forgotten by the third new section.
 *
 * `rootMargin` is deliberately generous: an ambient loop should already be
 * moving by the time its band is actually looked at, never visibly start.
 */

import { useEffect } from "react";

export default function AmbientGate() {
  useEffect(() => {
    const bands = Array.from(
      document.querySelectorAll<HTMLElement>(".gv-defer"),
    );
    if (bands.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) el.removeAttribute("data-away");
          else el.setAttribute("data-away", "");
        }
      },
      { rootMargin: "300px" },
    );

    for (const band of bands) {
      band.setAttribute("data-away", "");
      observer.observe(band);
    }

    return () => {
      observer.disconnect();
      for (const band of bands) band.removeAttribute("data-away");
    };
  }, []);

  return null;
}

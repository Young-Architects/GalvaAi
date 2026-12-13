"use client";

/**
 * BackToTop — the floating "return to the top" control, per the 11-12-2026
 * feedback ("There need to be a go to Top button at the footer on scroll").
 *
 * ── Why it is fixed rather than a link inside the footer ──
 *
 * A button sitting in the footer is only reachable once you have already
 * scrolled to the bottom, which is the one moment you least need it. The
 * feedback says "on scroll", so this appears as soon as the visitor is a
 * screen or so down ANY page and follows them from there. It is rendered from
 * the footer because the footer is the one component mounted on every route.
 *
 * ── Scroll listening ──
 *
 * The listener is passive and does no work of its own beyond a comparison:
 * a scroll handler that writes React state on every frame is one of the
 * cheapest ways to make a long page feel heavy, and this site has pages past
 * 15,000px. State changes only when the answer flips, so a full page of
 * scrolling produces exactly one re-render, not hundreds.
 *
 * ── The scroll itself ──
 *
 * `window.scrollTo({ top: 0 })` rather than the site's own scroll engine in
 * `lib/scroll.ts`: that engine exists to chase a `#section` whose position is
 * still settling while deferred bands render. The top of the document is at 0
 * no matter what has rendered, so there is nothing to chase.
 *
 * `behavior` honours `prefers-reduced-motion` — a full-page smooth scroll is
 * exactly the kind of large motion that setting is meant to suppress — and
 * `globals.css` keeps `scroll-behavior: auto` on `html` so this call is not
 * fighting a CSS rule for control.
 */

import { useCallback, useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** How far down the page the button appears, in CSS pixels. */
const REVEAL_AFTER = 700;

export default function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const sync = () => {
      const past = window.scrollY > REVEAL_AFTER;
      // Only touch state on a transition, never on every scroll event.
      setShown((wasShown) => (wasShown === past ? wasShown : past));
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);

  const toTop = useCallback(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }, []);

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      /*
       * `hidden` rather than unmounting, so the button keeps its place in the
       * DOM and the opacity/translate transition has something to animate.
       * `pointer-events-none` while hidden stops it swallowing clicks over
       * whatever is underneath it.
       */
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
      className={`group fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-grad-deep text-white shadow-[0_8px_26px_-8px_rgba(126,54,232,0.75)] ring-1 ring-white/15 transition-all duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-galva-300 sm:bottom-7 sm:right-7 sm:h-12 sm:w-12 ${
        shown
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp
        className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5"
        strokeWidth={2.4}
        aria-hidden="true"
      />
    </button>
  );
}

/**
 * Environment hooks — the small set of questions a decorative animation has to
 * ask before it is allowed to run.
 *
 * Every hook here answers `false`/`null` on the server and on the first client
 * render, then settles in an effect. That is deliberate: the alternative is
 * reading `window` during render, which either throws on the server or produces
 * markup the client disagrees with. Nothing in this file gates *markup* — only
 * effects — so a first render that under-reports costs nothing.
 */

"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

/* ─── media queries ────────────────────────────────────────────────── */

/**
 * A media query as a React value.
 *
 * `useSyncExternalStore` rather than `useState` + `useEffect`, because a media
 * query *is* an external store and React has a primitive for exactly this. The
 * effect version has to write state during the effect body to pick up the
 * initial match, which is a cascading render and a lint error; this reads the
 * real value during render on the client and the `false` server snapshot during
 * hydration, so the markup can never disagree.
 */
function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );

  const getSnapshot = useCallback(
    () => window.matchMedia(query).matches,
    [query],
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/**
 * True only for a real pointing device that can hover — a mouse or a trackpad.
 *
 * `pointer: fine` alone is not enough: a stylus reports fine but cannot hover,
 * and some hybrid laptops report both coarse and fine. Requiring `hover: hover`
 * as well is what keeps a cursor-following effect off a phone, where there is
 * no cursor to follow and the effect would animate an unchanging scene.
 */
export function usePointerIsFine(): boolean {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}

/**
 * Narrower than Tailwind's `lg` breakpoint.
 *
 * Kept in sync with the `lg:` classes that switch a carousel to a grid. Where
 * a layout changes at a breakpoint, the JavaScript that drives it has to
 * change at the same breakpoint, and reading `window.innerWidth` inside an
 * animation frame is both a layout read and a value that never updates the
 * component that depends on it.
 */
export function useIsNarrow(): boolean {
  return useMediaQuery("(max-width: 1023.98px)");
}

/** The visitor has asked the system for less motion. */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/* ─── deferring decorative work ──────────────────────────────────────── */

/**
 * False until the browser has finished the urgent part of startup, then true
 * forever.
 *
 * Hydration is the most contended moment in a page's life, and a decorative
 * canvas or particle field that starts during it competes with React for the
 * same main thread — which shows up as blocking time, not as a nicer page.
 * Gating that work on this hook moves it to the first idle slot instead.
 *
 * `requestIdleCallback` is the right primitive but is absent on Safari, so the
 * timeout is both its fallback and its upper bound: the work happens within
 * `timeoutMs` whether or not the browser ever reports itself idle.
 */
export function useAfterIdle(timeoutMs = 600): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idleHandle: number | undefined;
    const timer = window.setTimeout(() => setReady(true), timeoutMs);

    type IdleWindow = Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const w = window as IdleWindow;

    if (typeof w.requestIdleCallback === "function") {
      idleHandle = w.requestIdleCallback(() => setReady(true), {
        timeout: timeoutMs,
      });
    }

    return () => {
      window.clearTimeout(timer);
      if (idleHandle !== undefined && typeof w.cancelIdleCallback === "function") {
        w.cancelIdleCallback(idleHandle);
      }
    };
  }, [timeoutMs]);

  return ready;
}

/* ─── visibility ──────────────────────────────────────────────────── */

/**
 * Whether an element is currently near the viewport *and* the tab is visible —
 * the condition under which a continuous animation is worth running.
 *
 * This is the counterpart to Framer Motion's `useInView({ once: true })`, which
 * answers "has this ever been seen" and is the right question for a one-shot
 * reveal. It is the wrong question for anything that loops: a marquee, a
 * progress ring or a particle field gated on `once: true` turns on when the
 * section is first scrolled past and then runs for the rest of the session,
 * burning frames on a band that is a thousand pixels off screen.
 *
 * `rootMargin` is generous by default so an animation is already running by the
 * time its section is actually looked at, rather than visibly starting.
 */
export function useActiveInView<T extends Element>(
  ref: React.RefObject<T | null>,
  rootMargin = "200px",
): boolean {
  const [active, setActive] = useState(false);
  const inViewRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const sync = () => setActive(inViewRef.current && !document.hidden);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        sync();
      },
      { rootMargin },
    );
    observer.observe(el);

    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [ref, rootMargin]);

  return active;
}

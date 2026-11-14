"use client";

/**
 * BookingEmbed — the scheduling widget on /contact-us, behind a facade.
 *
 * ── Why the facade ──
 *
 * A scheduling widget is a third-party iframe plus a loader script. Mounted on
 * page load it costs a few hundred kilobytes of script every visitor pays for,
 * and — the part that actually matters — it sets the provider's cookies the
 * moment it renders. That would make this site's own Cookie Policy wrong: the
 * policy says third-party cookies are set when you use a feature that needs
 * them, and a widget nobody asked for is not that.
 *
 * So the calendar loads on a click. Before that, the page shows what the
 * meeting is and who it is with, which is the information a visitor needs in
 * order to decide — and the button states plainly that pressing it loads a
 * third party.
 *
 * The provider URL is configuration, not content: set
 * `NEXT_PUBLIC_BOOKING_URL` to move it. Without it, the component falls back to
 * the booking link GALVA.AI already publishes for its Corporate plan, and
 * degrades to a plain outbound link if the inline widget cannot initialise.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Clock, Loader2, Video } from "lucide-react";

/**
 * The booking page to embed. Defaults to the link GALVA.AI publishes for the
 * Corporate plan conversation.
 */
const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL ??
  "https://calendly.com/patrick-galva/galva-ai-corporate-plan";

const CALENDLY_SCRIPT =
  "https://assets.calendly.com/assets/external/widget.js";

/** How long to wait for the widget before offering the plain link instead. */
const LOAD_TIMEOUT_MS = 8000;

interface CalendlyApi {
  initInlineWidget: (opts: {
    url: string;
    parentElement: HTMLElement;
  }) => void;
}

/** `window.Calendly`, once the loader script has run. */
function calendly(): CalendlyApi | undefined {
  return (window as unknown as { Calendly?: CalendlyApi }).Calendly;
}

const isCalendly = (() => {
  try {
    return new URL(BOOKING_URL).hostname.endsWith("calendly.com");
  } catch {
    return false;
  }
})();

type State = "idle" | "loading" | "ready" | "failed";

export default function BookingEmbed({
  meeting,
}: {
  meeting: {
    duration: string;
    format: string;
    host: string;
    loadLabel: string;
    loadingLabel: string;
    fallbackLabel: string;
    privacyNote: string;
  };
}) {
  const [state, setState] = useState<State>("idle");
  const hostRef = useRef<HTMLDivElement>(null);

  const load = useCallback(() => {
    // Not a Calendly URL (or the parse failed) — there is nothing to embed, so
    // send the visitor straight out to the provider rather than pretending.
    if (!isCalendly) {
      window.open(BOOKING_URL, "_blank", "noopener,noreferrer");
      return;
    }

    setState("loading");

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${CALENDLY_SCRIPT}"]`,
    );

    const init = () => {
      const api = calendly();
      const parent = hostRef.current;
      if (!api || !parent) {
        setState("failed");
        return;
      }
      api.initInlineWidget({ url: BOOKING_URL, parentElement: parent });
      setState("ready");
    };

    if (existing) {
      init();
      return;
    }

    const script = document.createElement("script");
    script.src = CALENDLY_SCRIPT;
    script.async = true;
    script.onload = init;
    script.onerror = () => setState("failed");
    document.body.appendChild(script);
  }, []);

  /* If the widget never initialises — blocked by an extension, offline, the
     provider down — stop spinning and offer the link. A spinner that never
     resolves is the worst of the available states. */
  useEffect(() => {
    if (state !== "loading") return;
    const t = setTimeout(() => {
      setState((cur) => (cur === "loading" ? "failed" : cur));
    }, LOAD_TIMEOUT_MS);
    return () => clearTimeout(t);
  }, [state]);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-[0_20px_48px_rgba(126,54,232,0.10),0_6px_20px_rgba(0,0,0,0.05)] sm:p-4">
      {/* The widget mounts here once loaded. */}
      <div
        ref={hostRef}
        className={state === "ready" ? "block min-h-[700px] w-full" : "hidden"}
      />

      {state !== "ready" && (
        <div className="flex min-h-[420px] flex-col items-center justify-center gap-6 px-6 py-12 text-center">
          {/* What the meeting is — the thing a visitor needs before deciding. */}
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <li className="flex items-center gap-2 text-[13.5px] font-semibold text-slate-600">
              <Clock className="h-4 w-4 text-galva-500" aria-hidden />
              {meeting.duration}
            </li>
            <li className="flex items-center gap-2 text-[13.5px] font-semibold text-slate-600">
              <Video className="h-4 w-4 text-galva-500" aria-hidden />
              {meeting.format}
            </li>
            <li className="flex items-center gap-2 text-[13.5px] font-semibold text-slate-600">
              <CalendarDays className="h-4 w-4 text-galva-500" aria-hidden />
              {meeting.host}
            </li>
          </ul>

          {state === "failed" ? (
            <>
              <p className="max-w-md text-[13.5px] leading-relaxed text-slate-500">
                The booking calendar could not load here — that is usually a
                browser extension or a blocked script. It works fine in its own
                tab.
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-grad-deep px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_10px_30px_rgba(87,79,224,0.35)] transition-transform hover:scale-[1.02]"
              >
                {meeting.fallbackLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </>
          ) : (
            <>
              <motion.button
                type="button"
                onClick={load}
                disabled={state === "loading"}
                whileHover={state === "loading" ? undefined : { scale: 1.015 }}
                whileTap={state === "loading" ? undefined : { scale: 0.985 }}
                transition={{ type: "spring", stiffness: 380, damping: 22 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-grad-deep px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_10px_30px_rgba(87,79,224,0.35)] outline-none focus-visible:ring-2 focus-visible:ring-galva-400 focus-visible:ring-offset-2 disabled:opacity-70"
              >
                {state === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {meeting.loadingLabel}
                  </>
                ) : (
                  <>
                    <CalendarDays className="h-4 w-4" />
                    {meeting.loadLabel}
                  </>
                )}
              </motion.button>

              {/* Say what pressing the button does. */}
              <p className="max-w-md text-[11.5px] leading-relaxed text-slate-400">
                {meeting.privacyNote}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

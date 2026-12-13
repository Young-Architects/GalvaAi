"use client";

/**
 * LeadMagnetGate — the popup funnel in front of the electroplating guide.
 *
 * ── Why this exists ──
 *
 * The 11-12-2026 feedback: "This Download button has to be linked with a popup
 * funnel, or a page where leads fill data and they get it via email." Until
 * now every guide CTA called `openLeadMagnet`, which opened the PDF in a new
 * tab and captured nothing. The site's best piece of content was generating
 * zero leads.
 *
 * Of the three options in the feedback, the popup is the one that does not
 * cost a click: a separate page means leaving whatever you were reading, and
 * a page linked at the bottom means scrolling past the thing you came for.
 *
 * ── Three fields, not seven ──
 *
 * `ContactForm` renders all seven of its fields by default, which is right for
 * /contact-sales and wrong here. A guide download that asks for your role, the
 * processes you run and a free-text message is a form people abandon. The gate
 * asks for name, company and work email, which is what makes the lead
 * followable, and nothing else.
 *
 * ── The visitor always gets the guide ──
 *
 * The deal is explicit: fill this in, get the PDF. So the download appears in
 * the success panel the moment the form is submitted — it is not held back
 * pending an email that, in the current no-backend setup, nobody has sent yet.
 * Gating the delivery on a mail draft the visitor has to send to themselves
 * would be a dark pattern and would lose the lead anyway.
 *
 * ── How it opens ──
 *
 * Mounted once in the root layout and opened by a window event, rather than
 * by prop-drilling state from the layout down into the navbar and a band
 * halfway down the home page. See `openLeadMagnetGate` in lib/lead-magnet.ts.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, Lock, X } from "lucide-react";
import ContactForm from "@/components/ui/ContactForm";
import {
  LEAD_MAGNET_GATE_EVENT,
  LEAD_MAGNET_HREF,
  openLeadMagnet,
} from "@/lib/lead-magnet";

/** Only what makes a lead followable. */
const GATE_FIELDS = ["name", "company", "email"] as const;

const COPY = {
  eyebrow: "Free guide",
  heading: "The Hidden Cost of Electroplating Knowledge Loss",
  body: "Eleven pages on where undocumented process knowledge actually sits, what it costs you the day it leaves, and the practical steps shops are taking to capture it first. Tell us where to send it and it opens straight away.",
  points: [
    "The 7 defects most often misdiagnosed on the line",
    "A simple way to capture a plater's reasoning, not just their settings",
    "What to standardise first when you run more than one line",
  ],
  submitLabel: "Get the free guide",
  subject: "GALVA.AI — free electroplating guide request",
  privacy: "We use this to send the guide and follow up once. No list, no newsletter.",
  downloadLabel: "Open the guide",
};

export default function LeadMagnetGate() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Open on the window event any guide CTA dispatches.
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(LEAD_MAGNET_GATE_EVENT, onOpen);
    return () => window.removeEventListener(LEAD_MAGNET_GATE_EVENT, onOpen);
  }, []);

  /*
   * While the dialog is up: Escape closes it, the page behind must not scroll,
   * and focus moves into the panel so a keyboard user is not left tabbing
   * through the page underneath. Same contract as `PricingModal`.
   */
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-magnet-gate-title"
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto overscroll-contain bg-galva-950/70 p-4 backdrop-blur-sm sm:items-center sm:p-6"
    >
      {/* Backdrop. A sibling, not a parent, so a click inside the panel
          cannot bubble out to it and close the dialog mid-typing. */}
      <button
        type="button"
        aria-label="Close"
        tabIndex={-1}
        onClick={close}
        className="absolute inset-0 h-full w-full cursor-default"
      />

      <div
        ref={panelRef}
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-[0_32px_90px_-24px_rgba(10,3,24,0.7)]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/80 text-slate-500 ring-1 ring-slate-200 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-galva-400"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-0 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          {/* ── The offer ── */}
          <div className="relative overflow-hidden bg-gradient-to-br from-galva-50 via-canvas-50 to-bolt-50 p-6 sm:p-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-galva-300/20 blur-[70px]"
            />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-galva-200/80 bg-white/70 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-galva-600">
                {COPY.eyebrow}
              </span>

              <h2
                id="lead-magnet-gate-title"
                className="mt-4 text-balance text-[21px] font-black leading-[1.15] tracking-tight text-slate-900 sm:text-[23px]"
              >
                {COPY.heading}
              </h2>

              <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600">
                {COPY.body}
              </p>

              <ul className="mt-5 flex flex-col gap-2.5 border-t border-galva-200/60 pt-4">
                {COPY.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-grad-deep text-white">
                      <Download className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    <span className="text-[12.5px] leading-relaxed text-slate-600">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── The capture ── */}
          <div className="p-6 sm:p-7">
            <ContactForm
              subject={COPY.subject}
              submitLabel={COPY.submitLabel}
              fields={GATE_FIELDS}
              successSlot={
                <a
                  href={LEAD_MAGNET_HREF}
                  onClick={openLeadMagnet}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-grad-deep px-6 py-3 text-[14px] font-bold text-white shadow-lg shadow-galva-500/30 transition-transform duration-200 hover:scale-[1.03]"
                >
                  <Download className="h-4 w-4" strokeWidth={2.4} />
                  {COPY.downloadLabel}
                </a>
              }
            />

            <p className="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-slate-400">
              <Lock className="mt-[2px] h-3 w-3 shrink-0" />
              {COPY.privacy}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

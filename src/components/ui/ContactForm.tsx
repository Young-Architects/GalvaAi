"use client";

/**
 * ContactForm — the site's one lead-capture form, used by /contact-sales and
 * /book-a-demo.
 *
 * ── Why this is a real form and not an embedded widget ──
 *
 * A third-party form widget (HubSpot, GoHighLevel, Typeform) is the usual
 * answer, and it costs three things that matter here: roughly a megabyte of
 * script on a page whose job is to load fast, a set of third-party cookies
 * dropped on first paint — which would quietly make this site's own Cookie
 * Policy untrue — and an iframe whose height the host page has to guess at.
 * This is a dozen native inputs; it needs none of that.
 *
 * ── How submission works, and why there are two modes ──
 *
 * The brief for this build was the front end only: there is no backend yet. So
 * the form has a working default and a one-line upgrade path.
 *
 *  - **Default (no endpoint configured):** the form composes a complete,
 *    structured email and opens it in the visitor's mail client, addressed to
 *    GALVA.AI. Nothing is lost, nothing is silently swallowed, and the visitor
 *    can see exactly what is being sent. The button says so.
 *  - **With `NEXT_PUBLIC_CONTACT_ENDPOINT` set:** the same values are POSTed
 *    as JSON to that URL and the visitor sees a success state. Point it at a
 *    route handler, a form service or an automation webhook; no component
 *    changes.
 *
 * The one thing it deliberately does NOT do is pretend. A form that shows
 * "thanks, we'll be in touch" while throwing the data away is worse than no
 * form at all.
 */

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, Loader2, Mail, Send } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";

/** Set this to POST the form somewhere instead of opening a mail draft. */
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */
/* Field model                                                         */
/* ------------------------------------------------------------------ */

export type FieldName =
  | "name"
  | "company"
  | "email"
  | "phone"
  | "role"
  | "processes"
  | "message";

interface FieldDef {
  name: FieldName;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select";
  placeholder?: string;
  required?: boolean;
  /** Half-width on sm and up. */
  half?: boolean;
  options?: readonly string[];
  autoComplete?: string;
}

const FIELDS: readonly FieldDef[] = [
  {
    name: "name",
    label: "Your name",
    type: "text",
    placeholder: "Jane Keller",
    required: true,
    half: true,
    autoComplete: "name",
  },
  {
    name: "company",
    label: "Company",
    type: "text",
    placeholder: "Keller Oberflächentechnik",
    required: true,
    half: true,
    autoComplete: "organization",
  },
  {
    name: "email",
    label: "Work email",
    type: "email",
    placeholder: "jane@example.com",
    required: true,
    half: true,
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Phone (optional)",
    type: "tel",
    placeholder: "+41 …",
    half: true,
    autoComplete: "tel",
  },
  {
    name: "role",
    label: "Your role",
    type: "select",
    required: true,
    options: [
      "Owner or managing director",
      "Plant or operations manager",
      "Process or quality engineer",
      "Shift lead or senior plater",
      "Trainer or instructor",
      "Something else",
    ],
  },
  {
    name: "processes",
    label: "Which processes do you run?",
    type: "text",
    placeholder: "e.g. zinc-nickel, bright nickel, decorative chrome",
    required: true,
  },
  {
    name: "message",
    label: "What would you like to put to the assistant?",
    type: "textarea",
    placeholder:
      "The more specific the better — a recurring defect, a bath you argue about, a question new starters always ask.",
    required: true,
  },
];

type Values = Record<FieldName, string>;

const EMPTY: Values = {
  name: "",
  company: "",
  email: "",
  phone: "",
  role: "",
  processes: "",
  message: "",
};

/* ------------------------------------------------------------------ */
/* Validation                                                          */
/* ------------------------------------------------------------------ */

/**
 * Deliberately permissive. The job of client-side email validation is to catch
 * a typo, not to adjudicate RFC 5322 — a stricter pattern reliably rejects
 * addresses that work, and the only cost of a loose one is a bounced reply.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(
  values: Values,
  defs: readonly FieldDef[],
): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};

  for (const field of defs) {
    if (field.required && !values[field.name].trim()) {
      errors[field.name] = "This one is needed.";
    }
  }

  if (values.email.trim() && !EMAIL_RE.test(values.email.trim())) {
    errors.email = "That does not look like an email address.";
  }

  return errors;
}

/* ------------------------------------------------------------------ */
/* Mail draft                                                          */
/* ------------------------------------------------------------------ */

function mailtoHref(
  values: Values,
  subject: string,
  defs: readonly FieldDef[],
): string {
  const shown = new Set(defs.map((f) => f.name));

  // `message` is free text and reads better under its own heading than as
  // another "Label: value" row, so it is pulled out of the loop.
  const rows = defs
    .filter((f) => f.name !== "message" && values[f.name].trim())
    .map((f) => `${f.label.replace(/ \(optional\)$/, "")}: ${values[f.name]}`);

  const body = [
    ...rows,
    ...(shown.has("message") && values.message.trim()
      ? ["", "What they would like to put to the assistant:", values.message]
      : []),
  ].join("\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({
  /** Subject line used for the mail draft, and sent with a POST. */
  subject = "GALVA.AI enquiry",
  submitLabel = "Send enquiry",
  fields,
  successSlot,
}: {
  subject?: string;
  submitLabel?: string;
  /**
   * Render only these fields, in the order this component declares them.
   * Omitted, every field is shown — which is right for /contact-sales and
   * /book-a-demo, and wrong for a guide download: asking seven questions for
   * a PDF is how a lead magnet stops generating leads.
   */
  fields?: readonly FieldName[];
  /** Rendered inside the success panel — the gate puts the download here. */
  successSlot?: React.ReactNode;
}) {
  const uid = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const usesMailDraft = useMemo(() => ENDPOINT === "", []);

  /*
   * The field list this instance actually renders AND validates against.
   * Filtering FIELDS rather than accepting arbitrary definitions keeps every
   * label, placeholder and validation rule defined in exactly one place.
   */
  const defs = useMemo(
    () => (fields ? FIELDS.filter((f) => fields.includes(f.name)) : FIELDS),
    [fields],
  );

  const set = (name: FieldName, value: string) => {
    setValues((cur) => ({ ...cur, [name]: value }));
    if (touched) {
      setErrors(validate({ ...values, [name]: value }, defs));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);

    const found = validate(values, defs);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Move focus to the first problem so a keyboard user is not stranded.
      const first = defs.find((f) => found[f.name]);
      if (first) document.getElementById(`${uid}-${first.name}`)?.focus();
      return;
    }

    if (usesMailDraft) {
      // Opening the composer IS the submission in this mode. Done
      // synchronously inside the click so the browser treats it as
      // user-initiated and does not block it.
      window.location.href = mailtoHref(values, subject, defs);
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, subject }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("sent");
      setValues(EMPTY);
      setTouched(false);
    } catch {
      setStatus("error");
    }
  };

  /* ── Sent state ── */
  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="rounded-3xl border border-mint-500/30 bg-mint-400/[0.07] p-8 text-center sm:p-10"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-grad-deep text-white shadow-lg shadow-galva-500/25">
          <Check className="h-7 w-7" strokeWidth={2.6} />
        </span>
        <h3 className="mt-5 text-xl font-extrabold tracking-tight text-slate-900">
          {usesMailDraft ? "Your email is ready to send" : "Thank you — that is with us"}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-relaxed text-slate-600">
          {usesMailDraft
            ? `We have opened a draft in your mail app addressed to ${CONTACT_EMAIL}, with everything you entered. Press send there and it reaches us directly.`
            : "We will come back to you within one business day. If it is urgent, the phone number in the footer reaches us faster."}
        </p>

        {successSlot}

        {usesMailDraft && (
          <a
            href={mailtoHref(values, subject, defs)}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-galva-200 bg-white px-5 py-2.5 text-[13px] font-bold text-galva-700 transition-colors hover:border-galva-300 hover:bg-galva-50"
          >
            <Mail className="h-3.5 w-3.5" />
            Open the draft again
          </a>
        )}
      </motion.div>
    );
  }

  /* ── Form ── */
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_24px_rgba(126,54,232,0.06),0_1px_8px_rgba(0,0,0,0.04)] sm:p-8"
    >
      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        {defs.map((field) => {
          const id = `${uid}-${field.name}`;
          const error = errors[field.name];
          const errorId = `${id}-error`;

          const base =
            "w-full rounded-xl border bg-white px-3.5 py-2.5 text-[14px] text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 focus:ring-4 focus:ring-galva-500/10";
          const state = error
            ? "border-rose-300 focus:border-rose-400"
            : "border-slate-200 hover:border-slate-300 focus:border-galva-300";

          return (
            <div
              key={field.name}
              className={field.half ? "sm:col-span-1" : "sm:col-span-2"}
            >
              <label
                htmlFor={id}
                className="mb-1.5 block text-[12.5px] font-bold text-slate-700"
              >
                {field.label}
                {field.required && (
                  <span className="ml-1 text-galva-500" aria-hidden>
                    *
                  </span>
                )}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  id={id}
                  name={field.name}
                  rows={4}
                  value={values[field.name]}
                  onChange={(e) => set(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? errorId : undefined}
                  className={`${base} ${state} resize-y`}
                />
              ) : field.type === "select" ? (
                <select
                  id={id}
                  name={field.name}
                  value={values[field.name]}
                  onChange={(e) => set(field.name, e.target.value)}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? errorId : undefined}
                  className={`${base} ${state} ${
                    values[field.name] ? "" : "text-slate-400"
                  }`}
                >
                  <option value="">Select one…</option>
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={id}
                  name={field.name}
                  type={field.type}
                  value={values[field.name]}
                  onChange={(e) => set(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? errorId : undefined}
                  className={`${base} ${state}`}
                />
              )}

              <AnimatePresence>
                {error && (
                  <motion.p
                    id={errorId}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="mt-1.5 flex items-center gap-1.5 text-[11.5px] font-semibold text-rose-600"
                  >
                    <AlertCircle className="h-3 w-3 shrink-0" />
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Submit */}
      <div className="mt-7">
        <motion.button
          type="submit"
          disabled={status === "sending"}
          whileHover={status === "sending" ? undefined : { scale: 1.015 }}
          whileTap={status === "sending" ? undefined : { scale: 0.985 }}
          transition={{ type: "spring", stiffness: 380, damping: 22 }}
          className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-grad-deep px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_10px_30px_rgba(87,79,224,0.35)] outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-galva-400 focus-visible:ring-offset-2 disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              {usesMailDraft ? (
                <Mail className="h-4 w-4" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {usesMailDraft ? `${submitLabel} by email` : submitLabel}
            </>
          )}
        </motion.button>

        {/* Say what the button does. A visitor who expects an in-page
            submission and gets their mail client should have been told. */}
        <p className="mt-3 text-center text-[11.5px] leading-relaxed text-slate-400">
          {usesMailDraft ? (
            <>
              This opens a pre-filled draft in your email app, addressed to{" "}
              <span className="font-semibold text-slate-500">
                {CONTACT_EMAIL}
              </span>
              . Nothing is sent until you press send there.
            </>
          ) : (
            <>We reply within one business day. No newsletter, no sharing.</>
          )}
        </p>

        <AnimatePresence>
          {status === "error" && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 flex items-center justify-center gap-1.5 text-[12px] font-semibold text-rose-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              That did not go through. Email {CONTACT_EMAIL} directly and we
              will pick it up.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

"use client";

/**
 * Shared furniture for the six `/platform` bands.
 *
 * Six bands that each open with an eyebrow, a status chip, a two-tone heading
 * and a lede is six chances for the type scale to drift apart. They are
 * defined once here instead, so a change to the heading size is one edit and
 * the page stays visually one page.
 *
 * Everything in this file is presentational. All copy lives in
 * `../_data/content.ts`.
 */

import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeftRight,
  Brain,
  Briefcase,
  Building2,
  Calendar,
  ClipboardList,
  Database,
  Eye,
  Factory,
  FileText,
  FlaskConical,
  Folder,
  GraduationCap,
  HardDrive,
  KeyRound,
  LifeBuoy,
  Link2,
  Mail,
  Plug,
  Plus,
  Puzzle,
  Radar,
  Repeat,
  ScrollText,
  SearchCheck,
  ShieldCheck,
  Shuffle,
  SlidersHorizontal,
  Table2,
  Users,
  Wallet,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import ScrollBeamDivider from "@/components/ui/ScrollBeamDivider";
import { STATUS_LABEL, STATUS_STYLE, type Status } from "../_data/content";

/* ─── Icon registry ──────────────────────────────────────────────────────────
 *
 * Keyed by the `iconKey` strings used in `_data/content.ts`, so the data stays
 * serialisable and never imports React. Same contract as `NAV_ICON_MAP` in
 * the navbar.
 *
 * NOTE: this is a THIRD icon-key format on this site. The navbar uses kebab
 * Lucide names, `solution.json` uses short bare words (`search`, `atom`), and
 * this file uses kebab names that do not always match the Lucide export
 * (`flask` -> FlaskConical). Keys are not portable between the three
 * registries — copying a row from one JSON to another will render the
 * fallback icon, not an error.
 */
const ICONS: Record<string, LucideIcon> = {
  "arrow-left-right": ArrowLeftRight,
  brain: Brain,
  briefcase: Briefcase,
  building: Building2,
  calendar: Calendar,
  clipboard: ClipboardList,
  database: Database,
  eye: Eye,
  factory: Factory,
  "file-text": FileText,
  flask: FlaskConical,
  folder: Folder,
  "graduation-cap": GraduationCap,
  "hard-drive": HardDrive,
  key: KeyRound,
  "life-buoy": LifeBuoy,
  link: Link2,
  mail: Mail,
  plug: Plug,
  plus: Plus,
  puzzle: Puzzle,
  radar: Radar,
  repeat: Repeat,
  scroll: ScrollText,
  "search-check": SearchCheck,
  "shield-check": ShieldCheck,
  shuffle: Shuffle,
  sliders: SlidersHorizontal,
  table: Table2,
  users: Users,
  wallet: Wallet,
  workflow: Workflow,
};

export function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Cmp = ICONS[name] ?? Puzzle;
  return <Cmp className={className} aria-hidden="true" />;
}

/* ─── Motion ────────────────────────────────────────────────────────────────
 *
 * One reveal, reused. `once: true` is correct for an entrance — it is the
 * looping animations that must not use it, because they would then run for
 * the rest of the session on a band nobody is looking at.
 */
export const fadeUp = (delay = 0) =>
  ({
    initial: { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: {
      duration: 0.55,
      delay,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }) as const;

/* ─── Status chip ───────────────────────────────────────────────────────────*/

export function StatusChip({
  status,
  className = "",
}: {
  status: Status;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${STATUS_STYLE[status]} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          status === "live"
            ? "bg-mint-600"
            : status === "rolling"
              ? "bg-galva-500"
              : "bg-slate-400"
        }`}
      />
      {STATUS_LABEL[status]}
    </span>
  );
}

/* ─── Band header ───────────────────────────────────────────────────────────*/

export interface BandHeaderProps {
  id: string;
  eyebrow: string;
  status?: Status;
  heading: { lead: string; accent: string };
  lede: string;
  /** Second paragraph. Rendered one step smaller than the lede. */
  body?: string;
  /** `center` for a full-width band, `start` when copy sits beside a visual. */
  align?: "center" | "start";
}

export function BandHeader({
  id,
  eyebrow,
  status,
  heading,
  lede,
  body,
  align = "center",
}: BandHeaderProps) {
  const centred = align === "center";

  return (
    <motion.div
      {...fadeUp(0)}
      className={centred ? "mx-auto max-w-3xl text-center" : "max-w-xl"}
    >
      <div
        className={`flex flex-wrap items-center gap-2.5 ${
          centred ? "justify-center" : ""
        }`}
      >
        <span className="inline-flex items-center rounded-full border border-galva-200/80 bg-white/70 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-galva-600 shadow-sm backdrop-blur-sm">
          {eyebrow}
        </span>
        {status ? <StatusChip status={status} /> : null}
      </div>

      <h2
        id={`${id}-title`}
        className="mt-5 text-balance text-[clamp(1.6rem,4.4vw,2.5rem)] font-black leading-[1.12] tracking-tight text-slate-900"
      >
        {heading.lead}
        <span className="bg-grad-tri bg-clip-text text-transparent">
          {heading.accent}
        </span>
      </h2>

      <p
        className={`mt-4 text-pretty text-[15.5px] leading-[1.7] text-slate-600 sm:text-[16.5px] ${
          centred ? "mx-auto" : ""
        }`}
      >
        {lede}
      </p>

      {body ? (
        <p
          className={`mt-3.5 text-pretty text-[14.5px] leading-[1.75] text-slate-500 sm:text-[15px] ${
            centred ? "mx-auto" : ""
          }`}
        >
          {body}
        </p>
      ) : null}
    </motion.div>
  );
}

/* ─── Supporting-point grid ─────────────────────────────────────────────────
 *
 * The three or four short arguments that close every band. Deliberately plain
 * — each band already carries one elaborate visual, and a second competing
 * treatment here is what makes a long page feel like a brochure.
 */

export interface Point {
  readonly iconKey: string;
  readonly title: string;
  readonly desc: string;
}

export function PointGrid({
  points,
  columns = 3,
}: {
  points: readonly Point[];
  columns?: 3 | 4;
}) {
  return (
    <div
      className={`mt-12 grid gap-4 sm:gap-5 ${
        columns === 4
          ? "sm:grid-cols-2 lg:grid-cols-4"
          : "sm:grid-cols-2 lg:grid-cols-3"
      }`}
    >
      {points.map((p, i) => (
        <motion.div
          key={p.title}
          {...fadeUp(0.05 + i * 0.06)}
          className="group relative overflow-hidden rounded-2xl border border-slate-900/[0.06] bg-white/70 p-5 shadow-[0_2px_14px_rgba(29,16,56,0.05)] backdrop-blur-sm transition-colors duration-300 hover:border-galva-300/60"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-galva-400/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-galva-500/12 to-peri-600/5 text-galva-600 ring-1 ring-inset ring-slate-900/[0.04] transition-transform duration-300 group-hover:scale-110">
            <Icon name={p.iconKey} />
          </span>
          <h3 className="mt-3.5 text-[15px] font-bold leading-snug text-slate-900">
            {p.title}
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-500">
            {p.desc}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

/* ─── Band shell ────────────────────────────────────────────────────────────
 *
 * Every band on this page is a `<section id>` carrying its own background, a
 * `ScrollBeamDivider` at its top edge and the same horizontal rhythm. The
 * divider has to be the first child of a `pt-0` section — that is what puts
 * it exactly on the seam with the band above.
 */
export function Band({
  id,
  className,
  children,
  decor,
  divider = true,
}: {
  id: string;
  className: string;
  children: ReactNode;
  /** Optional ambient blobs, rendered under the content. */
  decor?: ReactNode;
  /**
   * Off for the first band only. The hero above it already fades into white,
   * so there is no seam there for a divider to sit on.
   */
  divider?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative w-full overflow-hidden pb-16 pt-0 md:pb-24 ${className}`}
    >
      {divider ? <ScrollBeamDivider /> : null}
      {decor ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {decor}
        </div>
      ) : null}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 md:pt-20 lg:px-8">
        {children}
      </div>
    </section>
  );
}

/** Inline style helper for the CSS entrance kit's stagger variable. */
export const delay = (seconds: number) =>
  ({ "--gv-delay": `${seconds}s` }) as CSSProperties;

"use client";

/**
 * Navbar — the fixed, pill-shaped top navigation present on every page.
 *
 * Features:
 *  - Shrinks/raises its shadow once the page is scrolled past 40px (`scrolled`).
 *  - A gradient scroll-progress bar pinned to the very top (driven by Framer
 *    Motion's `useScroll`).
 *  - Hover-intent desktop dropdowns (with a small close delay) and a separate
 *    accordion-style mobile menu.
 *  - Closes on outside-click / route changes / Escape.
 *
 * Two dropdown shapes exist, both driven from `src/data/navigation.json`:
 *  - `dropdown` — a flat list (Home, Resources), rendered by `NavDropdown`.
 *  - `mega`     — headed columns (Solutions: Industries | Top Features),
 *                 rendered by `MegaPanel`. The panel is anchored to the nav
 *                 *pill* rather than to its trigger so it stays centred and can
 *                 never run off-screen, and it sizes itself from the data: a
 *                 column of 6+ entries splits into two tracks, so adding
 *                 industries or features keeps the two sides balanced with no
 *                 layout edits.
 *
 * Each item carries a string `iconKey` which is mapped to a Lucide icon via
 * `NAV_ICON_MAP` below — so the JSON stays serialisable and never imports React
 * components, which is also what lets it move to Strapi unchanged.
 */

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  type Transition,
} from "framer-motion";

import {
  useEffect,
  useState,
  useRef,
  useCallback,
  type ReactNode,
} from "react";

import {
  ArrowUpRight,
  Sparkles,
  FolderTree,
  SlidersHorizontal,
  Puzzle,
  ArrowLeftRight,
  ChevronDown,
  BarChart2,
  Home,
  AlertTriangle,
  CheckCircle,
  Star,
  Play,
  Mail,
  MessageCircle,
  HelpCircle,
  FileText,
  Briefcase,
  BookOpen,
  Route,
  GitCompare,
  Award,
  PanelBottom,
  Factory,
  FlaskConical,
  GraduationCap,
  Library,
  SearchCheck,
  Atom,
  Gauge,
  Mic,
  HardHat,
  Beaker,
  Microscope,
  type LucideIcon,
} from "lucide-react";
import navData from "@/data/navigation.json";
import { IN_PAGE_NAV_EVENT } from "./ScrollToHash";
import { openLeadMagnetGate } from "@/lib/lead-magnet";

/** True for links that point at a downloadable PDF asset (e.g. the lead magnet). */
const isPdfHref = (href: string): boolean => href.toLowerCase().endsWith(".pdf");

/* ───────────────────────── animation ───────────────────────── */

const SMOOTH_EASE: Transition["ease"] = [0.16, 1, 0.3, 1];

const FAST_SPRING: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 30,
  mass: 0.6,
};

const TOGGLE_SPRING: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 26,
};

/* ───────────────────────── motion-compatible Link ───────────────────────── */

const MotionLink = motion.create(Link);

/* ───────────────────────── types ───────────────────────── */

type DropdownItem = {
  icon: LucideIcon;
  label: string;
  desc: string;
  href: string;
};

/** One headed column inside a mega panel (e.g. "Industries", "Top Features"). */
type MegaColumn = {
  key: string;
  heading: string;
  items: DropdownItem[];
};

type NavItem = {
  label: string;
  href: string;
  dropdown?: DropdownItem[];
  mega?: MegaColumn[];
};

type NavDropdownProps = {
  items: DropdownItem[];
  isOpen: boolean;
  onClose: () => void;
};

type MegaPanelProps = {
  columns: MegaColumn[];
  isOpen: boolean;
  onClose: () => void;
};

/** Shape of a nav entry as it is authored in navigation.json. */
type RawNavLink = {
  iconKey: string;
  label: string;
  desc: string;
  href: string;
};

type RawNavItem = {
  label: string;
  href: string;
  dropdown?: RawNavLink[];
  mega?: { columns: { key: string; heading: string; items: RawNavLink[] }[] };
};

type MobileNavItemProps = {
  item: NavItem;
  idx: number;
  isOpen: boolean;
  onToggle: () => void;
  onClick: () => void;
};

/* ───────────────────────── icon map ───────────────────────── */

const NAV_ICON_MAP: Record<string, LucideIcon> = {
  "home":           Home,
  "alert-triangle": AlertTriangle,
  "check-circle":   CheckCircle,
  "star":           Star,
  "play":           Play,
  "route":          Route,
  "mail":           Mail,
  "git-compare":    GitCompare,
  "message-circle": MessageCircle,
  "help-circle":    HelpCircle,
  "award":          Award,
  "panel-bottom":   PanelBottom,
  "file-text":      FileText,
  "briefcase":      Briefcase,
  "book-open":      BookOpen,
  "bar-chart-2":    BarChart2,
  "factory":        Factory,
  "flask-conical":  FlaskConical,
  "graduation-cap": GraduationCap,
  "library":        Library,
  "search-check":   SearchCheck,
  "atom":           Atom,
  "gauge":          Gauge,
  "mic":            Mic,
  "hard-hat":       HardHat,
  "beaker":         Beaker,
  "microscope":     Microscope,
  // Platform dropdown (navigation.json -> items[].label === "Platform").
  "sparkles":         Sparkles,
  "folder-tree":      FolderTree,
  "sliders":          SlidersHorizontal,
  "puzzle":           Puzzle,
  "arrow-left-right": ArrowLeftRight,
};

/* ───────────────────────── data (from navigation.json) ───────────────────────── */

const toDropdownItem = (d: RawNavLink): DropdownItem => ({
  icon: NAV_ICON_MAP[d.iconKey] ?? Beaker,
  label: d.label,
  desc: d.desc,
  href: d.href,
});

const NAV_ITEMS: NavItem[] = (navData.items as RawNavItem[]).map((item) => ({
  label: item.label,
  href: item.href,
  dropdown: item.dropdown?.map(toDropdownItem),
  mega: item.mega?.columns.map((col) => ({
    key: col.key,
    heading: col.heading,
    items: col.items.map(toDropdownItem),
  })),
}));

/** Nav entries that render a wide mega panel — hoisted out of the trigger loop
 *  because their panel is mounted next to the pill, not inside the nav item. */
const MEGA_ITEMS: NavItem[] = NAV_ITEMS.filter((item) => item.mega?.length);

/* ───────────────────────── dropdown ───────────────────────── */

function DropdownItem({
  item,
  i,
  isMultiCol,
  onClose,
}: {
  item: DropdownItem;
  i: number;
  isMultiCol: boolean;
  onClose: () => void;
}): ReactNode {
  const Icon = item.icon;
  return (
    <MotionLink
      key={item.label}
      href={item.href}
      // PDF items (e.g. "Free Guide") open in a new tab; the helper
      // preventDefaults so the Link doesn't also try to route to the file.
      onClick={(e) => {
        if (isPdfHref(item.href)) openLeadMagnetGate(e);
        onClose();
      }}
      {...(isPdfHref(item.href)
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      whileTap={{ scale: 0.97 }}
      transition={{ delay: i * 0.04, duration: 0.2 }}
      // items-start (not items-center) because the text block can run to two
      // full lines — center-aligning would shove a one-line item's icon down to
      // chase a taller two-line neighbour. items-start keeps the icon pinned to
      // the label's baseline regardless of description length.
      className="group relative flex w-full items-start gap-2.5 overflow-hidden rounded-[14px] px-2.5 py-2.5 transition-colors duration-200 hover:bg-galva-50/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-galva-300"
    >
      {/* Signature accent bar — grows in on hover instead of a flat color swap */}
      <span className="absolute left-0 top-1/2 h-0 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-galva-600 to-bolt-500 transition-all duration-300 ease-out group-hover:h-[70%]" />

      <div
        className={`mt-0.5 flex shrink-0 items-center justify-center rounded-xl border border-galva-100 bg-linear-to-br from-galva-50 to-bolt-50 shadow-sm transition-all duration-300 group-hover:border-galva-200 group-hover:shadow-[0_4px_12px_rgba(126,54,232,0.18)] group-hover:scale-110 group-hover:-rotate-6 ${
          isMultiCol ? "h-7 w-7" : "h-8 w-8"
        }`}
      >
        <Icon
          className={
            isMultiCol ? "h-3 w-3 text-galva-600" : "h-3.5 w-3.5 text-galva-600"
          }
        />
      </div>

      {/* Label gets its own full line, description gets its own full line right
          under it — nothing here is cut off or ellipsized. */}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 pr-1">
        <span className="text-[12.5px] font-semibold leading-snug text-slate-800 transition-colors duration-200 group-hover:text-galva-700">
          {item.label}
        </span>
        <span className="text-[10.5px] leading-snug text-slate-500">
          {item.desc}
        </span>
      </div>

      <ArrowUpRight
        className={`mt-0.5 shrink-0 text-galva-400 opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 ${
          isMultiCol ? "h-3 w-3" : "h-3.5 w-3.5"
        }`}
      />
    </MotionLink>
  );
}

function NavDropdown({ items, isOpen, onClose }: NavDropdownProps): ReactNode {
  const isMultiCol = items.length > 4;

  /*
   * Reading order in the two-column panel.
   *
   * CSS grid fills row-major by default, so the Home menu laid out as
   *
   *     Hero          | The Problem
   *     The Solution  | How It Works
   *     Free Guide    | Testimonials
   *     FAQ           | More Links
   *
   * An eye going down the left column reads Hero -> Solution -> Free Guide
   * and never meets The Problem, which is the section the Solution is an
   * answer to. The 11-12-2026 feedback called this out: the funnel has an
   * order, and the menu should present it top to bottom rather than zig-zag
   * left, right, left.
   *
   * `grid-auto-flow: column` with a fixed row count fills DOWN the first
   * column and then down the second, so the same eight items now read
   * Hero -> Problem -> Solution -> How It Works in the left column.
   *
   * The row count is computed, not a class, because Tailwind resolves class
   * names by scanning source text — `grid-rows-${n}` produces no CSS. An
   * inline style is the documented escape hatch for a runtime-computed value.
   */
  const rows = Math.ceil(items.length / 2);

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.22, ease: SMOOTH_EASE }}
          className={`absolute left-1/2 top-full z-50 mt-3.5 -translate-x-1/2 ${
            isMultiCol ? "w-[26rem]" : "w-80 sm:w-96"
          }`}
        >
          {/* Pointer arrow */}
          <div className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-slate-200/80 bg-white" />

          {/* Dropdown panel */}
          <div className="relative overflow-hidden rounded-[22px] border border-slate-200/70 bg-white p-1.5 shadow-[0_20px_48px_rgba(126,54,232,0.12),0_6px_20px_rgba(0,0,0,0.06)]">
            {isMultiCol ? (
              <div
                className="relative grid grid-cols-2 gap-x-1"
                style={{
                  gridAutoFlow: "column",
                  gridTemplateRows: `repeat(${rows}, minmax(0, auto))`,
                }}
              >
                <div className="pointer-events-none absolute inset-y-1 left-1/2 w-px -translate-x-1/2 bg-slate-200" />

                {items.map((item, i) => (
                  <DropdownItem
                    key={item.label}
                    item={item}
                    i={i}
                    isMultiCol
                    onClose={onClose}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col">
                {items.map((item, i) => (
                  <DropdownItem
                    key={item.label}
                    item={item}
                    i={i}
                    isMultiCol={false}
                    onClose={onClose}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────────────────────── mega panel ───────────────────────── */

/** Width of a single item track inside the mega panel, in rem. */
const MEGA_TRACK_REM = 17.5;

/**
 * How many item tracks a column spreads over. A short list (Industries, 3)
 * stays one track; a long one (Top Features, 8) splits into two so it never
 * towers over its neighbour. Adding a 4th industry or a 9th feature therefore
 * re-balances the panel on its own — nothing here is hard-coded to today's
 * counts.
 */
const tracksFor = (count: number): number => (count > 5 ? 2 : 1);

function MegaColumnBlock({
  column,
  isFirst,
  onClose,
}: {
  column: MegaColumn;
  isFirst: boolean;
  onClose: () => void;
}): ReactNode {
  const tracks = tracksFor(column.items.length);

  return (
    <div
      className={isFirst ? "min-w-0" : "min-w-0 border-l border-slate-200/70 pl-2"}
    >
      <p className="px-2.5 pb-1.5 pt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
        {column.heading}
      </p>

      <div
        className="grid gap-x-0.5"
        style={{ gridTemplateColumns: `repeat(${tracks}, minmax(0, 1fr))` }}
      >
        {column.items.map((item, i) => (
          <DropdownItem
            key={item.label}
            item={item}
            i={i}
            isMultiCol
            onClose={onClose}
          />
        ))}
      </div>
    </div>
  );
}

function MegaPanel({ columns, isOpen, onClose }: MegaPanelProps): ReactNode {
  const tracks = columns.map((col) => tracksFor(col.items.length));
  const totalTracks = tracks.reduce((sum, n) => sum + n, 0);

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.22, ease: SMOOTH_EASE }}
          // pt-3.5 (not mt-3.5) so the gap between the pill and the panel is
          // still part of the hover target — the pointer can cross it without
          // tripping the close timer.
          className="absolute left-1/2 top-0 z-50 -translate-x-1/2 pt-3.5"
          style={{
            // Grow with the data, but never past the pill it hangs from — the
            // wrapper is `inset-x-0` on the pill, so 100% here is the pill's
            // own width and the panel can't reach the viewport edge. (100vw
            // would be wrong: on Windows it counts the scrollbar.) Past that
            // cap the tracks just share a narrower panel.
            width: `min(100%, ${totalTracks * MEGA_TRACK_REM + 1.5}rem)`,
          }}
        >
          <div className="relative overflow-hidden rounded-[22px] border border-slate-200/70 bg-white p-2 shadow-[0_20px_48px_rgba(126,54,232,0.12),0_6px_20px_rgba(0,0,0,0.06)]">
            <div
              className="grid gap-x-1"
              // Each column claims as many fr units as it has tracks, so every
              // item ends up the same width no matter how the lists grow.
              style={{
                gridTemplateColumns: tracks.map((n) => `${n}fr`).join(" "),
              }}
            >
              {columns.map((column, i) => (
                <MegaColumnBlock
                  key={column.key}
                  column={column}
                  isFirst={i === 0}
                  onClose={onClose}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────────────────────── mobile nav item ───────────────────────── */

function MobileSubLink({
  sub,
  onClick,
}: {
  sub: DropdownItem;
  onClick: () => void;
}): ReactNode {
  const Icon = sub.icon;

  return (
    <Link
      href={sub.href}
      onClick={(e) => {
        if (isPdfHref(sub.href)) openLeadMagnetGate(e);
        onClick();
      }}
      {...(isPdfHref(sub.href)
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="group flex items-center gap-3 rounded-lg px-3 py-2 transition-all duration-200 hover:bg-white hover:shadow-sm"
    >
      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-galva-100 text-galva-600 transition-all duration-200 group-hover:bg-galva-600 group-hover:text-white">
        <Icon className="h-3 w-3" />
      </div>
      <span className="text-[12px] font-medium text-slate-600 transition-colors duration-200 group-hover:text-slate-900">
        {sub.label}
      </span>
    </Link>
  );
}

function MobileNavItem({
  item,
  idx,
  isOpen,
  onToggle,
  onClick,
}: MobileNavItemProps): ReactNode {
  // Mega items have no flat `dropdown`; their entries live under column
  // headings, which the accordion keeps so the two groups stay distinguishable.
  const hasDropdown =
    Boolean(item.dropdown?.length) || Boolean(item.mega?.length);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.03, duration: 0.22, ease: SMOOTH_EASE }}
    >
      {hasDropdown ? (
        <div className="overflow-hidden rounded-2xl">
          <button
            onClick={onToggle}
            className="group flex w-full items-center justify-between rounded-2xl px-4 py-2.5 text-left transition-all duration-200 hover:bg-galva-50/70 active:scale-[0.99]"
          >
            <span className="text-[13.5px] font-semibold text-slate-700 transition-colors duration-200 group-hover:text-galva-600">
              {item.label}
            </span>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={FAST_SPRING}
              className={`flex h-5 w-5 items-center justify-center rounded-full transition-colors duration-200 ${
                isOpen ? "bg-galva-100" : "bg-slate-100/80"
              }`}
            >
              <ChevronDown
                className={`h-3.5 w-3.5 transition-colors duration-200 ${
                  isOpen ? "text-galva-600" : "text-slate-500"
                }`}
              />
            </motion.div>
          </button>

          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                className="overflow-hidden"
              >
                <div className="mx-2 mb-2 space-y-0.5 rounded-xl border border-galva-100/60 bg-galva-50/40 p-1.5">
                  {item.mega
                    ? item.mega.map((column, colIdx) => (
                        <div key={column.key}>
                          <p
                            className={`px-3 pb-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-galva-400/90 ${
                              colIdx === 0
                                ? "pt-1"
                                : "mt-1.5 border-t border-galva-100/70 pt-2.5"
                            }`}
                          >
                            {column.heading}
                          </p>
                          {column.items.map((sub) => (
                            <MobileSubLink
                              key={sub.label}
                              sub={sub}
                              onClick={onClick}
                            />
                          ))}
                        </div>
                      ))
                    : item.dropdown?.map((sub) => (
                        <MobileSubLink
                          key={sub.label}
                          sub={sub}
                          onClick={onClick}
                        />
                      ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <Link
          href={item.href}
          onClick={onClick}
          className="group flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-200 hover:bg-galva-50/70"
        >
          <span className="text-[13.5px] font-semibold text-slate-700 transition-colors duration-200 group-hover:text-galva-600">
            {item.label}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 text-galva-400 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
        </Link>
      )}
    </motion.div>
  );
}

/* ───────────────────────── navbar ───────────────────────── */

export default function Navbar(): ReactNode {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(
    null,
  );
  const navRef = useRef<HTMLElement | null>(null);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  /**
   * The progress bar is bound to the motion value directly rather than mirrored
   * into React state.
   *
   * Reading `scrollYProgress` into `useState` meant every scroll frame
   * re-rendered this component — and this component is the whole navigation:
   * six dropdowns and a mega panel, re-reconciled sixty times a second to move
   * one 2.5px bar. Handing the motion value to `style` lets Framer Motion write
   * the transform outside React's render cycle, which is what it is for.
   */
  const { scrollYProgress } = useScroll();

  /**
   * `scrolled` is a threshold, not a position: it flips twice per visit rather
   * than once per frame, so React state is the right home for it. Reading
   * `scrollY` in a passive listener is cheap — it is a cached value, not a
   * layout — and the setter short-circuits when the boolean has not changed.
   */
  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent): void => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setMobileOpen(false);
        setMobileOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Escape dismisses whichever menu is open — the only keyboard-reachable way
  // out of a panel that opens on focus.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key !== "Escape") return;
      setOpenDropdown(null);
      setMobileOpen(false);
      setMobileOpenDropdown(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Close the mobile menu when an in-page hash link is tapped. ScrollToHash
  // intercepts those clicks in capture phase + stopPropagation(), so the links'
  // own onClick (which closes the menu) never fires on same-page navigation.
  useEffect(() => {
    const close = (): void => {
      setMobileOpen(false);
      setMobileOpenDropdown(null);
    };
    window.addEventListener(IN_PAGE_NAV_EVENT, close);
    return () => window.removeEventListener(IN_PAGE_NAV_EVENT, close);
  }, []);

  const openMenu = useCallback((label: string): void => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setOpenDropdown(label);
  }, []);

  const closeMenu = useCallback((): void => {
    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 100);
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[100] h-[2.5px] origin-left bg-gradient-to-r from-bolt-500 via-peri-500 to-galva-500"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Header */}
      <motion.header
        ref={navRef}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: SMOOTH_EASE }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 lg:px-8"
      >
        {/* ── Pill container ── */}
        <motion.div
          animate={{
            height: scrolled ? 54 : 66,
            backgroundColor:
              scrolled || mobileOpen
                ? "rgba(255, 255, 255, 0.98)"
                : "rgba(255, 255, 255, 0.90)",
            boxShadow: scrolled
              ? "0 8px 32px -4px rgba(126,54,232,0.14), 0 2px 12px -2px rgba(0,0,0,0.07), 0 0 0 1px rgba(126,54,232,0.07)"
              : "0 4px 24px rgba(126,54,232,0.07), 0 1px 8px rgba(0,0,0,0.05), 0 0 0 1px rgba(148,163,184,0.18)",
          }}
          transition={{ duration: 0.4, ease: SMOOTH_EASE }}
          className="relative mx-auto flex max-w-7xl items-center justify-between rounded-full border border-slate-200/70 px-4.5 backdrop-blur-2xl"
        >
          {/* ── Logo ── */}
          <Link
            href="/"
            className="group relative z-20 flex items-center pl-0.5"
          >
            <motion.div
              animate={{ scale: scrolled ? 0.88 : 1 }}
              transition={{ duration: 0.3 }}
              className="origin-left"
            >
              {/* The wordmark is used as-is, with no tagline rendered beneath
                  it. GALVA.AI's artwork already carries its own descender line
                  ("SWISS ELECTROPLATING AI") and it is legible at this size, so
                  adding a second line of live text would give the lockup two
                  competing taglines rather than one designed unit. */}
              <Image
                src={navData.brand.logoSrc}
                alt={navData.brand.logoAlt}
                // Intrinsic size of the wordmark asset — keeps next/image's
                // aspect box right so the header can't shift on load.
                width={520}
                height={150}
                priority
                // Without `sizes`, next/image ships a far larger cut for a
                // ~130px slot, and the downscale smears the fine strokes.
                sizes="(min-width: 640px) 140px, 120px"
                className="h-9 w-auto transition-opacity duration-300 group-hover:opacity-80 sm:h-10"
              />
            </motion.div>
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="absolute inset-x-0 top-1/2 mx-auto hidden w-fit -translate-y-1/2 items-center gap-0.5 xl:flex">
            {NAV_ITEMS.map((item) => {
              const hasDropdown =
                Boolean(item.dropdown?.length) || Boolean(item.mega?.length);
              const isOpen = openDropdown === item.label;

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => openMenu(item.label)}
                  onMouseLeave={closeMenu}
                  onFocus={() => openMenu(item.label)}
                >
                  {hasDropdown ? (
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                      className="nav-underline-item group relative flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-medium text-slate-600 transition-colors duration-200 hover:text-galva-600"
                    >
                      <span>{item.label}</span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={FAST_SPRING}
                      >
                        <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition-colors duration-200 group-hover:text-galva-500" />
                      </motion.div>
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className="nav-underline-item group relative block whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-medium text-slate-600 transition-colors duration-200 hover:text-galva-600"
                    >
                      <span>{item.label}</span>
                    </Link>
                  )}

                  {hasDropdown && item.dropdown && (
                    <div
                      onMouseEnter={() => openMenu(item.label)}
                      onMouseLeave={closeMenu}
                    >
                      <NavDropdown
                        items={item.dropdown}
                        isOpen={isOpen}
                        onClose={() => setOpenDropdown(null)}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* ── Desktop mega panels ──
              Mounted as a sibling of <nav>, so they centre on the pill (which
              is itself centred and width-capped) instead of on their trigger.
              A panel this wide, hung off an off-centre trigger, would spill
              past the viewport edge on smaller laptops. */}
          {MEGA_ITEMS.map((item) => (
            <div
              key={item.label}
              // A zero-height strip spanning the pill, parked just under it.
              // Absolute so it stays out of the pill's flex row (an in-flow
              // sibling would re-split `justify-between` and drag the CTAs
              // off-centre), and full-width so the panel can centre on it.
              className="absolute inset-x-0 top-full hidden xl:block"
              onMouseEnter={() => openMenu(item.label)}
              onMouseLeave={closeMenu}
              onFocus={() => openMenu(item.label)}
            >
              <MegaPanel
                columns={item.mega ?? []}
                isOpen={openDropdown === item.label}
                onClose={() => setOpenDropdown(null)}
              />
            </div>
          ))}

          {/* ── Desktop CTA ── */}
          <div className="hidden items-center gap-2 xl:flex pr-0.5">
            <motion.a
              whileHover={{ scale: 1.025, y: -0.5 }}
              whileTap={{ scale: 0.975 }}
              animate={{
                paddingTop: scrolled ? "6px" : "8px",
                paddingBottom: scrolled ? "6px" : "8px",
                fontSize: scrolled ? "14.5px" : "15px",
              }}
              transition={FAST_SPRING}
              href={navData.login.href}
              className="rounded-full border border-peri-200 bg-peri-50/60 px-4.5 font-semibold text-peri-600 shadow-sm transition-colors hover:border-peri-300 hover:bg-peri-100/80 hover:text-peri-700"
            >
              {navData.login.label}
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.025, y: -0.5 }}
              whileTap={{ scale: 0.975 }}
              animate={{
                paddingTop: scrolled ? "6px" : "8px",
                paddingBottom: scrolled ? "6px" : "8px",
                fontSize: scrolled ? "14.5px" : "15px",
              }}
              transition={FAST_SPRING}
              href={navData.cta.href}
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-bolt-500 via-peri-500 to-galva-500 px-4.5 font-semibold text-white shadow-[0_6px_20px_rgba(87,79,224,0.32),0_2px_8px_rgba(126,54,232,0.18)]"
            >
              {/* Shimmer sweep */}
              <div className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative z-10 flex items-center gap-1.5">
                {navData.cta.label}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </motion.a>
          </div>

          {/* ── Hamburger → Cross ── */}
          <button
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setMobileOpenDropdown(null); // Clear open menus when closing container
            }}
            aria-label="Toggle menu"
            className="relative z-[90] flex h-8.5 w-8.5 items-center justify-center rounded-xl transition-all duration-300 xl:hidden hover:bg-galva-50"
          >
            <div className="relative flex h-3 w-4 flex-col justify-between">
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                transition={TOGGLE_SPRING}
                className="h-[2px] w-4 origin-center rounded-full bg-slate-700"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { opacity: 0, scale: 0 }
                    : { opacity: 1, scale: 1 }
                }
                transition={{ duration: 0.15 }}
                className="h-[2px] w-4 rounded-full bg-slate-700"
              />
              <motion.span
                animate={
                  mobileOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }
                }
                transition={TOGGLE_SPRING}
                className="h-[2px] w-4 origin-center rounded-full bg-slate-700"
              />
            </div>
          </button>

          {/* ── Mobile dropdown ── */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                className="absolute right-1 top-[70px] z-50 w-full max-w-[270px] overflow-hidden rounded-[24px] border border-slate-200/70 bg-white p-2.5 shadow-[0_20px_50px_rgba(126,54,232,0.13),0_6px_20px_rgba(0,0,0,0.07)] xl:hidden"
              >
                <div className="max-h-[55vh] space-y-0.5 overflow-y-auto pr-0.5">
                  {NAV_ITEMS.map((item, idx) => (
                    <MobileNavItem
                      key={item.label}
                      item={item}
                      idx={idx}
                      isOpen={mobileOpenDropdown === item.label}
                      onToggle={() =>
                        setMobileOpenDropdown((prev) =>
                          prev === item.label ? null : item.label,
                        )
                      }
                      onClick={() => {
                        setMobileOpen(false);
                        setMobileOpenDropdown(null);
                      }}
                    />
                  ))}
                </div>

                <div className="mt-2.5 space-y-2 border-t border-slate-100 pt-2.5">
                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    transition={FAST_SPRING}
                    href={navData.login.href}
                    onClick={() => {
                      setMobileOpen(false);
                      setMobileOpenDropdown(null);
                    }}
                    className="flex w-full items-center justify-center rounded-xl border border-slate-200 py-3 text-[16px] font-semibold text-slate-700 transition-colors hover:border-peri-300 hover:text-peri-600"
                  >
                    {navData.login.label}
                  </motion.a>
                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    transition={FAST_SPRING}
                    href={navData.cta.href}
                    onClick={() => {
                      setMobileOpen(false);
                      setMobileOpenDropdown(null);
                    }}
                    className="group relative flex w-full items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-gradient-to-r from-bolt-500 to-galva-500 py-3 text-[16px] font-semibold text-white shadow-lg shadow-peri-500/20"
                  >
                    <div className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    <span className="relative z-10">{navData.cta.label}</span>
                    <Sparkles className="relative z-10 h-3.5 w-3.5" />
                  </motion.a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.header>
    </>
  );
}

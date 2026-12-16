"use client";

/**
 * SocialDock ─ the magnetic social row in the footer.
 *
 * This is the only interactive part of the footer, and it lives in its own
 * file so it can be the only part that ships JavaScript. The footer sits at
 * the bottom of every route; marking the whole of it `"use client"` meant the
 * link columns, the contact block and the legal bar were all hydrating on
 * every page load to support one hover effect nobody has reached yet.
 *
 * It mirrors macOS-style dock magnification: the icon nearest the cursor
 * grows, its neighbours grow a little, and a tooltip rises above the hovered
 * icon. Framer Motion `useMotionValue` + distance-based `useTransform` +
 * `useSpring`; honours `prefers-reduced-motion`.
 *
 * The brand glyphs are inline SVGs because lucide-react 1.x no longer ships
 * brand marks. Each inherits `currentColor`, so colour stays with the button.
 */

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import footerData from "@/data/footer.json";

/* ───────────────────────── brand social icons ───────────────────────── */
/* Inline SVGs (lucide-react 1.x no longer ships brand marks). Each inherits
   `currentColor`, so colour is controlled by the button's text class. */

const SOCIAL_ICONS: Record<string, ReactNode> = {
  /* X (formerly Twitter). The mark is the wordless glyph, which is what the
     brand guidelines permit third parties to use. */
  x: (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-1/2 w-1/2"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  ),
  linkedin: (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-1/2 w-1/2"
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.6 8.65 22 11 22 14.1V21h-4v-6.1c0-1.46-.03-3.34-2.03-3.34-2.03 0-2.34 1.59-2.34 3.23V21h-4V9Z" />
    </svg>
  ),
  youtube: (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-1/2 w-1/2"
    >
      <path d="M23.5 6.9a3 3 0 0 0-2.11-2.12C19.5 4.25 12 4.25 12 4.25s-7.5 0-9.39.53A3 3 0 0 0 .5 6.9 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.1 3 3 0 0 0 2.11 2.12c1.89.53 9.39.53 9.39.53s7.5 0 9.39-.53a3 3 0 0 0 2.11-2.12A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.1ZM9.6 15.5v-7l6.2 3.5-6.2 3.5Z" />
    </svg>
  ),
  facebook: (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-1/2 w-1/2"
    >
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  ),
  instagram: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-1/2 w-1/2"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
    </svg>
  ),
};

/* ───────────────────────── magnetic social dock ───────────────────────── */
/* macOS-style magnification: each icon is a circle that scales up toward the
   cursor — biggest directly under it, neighbours a little larger — smoothed by
   a spring. The container has a LOCKED height with `overflow-visible`, so the
   box itself never grows taller; the enlarged icon simply rises out of the
   pill. Only the horizontal spread changes. */

const ICON_BASE = 44; // resting diameter of every icon (px)
const ICON_MAX = 62; // diameter directly under the cursor (px)
const RANGE = 150; // how far (px) the cursor's influence reaches

const DOCK_SPRING = { mass: 0.22, stiffness: 150, damping: 15 } as const;

function DockIcon({
  iconKey,
  label,
  href,
  mouseX,
}: {
  iconKey: string;
  label: string;
  href: string;
  mouseX: MotionValue<number>;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  // Signed horizontal distance from the cursor to this icon's centre.
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return RANGE + 1;
    return val - (bounds.x + bounds.width / 2);
  });

  // Diameter scales with proximity; width === height so it stays a circle.
  const sizeSync = useTransform(
    distance,
    [-RANGE, 0, RANGE],
    [ICON_BASE, ICON_MAX, ICON_BASE],
  );
  const size = useSpring(sizeSync, DOCK_SPRING);

  // A real profile is external and opens in a new tab so the site stays up; the
  // placeholder hrefs in footer.json are internal paths and must route normally.
  const isExternal = href.startsWith("http");

  return (
    <Link
      ref={ref}
      href={href}
      aria-label={label}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex shrink-0 items-center justify-center outline-none"
    >
      {/* Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute -top-11 whitespace-nowrap rounded-md border border-white/10 bg-galva-950 px-2.5 py-1 text-xs font-medium text-white shadow-lg"
          >
            {label}
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-white/10 bg-galva-950" />
          </motion.span>
        )}
      </AnimatePresence>

      <motion.span
        style={{ width: size, height: size }}
        className="flex items-center justify-center rounded-full border border-white/10 bg-white/8 text-white/65 transition-colors duration-300 hover:border-white/30 hover:bg-white/15 hover:text-white"
      >
        {SOCIAL_ICONS[iconKey]}
      </motion.span>
    </Link>
  );
}

function SocialDock() {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(Infinity);

  return (
    <div
      onMouseMove={(e) => {
        if (!shouldReduceMotion) mouseX.set(e.clientX);
      }}
      onMouseLeave={() => mouseX.set(Infinity)}
      // Locked height + overflow-visible: the box never grows taller — the
      // magnified icon rises out of the pill instead.
      className="flex h-19 w-fit items-center gap-2.5 overflow-visible rounded-3xl border border-white/10 bg-white/3 px-4 backdrop-blur-sm"
    >
      {footerData.socials.map((s) => (
        <DockIcon
          key={s.iconKey}
          iconKey={s.iconKey}
          label={s.label}
          href={s.href}
          mouseX={mouseX}
        />
      ))}
    </div>
  );
}

export default SocialDock;

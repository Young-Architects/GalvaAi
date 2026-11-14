"use client";

/**
 * Footer — the site-wide footer rendered on every route (mounted once in the
 * root layout, after the page `children`).
 *
 * Structure:
 *  - Brand block: logo mark (matches the Navbar), subheading, tagline, the
 *    contact line, and a magnetic social "dock".
 *  - Four link columns (Solutions / Features / Resources / Quick Links).
 *  - A bottom bar: copyright + legal links.
 *
 * Data-driven: every string, link, and social handle comes from
 * `src/data/footer.json`. Socials carry a string `iconKey` mapped to an inline
 * brand SVG via `SOCIAL_ICONS` below (lucide-react 1.x removed brand glyphs, so
 * the marks are hand-rolled) — the JSON stays serialisable and React-free, and
 * can move to Strapi untouched.
 *
 * The social dock mirrors macOS-style dock magnification: the icon nearest the
 * cursor grows, its neighbours grow a little, and a tooltip rises above the
 * hovered icon. Built with Framer Motion (`useMotionValue` + distance-based
 * `useTransform` + `useSpring`). Honours `prefers-reduced-motion`.
 */

import Image from "next/image";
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
import { Mail, Phone, MapPin } from "lucide-react";
import footerData from "@/data/footer.json";

/* ───────────────────────── brand social icons ───────────────────────── */
/* Inline SVGs (lucide-react 1.x no longer ships brand marks). Each inherits
   `currentColor`, so colour is controlled by the button's text class. */

const SOCIAL_ICONS: Record<string, ReactNode> = {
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

/* ───────────────────────── brand logo mark ───────────────────────── */
/* White variant of the brand lockup — mirrors the Navbar exactly: the wordmark
   used as-is, with no tagline rendered beneath it. GALVA.AI's artwork already
   carries its own descender line, so a second line of live text would give the
   lockup two competing taglines. The positioning line lives in the paragraph
   below instead, where it has room to say something. */

function BrandMark() {
  return (
    <Link href="/" className="group inline-flex items-center">
      <Image
        src={footerData.brand.logoSrc}
        alt={footerData.brand.logoAlt}
        width={520}
        height={150}
        sizes="(min-width: 640px) 140px, 120px"
        className="h-9 w-auto transition-opacity duration-300 group-hover:opacity-85 sm:h-10"
      />
    </Link>
  );
}

/* ───────────────────────── link column ───────────────────────── */

function LinkColumn({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold tracking-wide text-white">
        {heading}
      </h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="group inline-flex items-center text-[13.5px] text-white/55 transition-colors duration-200 hover:text-white"
            >
              <span className="h-px w-0 bg-galva-300 transition-all duration-300 group-hover:mr-2 group-hover:w-4" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────────────────── footer ───────────────────────── */

export default function Footer(): ReactNode {
  const { brand, columns, legal, contact } = footerData;

  // Updates itself every year, automatically. This is a client component, so
  // `getFullYear()` runs on the client at hydration and yields the real current
  // year even though the page is statically prerendered with a build-time year.
  // `suppressHydrationWarning` on the render below absorbs that Jan-1 rollover.
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-galva-950 to-[#070212] text-white"
    >
      {/* Ambient brand glow — the product's own purple→blue footer wash. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-gradient-to-r from-galva-700/25 to-bolt-700/25 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-14 sm:py-16 lg:px-8">
        {/* Top: brand + link columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-12">
          {/* Brand block */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-4">
            <BrandMark />
            <p className="mt-5 max-w-sm text-sm font-medium leading-relaxed text-white/70">
              {brand.subheading}
            </p>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-white/45">
              {brand.tagline}
            </p>

            {/* Contact block — the product site leads with these, so the
                marketing footer does too. */}
            <div className="mt-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
                {contact.heading}
              </p>
              <ul className="space-y-2 text-[13.5px] text-white/60">
                <li className="flex items-center gap-2.5">
                  <Mail
                    aria-hidden
                    className="h-3.5 w-3.5 shrink-0 text-galva-300"
                  />
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all transition-colors hover:text-white"
                  >
                    {contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    aria-hidden
                    className="h-3.5 w-3.5 shrink-0 text-galva-300"
                  />
                  <a
                    href={contact.phoneHref}
                    className="transition-colors hover:text-white"
                  >
                    {contact.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin
                    aria-hidden
                    className="h-3.5 w-3.5 shrink-0 text-galva-300"
                  />
                  <span>
                    {contact.companyName} · {contact.locality}
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
                Follow Us
              </p>
              <SocialDock />
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.heading} className="lg:col-span-2">
              <LinkColumn heading={col.heading} links={col.links} />
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center gap-4 border-t border-white/10 pt-6 sm:flex-row sm:justify-between">
          <p className="text-xs text-white/45" suppressHydrationWarning>
            © {year} {brand.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {legal.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-xs text-white/45 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

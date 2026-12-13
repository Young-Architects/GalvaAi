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
 * brand SVG inside `SocialDock` (lucide-react 1.x removed brand glyphs, so
 * the marks are hand-rolled) — the JSON stays serialisable and React-free, and
 * can move to Strapi untouched.
 *
 * This file is a **server component**. Everything in it is static markup, so
 * none of it needs to hydrate — and it renders on every route, which makes it
 * the wrong place to spend client JavaScript. The one interactive piece, the
 * magnetic social dock, is a client island in `SocialDock.tsx`.
 */

import Image from "next/image";
import Link from "next/link";
import { type ReactNode } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import footerData from "@/data/footer.json";
import SocialDock from "./SocialDock";
import BackToTop from "./BackToTop";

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
            {/*
              The dash is the original hover affordance and is unchanged. What
              is new is `.gv-footer-link`, which animates a -24px left margin
              in step with it — exactly the width the dash adds — so the label
              never loses measure and never rewraps mid-hover. The two values
              are a pair: see the rule in globals.css before touching either.
            */}
            <Link
              href={link.href}
              className="group gv-footer-link inline-flex items-center text-[13.5px] text-white/55 hover:text-white"
            >
              <span
                aria-hidden="true"
                className="h-px w-0 bg-galva-300 transition-all duration-300 group-hover:mr-2 group-hover:w-4 group-focus-visible:mr-2 group-focus-visible:w-4"
              />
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
      {/*
        Back-to-top, per the 11-12-2026 feedback. Mounted here because the
        footer is the one component on every route; the button itself is
        fixed-position, so it follows the visitor rather than waiting at the
        bottom of the page for them.
      */}
      <BackToTop />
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

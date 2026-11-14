/**
 * /about — the brand entity page.
 *
 * ── Why this route exists ──
 *
 * Every other page on this site sells the product to someone who already knows
 * the name. None of them answers "what is GALVA.AI?" — so there is nothing for
 * a search engine to rank against a query that is only the brand name, and
 * nothing for an AI overview or featured snippet to quote. On a coined brand
 * that collides with dozens of galvanising firms, that gap is the whole
 * problem. This page is the answer, and it is the on-page counterpart to the
 * `Organization` graph in the root layout: the same claims, in prose, on a page
 * a human can read.
 *
 * Rendered as a plain server component — no client JS, no scroll-triggered
 * animation. That is deliberate. The rest of the site initialises most content
 * at `opacity: 0` and fades it in on hydration; it works, but on the one page
 * whose entire job is to be read by a crawler, text that requires JavaScript to
 * become visible is a risk with no upside.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Mail, Phone, Quote } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import {
  breadcrumbStructuredData,
  webPageStructuredData,
  jsonLd,
} from "@/lib/structured-data";
import {
  SITE_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  LEGAL_ENTITY,
} from "@/lib/site";
import footerData from "@/data/footer.json";
import { content } from "./_data/content";

/**
 * The title leads with the brand as a bare noun — "About GALVA.AI" — and the
 * root layout's template appends the brand again, giving
 * "About GALVA.AI — GALVA.AI". That repetition is usually a mistake; here it is
 * the point. The exact string needs to appear in the one element a search
 * engine weights most heavily for a navigational query.
 *
 * The description is written to work as a SERP snippet on its own: it defines
 * the term and names the company inside the ~155 characters that render.
 */
export const metadata: Metadata = {
  title: "About GALVA.AI",
  description:
    "GALVA.AI is an AI assistant for electroplating, built by GALVA.AI GmbH in Switzerland and founded by a qualified electroplater. Learn what it is and who it is for.",
  alternates: { canonical: "/about" },
  // `openGraph` is replaced wholesale rather than merged when a page declares
  // it, so `siteName` and `locale` are repeated here — omitting them would drop
  // them from this page's tags rather than inherit the layout's.
  openGraph: {
    title: "About GALVA.AI — the electroplating assistant",
    description:
      "What GALVA.AI is, who builds it, and who it is for. A specialised AI assistant for electroplating and surface finishing, from GALVA.AI GmbH in Switzerland.",
    url: "/about",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
};

export default function AboutPage() {
  const socials = footerData.socials;

  return (
    <main className="min-h-screen bg-white">
      {/* AboutPage + BreadcrumbList. `about`/`mainEntity` both point at the
          Organization node declared in the root layout, which is what states
          that this page's subject *is* the company called GALVA.AI. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            webPageStructuredData({
              path: "/about",
              name: "About GALVA.AI",
              description: content.definition,
              type: "AboutPage",
              about: "organization",
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbStructuredData([{ name: "About", path: "/about" }]),
          ),
        }}
      />

      {/* ── Definition ───────────────────────────────────────────────────
          H1 and first paragraph both contain the exact brand string. */}
      <section className="flex flex-col items-center justify-center bg-gradient-to-b from-galva-50 to-white px-6 py-28 text-center">
        <span className="mb-4 inline-block rounded-full bg-galva-100 px-4 py-1.5 text-[14px] font-semibold uppercase tracking-widest text-galva-600">
          {content.eyebrow}
        </span>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          {content.headline.pre}{" "}
          <span className="text-galva-600">{content.headline.accent}</span>
          {content.headline.post}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          {content.definition}
        </p>
      </section>

      {/* ── Name + maker ─────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h2 className="mb-3 text-xl font-bold text-slate-900">
              {content.spelling.heading}
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              {content.spelling.body}
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-xl font-bold text-slate-900">
              {content.maker.heading}
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              {content.maker.body}
            </p>
            <Link
              href={content.maker.linkHref}
              className="mt-3 inline-block text-sm font-semibold text-galva-600 underline underline-offset-4 hover:text-galva-700"
            >
              {content.maker.linkLabel} →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Founder ──────────────────────────────────────────────────────
          The portrait and signature are the product site's own assets, reused
          here so the two surfaces tell one story. The quote is the founder's
          published statement, not marketing copy written for him. */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <div className="grid items-start gap-10 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-12">
            <div className="mx-auto w-full max-w-[180px]">
              <div className="relative overflow-hidden rounded-3xl bg-galva-100 shadow-[0_18px_44px_-20px_rgba(74,26,140,0.45)]">
                <Image
                  src="/assets/Patrik_picture.png"
                  alt={`${LEGAL_ENTITY.founder}, ${LEGAL_ENTITY.founderRole}`}
                  width={1000}
                  height={1200}
                  sizes="180px"
                  className="h-auto w-full object-cover"
                />
              </div>
              <Image
                src="/assets/Signature.png"
                alt=""
                width={300}
                height={120}
                sizes="140px"
                aria-hidden
                className="mt-4 h-auto w-[140px] opacity-80"
              />
            </div>

            <div>
              <h2 className="mb-3 text-xl font-bold text-slate-900">
                {content.founder.heading}
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                {content.founder.body}
              </p>

              <blockquote className="relative mt-6 rounded-2xl border border-galva-200/70 bg-white px-6 py-5 shadow-sm">
                <Quote
                  aria-hidden
                  className="absolute -top-3 left-5 h-6 w-6 rounded-full bg-grad-deep p-1.5 text-white"
                />
                <p className="text-[15px] font-medium italic leading-relaxed text-slate-700">
                  {content.founder.quote}
                </p>
                <footer className="mt-3 text-[13px] font-semibold not-italic text-galva-600">
                  {content.founder.attribution}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ── Audience ─────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-6 py-14">
        <h2 className="mb-3 text-xl font-bold text-slate-900">
          {content.built.heading}
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          {content.built.body}
        </p>
      </section>

      {/* ── Capabilities ─────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className="mb-10 text-center text-2xl font-bold text-slate-900">
          {content.capabilities.heading}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.capabilities.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="mb-2 text-base font-semibold text-slate-800">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-500">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Limits ───────────────────────────────────────────────────────
          Published deliberately. A page that only sells is a page a careful
          buyer discounts, and for a tool that answers chemistry questions
          stating the boundary is the responsible thing to do. */}
      <section className="border-t border-slate-200 bg-galva-950">
        <div className="mx-auto max-w-3xl px-6 py-14">
          <h2 className="mb-5 text-xl font-bold text-white">
            {content.limits.heading}
          </h2>
          <ul className="space-y-4">
            {content.limits.items.map((item) => (
              <li key={item} className="flex gap-3">
                <Check
                  aria-hidden
                  className="mt-1 h-4 w-4 shrink-0 text-mint-400"
                  strokeWidth={3}
                />
                <span className="text-[15px] leading-relaxed text-galva-100/80">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Official channels ────────────────────────────────────────────
          The same URLs the Organization schema emits as `sameAs`, rendered as
          real links. Structured data corroborated by visible links on the page
          is stronger than structured data alone — and these are read from the
          same footer.json the schema reads, so the two can never disagree. */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-3xl px-6 py-14">
          <h2 className="mb-3 text-xl font-bold text-slate-900">
            {content.connect.heading}
          </h2>
          <p className="mb-6 text-base leading-relaxed text-slate-600">
            {content.connect.body}
          </p>

          <ul className="flex flex-wrap gap-3">
            {socials.map((social) => (
              <li key={social.label}>
                <Link
                  href={social.href}
                  {...(social.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener" }
                    : {})}
                  className="inline-block rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-galva-400 hover:text-galva-700"
                >
                  GALVA.AI on {social.label}
                </Link>
              </li>
            ))}
          </ul>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Mail aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-galva-500" />
              <div>
                <dt className="text-[13px] font-semibold uppercase tracking-wider text-slate-500">
                  Email
                </dt>
                <dd className="mt-0.5 text-[15px] text-slate-700">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="break-all font-medium text-galva-700 underline underline-offset-2 hover:text-galva-900"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone
                aria-hidden
                className="mt-0.5 h-5 w-5 shrink-0 text-galva-500"
              />
              <div>
                <dt className="text-[13px] font-semibold uppercase tracking-wider text-slate-500">
                  Phone
                </dt>
                <dd className="mt-0.5 text-[15px] text-slate-700">
                  <a
                    href="tel:+41775218015"
                    className="font-medium text-galva-700 underline underline-offset-2 hover:text-galva-900"
                  >
                    {CONTACT_PHONE}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          {content.cta.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
          {content.cta.body}
        </p>
        <div className="mt-8 flex justify-center">
          <MagneticButton
            href={content.cta.href}
            variant="primary"
            className="rounded-full px-7 py-3 shadow-lg shadow-galva-500/30"
          >
            {content.cta.label}
          </MagneticButton>
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Or see{" "}
          <Link
            href="/pricing"
            className="font-semibold text-galva-600 underline underline-offset-4"
          >
            GALVA.AI pricing
          </Link>
          .
        </p>
      </section>
    </main>
  );
}

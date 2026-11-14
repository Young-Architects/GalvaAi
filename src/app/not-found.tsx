/**
 * 404 — the catch-all for an unmatched route.
 *
 * Rendered as a plain server component. A 404 is reached by someone who is
 * already slightly lost, often from a stale link; it should paint instantly and
 * work without JavaScript, so there is no entrance animation and no client
 * bundle. The useful part of a 404 is the set of exits, which is why most of
 * the page is links rather than apology.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "That page does not exist. Browse the GALVA.AI solutions, pricing and resources instead.",
  // A 404 must never be indexed: it has no content of its own, and an indexed
  // 404 competes with the real pages for the same queries.
  robots: { index: false, follow: true },
};

const EXITS = [
  {
    href: "/",
    label: "Home",
    desc: "What GALVA.AI is and who it is for",
  },
  {
    href: "/solutions",
    label: "Solutions",
    desc: "Job shops, plants and training providers",
  },
  {
    href: "/pricing",
    label: "Pricing",
    desc: "Personal, Personal Pro and Corporate",
  },
  {
    href: "/resources",
    label: "Resources",
    desc: "Whitepapers, case studies and the blog",
  },
] as const;

export default function NotFound() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-canvas-50 via-canvas-100 to-canvas-200">
      {/* Masked dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(126,54,232,0.14) 1.2px, transparent 1.2px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 70% 55% at 50% 30%, #000 10%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 55% at 50% 30%, #000 10%, transparent 70%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-1/4 h-[26rem] w-[26rem] rounded-full bg-galva-300/15 blur-[100px]" />
        <div className="absolute -right-24 bottom-1/4 h-[22rem] w-[22rem] rounded-full bg-bolt-300/15 blur-[90px]" />
      </div>

      <section className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 pb-20 pt-32 text-center sm:pt-36 lg:px-8">
        <p className="mb-4 text-[13px] font-bold uppercase tracking-[0.28em] text-galva-500">
          Error 404
        </p>

        <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          <span className="bg-grad-tri bg-clip-text text-transparent">
            This page isn&rsquo;t in the library
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-base font-medium leading-relaxed text-slate-600 sm:text-[17px]">
          The link may be out of date, or the page may have moved. Everything
          GALVA.AI publishes is one of the four doors below.
        </p>

        <div className="mt-9">
          <MagneticButton
            href="/"
            variant="primary"
            className="rounded-full px-7 py-3.5 shadow-lg shadow-galva-300/40"
            icon={<Home className="h-4 w-4" />}
            iconPosition="left"
          >
            Back to Home
          </MagneticButton>
        </div>

        {/* Exits */}
        <nav
          aria-label="Where to go instead"
          className="mt-12 grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-2"
        >
          {EXITS.map((exit) => (
            <Link
              key={exit.href}
              href={exit.href}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/70 px-5 py-4 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-galva-200 hover:shadow-[0_12px_32px_rgba(126,54,232,0.12)]"
            >
              <span className="min-w-0">
                <span className="block text-[14.5px] font-bold text-slate-900 transition-colors group-hover:text-galva-700">
                  {exit.label}
                </span>
                <span className="mt-0.5 block text-[12.5px] text-slate-500">
                  {exit.desc}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 -translate-x-1 text-galva-400 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
            </Link>
          ))}
        </nav>
      </section>
    </main>
  );
}

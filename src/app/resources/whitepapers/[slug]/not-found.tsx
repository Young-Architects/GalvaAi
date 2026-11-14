/**
 * 404 for an unknown whitepaper slug.
 *
 * A library-local 404 rather than the site-wide one, because the useful exit
 * from "this whitepaper does not exist" is the whitepaper index — not the home
 * page.
 */
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { library, notFound as copy } from '../_data/content';

export default function WhitepaperNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-[13px] font-bold uppercase tracking-[0.28em] text-galva-500">
        {copy.eyebrow}
      </p>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {copy.heading}
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
        {copy.body}
      </p>
      <Link
        href={library.basePath}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-grad-deep px-6 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(126,54,232,0.32)] transition-transform hover:scale-[1.02]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {copy.cta}
      </Link>
    </main>
  );
}

/**
 * ResourceHero — the gradient header at the top of every resource listing
 * (blogs, case studies, whitepapers).
 *
 * Shared so the three libraries keep one header. The optional search field is
 * the only variable part: it is a client island dropped into an otherwise
 * server-rendered header.
 */

import ResourceSearch, { type ResourceSearchCopy } from './ResourceSearch';

interface Props {
  eyebrow: string;
  heading: string;
  headingAccent: string;
  intro: string;
  /** Omit to render the header with no search field. */
  search?: {
    basePath: string;
    initialQuery: string;
    copy: ResourceSearchCopy;
  };
}

export default function ResourceHero({
  eyebrow,
  heading,
  headingAccent,
  intro,
  search,
}: Props) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-galva-50/80 via-bolt-50/40 to-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-galva-200/40 via-peri-200/40 to-bolt-200/40 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-16 text-center sm:px-6 lg:px-8">
        <p className="text-[16px] font-bold uppercase tracking-[0.2em] text-galva-600">
          {eyebrow}
        </p>
        <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          {heading}{' '}
          <span className="bg-grad-tri bg-clip-text text-transparent">
            {headingAccent}
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
          {intro}
        </p>

        {search && (
          /* Last in the DOM so the reading order stays title → intro → search,
             and so it is the last thing a screen reader meets in the header.
             It only lifts into the top-right corner at xl, where the heading
             (max-w-3xl, centred) leaves genuine room beside it; below that it
             sits centred under the intro, where it can never collide. */
          <div className="mx-auto mt-8 w-full max-w-md xl:absolute xl:right-8 xl:top-8 xl:mt-0 xl:w-[21rem] 2xl:w-[23rem]">
            <ResourceSearch
              basePath={search.basePath}
              initialQuery={search.initialQuery}
              {...search.copy}
            />
          </div>
        )}
      </div>
    </header>
  );
}

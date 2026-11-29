"use client";

/**
 * PluginsSection — "Plug it into the places the work already lives."
 * (id="plugins")
 *
 * ── Why the tiles name categories and not products ──
 *
 * The obvious version of this band is a wall of third-party logos, and it is
 * the wrong one for three reasons. It promises named integrations on a
 * schedule GALVA does not control; it needs each of those companies' trademark
 * permission to be done properly; and it dates the page every time one of them
 * rebrands. A buyer is checking whether the category they care about is
 * covered — "can it read our drive, can it reach our ticketing" — and the
 * category answers that without writing a cheque the roadmap has to honour.
 *
 * A clean 3x3 at desktop is deliberate: nine tiles that fill the grid exactly
 * read as a considered set rather than as however many logos were available.
 *
 * Copy comes from `../_data/content.ts -> plugins`.
 */

import { motion } from "framer-motion";
import { platformPage } from "../_data/content";
import { Band, BandHeader, Icon, PointGrid, fadeUp } from "./shared";

const { plugins } = platformPage;

export default function PluginsSection() {
  return (
    <Band
      id="plugins"
      className="bg-gradient-to-b from-canvas-50 via-canvas-100 to-canvas-200"
      decor={
        <div className="absolute -right-28 top-1/4 h-[26rem] w-[26rem] rounded-full bg-bolt-300/10 blur-[100px]" />
      }
    >
      <BandHeader
        id="plugins"
        eyebrow={plugins.eyebrow}
        status={plugins.status}
        heading={plugins.heading}
        lede={plugins.lede}
        body={plugins.body}
      />

      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {plugins.categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            {...fadeUp(0.03 + i * 0.045)}
            className="group relative overflow-hidden rounded-2xl border border-slate-900/[0.06] bg-white/75 p-4 text-center shadow-[0_2px_14px_rgba(29,16,56,0.05)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-galva-300/60 hover:shadow-[0_14px_34px_-18px_rgba(126,54,232,0.45)] sm:p-5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-galva-400/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-galva-500/12 to-bolt-600/5 text-galva-600 ring-1 ring-inset ring-slate-900/[0.04] transition-transform duration-300 group-hover:scale-110">
              <Icon name={cat.iconKey} />
            </span>
            <h3 className="mt-3 text-[13.5px] font-bold leading-snug text-slate-900">
              {cat.name}
            </h3>
            <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500">
              {cat.desc}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.p
        {...fadeUp(0.1)}
        className="mx-auto mt-6 max-w-2xl text-center text-[12.5px] leading-relaxed text-slate-400"
      >
        Categories rather than logos, because what matters to a shop is whether
        the system it already pays for is reachable — not whose badge is on the
        tile. Tell us what you run and we will tell you straight where it sits.
      </motion.p>

      <PointGrid points={plugins.points} />
    </Band>
  );
}

"use client";

/**
 * ProjectsSection — "A workspace per line, per customer, per standard."
 * (id="projects")
 *
 * ── Why a mock interface rather than an illustration ──
 *
 * "Projects" is the one capability on this page that a buyer has almost
 * certainly already used somewhere else, so the job is not to explain the
 * concept — it is to show that GALVA.AI's version is filled with *their*
 * nouns. A generic illustration of folders says nothing. A sidebar reading
 * "Zinc Line 2", "Hard Chrome Cell", "ASTM B633 Audit" says the product was
 * built by someone who has stood on a plating floor, which is this company's
 * entire differentiation.
 *
 * It is a static mock, not a simulation. Everything in it is `aria-hidden`
 * and inert: the copy column beside it carries the same information in text,
 * so nothing is lost to a screen reader, and there are no fake buttons for a
 * keyboard user to land on and discover do nothing.
 *
 * Content comes from `../_data/content.ts -> projects.mock`.
 */

import { motion } from "framer-motion";
import { platformPage } from "../_data/content";
import { Band, BandHeader, Icon, PointGrid, fadeUp } from "./shared";

const { projects } = platformPage;
const { mock } = projects;

export default function ProjectsSection() {
  return (
    <Band
      id="projects"
      className="bg-gradient-to-b from-canvas-50 via-canvas-100 to-canvas-200"
      decor={
        <div className="absolute -right-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-peri-300/10 blur-[110px]" />
      }
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
        {/* ── Copy ─────────────────────────────────────────────────────── */}
        <div>
          <BandHeader
            id="projects"
            align="start"
            eyebrow={projects.eyebrow}
            status={projects.status}
            heading={projects.heading}
            lede={projects.lede}
            body={projects.body}
          />
        </div>

        {/* ── Mock workspace ───────────────────────────────────────────── */}
        <motion.div
          {...fadeUp(0.1)}
          aria-hidden="true"
          className="relative select-none overflow-hidden rounded-2xl border border-slate-900/[0.08] bg-white shadow-[0_24px_70px_-30px_rgba(29,16,56,0.45)]"
        >
          {/* Window chrome */}
          <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <span className="ml-3 text-[11px] font-semibold text-slate-400">
              GALVA.AI
            </span>
          </div>

          <div className="grid grid-cols-[112px_minmax(0,1fr)] sm:grid-cols-[170px_minmax(0,1fr)]">
            {/* Sidebar */}
            <div className="border-r border-slate-100 bg-slate-50/50 p-2.5 sm:p-3">
              <p className="px-1.5 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                {mock.sidebarLabel}
              </p>
              <ul className="flex flex-col gap-1">
                {mock.items.map((item) => (
                  <li key={item.name}>
                    <div
                      className={`rounded-lg px-2 py-1.5 transition-colors ${
                        item.active
                          ? "bg-white shadow-sm ring-1 ring-galva-300/50"
                          : ""
                      }`}
                    >
                      <span
                        className={`block truncate text-[11.5px] font-semibold leading-tight ${
                          item.active ? "text-galva-700" : "text-slate-500"
                        }`}
                      >
                        {item.name}
                      </span>
                      <span className="mt-0.5 hidden truncate text-[10px] text-slate-400 sm:block">
                        {item.meta}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Panel */}
            <div className="p-3.5 sm:p-5">
              <h3 className="text-[15px] font-black tracking-tight text-slate-900 sm:text-base">
                {mock.panel.title}
              </h3>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500">
                {mock.panel.subtitle}
              </p>

              <ul className="mt-4 flex flex-col gap-2">
                {mock.panel.blocks.map((block) => (
                  <li
                    key={block.label}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-900/[0.05] bg-canvas-50/70 px-3 py-2.5"
                  >
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-galva-500/12 to-peri-600/5 text-galva-600">
                      <Icon name={block.iconKey} className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                        {block.label}
                      </span>
                      <span className="mt-0.5 block text-[12px] leading-relaxed text-slate-600">
                        {block.value}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sheen along the top edge, matching the card treatment elsewhere. */}
          <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-galva-400/50 to-transparent" />
        </motion.div>
      </div>

      <PointGrid points={projects.points} />
    </Band>
  );
}

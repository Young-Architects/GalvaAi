"use client";

/**
 * SkillsSection — "Teach it the way your shop does it. Once." (id="skills")
 *
 * ── Why a list and not another card grid ──
 *
 * Three bands on this page end in the same three-up supporting grid, which is
 * fine as a closing move and fatal as the main event. The point being made
 * here is that skills are a *library* you add to, so the main visual is a
 * list: rows you could scroll forever, with the last row inviting you to write
 * the next one.
 *
 * The "Your own skill" row is the argument of the whole band, so it is styled
 * as the odd one out — dashed, tinted, and the only row that is a link. The
 * five above it are inert: they describe what ships, and a buyer clicking one
 * expecting a demo and getting nothing is worse than no affordance at all.
 *
 * Copy comes from `../_data/content.ts -> skills`.
 */

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { platformPage } from "../_data/content";
import { Band, BandHeader, Icon, PointGrid, fadeUp } from "./shared";

const { skills } = platformPage;

export default function SkillsSection() {
  return (
    <Band
      id="skills"
      className="bg-gradient-to-b from-canvas-50 via-canvas-100 to-canvas-50"
      decor={
        <div className="absolute -left-28 bottom-1/4 h-[24rem] w-[24rem] rounded-full bg-galva-300/10 blur-[100px]" />
      }
    >
      <BandHeader
        id="skills"
        eyebrow={skills.eyebrow}
        status={skills.status}
        heading={skills.heading}
        lede={skills.lede}
        body={skills.body}
      />

      <ul className="mx-auto mt-12 grid max-w-5xl gap-3 sm:gap-3.5 lg:grid-cols-2">
        {skills.items.map((skill, i) => {
          const inner = (
            <>
              <span
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                  skill.custom
                    ? "bg-grad-deep text-white shadow-md shadow-galva-600/25"
                    : "bg-gradient-to-br from-galva-500/12 to-peri-600/5 text-galva-600 ring-1 ring-inset ring-slate-900/[0.04]"
                }`}
              >
                <Icon name={skill.iconKey} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="text-[15px] font-bold leading-snug text-slate-900">
                    {skill.name}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] ${
                      skill.custom
                        ? "bg-galva-100 text-galva-700"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {skill.tag}
                  </span>
                </span>
                <span className="mt-1.5 block text-[13.5px] leading-relaxed text-slate-500">
                  {skill.desc}
                </span>
              </span>

              {skill.custom ? (
                <ArrowRight
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-galva-500 transition-transform duration-300 group-hover:translate-x-1"
                />
              ) : null}
            </>
          );

          return (
            <motion.li key={skill.name} {...fadeUp(0.04 + i * 0.05)}>
              {skill.custom ? (
                <Link
                  href="/book-a-demo"
                  className="group flex h-full items-start gap-4 rounded-2xl border border-dashed border-galva-400/60 bg-gradient-to-br from-galva-50 to-white p-4 shadow-[0_2px_14px_rgba(126,54,232,0.07)] transition-colors duration-300 hover:border-galva-500 hover:bg-galva-50 sm:p-5"
                >
                  {inner}
                </Link>
              ) : (
                <div className="group flex h-full items-start gap-4 rounded-2xl border border-slate-900/[0.06] bg-white/70 p-4 shadow-[0_2px_14px_rgba(29,16,56,0.05)] backdrop-blur-sm transition-colors duration-300 hover:border-galva-300/60 sm:p-5">
                  {inner}
                </div>
              )}
            </motion.li>
          );
        })}
      </ul>

      <PointGrid points={skills.points} />
    </Band>
  );
}

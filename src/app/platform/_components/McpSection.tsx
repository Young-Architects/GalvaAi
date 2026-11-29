"use client";

/**
 * McpSection — "It connects both ways." (id="mcp")
 *
 * ── Why this band is the closing argument ──
 *
 * Every other capability on this page is a reason to like GALVA.AI. This one
 * is the answer to the question that actually stalls the deal: what happens to
 * us if we pick you and it does not work out. Most vendors answer it badly, by
 * not answering it. The honest answer here is unusually strong — MCP is an
 * open, vendor-neutral protocol, GALVA.AI speaks it in both directions, and
 * the outbound half means the expertise is reachable from the assistants a
 * team already has open.
 *
 * So the band is built as a pair rather than a list: inbound on the left,
 * outbound on the right, a literal two-headed arrow between them, and a dark
 * panel underneath that says the quiet part out loud. The dark panel is a
 * rounded *card* inside a light section, never a dark section — a dark band
 * butted against a light one is exactly the seam that produced the black
 * hairline bug on the home page.
 *
 * Copy comes from `../_data/content.ts -> mcp`.
 */

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight, Check, Download, Upload } from "lucide-react";
import { platformPage } from "../_data/content";
import { Band, BandHeader, PointGrid, fadeUp } from "./shared";

const { mcp } = platformPage;

/** One half of the pair. The two differ only in accent and icon. */
function Direction({
  label,
  title,
  desc,
  items,
  tone,
  icon,
  delay,
}: {
  label: string;
  title: string;
  desc: string;
  items: readonly string[];
  tone: "in" | "out";
  icon: ReactNode;
  delay: number;
}) {
  const isIn = tone === "in";

  return (
    <motion.div
      {...fadeUp(delay)}
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white/80 p-5 shadow-[0_14px_44px_-26px_rgba(29,16,56,0.4)] backdrop-blur-sm sm:p-6 ${
        isIn ? "border-bolt-300/50" : "border-galva-300/50"
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] ${
          isIn
            ? "bg-gradient-to-r from-bolt-400/0 via-bolt-400/70 to-bolt-400/0"
            : "bg-gradient-to-r from-galva-400/0 via-galva-400/70 to-galva-400/0"
        }`}
      />

      <div className="flex items-center gap-2.5">
        <span
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
            isIn
              ? "bg-gradient-to-br from-bolt-500/14 to-bolt-600/5 text-bolt-600"
              : "bg-gradient-to-br from-galva-500/14 to-galva-600/5 text-galva-600"
          }`}
        >
          {icon}
        </span>
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] ${
            isIn
              ? "bg-bolt-50 text-bolt-600"
              : "bg-galva-50 text-galva-600"
          }`}
        >
          {label}
        </span>
      </div>

      <h3 className="mt-4 text-[17px] font-black leading-snug tracking-tight text-slate-900 sm:text-lg">
        {title}
      </h3>
      <p className="mt-2.5 text-[14px] leading-[1.7] text-slate-600">{desc}</p>

      <ul className="mt-5 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Check
              aria-hidden="true"
              strokeWidth={3}
              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                isIn ? "text-bolt-500" : "text-galva-500"
              }`}
            />
            <span className="text-[13px] leading-relaxed text-slate-500">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function McpSection() {
  return (
    <Band
      id="mcp"
      className="bg-gradient-to-b from-canvas-50 via-canvas-100 to-canvas-200"
      decor={
        <>
          <div className="absolute -left-24 top-1/4 h-[24rem] w-[24rem] rounded-full bg-bolt-300/10 blur-[100px]" />
          <div className="absolute -right-24 bottom-1/3 h-[24rem] w-[24rem] rounded-full bg-galva-300/10 blur-[100px]" />
        </>
      }
    >
      <BandHeader
        id="mcp"
        eyebrow={mcp.eyebrow}
        status={mcp.status}
        heading={mcp.heading}
        lede={mcp.lede}
      />

      {/* ── The pair ───────────────────────────────────────────────────── */}
      <div className="mx-auto mt-12 grid max-w-5xl items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-5">
        <Direction
          label={mcp.inbound.label}
          title={mcp.inbound.title}
          desc={mcp.inbound.desc}
          items={mcp.inbound.items}
          tone="in"
          icon={<Download className="h-5 w-5" aria-hidden="true" />}
          delay={0.06}
        />

        {/* Hinge. Decorative only — the two cards already say the direction. */}
        <motion.div
          {...fadeUp(0.12)}
          aria-hidden="true"
          className="flex items-center justify-center lg:px-1"
        >
          <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-900/[0.06] bg-white shadow-[0_8px_24px_-12px_rgba(29,16,56,0.45)]">
            <span className="absolute inset-[22%] rounded-full bg-grad-brand opacity-25 blur-md" />
            <ArrowLeftRight className="gv-bob-x relative h-5 w-5 text-galva-600" />
          </span>
        </motion.div>

        <Direction
          label={mcp.outbound.label}
          title={mcp.outbound.title}
          desc={mcp.outbound.desc}
          items={mcp.outbound.items}
          tone="out"
          icon={<Upload className="h-5 w-5" aria-hidden="true" />}
          delay={0.18}
        />
      </div>

      {/* ── The kicker ─────────────────────────────────────────────────── */}
      <motion.div
        {...fadeUp(0.1)}
        className="relative mx-auto mt-6 max-w-5xl overflow-hidden rounded-2xl p-6 text-center sm:p-8"
        style={{ backgroundImage: "var(--grad-dark-surface)" }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(126,54,232,0.35) 0%, transparent 70%)",
          }}
        />
        <h3 className="relative text-[18px] font-black tracking-tight text-white sm:text-xl">
          {mcp.kicker.title}
        </h3>
        <p className="relative mx-auto mt-3 max-w-3xl text-pretty text-[14px] leading-[1.75] text-white/70 sm:text-[15px]">
          {mcp.kicker.desc}
        </p>
      </motion.div>

      <PointGrid points={mcp.points} />
    </Band>
  );
}

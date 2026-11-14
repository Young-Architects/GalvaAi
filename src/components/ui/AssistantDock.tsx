"use client";

/**
 * AssistantDock — the chat panel docked in the hero's right column.
 *
 * ── Why this replays a script instead of calling a model ──
 *
 * The thing being sold here *is* a chat assistant, so the hero has to show one;
 * a static screenshot of a chat is a strictly worse version of a chat. But a
 * live model on a marketing page is the wrong trade: it costs an inference on
 * every page view, it needs a key in the browser's reach, and — the part that
 * actually matters for this product — it would put unreviewed chemistry advice
 * on the front page of a company whose entire pitch is that its answers are
 * verified. One hallucinated bath correction undoes the positioning.
 *
 * So the dock replays exchanges from `src/data/sections/assistant-demo.json`,
 * written and checked by a qualified plater, and says "Demo" in its own header.
 * The real assistant is one click away. Nothing here pretends to be live.
 *
 * ── Structure ──
 *
 * `AssistantDock` owns only which turn is showing. Each turn is played by a
 * `TurnPlayer` mounted with `key={turn.id}`, so advancing to the next turn
 * remounts it and its state starts fresh — rather than an effect reaching in to
 * reset three pieces of state, which is the pattern React specifically warns
 * against. Every state update inside `TurnPlayer` happens in a timer callback,
 * never synchronously in an effect body.
 *
 * Reduced motion drops straight to the finished state of each turn and lingers,
 * so the dock still reads as a live product rather than a screenshot.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useActiveInView, useAfterIdle } from "@/hooks/useEnvironment";
import { ArrowUpRight, BookOpen, Send, Sparkles } from "lucide-react";
import demo from "@/data/sections/assistant-demo.json";
import type { AssistantTurn } from "@/types";

const TURNS = demo.turns as AssistantTurn[];

/* ── Timing ──────────────────────────────────────────────────────────────── */

const TYPE_MS = 26; // per character of the question
const SETTLE_MS = 420; // beat after the question finishes typing
const THINK_MS = 900; // "consulting the library" pause
const PARAGRAPH_MS = 700; // between answer paragraphs
const ANSWER_SETTLE_MS = 400; // beat after the last paragraph lands
const HOLD_MS = 4200; // how long a finished turn stays up
const REDUCED_HOLD_MS = 6500; // longer, since nothing animates
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Phase = "typing" | "thinking" | "answering" | "holding";

/* ── Bubbles ─────────────────────────────────────────────────────────────── */

function OperatorBubble({ text, caret }: { text: string; caret: boolean }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[88%] rounded-2xl rounded-br-md bg-grad-deep px-3.5 py-2.5 text-[12.5px] font-medium leading-relaxed text-white shadow-[0_6px_18px_rgba(87,79,224,0.28)]">
        {text}
        {caret && (
          <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-white/80 align-middle" />
        )}
      </div>
    </div>
  );
}

function AssistantAvatar() {
  return (
    <span className="mb-0.5 flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-grad-deep shadow-sm">
      <Sparkles className="h-3 w-3 text-white" aria-hidden />
    </span>
  );
}

function ThinkingBubble() {
  return (
    <div className="flex items-end gap-2">
      <AssistantAvatar />
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-slate-200/80 bg-white px-3.5 py-3 shadow-sm">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="galva-typing-dot h-1.5 w-1.5 rounded-full bg-galva-500"
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        ))}
        <span className="ml-1 text-[10.5px] font-medium text-slate-400">
          Checking the library…
        </span>
      </div>
    </div>
  );
}

function AssistantBubble({
  paragraphs,
  citations,
}: {
  paragraphs: string[];
  citations?: string[];
}) {
  return (
    <div className="flex items-start gap-2">
      <AssistantAvatar />
      <div className="min-w-0 flex-1 space-y-2">
        {paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="rounded-2xl rounded-bl-md border border-slate-200/80 bg-white px-3.5 py-2.5 text-[12px] leading-relaxed text-slate-700 shadow-sm"
          >
            {p}
          </motion.p>
        ))}

        {citations && citations.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="flex flex-wrap gap-1.5 pt-0.5"
          >
            {citations.map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-1 rounded-full border border-galva-100 bg-galva-50/80 px-2 py-0.5 text-[9.5px] font-semibold text-galva-700"
              >
                <BookOpen className="h-2.5 w-2.5" aria-hidden />
                {c}
              </span>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ── One turn ────────────────────────────────────────────────────────────── */

/**
 * Plays a single exchange, then calls `onDone`.
 *
 * Mounted with `key={turn.id}` by the parent, so each turn gets a fresh
 * instance and the initial state below *is* the reset — no effect has to undo
 * the previous turn's state.
 */
function TurnPlayer({
  turn,
  instant,
  running,
  onDone,
}: {
  turn: AssistantTurn;
  instant: boolean;
  /**
   * Whether the exchange should be advancing. False freezes it mid-sentence
   * with no timer pending; flipping it back resumes from wherever it stopped,
   * because the phase and the typed-so-far string are plain state.
   */
  running: boolean;
  onDone: () => void;
}) {
  const [phase, setPhase] = useState<Phase>(instant ? "holding" : "typing");
  const [typed, setTyped] = useState(instant ? turn.question : "");
  const [shown, setShown] = useState(instant ? turn.answer.length : 0);

  const scrollRef = useRef<HTMLDivElement>(null);

  /**
   * The state machine. Every branch returns a cleanup, and every `setState`
   * call sits inside a `setTimeout` callback rather than running synchronously
   * when the effect fires — which is what keeps this out of the cascading-render
   * pattern React warns about.
   */
  useEffect(() => {
    if (!running) return;

    if (instant) {
      const id = setTimeout(onDone, REDUCED_HOLD_MS);
      return () => clearTimeout(id);
    }

    if (phase === "typing") {
      if (typed.length < turn.question.length) {
        const id = setTimeout(
          () => setTyped(turn.question.slice(0, typed.length + 1)),
          TYPE_MS,
        );
        return () => clearTimeout(id);
      }
      const id = setTimeout(() => setPhase("thinking"), SETTLE_MS);
      return () => clearTimeout(id);
    }

    if (phase === "thinking") {
      const id = setTimeout(() => {
        setPhase("answering");
        setShown(1);
      }, THINK_MS);
      return () => clearTimeout(id);
    }

    if (phase === "answering") {
      if (shown < turn.answer.length) {
        const id = setTimeout(() => setShown((n) => n + 1), PARAGRAPH_MS);
        return () => clearTimeout(id);
      }
      const id = setTimeout(() => setPhase("holding"), ANSWER_SETTLE_MS);
      return () => clearTimeout(id);
    }

    // holding → hand back to the parent, which mounts the next turn.
    const id = setTimeout(onDone, HOLD_MS);
    return () => clearTimeout(id);
  }, [phase, typed, shown, turn, instant, running, onDone]);

  /* Keep the newest message in view as the exchange grows. */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: instant ? "auto" : "smooth" });
  }, [typed, phase, shown, instant]);


  const answered = shown >= turn.answer.length;

  return (
    <div
      ref={scrollRef}
      className="chat-scrollbar h-[300px] space-y-3 overflow-y-auto px-4 py-4 sm:h-[328px]"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={turn.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-3"
        >
          {typed.length > 0 && (
            <OperatorBubble text={typed} caret={phase === "typing"} />
          )}

          {phase === "thinking" && <ThinkingBubble />}

          {shown > 0 && (
            <AssistantBubble
              paragraphs={turn.answer.slice(0, shown)}
              citations={answered ? turn.citations : undefined}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── Dock ────────────────────────────────────────────────────────────────── */

export default function AssistantDock() {
  const reduceMotion = useReducedMotion() ?? false;
  const [turnIndex, setTurnIndex] = useState(0);

  /**
   * The demo only runs while someone could be watching it.
   *
   * This dock sits in the hero, so its state machine used to start on mount —
   * which is during hydration, the busiest moment of the page's life — and
   * then kept typing, thinking and cycling for as long as the tab was open,
   * however far down the page the visitor had scrolled. Each character is a
   * `setState`, so an unwatched transcript was re-rendering this subtree
   * several times a second to produce nothing anyone saw.
   *
   * Gating it costs nothing in feel: `useActiveInView`'s margin means the
   * exchange is already under way by the time the dock is actually on screen.
   */
  const dockRef = useRef<HTMLDivElement>(null);
  const visible = useActiveInView(dockRef, "160px");
  const idle = useAfterIdle();

  // Stable, so it is not a changing dependency of the child's state machine.
  const next = useCallback(() => {
    setTurnIndex((i) => (i + 1) % TURNS.length);
  }, []);

  const turn = TURNS[turnIndex];
  if (!turn) return null;

  return (
    <div
      ref={dockRef}
      className="relative overflow-hidden rounded-[26px] border border-white/70 bg-white/80 shadow-[0_24px_60px_-24px_rgba(126,54,232,0.35),0_8px_24px_rgba(15,23,42,0.06)] backdrop-blur-2xl"
    >
      {/* Top accent */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] bg-grad-brand"
      />

      {/* ── Header ── */}
      <div className="flex items-center gap-2.5 border-b border-slate-200/70 bg-white/60 px-4 py-3">
        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
          <Image
            src="/galva-mark.svg"
            alt=""
            width={36}
            height={36}
            className="h-full w-full object-contain p-1"
          />
        </span>

        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-[12.5px] font-bold leading-tight text-slate-900">
            {demo.header.title}
            {/* The honesty label. Keep it. */}
            <span className="rounded-full bg-slate-100 px-1.5 py-px text-[8.5px] font-bold uppercase tracking-wider text-slate-500">
              {demo.header.badge}
            </span>
          </p>
          <p className="truncate text-[10px] font-medium text-slate-400">
            {demo.header.subtitle}
          </p>
        </div>

        <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-mint-500/30 bg-mint-400/10 px-2 py-0.5 text-[9px] font-semibold text-mint-700">
          <span className="h-1.5 w-1.5 rounded-full bg-mint-500" />
          Grounded
        </span>
      </div>

      {/* ── Transcript ── */}
      <TurnPlayer
        key={turn.id}
        turn={turn}
        instant={reduceMotion}
        running={visible && idle}
        onDone={next}
      />

      {/* ── Composer (inert on purpose — the real one is a click away) ── */}
      <div className="border-t border-slate-200/70 bg-white/60 px-3 py-3">
        <Link
          href={demo.ctaHref}
          className="group flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 transition-colors hover:border-galva-300 hover:bg-galva-50/40"
        >
          <span className="flex-1 truncate text-[12px] text-slate-400">
            {demo.placeholder}
          </span>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-grad-deep text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Send className="h-3.5 w-3.5" aria-hidden />
          </span>
        </Link>

        <Link
          href={demo.ctaHref}
          className="mt-2 flex items-center justify-center gap-1 text-[10.5px] font-semibold text-galva-600 transition-colors hover:text-galva-700"
        >
          {demo.ctaLabel}
          <ArrowUpRight className="h-3 w-3" aria-hidden />
        </Link>
      </div>

      {/* Turn indicator — doubles as a hint that this is a reel, not a session */}
      <div className="flex items-center justify-center gap-1.5 pb-3">
        {TURNS.map((t, i) => (
          <span
            key={t.id}
            aria-hidden
            className={`h-1 rounded-full transition-all duration-300 ${
              i === turnIndex ? "w-5 bg-galva-500" : "w-1 bg-slate-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

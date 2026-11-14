/**
 * Content for /solutions/surface-finishing — captive finishing lines inside
 * larger manufacturers.
 *
 * Deliberately thinner than the job-shops page: the hero, the problem, the
 * benefits grid and the closing CTA are written, and a `comingSoon` block sits
 * where the deep-dive will go. That is an honest state for a page whose
 * audience research is less far along — and the template renders it without a
 * gap. Delete `comingSoon` and add `solution` / `assessment` / `faq` when the
 * content is ready.
 */
import type { IndustryPageContent } from "../../_components/types";

export const content: IndustryPageContent = {
  path: "/solutions/surface-finishing",
  navLabel: "Surface Finishing Plants",
  audience: "In-house surface finishing and coating operations",
  capabilities: [
    "Coating defect diagnosis",
    "Bath chemistry and dosing calculations",
    "Cross-line process standardisation",
    "Operator training",
  ],

  meta: {
    title: "Electroplating AI for Surface Finishing Plants",
    description:
      "Standardise process knowledge across lines and sites. GALVA.AI gives every shift the same reasoning for the same problem — defect diagnosis, bath chemistry and training in one place.",
    socialDescription:
      "Run more than one finishing line and they quietly drift into more than one way of doing the same thing. GALVA.AI gives every line, shift and site the same reasoning for the same problem, grounded in a verified electroplating library — so process knowledge stops depending on which plant you ask.",
  },

  hero: {
    eyebrow: "Surface finishing plants",
    headline: {
      pre: "One standard across",
      accent: "every line and site",
    },
    description:
      "Captive finishing lines grow their own habits. Two plants running the same specification end up running it two different ways, and nobody notices until the quality data diverges. GALVA.AI gives them one answer to point at.",
    trustPoints: [
      "Same reasoning on every shift",
      "Answers cite their source",
      "No integration project",
    ],
    cta: { label: "Book a Free Demo", href: "/book-a-demo" },
    secondaryCta: { label: "See pricing", href: "/pricing" },
  },

  problem: {
    badge: "The Problem",
    heading: {
      lead: "Multiple lines quietly become ",
      accent: "multiple processes",
    },
    description:
      "Nothing breaks loudly. The specification stays the same on paper while the practice drifts, one reasonable local decision at a time.",
    items: [
      {
        id: "drift",
        icon: "Gauge",
        title: "Each line develops its own settings",
        body: "A sensible adjustment made on nights in 2019 becomes house practice. It is never written down, never reviewed, and never compared with what the other line does.",
      },
      {
        id: "handover",
        icon: "Users",
        title: "Knowledge does not travel between sites",
        body: "The plant that solved a problem last year has no way to tell the plant meeting it now, because the solution lives in a conversation rather than a document.",
      },
      {
        id: "containment",
        icon: "AlertTriangle",
        title: "Drift is found by the quality system",
        body: "A bath trending out of spec gets caught by inspection data or a customer complaint — after the parts, rather than at the tank where it was still cheap.",
      },
      {
        id: "onboarding",
        icon: "GraduationCap",
        title: "Every transfer starts from scratch",
        body: "An operator moving between lines relearns local habits instead of carrying one body of process reasoning with them.",
      },
    ],
    closingLine:
      "Standardising the equipment is the easy half. Standardising the reasoning is what actually holds the specification.",
  },

  comingSoon: {
    title: "The full plant deep-dive is on its way",
    message:
      "We are writing the complete section for multi-line operations — cross-site standardisation, audit-ready reasoning and rollout patterns. In the meantime, a demo is the quickest way to see how it would work across your plants.",
  },

  benefits: {
    heading: "Built for multi-line operations",
    items: [
      {
        title: "One answer, every plant",
        desc: "The same reasoning for the same problem, whichever site or shift asks it — which is what keeps a specification from quietly forking.",
        icon: "ShieldCheck",
      },
      {
        title: "Drift caught at the tank",
        desc: "Describe what the bath is doing and get the probable cause before the trend reaches your inspection data.",
        icon: "SearchCheck",
      },
      {
        title: "Chemistry with the working shown",
        desc: "Dosing and make-up calculations laid out step by step, so a correction is checkable by the next shift rather than inherited on trust.",
        icon: "Atom",
      },
      {
        title: "Reasoning you can document",
        desc: "Answers cite their source in the verified library, which makes them something you can put in front of an auditor.",
        icon: "Library",
      },
      {
        title: "Transferable training",
        desc: "An operator learns the trade's reasoning rather than one line's habits, so a move between plants is not a restart.",
        icon: "GraduationCap",
      },
      {
        title: "Nothing to integrate",
        desc: "No connection to your MES or quality system is required to get value on day one — it runs in the browser.",
        icon: "Factory",
      },
    ],
  },

  finalCta: {
    heading: "See it against your own two hardest lines.",
    subheading: "One demo, your questions, no slide deck.",
    body: "Bring the problem your plants solve differently and we will show you what a single reasoned answer looks like.",
    highlights: [
      "Your questions, not ours",
      "No obligation",
      "No integration",
      "Talk to a plater",
    ],
    cta: { label: "Book a Free Demo", href: "/book-a-demo" },
    secondaryCta: {
      label: "Download the Free Electroplating Guide",
      href: "/downloads/galva-ai-electroplating-knowledge-guide.pdf",
    },
    note: "Built and supported by GALVA.AI GmbH, Gais, Switzerland.",
  },
};

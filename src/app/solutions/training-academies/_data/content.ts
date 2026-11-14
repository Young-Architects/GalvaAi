/**
 * Content for /solutions/training-academies — colleges, apprenticeship
 * programmes and in-house academies.
 *
 * Like the surface-finishing page this is deliberately thinner than the
 * job-shops flagship, with a `comingSoon` block where the deep-dive will go.
 */
import type { IndustryPageContent } from "../../_components/types";

export const content: IndustryPageContent = {
  path: "/solutions/training-academies",
  navLabel: "Training & Apprenticeships",
  audience:
    "Vocational colleges, apprenticeship programmes and in-house training academies",
  capabilities: [
    "Electroplating fundamentals taught at the learner's level",
    "Worked chemical equations",
    "Defect interpretation practice",
    "Round-the-clock revision support",
  ],

  meta: {
    title: "Electroplating AI for Training & Apprenticeships",
    description:
      "A modern learning platform for the fundamentals. GALVA.AI explains electroplating at the level the learner needs, at any hour, without taking an experienced plater off the line.",
    socialDescription:
      "The shortage of qualified platers is a training problem before it is a hiring problem. GALVA.AI teaches electroplating fundamentals at the level each learner needs — worked equations, defect interpretation, process reasoning — available at any hour, so an apprentice is never blocked waiting for the one person who can explain it.",
  },

  hero: {
    eyebrow: "Training & apprenticeships",
    headline: {
      pre: "A modern platform for",
      accent: "the fundamentals",
    },
    description:
      "The shortage of qualified personnel is a training problem before it is a hiring problem. GALVA.AI imparts the knowledge and skills of electroplating at the level the learner is actually at — and it is available at eleven at night, when the textbook has stopped making sense.",
    trustPoints: [
      "Explains at the learner's level",
      "Available any hour",
      "Built by an electroplater EFZ",
    ],
    cta: { label: "Book a Free Demo", href: "/book-a-demo" },
    secondaryCta: { label: "See pricing", href: "/pricing" },
  },

  problem: {
    badge: "The Problem",
    heading: {
      lead: "Teaching the trade competes with ",
      accent: "running the line",
    },
    description:
      "Every hour an experienced plater spends explaining a fundamental is an hour not spent on the work only they can do — so the explaining gets squeezed.",
    items: [
      {
        id: "availability",
        icon: "Users",
        title: "The best teacher is also the busiest person",
        body: "Supervision and training land on the few people whose time is hardest to spare, which means a learner's questions queue behind production.",
      },
      {
        id: "level",
        icon: "GraduationCap",
        title: "The material is pitched at one level",
        body: "A textbook assumes a starting point. A learner who is below it gets lost, and one who is above it gets bored — and neither outcome is visible until an assessment.",
      },
      {
        id: "practice",
        icon: "Atom",
        title: "Worked examples run out fast",
        body: "There are only so many bath calculations in a course pack. Generating fresh ones with correct working is itself specialist work.",
      },
      {
        id: "habits",
        icon: "SearchCheck",
        title: "Apprentices learn habits, not reasoning",
        body: "Shadowing teaches what one person does. It does not reliably teach why — which is the part that transfers to the next bath, the next plant and the next decade.",
      },
    ],
    closingLine:
      "Capable training is how the trade replaces the knowledge it is about to lose to retirement.",
  },

  comingSoon: {
    title: "The full curriculum section is on its way",
    message:
      "We are writing the complete section for colleges and academies — syllabus mapping, cohort use and assessment support. In the meantime, a demo is the quickest way to see how it handles your own teaching material.",
  },

  benefits: {
    heading: "Built for teaching the trade",
    items: [
      {
        title: "Pitched where the learner is",
        desc: "Ask for the same concept simply, then in depth, then with the maths. The explanation adapts instead of the learner having to.",
        icon: "GraduationCap",
      },
      {
        title: "Endless worked examples",
        desc: "Fresh dosing and make-up calculations with the full working shown, so practice is not limited by what is in the course pack.",
        icon: "Atom",
      },
      {
        title: "Defect interpretation practice",
        desc: "Describe what a panel looks like and work through the likely causes — the reasoning an experienced plater does in their head.",
        icon: "SearchCheck",
      },
      {
        title: "Available at any hour",
        desc: "Revision at eleven at night does not need a member of staff on hand, which is when most of it actually happens.",
        icon: "Timer",
      },
      {
        title: "Grounded, not improvised",
        desc: "Answers come from a verified electroplating library and cite their source, so a learner can be taught to check rather than to trust.",
        icon: "Library",
      },
      {
        title: "Staff back on the hard teaching",
        desc: "The routine fundamentals get a good answer without a queue, freeing your instructors for the work that needs a person.",
        icon: "Users",
      },
    ],
  },

  finalCta: {
    heading: "Try it against your own syllabus.",
    subheading: "Bring the topic your cohort always struggles with.",
    body: "A demo is the fastest way to see whether the explanations hold up at the level your learners are actually working at.",
    highlights: [
      "Your material, not ours",
      "No obligation",
      "No setup project",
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

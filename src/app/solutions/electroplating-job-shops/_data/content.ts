/**
 * Content for /solutions/electroplating-job-shops — the deepest of the three
 * industry pages, because job shops are the clearest fit for the product and
 * the segment the home page already speaks to.
 *
 * Every block the template supports is filled in here; the two sibling pages
 * use a subset. See `../../_components/types.ts` for the shape.
 *
 * ── A note on the claims ──
 *
 * Nothing on this page asserts a measured customer outcome. The chemistry and
 * defect descriptions are standard plating knowledge and should still be
 * reviewed by a qualified plater before launch; the capability statements
 * restate what the product site says it does.
 */
import type { IndustryPageContent } from "../../_components/types";

export const content: IndustryPageContent = {
  path: "/solutions/electroplating-job-shops",
  navLabel: "Electroplating Job Shops",
  audience: "Electroplating job shops and contract finishers",
  capabilities: [
    "Coating defect diagnosis",
    "Bath chemistry and dosing calculations",
    "Process optimisation guidance",
    "Operator and apprentice training",
    "Verified electroplating knowledge library",
  ],

  meta: {
    title: "Electroplating AI for Job Shops",
    description:
      "Mixed work, short runs, a different alloy every day. GALVA.AI holds the process knowledge for all of it — defect diagnosis, bath chemistry and training, on every shift.",
    socialDescription:
      "A job shop runs on the judgement of a few experienced platers. GALVA.AI makes that judgement available to everyone on shift: describe a defect or a bath problem in plain language and get the probable cause, the correction and the chemistry worked through, grounded in a verified electroplating library.",
  },

  hero: {
    eyebrow: "Electroplating job shops",
    headline: {
      pre: "Every bath, every shift,",
      accent: "one assistant",
    },
    description:
      "Short runs, mixed substrates and a different specification every day. A job shop's real asset is the judgement of a handful of experienced platers — and the day one of them is off, that asset is unavailable. GALVA.AI puts it back on the floor.",
    trustPoints: [
      "Nothing to install or integrate",
      "Answers cite their source",
      "Built by an electroplater EFZ",
    ],
    cta: { label: "Book a Free Demo", href: "/book-a-demo" },
    secondaryCta: { label: "See pricing", href: "/pricing" },
  },

  problem: {
    badge: "The Problem",
    heading: {
      lead: "A job shop's hardest problem is ",
      accent: "who's on shift",
    },
    description:
      "None of these are process failures. They are knowledge-availability failures — which is why buying better equipment does not fix them.",
    items: [
      {
        id: "defects",
        icon: "SearchCheck",
        title: "Defects found at inspection, not at the tank",
        body: "Pitting, burning, haze and poor adhesion get caught when the parts are already racked and dry. By then the only options are strip-back or scrap, and the bath has run another load.",
      },
      {
        id: "chemistry",
        icon: "Atom",
        title: "Bath maths done on a scrap of paper",
        body: "Make-up additions and dosing worked out by hand, under time pressure, by whoever is free. The number is usually right. The working is nowhere, so nobody else learns it.",
      },
      {
        id: "bottleneck",
        icon: "Users",
        title: "One person is the whole process library",
        body: "Your most experienced plater spends half the week answering the same four questions. The difficult work waits while the easy questions get answered.",
      },
      {
        id: "training",
        icon: "GraduationCap",
        title: "Training happens whenever there is time",
        body: "A new starter learns by shadowing, which means they learn at the pace of someone else's workload — and they learn one person's habits rather than the trade's reasoning.",
      },
    ],
    closingLine:
      "The longer that expertise stays in two or three heads, the more a single absence costs you.",
  },

  solution: {
    badge: "What Changes",
    heading: {
      lead: "From guesswork to ",
      accent: "a reasoned answer",
    },
    description:
      "GALVA.AI is a specialised AI chat with its own database, customised to the requirements of electroplating technology. Ask in plain language; get an answer a plater would recognise.",
    shifts: [
      {
        id: "diagnose",
        icon: "SearchCheck",
        before: "Trial and error at the tank",
        after: "Probable cause and correction",
        detail:
          "Describe what you can see — the finish, the current density, the rack position — and get the likeliest causes ranked, with the cheapest check to run first. Fast error detection is what protects both surface quality and coating durability.",
      },
      {
        id: "calculate",
        icon: "Atom",
        before: "Calculator and a scrap of paper",
        after: "Equations solved, working shown",
        detail:
          "Make-up additions, dosing, stoichiometry and unit conversions worked through step by step, so the figure is checkable and the apprentice standing next to you can follow how it was reached.",
      },
      {
        id: "optimise",
        icon: "Gauge",
        before: "Settings inherited from whoever set them",
        after: "Trade-offs you can reason about",
        detail:
          "Current density, throwing power, agitation and cycle time explained against the job actually on the line, including what each change costs you elsewhere.",
      },
      {
        id: "train",
        icon: "GraduationCap",
        before: "Shadowing, whenever there is time",
        after: "The fundamentals, at the learner's level",
        detail:
          "A new operator can ask the basic question at eleven at night without pulling anyone off the line — and get an explanation pitched where they are, not where a textbook assumes they are.",
      },
      {
        id: "trust",
        icon: "Library",
        before: "Whatever the internet said",
        after: "A verified, cited library",
        detail:
          "Answers are grounded in GALVA.AI's own curated electroplating corpus and point at where they came from. That citation is the difference between something you will act on and something you will not.",
      },
    ],
  },

  assessment: {
    badge: "Quick check",
    heading: {
      lead: "How exposed is ",
      accent: "your process knowledge?",
    },
    description:
      "Six statements. Tick the ones that describe your shop this month — not the shop you are working towards.",
    prompt: "Tick everything that applies",
    statements: [
      {
        id: "one-person",
        text: "There is at least one question only one person on site can answer.",
      },
      {
        id: "holiday",
        text: "A key plater's holiday changes what work we are willing to take.",
      },
      {
        id: "undocumented",
        text: "Our bath corrections are decided from experience, not from a written procedure.",
      },
      {
        id: "rework",
        text: "We have stripped and re-plated a job in the last month without being sure of the cause.",
      },
      {
        id: "ramp",
        text: "A new operator takes more than six months to become genuinely useful.",
      },
      {
        id: "retirement",
        text: "Someone holding significant process knowledge will retire or move on within five years.",
      },
    ],
    bands: [
      {
        upTo: 1,
        label: "Low exposure",
        verdict:
          "Your process knowledge is unusually well spread. GALVA.AI is still useful as a second opinion and a training aid, but it is not solving an urgent problem for you — and a demo should tell you that rather than talk you round.",
        tone: "calm",
      },
      {
        upTo: 3,
        label: "Worth addressing",
        verdict:
          "This is the common pattern: the shop works, but a few specific absences would hurt. Capturing the reasoning behind your corrections — not just the settings — is the cheapest insurance available, and it is exactly what the assistant is for.",
        tone: "watch",
      },
      {
        upTo: 6,
        label: "High exposure",
        verdict:
          "Most of your process knowledge is undocumented and concentrated in a few people, at least one of whom will eventually leave. That is a business risk, not a training gap. Bring your three hardest recurring problems to a demo and start there.",
        tone: "urgent",
      },
    ],
    resetLabel: "Reset",
  },

  benefits: {
    heading: "Built for the way a job shop actually runs",
    items: [
      {
        title: "Every process, not just your busiest",
        desc: "Zinc and zinc alloys, nickel, chrome, copper, precious metals and the pretreatment around them — so a new job does not mean a new expert.",
        icon: "FlaskConical",
      },
      {
        title: "Answers in minutes, not next week",
        desc: "A described symptom becomes a ranked list of causes and the first check to run, while the bath is still warm.",
        icon: "Timer",
      },
      {
        title: "Specialists back on the hard work",
        desc: "The routine questions get a good answer without a queue, so your most experienced people spend their time where it counts.",
        icon: "Users",
      },
      {
        title: "Consistent across shifts",
        desc: "Nights and weekends get the same reasoning as the day shift, which is where quality variation usually starts.",
        icon: "ShieldCheck",
      },
      {
        title: "Hands-free at the line",
        desc: "Voice chat on the Personal Pro plan, for the very common case where typing is not an option.",
        icon: "Mic",
      },
      {
        title: "Knowledge that stays",
        desc: "The explanation is written down and findable, so the next person inherits the reasoning rather than only the result.",
        icon: "Library",
      },
    ],
  },

  faq: {
    badge: "Job shop FAQs",
    heading: { lead: "Questions from ", accent: "the shop floor" },
    items: [
      {
        id: "our-baths",
        question: "Will it know our specific baths and suppliers?",
        answer:
          "It knows the chemistry and the process families thoroughly; it does not know your proprietary supplier packages unless you tell it what is in them. In practice that works well — describe the bath you are running and it reasons from the chemistry. Bring a couple of your own supplier systems to the demo and you will see exactly where the line sits.",
      },
      {
        id: "trust",
        question: "How do I know an answer is safe to act on?",
        answer:
          "Every answer points at where it came from in the verified library, so you can check the reasoning rather than taking it on faith. Treat it the way you would a knowledgeable colleague's advice: an informed starting point you verify before changing a qualified process. It is a specialist assistant, not your process authority.",
      },
      {
        id: "replace",
        question: "Does this replace our experienced platers?",
        answer:
          "No, and a shop that treats it that way will be disappointed. It removes the routine questions from their queue and captures the reasoning they already have, which is what frees them for the work that genuinely needs twenty years of judgement.",
      },
      {
        id: "setup",
        question: "What does rollout involve?",
        answer:
          "Nothing to install, integrate or migrate. Create accounts, open the chat and ask. For a team, a demo plus a short briefing on how to phrase a problem well is usually the whole onboarding.",
      },
      {
        id: "offline",
        question: "Does it work at the line, on a phone?",
        answer:
          "Yes — it runs in the browser on any device, and the Personal Pro plan adds voice chat so you can ask with wet gloves on. Native Android and Apple apps are in development.",
      },
    ],
  },

  finalCta: {
    heading: "Bring your three hardest recurring problems.",
    subheading: "That is the fastest way to see whether this fits.",
    body: "A demo is not a slide deck. We put your own questions to the assistant, live, and show you where the library is strong and where it is still growing.",
    highlights: [
      "Your questions, not ours",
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

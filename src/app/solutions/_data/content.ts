/**
 * Copy for the /solutions hub — the index for the three industry pages.
 *
 * The hub is a real page rather than a placeholder because it is linked from
 * the Navbar mega panel, the footer and every industry breadcrumb. A crumb or
 * a nav item pointing at a "coming soon" screen is a dead end in three places
 * at once.
 *
 * The `sectors` strip below is intentionally NOT a set of links: those are
 * processes GALVA.AI covers, not pages that exist. Linking them would promise
 * eleven landing pages and deliver three.
 */

export const solutionsHub = {
  meta: {
    title: "Solutions",
    description:
      "GALVA.AI across the finishing industry: electroplating job shops, in-house surface finishing plants, and training providers. One assistant, every process.",
    socialDescription:
      "GALVA.AI is built for anyone whose process knowledge sits with a few experienced people: electroplating job shops taking mixed work, captive finishing lines standardising across sites, and the colleges and academies training the next intake.",
  },

  hero: {
    eyebrow: "Solutions",
    heading: {
      lead: "One assistant, ",
      accent: "every finishing process",
    },
    description:
      "GALVA.AI suits any operation where the process knowledge sits with a handful of experienced people and the cost of their absence is measured in scrap. Three audiences meet that description especially often.",
    trustPoints: [
      "Nothing to install",
      "Answers cite their source",
      "Built by an electroplater EFZ",
    ],
    cta: { label: "Book a Free Demo", href: "/book-a-demo" },
    secondaryCta: { label: "See pricing", href: "/pricing" },
  },

  industries: [
    {
      id: "job-shops",
      href: "/solutions/electroplating-job-shops",
      icon: "FlaskConical",
      label: "Electroplating Job Shops",
      tagline: "Every bath, every shift, one assistant",
      description:
        "Mixed work, short runs and a different specification every day. Diagnose defects, work through bath chemistry and bring new operators up to speed without pulling your best plater off the line.",
      points: [
        "Coating defect diagnosis",
        "Bath chemistry and dosing",
        "Operator training",
      ],
      badge: "Most popular",
      accentFrom: "#7e36e8",
      accentTo: "#ab7cf7",
      glowColor: "rgba(126,54,232,0.18)",
    },
    {
      id: "surface-finishing",
      href: "/solutions/surface-finishing",
      icon: "Factory",
      label: "Surface Finishing Plants",
      tagline: "One standard across every line and site",
      description:
        "Captive lines grow their own habits, and two plants running the same specification end up running it two different ways. Give every shift the same reasoning for the same problem.",
      points: [
        "Cross-site standardisation",
        "Drift caught at the tank",
        "Reasoning you can document",
      ],
      badge: null,
      accentFrom: "#1e55bc",
      accentTo: "#77aaff",
      glowColor: "rgba(30,85,188,0.16)",
    },
    {
      id: "training",
      href: "/solutions/training-academies",
      icon: "GraduationCap",
      label: "Training & Apprenticeships",
      tagline: "A modern platform for the fundamentals",
      description:
        "The shortage of qualified platers is a training problem first. Teach the fundamentals at the level each learner is actually at, at any hour, without a member of staff on hand.",
      points: [
        "Explains at the learner's level",
        "Endless worked examples",
        "Available any hour",
      ],
      badge: null,
      accentFrom: "#047857",
      accentTo: "#00d9a5",
      glowColor: "rgba(4,120,87,0.16)",
    },
  ],

  sectors: {
    heading: "Processes the library covers",
    description:
      "These are finishing processes GALVA.AI answers questions about — not separate products. If yours is not listed, bring it to a demo; the fastest way to find the edge of the library is to push at it.",
    items: [
      "Zinc & zinc alloy plating",
      "Bright & semi-bright nickel",
      "Hard & decorative chrome",
      "Acid & cyanide copper",
      "Gold, silver & palladium",
      "Tin & tin alloys",
      "Anodising (Type II & III)",
      "Chromate-free conversion",
      "Electroless nickel",
      "Passivation & electropolishing",
      "Hot-dip & zinc galvanizing",
      "Pretreatment & cleaning",
    ],
  },

  finalCta: {
    heading: "Not sure which one you are?",
    subheading: "Most shops are more than one.",
    body: "Bring the problems you actually argue about and we will tell you straight whether the library covers them yet.",
    highlights: [
      "Your questions, not ours",
      "No obligation",
      "No setup project",
      "Talk to a plater",
    ],
    cta: { label: "Book a Free Demo", href: "/book-a-demo" },
    secondaryCta: { label: "Contact us", href: "/contact-sales" },
    note: "Built and supported by GALVA.AI GmbH, Gais, Switzerland.",
  },
} as const;

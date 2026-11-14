/**
 * Copy for the /pricing page — one exported object per section, consumed by
 * the matching component in `../_components`.
 *
 * ── On the figures ──
 *
 * Unlike most of this site's placeholder-friendly content, these prices are
 * REAL and PUBLIC: they are the plans GALVA.AI publishes. That makes them the
 * most sensitive numbers in the repo — a price shown here that does not match
 * what the product charges is a consumer-law problem, not a copy nit. If the
 * plans change, change them here and nowhere else; every component maps over
 * whatever is defined below.
 *
 * Note that `lib/structured-data.ts` deliberately emits **no** `offers` node
 * for these figures. Price markup is eligible for rich results, which is the
 * category that attracts manual actions when it drifts out of sync with the
 * page. Add it only in the same change that commits to keeping the two aligned.
 *
 * This file never imports React so it stays fully serialisable and can move to
 * Strapi untouched.
 */

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface PricingPlan {
  /** Stable key — also used for aria ids. */
  id: 'personal' | 'personal-pro' | 'corporate';
  name: string;
  tagline: string;
  price: {
    amount?: string;
    period?: string;
    /** Renders "Custom" instead of a figure. */
    custom?: boolean;
    /** The alternative billing cycle, shown under the headline price. */
    note: string;
  };
  /** "Everything in X, plus:" lead-in above the feature list. */
  inheritsLabel?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  /** Opens the CTA in a new tab — used for the external booking link. */
  ctaExternal?: boolean;
  /** The visually elevated "Most Popular" card. */
  highlighted?: boolean;
}

export interface PricingFaqItem {
  id: string;
  question: string;
  answer: string;
  /** Optional bullet list rendered between `answer` and `answerTail`. */
  bullets?: string[];
  answerTail?: string;
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const pricingHero = {
  eyebrow: 'Pricing',
  heading: {
    lead: 'Keep your best platers on the ',
    accent: 'difficult work',
  },
  subheading:
    'Nobody enjoys being the only person who knows why the bath is off. GALVA.AI puts that knowledge on every shift, so your specialists spend their time on the problems that genuinely need them.',
  helper: 'Not sure which plan fits? Talk to the electroplater who built it.',
  ctaLabel: 'Get In Touch',
  ctaHref: '/book-a-demo',
  reassurance: [
    'No obligation after the demo',
    'Monthly or yearly billing',
    'Upgrade or downgrade anytime',
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Plans — the real published GALVA.AI plans                           */
/* ------------------------------------------------------------------ */

export const pricingPlans: PricingPlan[] = [
  {
    id: 'personal',
    name: 'Personal',
    tagline: 'For the individual plater and small teams.',
    price: {
      amount: 'CHF 50',
      period: '/month',
      note: 'or CHF 500 billed yearly',
    },
    features: [
      'Specialised electroplating AI chat',
      'Grounded in the verified GALVA library',
      'Coating defect diagnosis',
      'Bath chemistry and dosing calculations',
      'Process optimisation guidance',
      'Basic support',
    ],
    ctaLabel: 'Choose Personal',
    ctaHref: '/go/sign-up',
  },
  {
    id: 'personal-pro',
    name: 'Personal Pro',
    tagline: 'Everything in Personal, with hands-free voice chat.',
    price: {
      amount: 'CHF 55',
      period: '/month',
      note: 'or CHF 550 billed yearly',
    },
    inheritsLabel: 'Everything in Personal, plus:',
    features: [
      'Voice chat enabled with GALVA.AI',
      'Ask from the tank line with gloves on',
      'Premium support',
      'Priority access to new capabilities',
    ],
    ctaLabel: 'Choose Personal Pro',
    ctaHref: '/go/sign-up',
    highlighted: true,
  },
  {
    id: 'corporate',
    name: 'Corporate',
    tagline: 'For shops, multi-line plants and training providers.',
    price: {
      custom: true,
      note: 'Scoped to your organisation',
    },
    inheritsLabel: 'Everything in Personal Pro, plus:',
    features: [
      'Team and multi-site access',
      'Onboarding for your shift leads',
      'A direct line to the founder',
      'Tailored to your processes and baths',
    ],
    /**
     * The one external CTA on the page. Corporate is scoped in conversation
     * rather than self-served, and the product already publishes a booking
     * link for exactly that call — so this sends people to it instead of
     * dropping them into a generic form that re-asks the same question.
     */
    ctaLabel: 'Book a Corporate Call',
    ctaHref: 'https://calendly.com/patrick-galva/galva-ai-corporate-plan',
    ctaExternal: true,
  },
];

export const pricingPlansHeader = {
  badge: 'Plans',
  heading: {
    lead: 'Pick the plan that fits ',
    accent: 'your shop today',
  },
  subheading:
    'Start with one seat and grow into a team plan. Nothing here locks you into a migration later — the assistant is the same whichever plan you are on.',
} as const;

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const pricingFaq = {
  badge: 'Pricing FAQs',
  heading: {
    lead: 'Have Questions? ',
    accent: 'Get some Insights',
  },
  subheading:
    'Everything you need to know about plans, demos and getting started with GALVA.AI.',
  items: [
    {
      id: 'difference',
      question: "What's the difference between Personal and Personal Pro?",
      answer:
        'Both plans give you the full electroplating assistant and the same verified knowledge library. Personal Pro adds voice chat, which matters more than it sounds: at a wet tank line with gloves on, speaking a question is realistic and typing one is not. Pro also includes premium support.',
    },
    {
      id: 'corporate',
      question: 'What does the Corporate plan include?',
      answer:
        'Corporate covers teams, multiple lines and multiple sites, with onboarding for your shift leads and a direct line to the founder. Because the right shape depends on how many people need access and which processes you run, it is scoped on a call rather than listed as a fixed figure.',
    },
    {
      id: 'billing',
      question: 'Can I pay yearly instead of monthly?',
      answer:
        'Yes. Personal is CHF 50 monthly or CHF 500 yearly; Personal Pro is CHF 55 monthly or CHF 550 yearly. The yearly option works out at ten months for twelve.',
    },
    {
      id: 'free-demo',
      question: "What's included in the free demo?",
      answer: 'During your session we will:',
      bullets: [
        'Ask about the processes and baths you actually run',
        'Put your own hardest questions to the assistant, live',
        'Show where the library is strong and where it is still growing',
        'Recommend the plan that fits, or tell you if none does yet',
      ],
      answerTail: 'There is no obligation to buy afterwards.',
    },
    {
      id: 'getting-started',
      question: 'How long does it take to get started?',
      answer:
        'There is nothing to install, integrate or migrate. Create an account, open the chat and ask. For a team rollout, a demo plus a short briefing is usually the whole onboarding.',
    },
    {
      id: 'minimum',
      question: 'Is there a minimum number of users or a contract?',
      answer:
        'No minimum. Personal and Personal Pro are single-seat plans you can start on your own, billed monthly or yearly, and you can move between them or stop at the end of a billing period. Corporate terms are agreed on the call.',
    },
    {
      id: 'apps',
      question: 'Will the mobile apps cost extra?',
      answer:
        'The Android and Apple apps are in development and are part of the plans rather than an add-on. Until they ship, GALVA.AI runs in the browser on any device — including a phone or tablet at the line.',
    },
    {
      id: 'support',
      question: 'What support do I get?',
      answer:
        'Personal includes basic support and Personal Pro includes premium support. Either way you are writing to a small Swiss company founded by a qualified electroplater, not to a ticket queue.',
    },
  ] satisfies PricingFaqItem[],
} as const;

/* ------------------------------------------------------------------ */
/* Final CTA banner                                                    */
/* ------------------------------------------------------------------ */

export const pricingFinalCta = {
  heading: {
    line1: 'Start with one seat.',
    accent: 'Scale to the whole shop.',
  },
  subheading: 'Get started with GALVA.AI today',
  ctaLabel: 'Book a Free Demo',
  ctaHref: '/book-a-demo',
} as const;

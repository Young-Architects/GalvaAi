/**
 * The content model for an industry landing page.
 *
 * ── Why one template instead of a page per industry ──
 *
 * Three industry pages written separately become three different designs
 * within a year — the first one gets the attention, the other two get
 * copy-pasted and then diverge. Typing the shape once and rendering it from
 * `_components/IndustryPage.tsx` means a new industry is a data file, and a
 * design improvement lands on all of them at once.
 *
 * Every block below the hero is OPTIONAL. A page that only has `hero`,
 * `benefits` and `finalCta` renders exactly those, in order, with no gaps — so
 * a thin page is a legitimate state rather than a broken one, and a page can
 * be deepened a block at a time.
 */

export interface IndustryHero {
  eyebrow: string;
  headline: { pre: string; accent: string };
  description: string;
  /** Short reassurance chips under the CTA row. */
  trustPoints: readonly string[];
  cta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

/** "Here is what goes wrong today" — paired symptom/consequence cards. */
export interface IndustryProblem {
  badge: string;
  heading: { lead: string; accent: string };
  description: string;
  /** Lucide icon name, resolved through the registry in IndustryPage.tsx. */
  items: readonly {
    id: string;
    icon: string;
    title: string;
    body: string;
  }[];
  /** The line that turns the list into a point. */
  closingLine: string;
}

/** "Here is what changes" — the product, framed for this industry. */
export interface IndustrySolution {
  badge: string;
  heading: { lead: string; accent: string };
  description: string;
  /** Before → after pairs. The clearest way to state a change. */
  shifts: readonly {
    id: string;
    icon: string;
    before: string;
    after: string;
    detail: string;
  }[];
}

/**
 * A short self-assessment. Each statement the reader recognises is a point;
 * the band they land in names the situation back to them.
 *
 * This is the one genuinely interactive block, and it earns its keep: a reader
 * who has just counted four of their own problems is a different reader by the
 * time they reach the CTA.
 */
export interface IndustryAssessment {
  badge: string;
  heading: { lead: string; accent: string };
  description: string;
  prompt: string;
  statements: readonly { id: string; text: string }[];
  /** Ordered low → high. The first band whose `upTo` is met wins. */
  bands: readonly {
    upTo: number;
    label: string;
    verdict: string;
    tone: 'calm' | 'watch' | 'urgent';
  }[];
  resetLabel: string;
}

export interface IndustryBenefits {
  heading: string;
  items: readonly { title: string; desc: string; icon: string }[];
}

export interface IndustryFaq {
  badge: string;
  heading: { lead: string; accent: string };
  items: readonly { id: string; question: string; answer: string }[];
}

export interface IndustryFinalCta {
  heading: string;
  subheading: string;
  body: string;
  highlights: readonly string[];
  cta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  note: string;
}

/** Everything a `/solutions/<slug>` route needs. */
export interface IndustryPageContent {
  /** Site-relative path, used for canonicals and the breadcrumb trail. */
  path: string;
  /** Crumb label and the audience named in the Service structured data. */
  navLabel: string;
  audience: string;
  /** Capability names for the Service node's OfferCatalog. Each must be
   *  something the page actually states. */
  capabilities: readonly string[];
  meta: {
    title: string;
    description: string;
    socialDescription?: string;
  };
  hero: IndustryHero;
  problem?: IndustryProblem;
  solution?: IndustrySolution;
  assessment?: IndustryAssessment;
  /** Shown between the hero and the benefits grid while a page is still being
   *  built out. Omit once the deep-dive blocks above are written. */
  comingSoon?: { title: string; message: string };
  benefits: IndustryBenefits;
  faq?: IndustryFaq;
  finalCta: IndustryFinalCta;
}

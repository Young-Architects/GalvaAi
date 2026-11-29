/**
 * Copy for /why-galva — the "why" page.
 *
 * ── Why this page exists ──
 *
 * The home page had grown to ten bands and roughly 13,000px of scroll at
 * desktop widths. Four of those bands answer one question between them — why a
 * plating shop would want this at all — rather than moving a visitor through
 * the funnel, so they were lifted out together:
 *
 *   1. WhyGalva            "Why Plating Shops Choose GALVA.AI"
 *   2. BenefitsSection     "Deep Expertise. Simple Conversation."
 *   3. CapabilitiesSection "With GALVA.AI, You Can:"
 *   4. FeaturesVideo       the product tour + "Designed for the way plating
 *                          shops actually run."
 *
 * The home page keeps the funnel: hero, problem, solution, how it works, the
 * guide, testimonials and the FAQ.
 *
 * Only the copy below is new. The four bands render exactly the same
 * components reading exactly the same JSON they always did, so nothing in
 * `src/data/sections/**` moved and the Strapi mapping is unchanged.
 */

export const whyGalvaPage = {
  meta: {
    /**
     * No "GALVA.AI" in the title: the root layout appends " — GALVA.AI", and
     * "Why GALVA.AI — GALVA.AI" reads as a mistake.
     */
    title: "Why Plating Shops Choose Us",
    description:
      "What GALVA.AI changes on a finishing line: defect diagnosis, bath chemistry and training, grounded in a verified electroplating library and available on every shift.",
    socialDescription:
      "Electroplating expertise that is available to everyone on the line, instead of locked in the few heads that happen to be on shift. See what GALVA.AI answers, what it changes day to day, and how it fits the way a plating shop already runs.",
  },

  hero: {
    eyebrow: "Why GALVA.AI",
    heading: {
      lead: "The case for ",
      accent: "an assistant that knows plating.",
    },
    description:
      "What GALVA.AI changes on a finishing line, what you can actually ask it, and how it fits the way your shop already runs — in one place.",
    cta: { label: "Book a Free Demo", href: "/book-a-demo" },
    secondaryCta: { label: "See pricing", href: "/pricing" },
    /**
     * Product facts, not customer outcomes — the same three the solutions hub
     * uses. No percentages anywhere on this page for the same reason they are
     * absent from the rest of the site: the business cannot evidence them yet.
     */
    trustPoints: [
      "Nothing to install",
      "Answers cite their source",
      "Built by an electroplater EFZ",
    ],
  },

  /**
   * In-page jump links, rendered under the hero.
   *
   * The page is four long bands; without these a visitor has to scroll past
   * the whole comparison table to discover that the product tour is further
   * down. Each `href` is a plain fragment handled by `ScrollToHash`.
   */
  jumpLinks: [
    { label: "Why shops choose it", href: "#why-galva" },
    { label: "What you gain", href: "#benefits" },
    { label: "What you can ask", href: "#capabilities" },
    { label: "Product tour", href: "#features-video" },
  ],
} as const;

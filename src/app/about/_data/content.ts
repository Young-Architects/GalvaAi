/**
 * Copy for /about — the brand entity page.
 *
 * ── Read this before editing ──
 *
 * This page is not a normal marketing page and its copy is not free-form. Its
 * job is to be the one document on the internet that answers, unambiguously,
 * "what is GALVA.AI?" — because the string "galva" is shared with a great many
 * galvanising and plating companies, and a search engine with no confident
 * entity for a coined brand name will rank one of them instead.
 *
 * Two rules follow from that, and both are load-bearing:
 *
 * 1. **The word "GALVA.AI" appears in the H1, the first sentence, and the
 *    definition below.** Everywhere else on the site the brand is assumed;
 *    here it is the subject. A brand query needs a page whose visible text
 *    plainly states the brand name next to what it is.
 *
 * 2. **Every factual claim here must be independently verifiable**, because the
 *    same facts are asserted in JSON-LD on this page, and a search engine
 *    cross-checks structured data against the rendered page — a mismatch is
 *    worse than silence. The company details (GALVA.AI GmbH, Gais, 2024) are
 *    checkable against the Swiss commercial register; the founder's trade
 *    qualification and decade of experience are his own public statements; the
 *    product facts restate what the product site already says.
 *
 *    Do not add an employee count, a customer number, a funding round or a
 *    revenue figure here unless you can point at a public source for it.
 */

export const content = {
  eyebrow: 'About GALVA.AI',

  headline: {
    pre: 'What is',
    accent: 'GALVA.AI',
    post: '?',
  },

  /**
   * The definition sentence. Deliberately written in the "X is a Y that does Z"
   * shape used by encyclopaedia entries and knowledge panels, because that is
   * the pattern extractive systems — featured snippets, AI overviews — lift
   * verbatim. It leads with the exact brand string rather than a pronoun.
   */
  definition:
    'GALVA.AI is an artificial-intelligence assistant for electroplating and surface finishing. It is a specialised AI chat with its own database of verified plating knowledge, built to diagnose coating defects, work through bath chemistry, optimise galvanic processes and train the people who run them.',

  spelling: {
    heading: 'The name',
    body: 'GALVA.AI is written as one word with a dot before the AI — from “galvanic”, the family of processes it was built for. It is the official product name of the assistant published at galva.ai. It is a software product, not a plating or galvanising service: GALVA.AI does not coat parts, it helps the people who do.',
  },

  maker: {
    heading: 'Who makes GALVA.AI',
    /**
     * The company paragraph. For a young brand this is the block that connects
     * a coined name to a registered legal entity a crawler can corroborate
     * against a public register.
     */
    body: 'GALVA.AI is built and published by GALVA.AI GmbH, a Swiss company registered in Gais, in the canton of Appenzell Innerrhoden, since 2024. Its stated purpose is the development of artificial intelligence and related technologies, together with technology consulting.',
    linkLabel: 'See the pricing plans',
    linkHref: '/pricing',
  },

  founder: {
    heading: 'Built by an electroplater',
    /**
     * The credential that matters most for this product. A tool whose pitch is
     * "expert knowledge you cannot hire" has to answer "whose expertise?" on
     * the page, in prose, not only in a founder's-letter graphic on the home
     * page.
     */
    body: 'GALVA.AI was founded by Patrick Boehm, an electroplating engineer and qualified electroplater EFZ — the Swiss federal vocational qualification for the trade — after a decade working in the industry. The assistant exists because of a problem he met on the shop floor rather than one spotted from outside it: producing a first-class surface demands precision and specialist knowledge, and the shortage of qualified personnel puts that knowledge, and the few people holding it, under growing strain.',
    quote:
      'In an era where quality and efficiency are decisive, integrating AI into electroplating is a groundbreaking step toward long-term success.',
    attribution: 'Patrick Boehm · Founder, GALVA.AI',
  },

  built: {
    heading: 'Who it is built for',
    body: 'GALVA.AI is designed for electroplating job shops, captive finishing lines inside larger manufacturers, and the colleges and in-house academies that train the next intake. It suits any operation where process knowledge sits with a handful of experienced people and the cost of their absence is measured in scrap.',
  },

  /**
   * What the product actually does, as short factual statements. These mirror
   * the `featureList` in the SoftwareApplication schema — keep the two in sync,
   * since claiming a capability in structured data that the page does not
   * mention is the kind of mismatch that gets markup ignored.
   */
  capabilities: {
    heading: 'What GALVA.AI does',
    items: [
      {
        title: 'Coating defect diagnosis',
        desc: 'Describe pitting, burning, haze or poor adhesion and get the probable cause with the correction to try first.',
      },
      {
        title: 'Bath chemistry and equations',
        desc: 'Make-up additions, dosing and stoichiometry solved with the working shown, so the answer teaches as well as answers.',
      },
      {
        title: 'Process optimisation',
        desc: 'Current density, throwing power and cycle-time trade-offs explained in the context of the job on the line.',
      },
      {
        title: 'A verified knowledge library',
        desc: 'Answers are grounded in GALVA.AI’s own curated electroplating corpus, which is continuously updated.',
      },
      {
        title: 'Workforce training',
        desc: 'The fundamentals taught at the level the learner needs, at any hour, without taking an experienced plater off the line.',
      },
      {
        title: 'Voice chat',
        desc: 'Hands-free questions on the Personal Pro plan — the difference between usable and unusable at a wet tank line.',
      },
    ],
  },

  /**
   * The honest limits. A page that only sells is a page a careful buyer
   * discounts; stating the boundary is what makes the rest credible — and for
   * a tool that answers chemistry questions, it is the responsible thing to
   * publish.
   */
  limits: {
    heading: 'What GALVA.AI is not',
    items: [
      'It is not a replacement for your own process authority. Treat its output the way you would a knowledgeable colleague’s advice: an informed starting point you verify before changing a qualified process.',
      'It is not a general-purpose chatbot. Its library is electroplating and surface finishing, and it is deliberately narrow — that restriction is what makes the answers usable on a real line.',
      'It is not a plating or galvanising service. GALVA.AI sells software to finishers; it does not coat parts.',
    ],
  },

  connect: {
    heading: 'Find GALVA.AI elsewhere',
    body: 'GALVA.AI publishes updates on its official channels. If you found this page while checking whether the brand is real, these are the accounts it runs — and the email below reaches the founder directly.',
  },

  cta: {
    heading: 'See GALVA.AI on your own problems',
    body: 'Bring two or three of the questions your shop actually argues about. A demo is the fastest way to see where the library is strong and where it is still growing.',
    label: 'Book a Free Demo',
    href: '/book-a-demo',
  },
} as const;

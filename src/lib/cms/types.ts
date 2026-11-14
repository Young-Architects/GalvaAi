/**
 * Content model for GALVA.AI.
 *
 * These types are the contract between the UI and whatever serves the
 * content. Today that is `src/content` (the local adapter); tomorrow it is
 * Strapi. Each type below maps 1:1 onto a Strapi single type, collection
 * type or component — see `strapi/content-types` for the schemas and
 * `README.md` for the migration steps.
 */

export type MediaSource = {
  /** Public URL or /public path. Strapi media maps onto this. */
  url: string
  alternativeText?: string
  width?: number
  height?: number
}

/* ---------------------------------- site ---------------------------------- */

/** Strapi single type: `site-settings` */
export type SiteSettings = {
  siteName: string
  tagline: string
  description: string
  keywords: string[]
  logoLight: MediaSource
  logoDark: MediaSource
  backgroundImage: MediaSource
  contact: {
    companyName: string
    phone: string
    email: string
  }
}

/* ------------------------------- navigation ------------------------------- */

export type NavLink = {
  id: string
  label: string
  /** Route to push, e.g. `/subscription`. Omit when `scrollTo` is set. */
  href?: string
  /** Id of an element to smooth-scroll to on the home page, e.g. `about-us`. */
  scrollTo?: string
}

/** Strapi single type: `navigation` */
export type Navigation = {
  links: NavLink[]
  actions: {
    loginLabel: string
    loginHref: string
    signupLabel: string
    signupHref: string
    profileHref: string
  }
}

/** Strapi single type: `footer` */
export type Footer = {
  contactHeading: string
  legalLinks: NavLink[]
}

/* -------------------------------- home page -------------------------------- */

/** Strapi component: `sections.hero` */
export type HeroSection = {
  welcomeText: string
  brandName: string
  subheadline: string
  description: string
  ctaLabel: string
  ctaHref: string
  backgroundVideo: MediaSource
}

/** Strapi component: `sections.intro-cta` */
export type IntroCtaSection = {
  body: string
  ctaLabel: string
  ctaHref: string
}

/** Strapi component: `shared.card` */
export type ContentCard = {
  id: string
  title: string
  description: string
}

/** Strapi component: `sections.card-grid` */
export type CardGridSection = {
  heading: string
  subheading?: string
  cards: ContentCard[]
}

/** Strapi component: `shared.reveal-card` */
export type RevealCard = {
  id: string
  text: string
  revealText: string
}

/** Strapi component: `sections.reveal-list` */
export type RevealListSection = {
  heading: string
  subheading: string
  cards: RevealCard[]
}

/** Strapi component: `sections.app-showcase` */
export type AppShowcaseSection = {
  body: string
  image: MediaSource
}

/** Strapi component: `sections.founder-story` */
export type FounderStorySection = {
  heading: string
  paragraphs: string[]
  portrait: MediaSource
  signature: MediaSource
  authorName: string
  authorRole: string
  ctaLabel: string
  ctaHref: string
}

/** Strapi single type: `home-page` */
export type HomePage = {
  seo: Seo
  hero: HeroSection
  introCta: IntroCtaSection
  problems: CardGridSection
  capabilities: RevealListSection
  benefits: CardGridSection
  appShowcase: AppShowcaseSection
  founderStory: FounderStorySection
}

/* ------------------------------- subscription ------------------------------ */

export type PlanFeature = { id: string; label: string }

export type BillingOption = {
  id: string
  /** "Monthly" / "Yearly" */
  title: string
  audience: string
  price: string
  period: string
  features: PlanFeature[]
  ctaLabel: string
  /** Marks the highlighted (POPULAR) card. */
  popular: boolean
  badgeLabel?: string
}

/** Strapi collection type: `plan` */
export type Plan = {
  id: string
  /** Card title: Corporate | Personal | Personal Pro */
  title: string
  subtitle: string
  icon: MediaSource
  comingSoon: boolean
  /** Corporate books a call instead of opening the pricing modal. */
  externalUrl?: string
  billingOptions: BillingOption[]
  order: number
}

/** Strapi single type: `subscription-page` */
export type SubscriptionPage = {
  seo: Seo
  heading: string
  modalHeading: string
  plans: Plan[]
}

/* -------------------------------- dashboard -------------------------------- */

/** Strapi collection type: `chat-mode` */
export type ChatMode = {
  id: string
  title: string
  subtitle: string
  icon: MediaSource
  comingSoon: boolean
  comingSoonLabel: string
  order: number
}

/** Strapi single type: `dashboard-page` */
export type DashboardPage = {
  seo: Seo
  heading: string
  modes: ChatMode[]
}

/* ---------------------------------- legal ---------------------------------- */

export type LegalClause = {
  id: string
  /** Bolded lead-in, e.g. "1.1 Scope of Application:" */
  label?: string
  body: string
}

export type LegalSection = {
  id: string
  heading: string
  intro?: string
  clauses: LegalClause[]
  /** Rendered as a bulleted list under the clauses. */
  bullets?: string[]
  outro?: string
}

/** Strapi collection type: `legal-page` (slug: privacy-policy | terms-and-conditions) */
export type LegalPage = {
  slug: 'privacy-policy' | 'terms-and-conditions'
  seo: Seo
  title: string
  intro?: string
  sections: LegalSection[]
}

/* ----------------------------------- auth ---------------------------------- */

/** Strapi single type: `auth-page` */
export type AuthPage = {
  seo: Seo
  signIn: {
    heading: string
    submitLabel: string
    switchPrompt: string
    switchLabel: string
  }
  signUp: {
    heading: string
    submitLabel: string
    switchPrompt: string
    switchLabel: string
  }
  fields: {
    email: string
    password: string
    confirmPassword: string
  }
  googleLabel: string
  forgotPasswordLabel: string
  termsLabel: string
  backHomeLabel: string
}

/* ----------------------------------- seo ----------------------------------- */

/** Strapi component: `shared.seo` */
export type Seo = {
  title: string
  description: string
  keywords?: string[]
}

/**
 * Strapi content adapter.
 *
 * Switched on with `CMS_SOURCE=strapi`. Each method maps a Strapi response
 * onto the same shapes the local adapter returns, so no component changes.
 * The schemas these queries expect live in `strapi/content-types`.
 */
import type { CmsAdapter } from '../adapter'
import { strapiFetch, strapiMediaUrl } from '../client'
import type {
  AuthPage,
  BillingOption,
  ChatMode,
  DashboardPage,
  Footer,
  HomePage,
  LegalPage,
  MediaSource,
  Navigation,
  Plan,
  SiteSettings,
  SubscriptionPage,
} from '../types'

/* ------------------------------ raw Strapi ------------------------------- */

type RawMedia = {
  url?: string
  alternativeText?: string | null
  width?: number | null
  height?: number | null
} | null

type RawEntry = Record<string, unknown>

/** Strapi media -> MediaSource, with absolute URLs. */
function media(raw: RawMedia): MediaSource {
  return {
    url: strapiMediaUrl(raw?.url),
    alternativeText: raw?.alternativeText ?? '',
    width: raw?.width ?? undefined,
    height: raw?.height ?? undefined,
  }
}

/** Strapi repeatable components arrive as arrays; give each item a stable id. */
function withIds<T extends RawEntry>(items: T[] | undefined): (T & { id: string })[] {
  return (items ?? []).map((item, index) => ({
    ...item,
    id: String((item.slug as string) ?? (item.key as string) ?? item.id ?? index),
  }))
}

/* -------------------------------- populate -------------------------------- */

const DEEP = { populate: '*' } as const

const homePopulate = {
  populate: {
    seo: DEEP,
    hero: { populate: { backgroundVideo: DEEP } },
    introCta: DEEP,
    problems: { populate: { cards: DEEP } },
    capabilities: { populate: { cards: DEEP } },
    benefits: { populate: { cards: DEEP } },
    appShowcase: { populate: { image: DEEP } },
    founderStory: { populate: { portrait: DEEP, signature: DEEP, paragraphs: DEEP } },
  },
}

/* -------------------------------- adapter --------------------------------- */

export const strapiAdapter: CmsAdapter = {
  name: 'strapi',

  async getSiteSettings() {
    const data = await strapiFetch<RawEntry>('site-settings', {
      populate: { logoLight: DEEP, logoDark: DEEP, backgroundImage: DEEP, contact: DEEP },
    })

    return {
      siteName: data.siteName as string,
      tagline: data.tagline as string,
      description: data.description as string,
      keywords: (data.keywords as string[]) ?? [],
      logoLight: media(data.logoLight as RawMedia),
      logoDark: media(data.logoDark as RawMedia),
      backgroundImage: media(data.backgroundImage as RawMedia),
      contact: data.contact as SiteSettings['contact'],
    }
  },

  async getNavigation() {
    const data = await strapiFetch<RawEntry>('navigation', {
      populate: { links: DEEP, actions: DEEP },
    })

    return {
      links: withIds(data.links as RawEntry[]) as unknown as Navigation['links'],
      actions: data.actions as Navigation['actions'],
    }
  },

  async getFooter() {
    const data = await strapiFetch<RawEntry>('footer', { populate: { legalLinks: DEEP } })

    return {
      contactHeading: data.contactHeading as string,
      legalLinks: withIds(data.legalLinks as RawEntry[]) as unknown as Footer['legalLinks'],
    }
  },

  async getHomePage() {
    const data = await strapiFetch<RawEntry>('home-page', homePopulate)
    const hero = data.hero as RawEntry
    const problems = data.problems as RawEntry
    const capabilities = data.capabilities as RawEntry
    const benefits = data.benefits as RawEntry
    const appShowcase = data.appShowcase as RawEntry
    const founder = data.founderStory as RawEntry

    return {
      seo: data.seo as HomePage['seo'],
      hero: {
        ...(hero as unknown as HomePage['hero']),
        backgroundVideo: media(hero.backgroundVideo as RawMedia),
      },
      introCta: data.introCta as HomePage['introCta'],
      problems: {
        heading: problems.heading as string,
        subheading: problems.subheading as string | undefined,
        cards: withIds(problems.cards as RawEntry[]) as unknown as HomePage['problems']['cards'],
      },
      capabilities: {
        heading: capabilities.heading as string,
        subheading: capabilities.subheading as string,
        cards: withIds(capabilities.cards as RawEntry[]) as unknown as HomePage['capabilities']['cards'],
      },
      benefits: {
        heading: benefits.heading as string,
        subheading: benefits.subheading as string | undefined,
        cards: withIds(benefits.cards as RawEntry[]) as unknown as HomePage['benefits']['cards'],
      },
      appShowcase: {
        body: appShowcase.body as string,
        image: media(appShowcase.image as RawMedia),
      },
      founderStory: {
        ...(founder as unknown as HomePage['founderStory']),
        paragraphs: (founder.paragraphs as string[]) ?? [],
        portrait: media(founder.portrait as RawMedia),
        signature: media(founder.signature as RawMedia),
      },
    }
  },

  async getSubscriptionPage() {
    const page = await strapiFetch<RawEntry>('subscription-page', { populate: { seo: DEEP } })
    const plans = await strapiFetch<RawEntry[]>('plans', {
      sort: 'order:asc',
      populate: { icon: DEEP, billingOptions: { populate: { features: DEEP } } },
    })

    return {
      seo: page.seo as SubscriptionPage['seo'],
      heading: page.heading as string,
      modalHeading: page.modalHeading as string,
      plans: plans.map((plan, index): Plan => {
        const options = (plan.billingOptions as RawEntry[]) ?? []
        return {
          id: String(plan.slug ?? plan.documentId ?? index),
          title: plan.title as string,
          subtitle: (plan.subtitle as string) ?? '',
          icon: media(plan.icon as RawMedia),
          comingSoon: Boolean(plan.comingSoon),
          externalUrl: (plan.externalUrl as string) || undefined,
          order: (plan.order as number) ?? index,
          billingOptions: options.map((option, optionIndex): BillingOption => ({
            id: String(option.slug ?? optionIndex),
            title: option.title as string,
            audience: option.audience as string,
            price: option.price as string,
            period: option.period as string,
            features: withIds(option.features as RawEntry[]).map((feature) => ({
              id: feature.id,
              label: feature.label as string,
            })),
            ctaLabel: option.ctaLabel as string,
            popular: Boolean(option.popular),
            badgeLabel: (option.badgeLabel as string) || undefined,
          })),
        }
      }),
    }
  },

  async getDashboardPage() {
    const page = await strapiFetch<RawEntry>('dashboard-page', { populate: { seo: DEEP } })
    const modes = await strapiFetch<RawEntry[]>('chat-modes', {
      sort: 'order:asc',
      populate: { icon: DEEP },
    })

    return {
      seo: page.seo as DashboardPage['seo'],
      heading: page.heading as string,
      modes: modes.map((mode, index): ChatMode => ({
        id: String(mode.slug ?? mode.documentId ?? index),
        title: mode.title as string,
        subtitle: (mode.subtitle as string) ?? '',
        icon: media(mode.icon as RawMedia),
        comingSoon: Boolean(mode.comingSoon),
        comingSoonLabel: (mode.comingSoonLabel as string) ?? 'Coming soon',
        order: (mode.order as number) ?? index,
      })),
    }
  },

  async getAuthPage() {
    const data = await strapiFetch<RawEntry>('auth-page', {
      populate: { seo: DEEP, signIn: DEEP, signUp: DEEP, fields: DEEP },
    })
    return data as unknown as AuthPage
  },

  async getLegalPage(slug) {
    const entries = await strapiFetch<RawEntry[]>('legal-pages', {
      filters: { slug: { $eq: slug } },
      populate: { seo: DEEP, sections: { populate: { clauses: DEEP } } },
      pagination: { limit: 1 },
    })

    const entry = entries?.[0]
    if (!entry) throw new Error(`Strapi has no legal-page with slug "${slug}"`)

    return {
      slug,
      seo: entry.seo as LegalPage['seo'],
      title: entry.title as string,
      intro: (entry.intro as string) || undefined,
      sections: withIds(entry.sections as RawEntry[]).map((section) => ({
        id: section.id,
        heading: section.heading as string,
        intro: (section.intro as string) || undefined,
        clauses: withIds(section.clauses as RawEntry[]).map((clause) => ({
          id: clause.id,
          label: (clause.label as string) || undefined,
          body: clause.body as string,
        })),
        bullets: (section.bullets as string[]) ?? undefined,
        outro: (section.outro as string) || undefined,
      })),
    }
  },
}

/**
 * Site-wide JSON-LD structured data.
 *
 * ── Why this exists ──
 *
 * "GALVA.AI" is a coined word for a young brand in a narrow trade. A search
 * engine that holds no confident entity for a typed string will either offer a
 * spelling correction or rank a near-match instead, and "galva" collides with a
 * great many galvanising companies. Fixing that means publishing an
 * unambiguous, machine-readable claim about who this brand is: the graph below
 * names the organisation, ties it to the domain it owns, states who founded it
 * and what the software does.
 *
 * ── Why one @graph rather than several separate scripts ──
 *
 * Each node gets a stable `@id` and references the others by that `@id`, so the
 * Organization, the WebSite and the product are read as one connected entity
 * rather than three unrelated islands. Disconnected blobs are much weaker
 * evidence — the whole point is to state that *this* site is published by
 * *this* company which makes *this* product.
 *
 * Everything asserted here must be independently true and verifiable. There are
 * deliberately no `aggregateRating`, `review` or `offers` nodes: inventing them
 * is a structured-data policy violation, and the plan prices live in a content
 * file the business owns rather than in this graph.
 */
import {
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  LEGAL_ENTITY,
  BRAND_ALTERNATE_NAMES,
  absoluteUrl,
} from '@/lib/site';

/** Stable node identifiers. Fragment `@id`s on the canonical origin are the
 *  convention for "the concept of X as described by this site". */
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SOFTWARE_ID = `${SITE_URL}/#software`;
const FOUNDER_ID = `${SITE_URL}/#founder`;

const DESCRIPTION =
  'GALVA.AI is the electroplating assistant: a specialised AI chat built on its own verified library of surface-finishing knowledge. It diagnoses coating defects, solves chemical equations, and trains your people — so hard-to-find expertise is available to every shift.';

/**
 * `disambiguatingDescription` exists in schema.org for exactly this situation:
 * "a short description of the item used to disambiguate from other, similar
 * items". Here the similar items are the many galvanising and plating firms
 * whose names begin "Galva".
 *
 * Note what this sentence does and does not do. It states who owns the name and
 * who publishes the product. It does *not* name any other company: asserting a
 * positive identity is what separates two entities, while denying another one
 * only links them.
 */
const DISAMBIGUATING_DESCRIPTION =
  `GALVA.AI is an artificial-intelligence assistant for electroplating and surface finishing, published by ${LEGAL_ENTITY.name} of ${LEGAL_ENTITY.locality}, ${LEGAL_ENTITY.countryName}. It is a software product, not a plating or galvanising service.`;

/**
 * The site-wide entity graph, rendered once in the root layout.
 *
 * Typed loosely (`Record<string, unknown>`) on purpose — schema.org is an open
 * vocabulary and hand-maintaining TypeScript types for it adds friction without
 * catching the errors that actually matter here, which are factual rather than
 * structural. Correctness is verified against Google's Rich Results Test.
 */
export function siteStructuredData(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: SITE_NAME,
        // Spellings people actually use for this brand — the direct
        // counter-signal to a spelling correction.
        alternateName: [...BRAND_ALTERNATE_NAMES],
        legalName: LEGAL_ENTITY.name,
        url: `${SITE_URL}/`,
        description: DESCRIPTION,
        disambiguatingDescription: DISAMBIGUATING_DESCRIPTION,
        // The company was entered in the Swiss commercial register in 2024.
        // Stating the young date openly is correct and costs nothing: a crawler
        // can see the domain's registration date anyway, and a brand claiming
        // more history than its domain has is a contradiction, not a credential.
        foundingDate: LEGAL_ENTITY.founded,
        founder: { '@id': FOUNDER_ID },
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        address: {
          '@type': 'PostalAddress',
          streetAddress: LEGAL_ENTITY.streetAddress,
          postalCode: LEGAL_ENTITY.postalCode,
          addressLocality: LEGAL_ENTITY.locality,
          addressRegion: LEGAL_ENTITY.region,
          addressCountry: LEGAL_ENTITY.country,
        },
        logo: {
          '@type': 'ImageObject',
          '@id': `${SITE_URL}/#logo`,
          url: absoluteUrl('/Logo/GALVA.AI-logo-black.png'),
          contentUrl: absoluteUrl('/Logo/GALVA.AI-logo-black.png'),
          // Measured from the actual file rather than assumed. A dimension
          // mismatch is a reason for a crawler to discard the logo entirely,
          // not merely to ignore the numbers.
          width: 520,
          height: 150,
          caption: SITE_NAME,
        },
        image: { '@id': `${SITE_URL}/#logo` },
        // Independent corroboration that the brand exists off its own domain.
        // Empty until real profile URLs are filled into footer.json — see the
        // note on SOCIAL_PROFILES in lib/site.ts.
        ...(SOCIAL_PROFILES.length ? { sameAs: SOCIAL_PROFILES } : {}),
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: CONTACT_EMAIL,
            telephone: CONTACT_PHONE,
            url: absoluteUrl('/contact-sales'),
            availableLanguage: ['en', 'de'],
          },
        ],
      },
      /**
       * The founder, as a node of its own rather than an inline string.
       *
       * Giving the person an `@id` and a `jobTitle` is what lets a crawler
       * reconcile the brand with a named human who has a verifiable trade
       * qualification — which, for a product whose entire pitch is "expert
       * knowledge you cannot hire", is the credential that matters most.
       */
      {
        '@type': 'Person',
        '@id': FOUNDER_ID,
        name: LEGAL_ENTITY.founder,
        jobTitle: LEGAL_ENTITY.founderRole,
        // "Electroplater EFZ" is a Swiss federal vocational qualification, and
        // the founder's own description of himself on the product site.
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Swiss Federal VET Diploma (EFZ)',
          name: 'Electroplater EFZ',
        },
        worksFor: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE_NAME,
        alternateName: 'GALVA.AI — The Electroplating Assistant',
        url: `${SITE_URL}/`,
        description:
          'The electroplating assistant: specialised AI for surface finishing, defect diagnosis and workforce training.',
        publisher: { '@id': ORGANIZATION_ID },
        inLanguage: 'en',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': SOFTWARE_ID,
        name: SITE_NAME,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Industrial AI Assistant',
        /**
         * 'Web' only — deliberately NOT 'Web, iOS, Android'.
         *
         * The native apps are announced as coming, not shipped, and the site
         * says so in those words. Listing platforms the product does not ship
         * on is a false claim in structured data, and the first thing a
         * reviewer checks when a SoftwareApplication node is questioned.
         *
         * When the apps do ship, update this string and add their store URLs to
         * the Organization's `sameAs` in the same change.
         */
        operatingSystem: 'Web',
        url: `${SITE_URL}/`,
        description: DESCRIPTION,
        disambiguatingDescription: DISAMBIGUATING_DESCRIPTION,
        publisher: { '@id': ORGANIZATION_ID },
        provider: { '@id': ORGANIZATION_ID },
        featureList: [
          'Specialised electroplating AI chat',
          'Verified in-house knowledge library',
          'Coating defect diagnosis',
          'Chemical equation and bath calculations',
          'Process optimisation guidance',
          'Workforce training and onboarding',
        ],
        /**
         * ── Why there is no `offers` / `AggregateOffer` node here ──
         *
         * Google's structured-data policy requires a price in markup to match
         * the price visible to the user, price markup is eligible for rich
         * results (the category that attracts manual actions when it
         * misrepresents), and aggregators scrape and cache whatever is
         * published here.
         *
         * Add this node in the same change that commits to public, launched
         * figures on /pricing — not before.
         */
      },
    ],
  };
}

/**
 * `BreadcrumbList` for a page, so a search engine can render the site's
 * hierarchy in the result snippet instead of a bare URL.
 *
 * `trail` is ordered root-first and excludes the home page, which is prepended
 * here — e.g. `[{ name: 'Pricing', path: '/pricing' }]`.
 */
export function breadcrumbStructuredData(
  trail: ReadonlyArray<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map(
      (crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.path),
      }),
    ),
  };
}

/**
 * `VideoObject` for the product tour.
 *
 * Only call this when the video genuinely exists and every required field —
 * name, description, thumbnailUrl, uploadDate — is a real value read off the
 * asset rather than estimated. Marking up a video that is not there earns a
 * Search Console error and nothing on the results page, and a duration that is
 * close but wrong is still wrong.
 */
export function videoStructuredData({
  name,
  description,
  contentUrl,
  thumbnailUrl,
  uploadDate,
  duration,
}: {
  name: string;
  description: string;
  /** Absolute URL of the video file itself. */
  contentUrl: string;
  /** Absolute URL of the poster frame. */
  thumbnailUrl: string;
  /** ISO 8601 date. */
  uploadDate: string;
  /** ISO 8601 duration, e.g. "PT1M12S". */
  duration?: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl: [thumbnailUrl],
    contentUrl,
    uploadDate,
    ...(duration ? { duration } : {}),
    publisher: { '@id': ORGANIZATION_ID },
  };
}

/**
 * `WebPage` (or a subtype) for a single route, wired back into the site-wide
 * graph by `@id`.
 *
 * The root layout's graph describes the *site*. This describes *one page* and
 * says which entity that page is about — `about` is the property Google reads
 * to answer "what is this page's subject". On the brand page that subject is
 * the Organization itself, which is the most explicit statement the site can
 * make that "GALVA.AI" is the name of a company rather than a typo.
 */
export function webPageStructuredData({
  path,
  name,
  description,
  type = 'WebPage',
  about = 'organization',
}: {
  path: string;
  name: string;
  description: string;
  type?: string;
  about?: 'organization' | 'software' | null;
}): Record<string, unknown> {
  const url = absoluteUrl(path);
  const aboutId =
    about === 'organization'
      ? ORGANIZATION_ID
      : about === 'software'
        ? SOFTWARE_ID
        : null;

  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORGANIZATION_ID },
    inLanguage: 'en',
    ...(aboutId
      ? { about: { '@id': aboutId }, mainEntity: { '@id': aboutId } }
      : {}),
  };
}

/**
 * `Service` for an industry landing page, cross-linked to the Organization
 * that provides it.
 *
 * `provider` is an `@id` reference rather than an inline object on purpose: it
 * resolves to the Organization node the root layout already emits on every
 * page, so the service is attached to the same entity the graph is asking a
 * crawler to recognise as "GALVA.AI" — rather than introducing a second,
 * unconnected company with the same name.
 *
 * `capabilities` becomes an `OfferCatalog`. The `Offer` nodes carry **no
 * price**, and must not: a priced offer that does not match the page is the
 * single highest-risk thing that can go in this file. A price-free Offer is a
 * valid statement that the capability is available and claims nothing about
 * cost.
 */
export function serviceStructuredData({
  path,
  name,
  serviceType,
  description,
  audience,
  capabilities,
  areaServed = 'Worldwide',
}: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  /** The business audience this page addresses, e.g. "Electroplating job shops". */
  audience: string;
  /** Capability names for the OfferCatalog. Each must be something the page states. */
  capabilities: readonly string[];
  areaServed?: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(path)}#service`,
    name,
    serviceType,
    url: absoluteUrl(path),
    description,
    provider: { '@id': ORGANIZATION_ID },
    audience: { '@type': 'BusinessAudience', name: audience },
    areaServed,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${serviceType} capabilities`,
      itemListElement: capabilities.map((capability) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: capability },
      })),
    },
  };
}

/**
 * Serialise JSON-LD for injection into a `<script type="application/ld+json">`.
 *
 * Every left angle bracket is replaced with its unicode escape, so a stray
 * closing script tag inside any string value cannot terminate the script
 * element early — the standard guard for inline JSON, and cheap insurance now
 * that some of this content is CMS-adjacent.
 */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

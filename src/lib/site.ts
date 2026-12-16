/**
 * Single source of truth for the site's identity: its canonical origin, its
 * brand names, where the product itself lives, and the third-party IDs that get
 * injected into every page.
 *
 * ── Why the origin is hardcoded rather than read straight from an env var ──
 *
 * Every canonical URL, every sitemap entry, every OpenGraph image URL and the
 * `Sitemap:` line in robots.txt is built from `SITE_URL`. If that value is
 * wrong, Google is told the site lives somewhere it doesn't — and the real
 * domain never ranks for its own brand name.
 *
 * The brand's canonical origin is not a per-deploy value — it is a constant.
 * So it lives in code, where it is reviewed and versioned, and the env var is
 * demoted to an override that only applies when it names a *plausible*
 * canonical host. A preview URL can never silently become the canonical
 * origin.
 */
import footerData from '@/data/footer.json';

/**
 * The one true public origin. `www` (not the apex) because that is the form
 * GALVA.AI publishes — the canonical URL must be the destination of any
 * redirect, never the source, or every canonical tag points at a redirect hop.
 *
 * No trailing slash: everything downstream concatenates `${SITE_URL}/path`.
 */
const PRODUCTION_ORIGIN = 'https://www.galva.ai';

/**
 * Hosts that must never be treated as the canonical origin, even if an env
 * var names one. These are platform-assigned deploy URLs: they serve a
 * byte-identical copy of the site, so letting one become canonical splits the
 * site's ranking signals across two domains.
 */
const NON_CANONICAL_HOST_PATTERN =
  /(^|\.)(vercel\.app|netlify\.app|pages\.dev|onrender\.com)$/i;

/**
 * Reduce an arbitrary string to a bare `scheme://host[:port]` origin, or
 * `null` if it isn't a usable absolute http(s) URL.
 *
 * Using the URL parser rather than string surgery is what strips the trailing
 * slash, any stray path, and any whitespace in one step — `new URL(...).origin`
 * is trailing-slash-free by definition.
 */
function normalizeOrigin(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    return url.origin;
  } catch {
    return null;
  }
}

/**
 * Resolve the origin, in priority order:
 *
 *  1. `NEXT_PUBLIC_SITE_URL`, but only if it parses AND isn't a platform
 *     deploy host. This keeps the escape hatch for a genuine domain change
 *     while making an accidental preview-host canonical impossible.
 *  2. In dev, `http://localhost:3000`, so local links and OG previews resolve.
 *  3. The hardcoded production origin.
 */
function resolveSiteUrl(): string {
  const fromEnv = normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL);

  if (fromEnv) {
    const { hostname } = new URL(fromEnv);
    const isPlatformDeployHost = NON_CANONICAL_HOST_PATTERN.test(hostname);
    const isLoopback = hostname === 'localhost' || hostname === '127.0.0.1';

    // A loopback origin is correct locally and catastrophic in production, so
    // it is honoured only outside a production build.
    if (
      !isPlatformDeployHost &&
      (!isLoopback || process.env.NODE_ENV !== 'production')
    ) {
      return fromEnv;
    }
  }

  if (process.env.NODE_ENV !== 'production') return 'http://localhost:3000';

  return PRODUCTION_ORIGIN;
}

/** Canonical origin for absolute URLs (canonicals, OG images, sitemap, robots).
 *  Guaranteed to have no trailing slash and no path. */
export const SITE_URL = resolveSiteUrl();

/**
 * Build an absolute URL from a site-relative path.
 *
 * Routing every join through here makes the `//pricing` double-slash class of
 * bug unrepresentable regardless of how either side is written.
 */
export function absoluteUrl(path = '/'): string {
  if (!path || path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}/${path.replace(/^\/+/, '')}`;
}

/**
 * Where the "Watch how it works" CTA goes.
 *
 * The 11-12-2026 feedback asked for this as the second CTA in two places: the
 * home hero, and the closing panel on /why-galva. It lives here rather than in
 * either section's JSON so there is exactly ONE value to change when the real
 * video is published — two copies in two data files is precisely the drift
 * this module exists to prevent.
 *
 * ── It is a placeholder until the YouTube URL exists ──
 *
 * The feedback says this must point at a YouTube video. No URL was supplied,
 * and inventing one would ship a dead CTA, so it falls back to the product
 * tour already embedded on /why-galva. That is a real destination showing the
 * real product, so the CTA works today and is not a lie — but it is NOT what
 * was asked for.
 *
 * To finish the job: set `NEXT_PUBLIC_WATCH_VIDEO_URL` to the YouTube link, or
 * replace the fallback string below. Nothing else needs touching; the CTA
 * opens in a new tab automatically once the value is an absolute URL.
 */
export const WATCH_VIDEO_URL =
  process.env.NEXT_PUBLIC_WATCH_VIDEO_URL?.trim() || '/why-galva#features-video';

/** True once {@link WATCH_VIDEO_URL} points off-site, so the CTA opens a tab. */
export const WATCH_VIDEO_IS_EXTERNAL = /^https?:\/\//i.test(WATCH_VIDEO_URL);

/** Brand name, used in metadata, JSON-LD and title templates. */
export const SITE_NAME = 'GALVA.AI';

/**
 * Where the actual assistant lives — the signed-in product, not this marketing
 * site.
 *
 * Today the product is served from the same host as the brand's public site.
 * When the marketing site takes over `www`, point this at the app's own
 * subdomain by setting `NEXT_PUBLIC_PRODUCT_URL`; every "Log In" and
 * "Try Now" link follows it, and no component needs touching.
 */
export const PRODUCT_URL =
  normalizeOrigin(process.env.NEXT_PUBLIC_PRODUCT_URL) ?? 'https://www.galva.ai';

/** Deep links into the product. */
export const PRODUCT_LINKS = {
  signIn: `${PRODUCT_URL}/auth?mode=signin`,
  signUp: `${PRODUCT_URL}/auth?mode=signup`,
  dashboard: `${PRODUCT_URL}/dashboard`,
} as const;

/**
 * Whether this deploy should be indexable.
 *
 * Vercel sets `VERCEL_ENV` to `production` | `preview` | `development`.
 * Preview builds serve a full copy of the site on a `*.vercel.app` URL; if
 * Google crawls one, it competes with the real domain for the same content.
 * Anything that isn't the production deploy gets a site-wide `noindex`.
 */
export const IS_INDEXABLE_DEPLOY = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === 'production'
  : process.env.NODE_ENV === 'production';

/**
 * Google Search Console verification token (the value of the
 * `google-site-verification` meta tag). Left unset, no tag is emitted — an
 * empty verification tag fails verification rather than being ignored.
 */
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? '';

/**
 * Official brand profiles, emitted as `sameAs` in the Organization JSON-LD.
 *
 * Read from `footer.json` rather than re-listed here so there is exactly one
 * place to add a profile, and so the structured data can never drift out of
 * sync with the links the site actually renders.
 *
 * The filter is load-bearing: `footer.json` ships with internal placeholder
 * hrefs for the social dock until the real handles are filled in, and only
 * absolute `https://` entries are promoted into `sameAs`. A `sameAs` pointing
 * at a profile the company does not own is a bad signal, not a neutral one, so
 * an unfilled placeholder must never reach the graph.
 */
export const SOCIAL_PROFILES: string[] = footerData.socials
  .map((s) => s.href)
  .filter((href) => href.startsWith('https://'));

/** Public contact address, surfaced in the Organization JSON-LD. */
export const CONTACT_EMAIL = 'patrick@galva.ai';

/** Public contact number, as published by GALVA.AI. */
export const CONTACT_PHONE = '+41 77 521 80 15';

/**
 * The company behind GALVA.AI.
 *
 * Every value here is checkable against the Swiss commercial register entry for
 * GALVA.AI GmbH. Do not add fields that cannot be checked the same way — an
 * unverifiable claim in structured data is worse than an absent one.
 */
export const LEGAL_ENTITY = {
  name: 'GALVA.AI GmbH',
  /** Registered seat, per the commercial register. */
  /** Registered office, per the company's own published legal texts. */
  streetAddress: 'Obere Egg 428',
  postalCode: '9056',
  locality: 'Gais',
  /*
   * AUSSERRHODEN, not Innerrhoden. Gais is in Appenzell Ausserrhoden, and the
   * Terms name its courts as the exclusive forum. This said Innerrhoden until
   * the company's originals were applied; it is wrong, not a variant.
   */
  region: 'Appenzell Ausserrhoden',
  country: 'CH',
  countryName: 'Switzerland',
  /** Year the company was entered in the commercial register. */
  founded: '2024',
  founder: 'Patrick Boehm',
  founderRole: 'Electroplating engineer and founder of GALVA.AI',
} as const;

/**
 * Spellings and casings people actually use for this brand, emitted as the
 * Organization's `alternateName`. Each entry has to be a form that genuinely
 * appears in the wild; padding this list with invented variants dilutes it.
 */
export const BRAND_ALTERNATE_NAMES = [
  'GALVA AI',
  'Galva.ai',
  'GALVA.AI GmbH',
] as const;

/** Google Tag Manager container ID, injected in the root layout when set.
 *
 *  The ID is public by design — it ends up in the page source either way — so
 *  it is safe to configure through a public env var. Leave it unset to ship no
 *  GTM at all (the correct default for a preview/staging deploy). */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? '';

/**
 * Builder for per-route `metadata`, so a page's canonical URL and its
 * `og:url` cannot drift apart.
 *
 * ── The bug this exists to prevent ──
 *
 * `openGraph` is one of the few metadata fields Next replaces *wholesale*
 * rather than merging key-by-key. The root layout declares
 * `openGraph.url = SITE_URL/`, so any page that sets `alternates.canonical`
 * but does not redeclare the entire `openGraph` object inherits the home
 * page's URL — shipping two different answers to "what URL is this page?" on
 * the same page. Crawlers and social scrapers use `og:url` as a canonical
 * hint, so that actively works against the consolidation the canonical tags
 * were added to achieve.
 *
 * Passing `path` once and deriving both values from it makes the mismatch
 * unrepresentable.
 *
 * ── What this deliberately does NOT set ──
 *
 * No `openGraph.images` / `twitter.images`. Next injects those automatically
 * from `opengraph-image.tsx` and `twitter-image.tsx`, complete with
 * `og:image:width`, `height`, `type` and `alt`.
 */
import type { Metadata } from 'next';
import { SITE_NAME, absoluteUrl } from '@/lib/site';

export interface PageMetadataInput {
  /** Site-relative path, e.g. `/pricing`. Use `/` for the home page. */
  path: string;
  /**
   * Page title WITHOUT the brand suffix — the root layout's
   * `template: "%s — GALVA.AI"` appends it. Omit entirely on the home page to
   * fall through to the layout's `title.default`.
   */
  title?: string;
  /**
   * Meta description, for search engines. Google truncates this at roughly 155
   * characters, so write to that budget.
   */
  description: string;
  /**
   * OpenGraph/Twitter title, when the social title should differ from the
   * `<title>` tag. Defaults to `title`.
   */
  socialTitle?: string;
  /**
   * Longer description for link previews, used for `og:description` and
   * `twitter:description`. Falls back to `description`.
   *
   * These two genuinely have different consumers and different budgets, and
   * collapsing them into one string costs you the difference. Google cuts a
   * meta description at ~155 characters; WhatsApp renders roughly 300 in a link
   * card, LinkedIn around 200, Slack more still. Writing one 155-character
   * string for both means every link anyone pastes is capped at the shortest
   * limit in the set.
   *
   * Aim for 200-300 characters: say what the product does, for whom, and what
   * changes.
   */
  socialDescription?: string;
}

export function pageMetadata({
  path,
  title,
  description,
  socialTitle,
  socialDescription,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogTitle = socialTitle ?? title;
  const ogDescription = socialDescription ?? description;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      ...(ogTitle ? { title: ogTitle } : {}),
      description: ogDescription,
      url,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      ...(ogTitle ? { title: ogTitle } : {}),
      description: ogDescription,
    },
  };
}

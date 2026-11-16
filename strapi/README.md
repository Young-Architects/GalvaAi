# Strapi integration guide — GALVA.AI marketing site

Everything a CMS developer needs to move this site's content into Strapi:
ready-to-import schemas, the field mappings, the order to do the work in, the
code that has to change, and the five things the schemas do not cover yet.

**Status today:** the site runs entirely on bundled content — JSON files in
`src/data/` and TypeScript modules in each route's `_data/` folder. Nothing in
this folder is required to run it. Every data file was *shaped* so that moving
to Strapi is a field-for-field mapping, and `src/lib/cms/client.ts` is already a
working Strapi v5 REST client. What does not exist yet is the layer between
them. Writing it is [Part 3](#part-3--wire-the-site-up).

**Target version: Strapi v5.** The schemas use v5 attribute syntax and the
client expects v5's flattened response shape (fields at the top level of each
entry, `documentId` instead of a numeric `id`). On v4 you will need the
`attributes` unwrapping that v5 removed.

---

## Contents

- [Before you start: delete the leftovers](#before-you-start-delete-the-leftovers)
- [The contract that makes this small](#the-contract-that-makes-this-small)
- [Part 1 — Stand up Strapi](#part-1--stand-up-strapi)
- [Part 2 — Fill the content](#part-2--fill-the-content)
- [Part 3 — Wire the site up](#part-3--wire-the-site-up)
- [Field mapping reference](#field-mapping-reference)
- [Gotchas](#gotchas)
- [What the schemas do not cover yet](#what-the-schemas-do-not-cover-yet)
- [Acceptance checklist](#acceptance-checklist)

---

## Before you start: delete the leftovers

This folder also contains schemas from the GALVA.AI **product-app** scaffold
that previously occupied this repository. They describe the signed-in app —
auth, chat, dashboard, subscription — not this marketing site, and importing
them creates collections nothing here reads.

Verified by resolving every component reference in every content type: the 26
components the marketing types need are all present, and these 13 files are
referenced only by the legacy types or by nothing at all.

```bash
# From the repo root
rm -f strapi/content-types/{auth-page,chat-mode,dashboard-page,subscription-page,plan}.schema.json
rm -f strapi/components/sections/{app-showcase,card-grid,founder-story,intro-cta,reveal-list}.json
rm -f strapi/components/shared/{auth-fields,auth-mode,billing-option,card,legal-clause,nav-actions,plan-feature,reveal-card}.json
```

> `plan.schema.json` (a content type, delete) is not `components/shared/plan.json`
> (a component the pricing page needs, keep).

The repo's main [`README.md`](../README.md) lists the 40 application files from
the same scaffold to remove. Two files under those paths **must survive**:
`src/lib/cms/client.ts` (the Strapi client) and
`src/app/api/revalidate/route.ts` (the webhook target).

Everything else in this folder belongs to the marketing site.

---

## The contract that makes this small

Three rules were followed throughout the site, and they are the reason this is
a mapping job rather than a rebuild.

**1. No component reads content. Every component reads one data module.**
`HeroSection` imports `@/data/sections/hero.json` and nothing else;
`IndustryPage` receives one `IndustryPageContent` object. Replace the source and
the markup is untouched.

**2. Data is serialisable.** No JSX, no React components, no functions inside
content. An icon is a string `iconKey` resolved to a Lucide component by a
registry inside the component — exactly what Strapi can store. A long-form body
is a typed `ContentBlock[]`, close enough to Strapi's own Blocks format that the
adapter is a field rename.

**3. Copy and configuration are different things.** Prices, policy text and
section copy are content and belong in Strapi. Origins, API keys, form
endpoints and feature flags are environment variables and do not. An editor can
never break sign-in with a typo.

One thing the contract does **not** give you, and the main piece of real work:
**the ten home-page band components import their JSON at module scope and are
client components.** A client component cannot `await` a fetch, so each one has
to take its content as a prop instead. That refactor is
[step 3.4](#34-migrate-one-module-at-a-time) and the pattern to copy already
exists in the repo — see `src/app/solutions/_components/IndustryRoute.tsx`,
which is a server component whose only job is to read a content object and hand
it to a client component.

---

## Part 1 — Stand up Strapi

### 1.1 Create the project

```bash
npx create-strapi-app@latest galva-cms --quickstart     # SQLite, fine for local
cd galva-cms
```

Use Postgres for anything shared or deployed; `--quickstart` gives you SQLite,
which is a single file and not safe to run two instances against.

### 1.2 Copy the schemas in

Keep the folder structure. Strapi discovers content types by path, so the
directory name, the file name and `info.singularName` must all agree.

```
strapi/content-types/<name>.schema.json   →  src/api/<name>/content-types/<name>/schema.json
strapi/components/<category>/<name>.json  →  src/components/<category>/<name>.json
```

Concretely, for the ten marketing content types:

```bash
CMS=../galva-cms        # adjust

for t in site-settings navigation footer home-page industry-page \
         pricing-page resource legal-page about-page contact-page; do
  mkdir -p "$CMS/src/api/$t/content-types/$t"
  cp "strapi/content-types/$t.schema.json" "$CMS/src/api/$t/content-types/$t/schema.json"
done

mkdir -p "$CMS/src/components/sections" "$CMS/src/components/shared"
cp strapi/components/sections/*.json "$CMS/src/components/sections/"
cp strapi/components/shared/*.json   "$CMS/src/components/shared/"
```

Strapi generates the controller, route and service files for a content type the
first time it sees the schema. If a collection appears in the admin but its REST
endpoint 404s, those files are missing — create the content type through the
admin UI once and compare.

### 1.3 Restart and verify

```bash
npm run develop
```

The collections appear under **Content Manager**. Before writing any content,
check all three:

- **Content-Type Builder** lists ten types and no `Auth Page` / `Chat Mode` /
  `Dashboard Page` / `Subscription Page` / `Plan`. If it does, you skipped the
  deletion step.
- Every component field resolves. A missing component uid is a silent empty
  field in the admin, not an error.
- `curl http://localhost:1337/api/home-page` returns 403 (not 404). 403 means
  the route exists and permissions are not granted yet, which is
  [step 3.3](#33-grant-read-access). 404 means the content type did not load.

---

## Part 2 — Fill the content

### 2.1 The fill-in sheet is the repo

`src/data/**` and each route's `_data/**` hold every string the site renders, in
the same shape as the schemas. Open the local file beside the Strapi form and
copy field by field — the [mapping reference](#field-mapping-reference) says
which file goes with which type.

**Keys beginning with `_` are editorial notes, not content.** `_note`,
`_comment`, `_statsNote`, `_metricsNote`, `_socialsNote`,
`_dashboardPreviewNote` — the renderer ignores them and they exist to record a
decision, usually "this figure is a product fact, not a customer outcome". Do
not import them as content. Carry each one across as the Strapi field's
*description* so the next editor sees it in the admin, where it will actually
change their behaviour.

### 2.2 Upload the media

Upload these to the Media Library and attach them to the matching fields:

| File                               | Attach to                                                 |
| ---------------------------------- | --------------------------------------------------------- |
| `public/Logo/` (black + white)     | `site-settings.logoLight` / `logoDark`, `navigation.logo`, `footer.logo` |
| `public/galva-mark.svg`            | `site-settings.brandMark`                                  |
| `public/assets/LandingPage-App.png` | `sections.product-tour.videoPoster` (or its own field)    |
| `public/assets/Patrik_picture.png` | `about-page.founderPortrait`                               |
| `public/assets/Signature.png`      | `about-page.founderSignature`                              |
| `public/Video/LandingPageVideo.mp4` | `sections.product-tour.video`                             |
| `public/downloads/<guide>.pdf`     | `sections.lead-magnet.file`                                |

The product tour video is ~12 MB. Strapi's default upload limit is lower than
that — raise `providerOptions.sizeLimit` in `config/plugins.js`, or keep the
video in `public/` and leave that field empty. Keeping it local is the better
call: it is a build asset that changes once a year, and serving it from the CMS
puts a 12 MB request on the CMS host.

### 2.3 Icon keys: build one enum per registry, not one global list

Icons are strings in content and Lucide components in code. **The key format is
not consistent across the site** — it grew per section, and a wrong-format key
silently renders the fallback icon rather than failing.

| Field in Strapi                                | Format         | Allowed keys                                                                                            |
| ---------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------- |
| `shared.nav-link.iconKey`                      | kebab-case     | `home`, `alert-triangle`, `check-circle`, `star`, `play`, `route`, `mail`, `git-compare`, `message-circle`, `help-circle`, `award`, `panel-bottom`, `file-text`, `briefcase`, `book-open`, `bar-chart-2`, `factory`, `flask-conical`, `graduation-cap`, `library`, `search-check`, `atom`, `gauge`, `mic`, `hard-hat`, `beaker`, `microscope` |
| `sections.how-it-works.steps[].iconKey`        | kebab-case     | `message-circle`, `atom`, `graduation-cap`                                                              |
| `sections.product-tour.floatingBadges[].iconKey` | kebab-case   | `search-check`, `atom`, `library`, `graduation-cap`                                                     |
| `sections.product-tour.sectors[].iconKey`      | kebab-case     | `flask-conical`, `wrench`, `hard-hat`, `cpu`, `heart-pulse`, `thermometer`, `droplets`, `graduation-cap` |
| `sections.benefits.cards[].iconKey`            | short name     | `eye`, `building`, `timer`, `shield`, `receipt`, `chart`                                                 |
| `sections.solution.capabilities[].iconKey`     | short name     | `search`, `atom`, `gauge`, `library`, `graduation`, `shield`, `mic`                                      |
| `sections.solution.stats[].iconKey`            | short name     | `bolt`, `search`, `shield`, `graduation`                                                                 |
| `shared.before-after.iconKey` (Why GALVA.AI)   | **PascalCase** | `SearchCheck`, `Atom`, `Library`, `GraduationCap`, `ShieldCheck`, `Gauge`, `FlaskConical`                |
| `industry-page.benefits[].iconKey`             | **PascalCase** | `SearchCheck`, `Atom`, `Library`, `GraduationCap`, `ShieldCheck`, `Gauge`, `FlaskConical`, `Factory`, `Wrench`, `HardHat`, `Users`, `Timer`, `Eye`, `BookOpen`, `Mic`, `AlertTriangle` |
| `shared.social.iconKey`                        | lowercase enum | `linkedin`, `youtube`, `instagram`, `facebook` (already an enum in the schema)                           |

Each list is the key set of one `ICON_MAP` / `ICONS` registry in the consuming
component; the [main README](../README.md#the-icon-key-gotcha) names the file
for each. Converting a `string` field to an `enumeration` with exactly these
values is a worthwhile hardening step — it turns a silent wrong icon into an
admin-side validation error. Do it per registry; a single global enum would
offer editors keys that do not work in their section.

If you would rather normalise the formats first, that is a safe refactor (change
the registry keys and the data files together) and it is listed as outstanding
debt in the main README. Do it before filling content, not after.

### 2.4 Content that must not be published as it stands

Three things in the repo carry warnings, and the warnings have to survive the
migration. This is the part of the job most likely to go wrong, because
copy-pasting content strips the context that made it safe.

**Testimonials are illustrative, not real.**
`src/data/sections/testimonials.json` is written copy, not customer quotes.
`sections.testimonials` has an `isPlaceholderContent` boolean for exactly this —
**leave it `true`** until the quotes are approved, and do not publish the entry
as testimonials before then.

**Case studies are worked scenarios, not customer stories.** Each one renders a
visible disclaimer. `resource.scenarioNote` exists so that disclaimer lives in
the CMS rather than being lost in a copy-paste. A case study with no
`scenarioNote` is a case study that now reads as a real customer outcome.

**The six legal documents are unreviewed drafts.** Each one's `intro` opens with
a "Draft pending legal review" callout, and the registered street address is a
placeholder. `legal-page.reviewed` is a boolean: keep it `false`, keep the
callout in the `intro` JSON, and remove both only when a Swiss lawyer has
reviewed the text. The entity details come from
`src/app/legal/_data/company.ts`, which is one file rather than six copies —
preserve that by putting them in `site-settings` and referencing it, not by
pasting the address into each of the six documents.

### 2.5 Draft & publish

Every content type has `draftAndPublish: true`. That is deliberate: a marketing
site where an editor can half-finish a page in public is a marketing site that
will, once. Two consequences for the integration:

- The public REST API returns **published** entries only. An editor's "why is my
  change not live" is almost always an unpublished entry.
- Previewing drafts needs `status=draft` on the request plus a token with draft
  access, and that request must not be cached — see
  [3.5](#35-caching-and-on-demand-revalidation).

---

## Part 3 — Wire the site up

### 3.1 What exists and what you have to write

**Already in the repo and usable as-is:**

| File                                      | What it gives you                                                                                               |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `src/lib/cms/client.ts`                   | `strapiFetch<T>()`, `buildQuery()` (Strapi's nested bracket syntax), `strapiMediaUrl()`, `StrapiError`, `getStrapiUrl()`. Dependency-free. Tags every request `['strapi', endpoint]` and revalidates on `STRAPI_REVALIDATE_SECONDS` |
| `src/app/api/revalidate/route.ts`         | The webhook target. Checks a shared secret, calls `revalidateTag('strapi', 'max')`                              |
| `next.config.ts`                          | Derives `images.remotePatterns` from `NEXT_PUBLIC_STRAPI_URL` so `/uploads/**` media is optimised by `next/image` |

**You have to write:** the content layer between `strapiFetch` and the pages.
The adapter currently in `src/lib/cms/` (`adapter.ts`, `adapters/`, `queries.ts`,
`types.ts`, `index.ts`) belongs to the deleted product-app scaffold — it maps
`AuthPage`, `DashboardPage`, `SubscriptionPage` and knows nothing about this
site. **Read it for the pattern, then delete it.** It is the right shape:

```
src/lib/content/
  types.ts     one exported interface per page's content object
  local.ts     today's imports, returned from async functions
  strapi.ts    the same functions, via strapiFetch
  index.ts     the CMS_SOURCE switch — the only file that decides the source
```

```ts
// src/lib/content/index.ts
import * as local from './local';
import * as strapi from './strapi';

/**
 * The one place that decides where content comes from.
 * `CMS_SOURCE=strapi` flips the whole site over; anything else (including
 * unset) keeps the bundled content, so local work never needs Strapi running.
 */
export const content = process.env.CMS_SOURCE === 'strapi' ? strapi : local;
```

Keeping `local.ts` working is not optional politeness — it is what lets you
migrate one page at a time, run the test suite without a CMS, and roll back a
bad deploy with an env var instead of a revert.

### 3.2 Environment

`.env.local`:

```ini
CMS_SOURCE=strapi                          # or `local` to fall back to bundled content
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=<token, if the API is not public>
STRAPI_REVALIDATE_SECONDS=60
STRAPI_WEBHOOK_SECRET=<any long random string>
```

`NEXT_PUBLIC_STRAPI_URL` is public because `next.config.ts` needs it at build
time for the image allowlist. **`STRAPI_API_TOKEN` is not prefixed and must
never become so** — a `NEXT_PUBLIC_` token is shipped to every browser. All
content fetching happens in server components, so the token stays server-side.

### 3.3 Grant read access

Either:

- **Public read** — *Settings → Roles → Public* → enable `find` and `findOne` on
  the ten marketing types. Simplest, and reasonable: this is public marketing
  copy. Enable nothing else; `create`, `update` and `delete` on a public role is
  an open CMS.
- **Read-only token** — *Settings → API Tokens → Create* → type *Read-only*, and
  put it in `STRAPI_API_TOKEN`. Prefer this if the Strapi instance also holds
  anything non-public.

### 3.4 Migrate one module at a time

Ordered by risk. Do them in this order; each is independently shippable and
independently revertable.

**Step 1 — Resources (start here).** Lowest coupling and the content that grows
weekly. `src/app/resources/blogs/_data/posts.ts` exports
`posts: ResourceItem[]`; replace the array with a fetch returning the same type.
The whole library — listing, pagination, search, article, sidebar — is driven by
`ResourceItem`, so nothing else in the route changes.

```ts
// src/lib/content/strapi.ts
import { strapiFetch, strapiMediaUrl } from '@/lib/cms/client';
import type { ResourceItem } from '@/types/resource';

type RawResource = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  author?: string | null;
  categories?: string[] | null;
  tags?: string[] | null;
  content?: unknown;
  featuredImage?: { url?: string; alternativeText?: string | null } | null;
};

export async function getResources(
  library: 'blogs' | 'case-studies' | 'whitepapers',
): Promise<ResourceItem[]> {
  const rows = await strapiFetch<RawResource[]>('resources', {
    filters: { library: { $eq: library } },
    populate: { featuredImage: true, seo: true },
    sort: ['publishedAt:desc'],
    pagination: { pageSize: 100 },
  });

  return rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    date: r.publishedAt,
    modified: r.updatedAt ?? r.publishedAt,
    author: { name: r.author ?? 'GALVA.AI' },
    categories: r.categories ?? [],
    tags: r.tags ?? [],
    featured_image: r.featuredImage
      ? {
          url: strapiMediaUrl(r.featuredImage.url),
          alt: r.featuredImage.alternativeText ?? '',
        }
      : null,
    content: (r.content ?? []) as ResourceItem['content'],
  }));
}
```

Then, in each `[slug]/page.tsx`, **flip `dynamicParams` to `true`**. All three
currently set it to `false`, which is correct for a fixed array shipped with the
build and wrong the moment an editor can publish a fourth post — with `false`, a
new slug 404s until the next deploy.

```ts
export const dynamicParams = true;   // was false
export async function generateStaticParams() {
  return (await content.getResources('blogs')).map((p) => ({ slug: p.slug }));
}
```

**Step 2 — Site chrome.** `navigation.json` → `navigation`, `footer.json` →
`footer`, the non-secret half of `lib/site.ts` → `site-settings`. These are
rendered in `app/layout.tsx`, which is already a server component, so this is a
pure source swap. Watch the two guards: a `shared.social.href` only reaches the
Organization `sameAs` structured data when it is an absolute `https://` URL
(internal placeholder paths are deliberately excluded), and `navigation.loginHref`
should stay `/go/sign-in` rather than an absolute product URL so the product
origin remains one environment variable.

**Step 3 — Single-template pages.** `/legal/*`, `/solutions/*`, `/about`,
`/pricing`, the contact pages. Each already funnels one content object through
one template, and `/solutions/*` already does the server-read → client-render
handoff you want. For `/legal/*`, `LegalPage.tsx` is a server component and
`LegalBlock[]` maps straight onto `shared.legal-section.blocks` as JSON — so
these are the easiest of the lot despite being the longest documents.

**Step 4 — The home page.** The real work, and the reason it is last.

All ten band components are client components that import their JSON at module
scope:

```tsx
// src/components/sections/HeroSection.tsx  — today
"use client";
import heroData from "@/data/sections/hero.json";

export default function HeroSection() {
  return <h1>{heroData.headline}</h1>;
}
```

A client component cannot `await`, so each one takes its content as a prop
instead, and the server page does the fetching:

```tsx
// src/components/sections/HeroSection.tsx  — after
"use client";
import type { HeroContent } from "@/lib/content/types";

export default function HeroSection({ content }: { content: HeroContent }) {
  return <h1>{content.headline}</h1>;
}
```

```tsx
// src/app/page.tsx  — after
export default async function Home() {
  const home = await content.getHome();

  return (
    <>
      <HeroSection content={home.hero} />
      <Band h={1509} hLg={1456}>
        <ProblemSection content={home.problem} />
      </Band>
      {/* … */}
    </>
  );
}
```

Four things to get right here:

1. **Write the interfaces explicitly.** Today the types are *inferred* from the
   JSON imports, so there is nothing to put in the prop signature. One interface
   per section in `src/lib/content/types.ts`, derived from the JSON. This is the
   bulk of the effort — budget for it rather than being surprised by it.
2. **Keep `page.tsx`'s structure.** `HeroSection` stays the only static import;
   the other nine stay `next/dynamic`; every band stays wrapped in `<Band>` with
   its measured `h` / `hLg`. Those are load-performance measures with numbers
   behind them — the [main README](../README.md#performance-and-responsiveness)
   explains each, and a stale `<Band>` height breaks cold loads to a `#hash`.
3. **Keep one fetch for the whole page.** `home-page` is a single type; fetch it
   once with a deep `populate` and pass slices down. Ten fetches for ten bands
   is ten round trips and ten chances for a partial page.
4. **Re-measure the band heights** if CMS content is materially longer or shorter
   than the bundled copy. Read
   `document.getElementById(id).getBoundingClientRect().height` at 390px and
   1440px.

Strapi's deep-populate limit bites here. `home-page` nests components three
levels (page → section → shared component), and `populate: '*'` only goes one
level. Name the paths:

```ts
const homePopulate = {
  populate: {
    seo: true,
    hero: { populate: { primaryCta: true, secondaryCta: true, stats: true, featureCards: true } },
    assistantDemoTurns: true,
    problem: { populate: { bottomCta: true } },
    solution: { populate: { cta: true, stats: true } },
    benefits: { populate: { cta: true } },
    productTour: { populate: { video: true, videoPoster: true, stats: true } },
    howItWorks: { populate: { cta: true } },
    leadMagnet: { populate: { file: true } },
    testimonials: true,
    whyGalva: { populate: { comparisons: true, primaryCta: true, secondaryCta: true } },
    faq: { populate: { faqs: true, supportCta: true } },
  },
};
```

`buildQuery()` in `client.ts` already serialises that nesting into
`populate[hero][populate][stats]=true`. A field that comes back `undefined` is
almost always a missing populate path, not missing content.

### 3.5 Caching and on-demand revalidation

Next 16 does not cache `fetch` by default. `strapiFetch` therefore sets
`next: { revalidate: STRAPI_REVALIDATE_SECONDS, tags: ['strapi', endpoint] }`,
so content refreshes on a timer and can also be purged on demand.

For instant updates, point a Strapi webhook at the route that already exists:

1. *Settings → Webhooks → Create*
2. URL: `https://<your-site>/api/revalidate?secret=<STRAPI_WEBHOOK_SECRET>`
   (or send the secret as an `x-strapi-secret` header — the route accepts
   either)
3. Events: `entry.publish`, `entry.update`, `entry.unpublish`, `entry.delete`,
   and the `media` events if media changes should go live immediately

The route calls `revalidateTag('strapi', 'max')`, so one webhook refreshes
everything. That is intentionally blunt: this is a marketing site publishing a
few times a week, and per-type invalidation is more moving parts than it saves.
If the site grows to where that matters, the per-endpoint tag is already on
every request — switch to `revalidateTag(endpoint)` and pass the model name
through from the webhook body.

Returns 500 if `STRAPI_WEBHOOK_SECRET` is unset and 401 on a mismatch, so a
misconfigured webhook is visible in Strapi's webhook log rather than silently
doing nothing.

**Draft preview**, if you add it, must bypass the cache entirely: fetch with
`status=draft`, `cache: 'no-store'`, and a token that can read drafts. Do not
reuse `strapiFetch` for it — a cached draft is a draft that leaks to the public
page.

### 3.6 Media and `next/image`

`next.config.ts` adds `<NEXT_PUBLIC_STRAPI_URL>/uploads/**` to
`images.remotePatterns`, so CMS images are optimised like local ones. Three
notes:

- A malformed `NEXT_PUBLIC_STRAPI_URL` is swallowed rather than failing the
  build — the site still runs, but remote images go unoptimised. If CMS images
  are suddenly 400ing, check that variable first.
- The allowlist is read **at build time**. Changing the CMS host needs a rebuild,
  not just a restart.
- `strapiMediaUrl()` passes through absolute URLs untouched, so moving uploads
  to S3 or a CDN later needs no code change — but the new host must be added to
  `remotePatterns` too.

---

## Field mapping reference

### Content types

| Content type     | Kind       | Holds                                                 | Local source                                                                          |
| ---------------- | ---------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `site-settings`  | single     | Brand name, contact, logos, legal entity, founder     | `src/lib/site.ts` (non-secret half) + `src/app/legal/_data/company.ts`                |
| `navigation`     | single     | Navbar items, dropdowns, mega panel, login + CTA      | `src/data/navigation.json`                                                            |
| `footer`         | single     | Brand block, link columns, socials, contact, legal    | `src/data/footer.json`                                                                |
| `home-page`      | single     | Every band of the home page, in render order          | `src/data/sections/*.json`                                                            |
| `industry-page`  | collection | The three `/solutions/*` pages                        | `src/app/solutions/<slug>/_data/content.ts`                                           |
| `pricing-page`   | single     | Hero, plans, FAQ, closing CTA                         | `src/app/pricing/_data/content.ts`                                                    |
| `resource`       | collection | Blogs, case studies, whitepapers — one collection     | `src/app/resources/<library>/_data/{posts,case-studies,whitepapers}.ts`               |
| `legal-page`     | collection | The six `/legal/*` documents                          | `src/app/legal/<slug>/_data/content.ts` + `legal/_data/company.ts`                    |
| `about-page`     | single     | The brand entity page                                 | `src/app/about/_data/content.ts`                                                      |
| `contact-page`   | collection | `/contact-sales`, `/book-a-demo`, its thank-you, `/contact-us` | `src/app/{contact-sales,book-a-demo,book-a-demo/thank-you,contact-us}/_data/content.ts` |

The three resource libraries deliberately share **one** collection with a
`library` enum, because they already share one `ResourceItem` shape and one set
of rendering components. Three collections would be three places to change a
field and three chances for the designs to drift. The four contact pages share
one collection with a `slug` enum for the same reason.

### `home-page` → the band components

| `home-page` field                        | Component                                      | Local JSON                               |
| ---------------------------------------- | ---------------------------------------------- | ---------------------------------------- |
| `hero` → `sections.hero`                 | `components/sections/HeroSection.tsx`          | `sections/hero.json`                     |
| `assistantDemoHeader` + `assistantDemoTurns` | `components/ui/AssistantDock.tsx`          | `sections/assistant-demo.json`           |
| `problem` → `sections.problem`           | `components/sections/ProblemSection.tsx`       | `sections/problem.json`                  |
| `solution` → `sections.solution`         | `components/sections/SolutionSection.tsx`      | `sections/solution.json`                 |
| `benefits` → `sections.benefits`         | `components/sections/BenefitsSection.tsx`      | `sections/benefits.json`                 |
| `productTour` → `sections.product-tour`  | `components/sections/FeaturesVideo.tsx`        | `sections/features.json` (**both** keys: `featuresVideo` and `industrySection`) |
| `howItWorks` → `sections.how-it-works`   | `components/sections/HowItWorksSection.tsx`    | `sections/how-it-works.json`             |
| `leadMagnet` → `sections.lead-magnet`    | `components/sections/LeadMagnetSection.tsx`    | `sections/lead-magnet.json`              |
| `testimonials` → `sections.testimonials` | `components/sections/TestimonialsSection.tsx`  | `sections/testimonials.json`             |
| `whyGalva` → `sections.why-galva`        | `components/sections/WhyGalva.tsx`             | `sections/why-galva.json`                |
| `faq` → `sections.faq`                   | `components/sections/FaqSection.tsx`           | `sections/faq.json`                      |

Headlines are split into parts (`headlinePre` / `headlineAccent` / `headlinePost`)
because the accent word carries a gradient. Keep the split — joining them into
one string loses the gradient, and re-splitting on a keyword in the component
breaks the first time an editor rewords the headline.

### The 26 shared components

| Component                | Shape                                                                 |
| ------------------------ | --------------------------------------------------------------------- |
| `shared.seo`             | `title`, `description`, `socialTitle`, `socialDescription`, `noIndex`  |
| `shared.cta`             | `label`, `href`, `external`                                           |
| `shared.link`            | `label`, `href`, `external`                                           |
| `shared.stat`            | `value`, `suffix`, `label`, `sub`                                     |
| `shared.icon-card`       | `iconKey`, `title`, `description`, `accentFrom`, `accentTo`, `badge`   |
| `shared.faq-item`        | `question`, `answer`, `bullets` (json), `answerTail`                   |
| `shared.before-after`    | `aspect`, `before`, `after`, `iconKey`, `detail`, `metric`, `metricLabel` |
| `shared.assistant-turn`  | `question`, `answer` (array of paragraph strings), `citations`          |
| `shared.plan`            | `planId` enum, `name`, `tagline`, `priceAmount`, `pricePeriod`, `priceCustom`, `priceNote`, `inheritsLabel`, `features`, CTA, `highlighted` |
| `shared.legal-section`   | `sectionId`, `heading`, `blocks` (json — `LegalBlock[]`)              |
| `shared.nav-item`        | `label`, `href`, `dropdown` (nav-link[]), `megaColumns` (nav-column[]) |
| `shared.nav-column`      | `key`, `heading`, `items` (nav-link[])                                 |
| `shared.nav-link`        | `iconKey`, `label`, `desc`, `href`                                     |
| `shared.footer-column`   | `heading`, `links` (link[])                                            |
| `shared.social`          | `iconKey` enum, `label`, `href`                                        |
| `shared.contact`         | `heading`, `companyName`, `locality`, `email`, `phone`, `phoneHref`    |
| `sections.*`             | One per home-page band — ten of them, listed in the table above        |

### The two JSON fields that carry a typed shape

Two fields are `json` in Strapi because they hold a typed block array the site
renders through its own component. They are not free-form, and a hand-edited
one will throw.

- **`resource.content`** — `ContentBlock[]`, defined in
  [`src/types/content.ts`](../src/types/content.ts). Blocks: `heading`,
  `paragraph`, `quote`, `list`, `image`, `code`, `table`, `embed`, `separator`,
  `unknown`. Rendered by `components/resources/ResourceContent.tsx`.
- **`shared.legal-section.blocks`** — `LegalBlock[]`, defined in
  [`src/app/legal/_data/types.ts`](../src/app/legal/_data/types.ts). Blocks:
  `p`, `h3`, `list`, `table`, `definitions`, `callout`. Paragraphs are arrays of
  *runs* rather than strings with markup, because legal copy genuinely contains
  mid-sentence links and emphasis.

Both are deliberately **not** rich text handed to `dangerouslySetInnerHTML`.
That would let an editor inject arbitrary markup into the page and would take
typography, link safety and responsive behaviour out of the renderer's hands.
`ContentBlock[]` was shaped to mirror Strapi's own Blocks field closely, so if
you switch `resource.content` to a real Blocks field the adapter is a field
rename — write the mapping in `strapi.ts`, validate it, and keep the renderer
untouched.

---

## Gotchas

Collected from the shape of this specific codebase. Most cost an hour if you hit
them cold.

**Deep populate.** `populate: '*'` goes one level. `home-page` nests three.
Name every path — see [3.4](#34-migrate-one-module-at-a-time). A field that
arrives `undefined` is usually a missing populate path, not missing content.

**Client components cannot fetch.** All ten home bands, the navbar, and the
pricing and solutions sections are client components. Content has to arrive as
props from a server parent. `src/app/solutions/_components/IndustryRoute.tsx` is
the pattern already in the repo.

**`dynamicParams = false` on all three `[slug]` routes.** Correct for a bundled
array, wrong once an editor can publish. Flip it with step 1 or new posts 404
until the next deploy.

**Icon keys are inconsistent across the site** — kebab-case, short names and
PascalCase all appear. See [2.3](#23-icon-keys-build-one-enum-per-registry-not-one-global-list).
Every registry falls back to a default on an unknown key, so a wrong key gives a
wrong icon with no error anywhere.

**Underscore keys are notes, not content.** `_note`, `_statsNote`,
`_metricsNote`, `_comment`, `_socialsNote`, `_dashboardPreviewNote`. Carry them
across as field descriptions in the admin, not as content.

**Split headlines must stay split.** `headlinePre` / `headlineAccent` /
`headlinePost` exist so the accent word can carry a gradient.

**Numbers on this site are product facts, not customer outcomes.** There are no
invented percentages anywhere, and the `_statsNote` keys record that choice.
Strapi makes a stat field easy to fill with something impressive. Don't.

**Social hrefs are filtered.** Only absolute `https://` URLs reach the
Organization `sameAs` structured data. The placeholders are internal paths
precisely so they are excluded — an editor "tidying" them to look like real
links would publish broken `sameAs` entries.

**No `offers` structured data for prices, on purpose.** Price markup is eligible
for rich results and is the first thing to attract a manual action when it
drifts. Don't add it because the pricing data is now in a CMS and it looks easy.

**Do not make `STRAPI_API_TOKEN` public.** No `NEXT_PUBLIC_` prefix, ever.

**The product tour video is ~12 MB** and exceeds Strapi's default upload limit.
Keeping it in `public/` is the better call — see [2.2](#22-upload-the-media).

**The site must still build with `CMS_SOURCE` unset.** Keep `local.ts` working.
It is the rollback path, the offline dev path, and what keeps CI from needing a
CMS.

---

## What the schemas do not cover yet

Five content areas have no content type. None blocks the migration — they keep
reading their local files while everything else moves — but a CMS that covers
nine tenths of a site will be reported as a bug.

| Not covered                       | Lives in                                                              | Suggested shape                                                                       |
| --------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `/solutions` hub                  | `src/app/solutions/_data/content.ts`                                  | New single type `solutions-hub`: `seo`, hero fields, `industries` (icon-card[] + href), the non-linked `sectors` strip |
| `/resources` hub                  | **inline in** `src/app/resources/page.tsx`                            | New single type `resources-hub`. **Move the copy to a `_data` module first** — it is inline today, against the project's own rule |
| Resource listing chrome           | `src/app/resources/<library>/_data/content.ts`                        | Either a `resource-library` collection keyed by the same `blogs`/`case-studies`/`whitepapers` enum, or fields on `resources-hub`. Covers `ResourceLibraryConfig`, listing copy, search placeholders, empty states, sidebar, article chrome, per-library 404 |
| The "coming soon" panel           | `src/data/coming-soon.json`                                           | Three fields on `site-settings`: `comingSoonBadge`, `comingSoonPrimaryCta`, `comingSoonSecondaryCta`. `industry-page` already has its own `comingSoonTitle` / `comingSoonMessage` |
| 404 copy                          | **inline in** `src/app/not-found.tsx`                                 | Fields on `site-settings`, or a `not-found` single type. Move it to a `_data` module first |

Two of those five are blocked on the same small cleanup — the resources hub and
the 404 keep visible copy inside a component, which every other page in the
repo avoids. Moving each to a `_data` module is a ten-minute change and makes
the schema obvious. Both are tracked in the
[main README's known gaps](../README.md#known-gaps).

**i18n**, if it ever comes up: the site is English-only and has no locale
routing. Strapi's i18n plugin plus Next's `[locale]` segment is the path, and
`localized: true` would need adding to every content type's `pluginOptions`.
Decide before filling content — retrofitting locales onto populated content
types is significantly more work than starting with them.

---

## Acceptance checklist

Work through this before calling the integration done. Each line is a thing
that has actually gone wrong on a Strapi migration of a site shaped like this
one.

**Setup**

- [ ] The 13 legacy schema files are deleted; Content-Type Builder shows ten
      types and no `Auth Page` / `Chat Mode` / `Dashboard Page` /
      `Subscription Page` / `Plan`
- [ ] `curl $NEXT_PUBLIC_STRAPI_URL/api/home-page` returns data, not 403/404
- [ ] `STRAPI_API_TOKEN` has no `NEXT_PUBLIC_` prefix and does not appear in any
      client bundle (`grep -r "$STRAPI_API_TOKEN" .next/static` finds nothing)

**Content**

- [ ] No `_`-prefixed key was imported as content; each one is a field
      description in the admin instead
- [ ] `testimonials.isPlaceholderContent` is still `true`
- [ ] Every case study has a `scenarioNote`
- [ ] All six legal pages have `reviewed: false` and still carry the draft
      callout in `intro`
- [ ] The legal entity address appears in `site-settings`, not pasted into six
      documents
- [ ] Every `iconKey` uses the format its own registry expects — spot check one
      per table row in [2.3](#23-icon-keys-build-one-enum-per-registry-not-one-global-list)
- [ ] Split headlines are still split

**Wiring**

- [ ] `npm run build` succeeds with `CMS_SOURCE` **unset** (local fallback intact)
- [ ] `npm run build` succeeds with `CMS_SOURCE=strapi`
- [ ] `npm run typecheck && npm run lint` clean
- [ ] `dynamicParams = true` on all three `[slug]` routes, and a newly published
      post renders without a rebuild
- [ ] Publishing an entry in Strapi triggers the webhook; Strapi's webhook log
      shows a 200 and the change is live
- [ ] An unpublished entry does **not** appear on the site
- [ ] A CMS image renders through `next/image` as AVIF/WebP, not as an
      unoptimised original

**Regression — the things most easily broken from the CMS side**

- [ ] Every home-page band renders with no empty slot (an empty slot is a
      missing populate path)
- [ ] All nine home-page `#section` anchors still land correctly on a cold load
      — if CMS copy changed band heights, re-measure the `<Band>` `h` / `hLg`
      props in `src/app/page.tsx`
- [ ] Mobile Lighthouse performance on `/` is still ≥ 85 (it is 91 on bundled
      content; see the [main README](../README.md#performance-and-responsiveness))
- [ ] `/sitemap.xml` lists every published resource slug
- [ ] Canonical URLs point at `https://www.galva.ai`, not at the CMS host or a
      preview deploy
- [ ] FAQ structured data on `/` matches the rendered FAQ — it is generated from
      the same array, so a mismatch means two sources crept in
- [ ] `/resources/faqs` still 308s to `/#faq`
- [ ] The lead-magnet PDF still downloads

# GALVA.AI — marketing site

The product-marketing site for [GALVA.AI](https://www.galva.ai), an AI
assistant for electroplating and surface finishing. This repository is the
**public marketing site only** — the signed-in product lives elsewhere, and
every "Log In" / "Get Started" button here leaves for it through a `/go/*`
redirect.

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 ·
Framer Motion. No database, no auth, no API other than one revalidation
webhook. Every string and every image the site renders comes from a data file,
so the whole content layer can move to Strapi without a component changing —
see **[`strapi/README.md`](strapi/README.md)** for that work.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Script              | Does                                      |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Dev server (Turbopack)                    |
| `npm run build`     | Production build                          |
| `npm start`         | Serve the production build (needs `build`) |
| `npm run lint`      | ESLint (flat config, `eslint-config-next`) |
| `npm run typecheck` | `tsc --noEmit`                            |

**The gate before any commit:** `npm run typecheck && npm run lint && npm run build`.
All three are clean on `main`. Lighthouse numbers are in
[Performance and responsiveness](#performance-and-responsiveness) and need a
production build, not the dev server.

---

## Contents

1. [Read this first](#read-this-first) — three things are deliberately unfinished
2. [How the site is put together](#how-the-site-is-put-together)
3. [Routes](#routes)
4. [Where every string lives](#where-every-string-lives)
5. [Environment variables](#environment-variables)
6. [The design system](#the-design-system)
7. [Motion](#motion)
8. [Performance and responsiveness](#performance-and-responsiveness)
9. [Decisions worth knowing about](#decisions-worth-knowing-about)
10. [Working on this codebase](#working-on-this-codebase)
11. [Removing the old product-app scaffold](#removing-the-old-product-app-scaffold)
12. [Known gaps](#known-gaps)
13. [Deployment](#deployment)

---

## Read this first

Three things in this repo are deliberately unfinished. All three are flagged
where they are used as well as here, because a notice only in the README is a
notice nobody reads.

**1. The six legal pages are drafts.** Every one renders a visible "Draft
pending legal review" callout, and the registered street address is a
placeholder. To finish them: have a Swiss lawyer review all six, fill in the
address in [`src/app/legal/_data/company.ts`](src/app/legal/_data/company.ts),
then delete `REVIEW_NOTICE` from each document's `intro` array. The notice text
and the entity details are declared once in that file, so this is one edit plus
six deletions.

**2. The testimonials are not real.**
[`src/data/sections/testimonials.json`](src/data/sections/testimonials.json) is
illustrative copy. Its `_note` key says so, and the Strapi schema carries an
`isPlaceholderContent` boolean for the same reason. Replace them with approved
customer quotes.

**3. The case studies are worked scenarios, not customer stories.**
[`src/app/resources/case-studies/_data/case-studies.ts`](src/app/resources/case-studies/_data/case-studies.ts)
is framed as such and each page renders an on-page disclaimer. Do not "upgrade"
a scenario by attaching a company name to invented numbers — either it is a real
customer story with permission, or it stays labelled as a scenario.

Also: [`src/data/footer.json`](src/data/footer.json) ships placeholder social
links. They are deliberately internal paths, which is what keeps them out of
the Organization `sameAs` structured data until real handles replace them.

---

## How the site is put together

### The one rule

**No component reads content. Every component reads one data module.**

```
src/data/sections/hero.json   ──▶  HeroSection.tsx   ──▶  rendered DOM
  ^                                 ^
  the only place copy lives          the only place markup lives
```

That is the whole architecture, and it is what makes the Strapi migration a
field mapping rather than a rewrite. Three consequences worth internalising:

- **Data files are serialisable.** No JSX, no React components, no functions
  inside content. An icon is a string `iconKey` resolved to a Lucide component
  by a registry *inside* the component — see
  [the icon-key gotcha](#the-icon-key-gotcha), it bites people.
- **Copy and configuration are different things.** Prices, policy text and
  section copy are content. Origins, API keys, endpoints and feature flags are
  [environment variables](#environment-variables). An editor can never break
  sign-in with a typo.
- **If you find yourself typing visible English into a `.tsx` file, stop.** It
  belongs in that route's `_data` module. (Two places got this wrong and are
  listed under [Known gaps](#known-gaps).)

### Rendering model

Everything is a **server component** unless it needs a browser API, and the
`"use client"` boundary is pushed as deep as it will go. The clearest example
is the footer: [`Footer.tsx`](src/components/layout/Footer.tsx) is a server
component, and only the magnetic social dock inside it
([`SocialDock.tsx`](src/components/layout/SocialDock.tsx)) is a client island.
Rendering the whole footer on the client would ship every link label as
JavaScript for the sake of one hover effect.

The home page composes its bands through `next/dynamic`:
[`src/app/page.tsx`](src/app/page.tsx) statically imports **only**
`HeroSection`, because it is above the fold; the other nine bands are dynamic.
Each is wrapped in a `<Band>` that applies `content-visibility: auto` with that
band's measured height — read
[Performance and responsiveness](#performance-and-responsiveness) before you
touch that, especially the part about re-measuring.

There is **no dark mode**. The site is light-only. The mint ramp (`#00FFC2`) is
a brand accent borrowed from the product's dark theme and used here for
"resolved / verified" states — it is not a theme. `ThemeProvider` and
`ThemeToggle` exist on disk but are only reachable from the old product-app
scaffold and are on the
[removal list](#removing-the-old-product-app-scaffold).

### Global shell

[`src/app/layout.tsx`](src/app/layout.tsx) mounts, in order: the Poppins font
via `next/font`, the site-wide JSON-LD graph, `<Navbar>`, `<ScrollToHash>`, the
page, `<Footer>`, and GTM only if `NEXT_PUBLIC_GTM_ID` is set. Route metadata is
never hand-written — every page calls `pageMetadata()` from
[`src/lib/page-metadata.ts`](src/lib/page-metadata.ts) so a canonical URL and
its `og:url` cannot drift apart.

### The shared modules

| Module                                                      | Owns                                                                      |
| ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| [`lib/site.ts`](src/lib/site.ts)                            | Canonical origin, brand names, product URL, third-party IDs               |
| [`lib/page-metadata.ts`](src/lib/page-metadata.ts)          | Per-route `metadata` — title, description, canonical, OG, Twitter         |
| [`lib/structured-data.ts`](src/lib/structured-data.ts)      | Every JSON-LD graph (Organization, WebPage, FAQ, Breadcrumb, VideoObject) |
| [`lib/resource-library.ts`](src/lib/resource-library.ts)    | Sorting, pagination, reading-time and date formatting for all 3 libraries |
| [`lib/lead-magnet.ts`](src/lib/lead-magnet.ts)              | The guide PDF's path and the shared "open in a new tab" behaviour         |
| [`lib/scroll.ts`](src/lib/scroll.ts)                        | Layout-shift-aware smooth scrolling for in-page hash navigation           |
| [`lib/og-card.tsx`](src/lib/og-card.tsx)                    | The shared Open Graph card layout (`opengraph-image`, `twitter-image`)    |
| [`hooks/useEnvironment.ts`](src/hooks/useEnvironment.ts)    | `usePointerIsFine`, `useIsNarrow`, `usePrefersReducedMotion`, `useAfterIdle`, `useActiveInView` |
| [`lib/cms/client.ts`](src/lib/cms/client.ts)                | A dependency-free Strapi v5 REST client. **Unused today** — it is the transport layer the migration will use |

`useEnvironment.ts` is the gate every decorative animation has to pass. It is
built on `useSyncExternalStore`, not `useEffect` + `setState`, so it does not
trip `react-hooks/set-state-in-effect` and does not cause a second render pass.

---

## Routes

| Route                                 | Page                                                                                                        |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `/`                                   | Home — hero, problem, solution, benefits, product tour, how it works, guide, testimonials, why GALVA.AI, FAQ |
| `/about`                              | The brand entity page — what GALVA.AI is, who builds it, and what it is not                                 |
| `/solutions`                          | Industry hub                                                                                                |
| `/solutions/electroplating-job-shops` | Flagship industry page, with the self-assessment                                                            |
| `/solutions/surface-finishing`        | Multi-line plants                                                                                           |
| `/solutions/training-academies`       | Colleges and apprenticeships                                                                                |
| `/pricing`                            | Personal / Personal Pro / Corporate, FAQ, closing CTA                                                       |
| `/resources`                          | Resource hub, surfacing the newest item from each library                                                    |
| `/resources/blogs`                    | Blog listing (`?page=`, `?q=`, `?category=`) + `/[slug]`                                                    |
| `/resources/case-studies`             | Worked scenarios + `/[slug]`                                                                                |
| `/resources/whitepapers`              | Technical notes + `/[slug]`                                                                                 |
| `/resources/faqs`                     | 308 → `/#faq`                                                                                               |
| `/book-a-demo`                        | Demo funnel step 1 — qualifying copy + form                                                                 |
| `/book-a-demo/thank-you`              | Step 2 — confirmation, the guide, two exits (noindex)                                                        |
| `/contact-us`                         | Step 3 — booking calendar                                                                                   |
| `/contact-sales`                      | General contact                                                                                             |
| `/legal/*`                            | Terms, Privacy, Cookies, Acceptable Use, Disclaimer, Copyright                                              |
| `/go/*`                               | Outbound redirects into the product (`sign-in`, `sign-up`, `app`, `product`)                                |
| `/api/revalidate`                     | `POST` — the Strapi webhook target. Nothing else lives under `/api`                                         |
| `*`                                   | 404 with four real exits                                                                                    |

Also generated: `robots.ts`, `sitemap.ts`, `manifest.ts`, `opengraph-image.tsx`,
`twitter-image.tsx`.

**Why `/go/*` exists rather than linking the product directly.** Every outbound
link into the app goes through one redirect route, so the product's origin is a
single environment variable (`NEXT_PUBLIC_PRODUCT_URL`) instead of a string
repeated across twenty components. Moving the app to a subdomain is one edit.

---

## Where every string lives

### Home page

Each band of the home page is one component reading one JSON file. The `<Band>`
heights in `page.tsx` are in render order and match this table.

| Band              | Component                                                                  | Data                                                                     |
| ----------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Hero              | [`HeroSection.tsx`](src/components/sections/HeroSection.tsx)                | [`sections/hero.json`](src/data/sections/hero.json)                      |
| Hero chat demo    | [`ui/AssistantDock.tsx`](src/components/ui/AssistantDock.tsx)               | [`sections/assistant-demo.json`](src/data/sections/assistant-demo.json)  |
| Problem           | [`ProblemSection.tsx`](src/components/sections/ProblemSection.tsx)          | [`sections/problem.json`](src/data/sections/problem.json)                |
| Solution          | [`SolutionSection.tsx`](src/components/sections/SolutionSection.tsx)        | [`sections/solution.json`](src/data/sections/solution.json)              |
| Benefits          | [`BenefitsSection.tsx`](src/components/sections/BenefitsSection.tsx)        | [`sections/benefits.json`](src/data/sections/benefits.json)              |
| Product tour      | [`FeaturesVideo.tsx`](src/components/sections/FeaturesVideo.tsx)            | [`sections/features.json`](src/data/sections/features.json)              |
| How it works      | [`HowItWorksSection.tsx`](src/components/sections/HowItWorksSection.tsx)    | [`sections/how-it-works.json`](src/data/sections/how-it-works.json)      |
| Lead magnet       | [`LeadMagnetSection.tsx`](src/components/sections/LeadMagnetSection.tsx)    | [`sections/lead-magnet.json`](src/data/sections/lead-magnet.json)        |
| Testimonials      | [`TestimonialsSection.tsx`](src/components/sections/TestimonialsSection.tsx) | [`sections/testimonials.json`](src/data/sections/testimonials.json)      |
| Why GALVA.AI      | [`WhyGalva.tsx`](src/components/sections/WhyGalva.tsx)                      | [`sections/why-galva.json`](src/data/sections/why-galva.json)            |
| FAQ               | [`FaqSection.tsx`](src/components/sections/FaqSection.tsx)                  | [`sections/faq.json`](src/data/sections/faq.json)                        |

`features.json` holds **two** bands — `featuresVideo` and `industrySection` —
because they render as one visual unit.

Site chrome: `Navbar` reads [`data/navigation.json`](src/data/navigation.json),
`Footer` reads [`data/footer.json`](src/data/footer.json), and the "coming soon"
panel reads [`data/coming-soon.json`](src/data/coming-soon.json).

### Everything else

Every other route keeps its copy in its own `_data` module and its page-only
components in `_components`:

```
src/app/<route>/
  page.tsx          metadata + composition only
  _data/content.ts  every string this route renders
  _components/      components used by this route and no other
```

| Route            | Data module                                                                                                             |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `/about`         | `about/_data/content.ts`                                                                                                |
| `/pricing`       | `pricing/_data/content.ts`                                                                                              |
| `/solutions`     | `solutions/_data/content.ts`                                                                                            |
| `/solutions/*`   | `solutions/<slug>/_data/content.ts` — three `IndustryPageContent` objects                                               |
| `/legal/*`       | `legal/<slug>/_data/content.ts`, plus shared `legal/_data/{company,types}.ts`                                           |
| `/book-a-demo`   | `book-a-demo/_data/content.ts`, `book-a-demo/thank-you/_data/content.ts`                                                |
| `/contact-us`    | `contact-us/_data/content.ts`                                                                                           |
| `/contact-sales` | `contact-sales/_data/content.ts`                                                                                        |
| `/resources/*`   | `<library>/_data/content.ts` (page chrome) + `<library>/_data/{posts,case-studies,whitepapers}.ts` (the items)          |

### The shared content models

Three types are worth reading before you touch content:

- **[`types/resource.ts`](src/types/resource.ts)** — `ResourceItem`. All three
  libraries share one shape, so the components in
  [`src/components/resources/`](src/components/resources/) render every library
  with no per-library branching. That is what guarantees the three cannot drift
  into three designs as they grow. What *does* differ per library — the URL
  prefix and every visible string — lives in `ResourceLibraryConfig`.
- **[`types/content.ts`](src/types/content.ts)** — `ContentBlock[]`, the body
  format for blogs, case studies and whitepapers. Typed blocks, not a string of
  HTML, so no author-supplied value ever reaches `dangerouslySetInnerHTML` and
  the renderer keeps control of typography and link safety. The shape
  deliberately mirrors Strapi's own Blocks field.
- **[`app/legal/_data/types.ts`](src/app/legal/_data/types.ts)** —
  `LegalDocument`. Six legal routes, one shape: a titled document of headed
  sections of typed blocks (`p`, `h3`, `list`, `table`, `definitions`,
  `callout`). Paragraphs are arrays of runs rather than strings with markup,
  because legal copy really does contain mid-sentence links and emphasis.

### The icon-key gotcha

Icons are strings in data and Lucide components in code, resolved by a registry
inside the consuming component. **The key format is not consistent across the
site** — it grew per section. Check the registry before you add a card, and if
you are writing Strapi enums, build one per registry rather than one global
list.

| Registry                                                       | Format         | Keys                                                                                                   |
| -------------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------ |
| `Navbar.tsx` → `NAV_ICON_MAP`                                  | kebab-case     | 27 keys — `home`, `alert-triangle`, `flask-conical`, `search-check`, …                                  |
| `HowItWorksSection.tsx` → `STEP_ICON_MAP`                      | kebab-case     | `message-circle`, `atom`, `graduation-cap`                                                             |
| `FeaturesVideo.tsx` → `FLOATING_BADGE_ICON_MAP`                | kebab-case     | `search-check`, `atom`, `library`, `graduation-cap`                                                    |
| `FeaturesVideo.tsx` → `INDUSTRY_ICON_MAP`                      | kebab-case     | `flask-conical`, `wrench`, `hard-hat`, `cpu`, `heart-pulse`, `thermometer`, `droplets`, `graduation-cap` |
| `BenefitsSection.tsx` → `ICON_MAP`                             | short name     | `eye`, `building`, `timer`, `shield`, `receipt`, `chart`                                                |
| `SolutionSection.tsx` → `FEATURE_ICON_MAP`                     | short name     | `search`, `atom`, `gauge`, `library`, `graduation`, `shield`, `mic`                                     |
| `SolutionSection.tsx` → `STAT_ICON_MAP`                        | short name     | `bolt`, `search`, `shield`, `graduation`                                                                |
| `WhyGalva.tsx` → `ICONS`                                       | **PascalCase** | `SearchCheck`, `Atom`, `Library`, `GraduationCap`, `ShieldCheck`, `Gauge`, `FlaskConical`               |
| `solutions/_components/IndustryPage.tsx` → `ICONS`             | **PascalCase** | 16 keys — `SearchCheck`, `Factory`, `Wrench`, `HardHat`, `Users`, `Timer`, `Eye`, …                      |
| `solutions/_components/SolutionsHub.tsx` → `ICONS`             | **PascalCase** | `FlaskConical`, `Factory`, `GraduationCap`                                                             |
| `contact-sales/_components/ContactSalesSection.tsx`            | typed union    | `ALTERNATIVE_ICON_MAP`, keyed by `SalesAlternativeIconKey`                                             |

Every registry falls back to a default icon on an unknown key, so a typo
degrades rather than crashes — which also means a typo is silent. Normalising
these to one format is a worthwhile, low-risk cleanup nobody has done yet.

---

## Environment variables

None are required — the site builds and runs with an empty environment. Every
one is an override or an integration.

| Variable                               | Read by                                                      | Effect when set                                                                                         |
| -------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                 | [`lib/site.ts`](src/lib/site.ts)                             | Overrides the canonical origin. **Ignored** for `*.vercel.app`/`netlify.app`/`pages.dev`/`onrender.com`, and ignored for loopback in a production build |
| `NEXT_PUBLIC_PRODUCT_URL`              | [`lib/site.ts`](src/lib/site.ts)                             | Where `/go/*` sends visitors. Default `https://www.galva.ai`                                            |
| `NEXT_PUBLIC_BOOKING_URL`              | [`ui/BookingEmbed.tsx`](src/components/ui/BookingEmbed.tsx)  | The calendar widget URL on `/contact-us`                                                                |
| `NEXT_PUBLIC_CONTACT_ENDPOINT`         | [`ui/ContactForm.tsx`](src/components/ui/ContactForm.tsx)    | Form `POST` target. Unset → the form composes an email and opens the visitor's mail client, and says so  |
| `NEXT_PUBLIC_GTM_ID`                   | [`lib/site.ts`](src/lib/site.ts)                             | Loads GTM `afterInteractive`. **Add a consent mechanism and update `/legal/cookies` first**              |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | [`lib/site.ts`](src/lib/site.ts)                             | Search Console verification meta tag                                                                    |
| `NEXT_PUBLIC_STRAPI_URL`               | [`next.config.ts`](next.config.ts), `lib/cms/client.ts`      | Strapi origin. `next.config.ts` adds `<origin>/uploads/**` to `images.remotePatterns` so CMS media is optimised by `next/image` |
| `STRAPI_API_TOKEN`                     | `lib/cms/client.ts`                                          | Bearer token, for when the Strapi API is not public                                                     |
| `STRAPI_REVALIDATE_SECONDS`            | `lib/cms/client.ts`                                          | ISR window for CMS fetches. Default `60`                                                                |
| `STRAPI_WEBHOOK_SECRET`                | [`api/revalidate/route.ts`](src/app/api/revalidate/route.ts) | Shared secret for the revalidation webhook. Unset → the route returns 500                               |
| `CMS_SOURCE`                           | `lib/cms/index.ts`                                           | `strapi` \| `local`. **Currently only wired to the old scaffold's adapter** — see `strapi/README.md`     |

`NEXT_PUBLIC_SITE_URL` is an override, not the source of truth: the canonical
origin is hardcoded in `lib/site.ts` because it is a brand constant, not a
per-deploy value. A preview URL can never silently become canonical, which is
also why `next.config.ts` sends `X-Robots-Tag: noindex` on any `*.vercel.app`
host.

---

## The design system

All of it lives in [`src/app/globals.css`](src/app/globals.css) as Tailwind v4
`@theme` tokens — about 1,250 lines covering the palette, the gradients, the
animation kit and a handful of named utilities. There is no `tailwind.config.js`;
v4 is configured in CSS.

### Palette

Every colour derives from the three hues the GALVA.AI product already uses — the
blurred-blob backdrop and the signature CTA gradient:

```
#C39FFF  violet        #A19FFF  periwinkle        #77AAFF  blue
```

plus the product's dark surface `#180526` and its accent `#00FFC2`.

Those three are pastels: perfect as washes and glows, unusable as text or as a
white-text button fill (`#77AAFF` carries white at about 2.4:1). So each is
extended into a full ramp — the brand hue keeps its slot at `-300`, tints go
above it, shades below:

| Ramp      | Brand hue sits at     | Use                                             |
| --------- | --------------------- | ----------------------------------------------- |
| `galva-`  | `galva-300` (#C39FFF) | Primary violet. `galva-950` is the dark surface |
| `peri-`   | `peri-300` (#A19FFF)  | The gradient's middle                           |
| `bolt-`   | `bolt-300` (#77AAFF)  | The cool end                                    |
| `mint-`   | `mint-400` (#00FFC2)  | "Resolved / verified / in control" states       |
| `canvas-` | —                     | Page backgrounds                                |

Rule of thumb: **50–200** backgrounds and rings · **300** the literal brand hue,
glows and decorative fills · **400–500** icons and gradient mid-stops ·
**600–700** body text and anything carrying white · **900–950** dark surfaces.

### Gradients

Three, declared as custom properties and exposed as utilities:

| Utility         | Value                         | Use                                                                         |
| --------------- | ----------------------------- | --------------------------------------------------------------------------- |
| `bg-grad-brand` | `#C39FFF → #A19FFF → #77AAFF` | The product's own pastel gradient. Decorative fills only — never white text |
| `bg-grad-deep`  | `#7E36E8 → #574FE0 → #2E6FE6` | Every primary button. Same identity, shifted until white clears 4.5:1       |
| `bg-grad-tri`   | `#6425BE → #574FE0 → #1E55BC` | Gradient headline text                                                      |

### Type

Poppins (400–900), self-hosted through `next/font` and wired into Tailwind's
`--font-sans`, so every element inherits it without a single component
referencing a font.

---

## Motion

The split is deliberate and it is a performance decision with measurements
behind it. Read this before moving an animation from one side to the other.

**Framer Motion** for anything tied to a scroll position or an interaction:
magnetic CTAs, the scroll-triggered reveals below the fold, the navbar progress
bar, the `ScrollBeamDivider` at every section seam.

**CSS** for everything that runs on a timer and everything above the fold — the
hero's entrance, the marquees, and every ambient loop (bobbing chevrons,
rotating conic beams, shimmer sweeps, drifting gradients, carousel progress).

The CSS animation kit in `globals.css` comes in two halves:

- **Entrance** — `gvRise`, `gvRiseSm`, `gvRiseFar`, `gvDrift`, `gvFade`,
  `gvRiseSolid`. All use `animation-fill-mode: backwards` so a hover transform
  still works after the entrance finishes, and all take their delay from a
  `--gv-delay` custom property so a stagger is a style attribute rather than a
  keyframe per item. `gvRiseSolid` animates **transform only** — see the LCP
  note below.
- **Ambient loops** — `gvBobY`, `gvBobX`, `gvSpin`, `gvSpinCentred`, `gvTicker`,
  `gvRipple`, `gvWobble`, `gvSheen`, `gvFloatUp`, `gvCarouselProgress`.
  Parameterised by `--gv-dur`, `--gv-bob`, `--gv-delay`, `--gv-scale`,
  `--gv-opacity`, so one keyframe serves many elements at different speeds.

Every keyframe has a `prefers-reduced-motion: reduce` opt-out, and the
components that animate imperatively check `usePrefersReducedMotion()`.

---

## Performance and responsiveness

Measured with Lighthouse 12 against `npm run build && npm start`, median of
three runs per route. Mobile is the throttled preset (slow 4G, 4× CPU); desktop
is the desktop preset.

| Route                                 | Mobile | Desktop |
| ------------------------------------- | ------ | ------- |
| `/`                                   | 91     | 100     |
| `/pricing`                            | 92     | 100     |
| `/solutions`                          | 96     | 100     |
| `/solutions/electroplating-job-shops` | 92     | 100     |
| `/resources`                          | 96     | 100     |
| `/about`                              | 96     | 100     |
| `/book-a-demo`                        | 96     | 100     |
| `/contact-us`                         | 91     | 100     |
| `/legal/privacy`                      | 99     | 100     |

The home page started at **60 on mobile** (LCP 4.4s, TBT 830ms, 11.2s of
main-thread work). Four things account for the difference, and each is
commented where it lives rather than only here.

**The first screen does not wait for JavaScript.** The hero's entrance was a
Framer Motion mount animation, so every element above the fold sat at
`opacity: 0` until React had hydrated. It is now CSS (`.gv-rise` and friends),
which the browser starts at first paint. Below the fold, scroll-linked Framer
reveals are still the right tool and are untouched.

**One paragraph does not fade.** Chrome times a text element's Largest
Contentful Paint to the moment a fade *finishes*, so a 0.2s delay plus a 0.75s
fade on the hero's body copy measured as exactly 0.95s of LCP. That one block
rises without fading (`.gv-rise-solid`); the same exception is made for the hero
paragraph on `/pricing`, `/solutions` and `/solutions/*`. Everything around it
still fades.

> `will-change: opacity` was tried first and appeared to fix it. It did not —
> it disqualified the paragraph from LCP and handed the title to the 140px
> navbar logo. Same pixels, better score, no faster page. Don't reintroduce it.

**Below-fold bands are not laid out until they are approached.** Each one is
wrapped in `<Band>` in [`src/app/page.tsx`](src/app/page.tsx), which applies
`content-visibility: auto` with that band's measured height at 390px and at
1440px. Styling and laying out all ten bands during load cost 2.4s of
main-thread time for pixels nobody had scrolled to.

> **If a band gains or loses a screen of content, re-measure it.** Read
> `document.getElementById(id).getBoundingClientRect().height` at both widths
> and update the `h` / `hLg` props. A stale height means a cold load to a
> `#hash` lands in the wrong place.

**Nothing animates off screen.** `content-visibility` stops an off-screen band
*rendering*, but an animation's timeline keeps running inside it. Parked halfway
down the page there were 47 live animations and ~57 style recalculations a
second, all for bands out of view.
[`AmbientGate.tsx`](src/components/layout/AmbientGate.tsx) runs one
IntersectionObserver over every `.gv-defer` band and marks the away ones with
`data-away`; one rule in `globals.css` pauses their animations (including
descendant pseudo-elements). The ambient loops that were Framer
`repeat: Infinity` are CSS now precisely so that rule can reach them.

Idle cost on a throttled phone at the top of the home page went from **54% of
wall-clock to 6.5%**; the desktop hero from 35% to 6.4%. The hero canvas stops
drawing entirely once the dot field comes to rest, and never starts on a device
with no fine pointer.

### Responsiveness

18 routes were swept at 320, 360, 390, 414, 480, 640, 768, 834, 1024, 1280,
1440 and 1920px with real device-metrics emulation — not an OS window resize,
which does not change what a media query or the `pointer`/`hover` features see.
No horizontal overflow and no element painting outside the viewport at any
combination. All nine home-page `#section` anchors land within a pixel of their
intended offset on a cold load.

Note on the last point: [`lib/scroll.ts`](src/lib/scroll.ts) waits for the
document height to stop changing before it settles on an anchor, capped at 3s.
A fixed delay was wrong, because a deferred band finishing its first render
after the delay moves everything below it.

### Re-measuring

Lighthouse needs a production build, not the dev server:

```bash
npm run build && npm start
npx lighthouse http://localhost:3000/ --preset=desktop --only-categories=performance
npx lighthouse http://localhost:3000/ --only-categories=performance   # mobile
```

Run it three times and take the median; single runs on a loaded machine swing by
ten points or more. One known, deliberate leftover: the `legacy-javascript`
audit reports ~13 KB in the `react-dom` chunk. Tightening `browserslist` would
reclaim it at the cost of Safari < 16.4 support — a compatibility decision, not
a performance one, so it was left alone.

---

## Decisions worth knowing about

A few places where the obvious implementation was rejected, and why.

**The hero chat is a script, not a model.** `AssistantDock` replays reviewed
exchanges from `src/data/sections/assistant-demo.json` and labels itself "Demo".
A live model on a marketing page costs an inference per view, needs a key in the
browser's reach, and — for a product whose pitch is that its answers are
verified — would put unreviewed chemistry advice on the front page.

**The product tour and the booking calendar load on a click.** Both are facades.
The tour is a self-hosted 12 MB MP4 behind a poster frame; the calendar is a
third-party widget that sets cookies the moment it renders. Loading either on
page load would quietly make
[`/legal/cookies`](src/app/legal/cookies/_data/content.ts) untrue — that
document states this behaviour, so changing it means changing the policy in the
same commit.

**The contact form is native, and honest about where it goes.** No third-party
widget — that is a megabyte of script and a set of cookies on a page that needs
neither. With no endpoint configured it composes a complete email and opens the
visitor's mail client, and the button says so. Set
`NEXT_PUBLIC_CONTACT_ENDPOINT` to POST instead. What it never does is show
"thanks, we'll be in touch" while discarding the data.

**Numbers on this site are product facts, not customer outcomes.** No invented
percentages. Where a stat slot wanted a figure the business cannot evidence, it
got a true descriptive claim instead ("24/7 available on shift", "Minutes to a
probable cause"). The `_statsNote` / `_metricsNote` keys in the data files record
this — they are documentation, not content, and the renderer ignores any key
starting with `_`.

**The three industry pages share one template.** Three separately written pages
become three designs within a year.
[`src/app/solutions/_components/`](src/app/solutions/_components/) renders an
`IndustryPageContent` object; every block below the hero is optional, so a thin
page is a legitimate state rather than a broken one.

**The three resource libraries share one set of components.** Same reasoning.
See `ResourceItem` above.

**Structured data asserts only what the page says.** The Organization graph
names the Swiss company and the founder's trade qualification; there is
deliberately **no** `offers` node for the pricing figures, because price markup
is eligible for rich results and is the first thing to attract a manual action
when it drifts. The FAQ markup is generated from the same array the page
renders, so the two cannot disagree.

---

## Working on this codebase

### Conventions

- **TypeScript strict.** No `any` in committed code. Content modules are typed
  against the interfaces in `src/types/` or the route's own `_data/types.ts`.
- **Server by default.** Add `"use client"` only when something needs a browser
  API, and add it to the smallest component that does.
- **`_data` and `_components`** — the leading underscore keeps a folder out of
  Next's route resolution. Route-scoped components live in `_components`;
  anything used by two or more routes moves to `src/components/`.
- **Visible English belongs in data.** Including empty states, `aria-label`s and
  button text.
- **Comment the *why*, not the *what*.** The existing header comments explain
  rejected alternatives; keep that up, because the next person's first instinct
  will be the thing that was already tried.

### Adding a home-page band

1. Add `src/data/sections/<band>.json`.
2. Add `src/components/sections/<Band>.tsx`, reading only that file.
3. In `src/app/page.tsx`: add the `next/dynamic` import, wrap it in `<Band>`,
   and **measure the real height** at 390px and 1440px for the `h` / `hLg`
   props.
4. If it animates on a loop, use the CSS kit, not Framer `repeat: Infinity`, or
   `AmbientGate` cannot pause it.
5. Add the matching Strapi component under `strapi/components/sections/` and
   reference it from `home-page.schema.json`.

### Adding a route

1. `src/app/<route>/page.tsx` — metadata via `pageMetadata()`, composition only.
2. `src/app/<route>/_data/content.ts` — every string.
3. Add it to [`sitemap.ts`](src/app/sitemap.ts) and, if it should be in the nav,
   to `navigation.json`.
4. Add a JSON-LD graph from `lib/structured-data.ts` if the page type has one.
5. Add a content type under `strapi/content-types/`.

### Debugging checklist

| Symptom                                       | Look at                                                                                             |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| A `#hash` link lands in the wrong place       | A `<Band>` height is stale — re-measure. See [Performance](#performance-and-responsiveness)         |
| An icon renders as the wrong shape            | Wrong key format for that registry — see [the icon-key gotcha](#the-icon-key-gotcha)                |
| An animation keeps running off screen         | It is a Framer loop, not CSS, so `AmbientGate` cannot reach it                                      |
| A hover transform snaps back after entrance   | The entrance animation is missing `animation-fill-mode: backwards`                                  |
| CMS media is unoptimised or 400s              | `NEXT_PUBLIC_STRAPI_URL` is unset or malformed, so `images.remotePatterns` is empty                 |
| Canonical URLs point at a preview deploy      | They can't — `lib/site.ts` rejects platform hosts. Check you aren't hardcoding a URL somewhere      |

---

## Removing the old product-app scaffold

This directory previously held a clone of the GALVA.AI **product app**. Its
files were left on disk (the sandbox blocked removing them). Nothing in the
marketing site imports them, but they still build as orphan routes and they
confuse every search of the codebase.

**40 files can go.** This list was verified by resolving every import in the
remaining 123 files: nothing that stays references anything that goes.

```bash
# Routes that belong to the signed-in product
rm -rf src/app/{auth,chat,dashboard,profile,subscription,termsncondition,privacypolicy}

# The old scaffold's content layer
rm -rf src/content
rm -f  src/lib/cms/{adapter.ts,queries.ts,types.ts,index.ts}
rm -rf src/lib/cms/adapters

# Components only those routes used
rm -f src/components/sections/{AppShowcase,AuthForm,CapabilityReveal,CardGrid,ChatShell}.tsx
rm -f src/components/sections/{FounderStory,Hero,IntroCta,LegalDocument,PlanList}.tsx
rm -f src/components/ui/{ChoiceCard,GlassCard,GoogleIcon,GradientButton,PricingModal}.tsx
rm -f src/components/ui/SectionHeading.tsx
rm -f src/components/layout/{Backdrop,ThemeToggle}.tsx
rm -f src/components/providers/ThemeProvider.tsx

# `cn` is only imported by the components above; both copies become dead
rm -f src/lib/utils/cn.ts src/lib/utils.ts
```

**Two things under those paths must survive — do not delete the whole folder:**

- **`src/lib/cms/client.ts`** — a dependency-free Strapi v5 REST client
  (bracket-syntax query builder, bearer token, cache tags, media URL
  resolution). It is written against nothing legacy and it is what the
  marketing-site migration will use.
- **`src/app/api/revalidate/route.ts`** — the Strapi webhook target. It is the
  only file under `src/app/api/`, and `strapi/README.md` tells a CMS developer
  to point a webhook at it.

`strapi/README.md` lists 13 schema files from the same scaffold to delete too.

Afterwards: `npm run typecheck && npm run lint && npm run build`.

---

## Known gaps

Ordered by how likely each is to matter.

**Blocking launch**

- **The six legal documents are unreviewed drafts** and the registered street
  address is a placeholder — [see above](#read-this-first).
- **Testimonials are illustrative, not real** — [see above](#read-this-first).
- **Social links are placeholders** in `src/data/footer.json`.

**Content-layer debt**

- **Two places keep copy in a component, against the project's own rule.**
  [`src/app/resources/page.tsx`](src/app/resources/page.tsx) holds the hub's
  `LIBRARIES` array and description inline, and
  [`src/app/not-found.tsx`](src/app/not-found.tsx) holds the 404 copy. Both
  should move to a `_data` module before the Strapi migration reaches them.
- **Icon-key formats are inconsistent** across eleven registries —
  [see the table](#the-icon-key-gotcha).
- **Five content areas have no Strapi schema yet** — the `/solutions` hub, the
  `/resources` hub, the per-library listing chrome, the coming-soon panel and
  the 404. `strapi/README.md` says which and how to add them.

**Deliberate non-features**

- **No analytics and no consent banner.** Nothing is loaded that would need one.
  If you set `NEXT_PUBLIC_GTM_ID`, add a consent mechanism and update
  `/legal/cookies` in the same commit.
- **No `offers` structured data** for the pricing figures — see
  [Decisions](#decisions-worth-knowing-about).
- **No i18n.** The site is English-only. Strapi's i18n plugin is the path if
  that changes; see `strapi/README.md`.
- **`legacy-javascript` reports ~13 KB** in the `react-dom` chunk, kept for
  Safari < 16.4 support.

---

## Deployment

A standard Next.js build — no custom server, no edge runtime, no database.

```bash
npm ci
npm run build
npm start           # or the platform's own start
```

Node 20+. The build is fully static apart from `/api/revalidate` and the
`/go/*` redirects.

Set whichever [environment variables](#environment-variables) apply. On Vercel,
`next.config.ts` already sends `X-Robots-Tag: noindex, nofollow` on any
`*.vercel.app` host, so preview deploys cannot compete with the real domain for
the same content.

Before you ship: `npm run typecheck && npm run lint && npm run build`, then spot
check `/`, `/sitemap.xml`, `/robots.txt`, the lead-magnet PDF under
`/downloads/`, and that `/resources/faqs` still 308s to `/#faq`.

---

## Next

**Moving content to Strapi?** Everything you need is in
**[`strapi/README.md`](strapi/README.md)** — the schemas, the field mappings,
the migration order, the revalidation wiring and the known gaps.

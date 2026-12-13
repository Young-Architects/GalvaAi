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

1. [Read this first](#read-this-first) — five things need a decision before launch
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

Five things in this repo need a human decision before launch. All five are
flagged where they are used as well as here, because a notice only in the
README is a notice nobody reads.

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

**4. The `/platform` release statuses are a judgement call, not a fact the
code can check.** Each capability in
[`src/app/platform/_data/content.ts`](src/app/platform/_data/content.ts)
carries `status: "live" | "rolling" | "next"`, and it renders as a visible
chip on the page *and* as that capability’s row in the release-status band.
The values shipped here are a conservative reading of what was described
when the page was written:

| Capability                | Shipped as    |
| ------------------------- | ------------- |
| Multi-model routing       | `live`        |
| Projects                  | `live`        |
| Skills & custom skills    | `rolling`     |
| Plugins & connectors      | `rolling`     |
| MCP, inbound & outbound   | `next`        |

Somebody who knows what has actually shipped must confirm or correct these
before the page goes live. They are five single-word edits in one file, and
each one is a public claim about software a buyer will test in the demo.

**5. “Watch how it works” points at a placeholder.** The 11-12-2026 feedback
asked for this second CTA in two places — the home hero and the closing panel
on `/why-galva` — linked to a YouTube video. No URL was supplied, so
`WATCH_VIDEO_URL` in [`src/lib/site.ts`](src/lib/site.ts) falls back to the
product tour already embedded on `/why-galva`. That is a real destination
showing the real product, so the CTA works and is not a lie — but it is not
what was asked for. Set `NEXT_PUBLIC_WATCH_VIDEO_URL`, or edit the fallback
string; both CTAs read that one value and switch to opening a new tab on
their own once it is an absolute URL.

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
| `/`                                   | Home — hero, problem, solution, how it works, guide, testimonials, FAQ                                      |
| `/why-galva`                          | Why GALVA.AI — the comparison, the benefits, the capability list and the product tour                       |
| `/platform`                           | The platform — multi-model routing, projects, skills, plugins, MCP both ways, release status                 |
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
| Platform teaser   | [`PlatformSection.tsx`](src/components/sections/PlatformSection.tsx)        | [`sections/platform.json`](src/data/sections/platform.json)              |
| How it works      | [`HowItWorksSection.tsx`](src/components/sections/HowItWorksSection.tsx)    | [`sections/how-it-works.json`](src/data/sections/how-it-works.json)      |
| Lead magnet       | [`LeadMagnetSection.tsx`](src/components/sections/LeadMagnetSection.tsx)    | [`sections/lead-magnet.json`](src/data/sections/lead-magnet.json)        |
| Testimonials      | [`TestimonialsSection.tsx`](src/components/sections/TestimonialsSection.tsx) | [`sections/testimonials.json`](src/data/sections/testimonials.json)      |
| FAQ               | [`FaqSection.tsx`](src/components/sections/FaqSection.tsx)                  | [`sections/faq.json`](src/data/sections/faq.json)                        |

### Why GALVA.AI page

`/why-galva` carries the four bands that answer "why would a plating shop want
this?" rather than moving a visitor through the funnel. They were lifted off
the home page, which had reached ten bands and roughly 13,000px of scroll at
desktop widths.

| Band              | Component                                                                    | Data                                                                     |
| ----------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Page hero         | [`WhyGalvaHero.tsx`](src/app/why-galva/_components/WhyGalvaHero.tsx)         | [`why-galva/_data/content.ts`](src/app/why-galva/_data/content.ts)       |
| Why plating shops | [`WhyGalva.tsx`](src/components/sections/WhyGalva.tsx)                        | [`sections/why-galva.json`](src/data/sections/why-galva.json)            |
| Benefits          | [`BenefitsSection.tsx`](src/components/sections/BenefitsSection.tsx)          | [`sections/benefits.json`](src/data/sections/benefits.json)              |
| What you can ask  | [`CapabilitiesSection.tsx`](src/components/sections/CapabilitiesSection.tsx)  | `sections/solution.json` → `featuresSection`                             |
| Product tour      | [`FeaturesVideo.tsx`](src/components/sections/FeaturesVideo.tsx)              | [`sections/features.json`](src/data/sections/features.json)              |

Three things to know about this split:

- **`CapabilitiesSection` used to live inside `SolutionSection`**, between two
  hairline dividers. It still reads `solution.json → featuresSection`, so no
  content moved and the Strapi mapping is unchanged — but that key is now
  rendered by a component the solution band no longer imports.
- **`features.json` holds two bands** — `featuresVideo` and `industrySection` —
  and `FeaturesVideo` renders both. They share a divider and butt together at
  `canvas-200`, which is why nothing is slotted between them.
- **The product tour's `VideoObject` markup moved with the band.** Structured
  data has to sit on the page that embeds the thing it describes.

The section order is also the order that keeps every background joining without
a step: white → `galva-100` → `#F4F2FE` → `canvas-100` → `canvas-50` →
`canvas-200` → `canvas-50`. Reordering these bands means re-checking the seams.

### Platform page

`/platform` answers the questions the rest of the site does not: which model is
answering, can I keep a workspace per line, can I teach it our procedures, can
it reach our systems, and am I locked in. Six bands, one per question, in the
order a buyer asks them.

Unlike the home page and `/why-galva`, **every band here is page-local**. The
components live in `src/app/platform/_components/` and all of the copy lives in
a single `_data/content.ts`, following the pattern `/about`, `/pricing` and
`/solutions` already use. Nothing on this page reads `src/data/sections/**`.

| Band           | Component                                                                     | Section id      |
| -------------- | ----------------------------------------------------------------------------- | --------------- |
| Page hero      | [`PlatformHero.tsx`](src/app/platform/_components/PlatformHero.tsx)           | `platform-hero` |
| Multi-model AI | [`MultiModelSection.tsx`](src/app/platform/_components/MultiModelSection.tsx) | `multi-model`   |
| Projects       | [`ProjectsSection.tsx`](src/app/platform/_components/ProjectsSection.tsx)     | `projects`      |
| Skills         | [`SkillsSection.tsx`](src/app/platform/_components/SkillsSection.tsx)         | `skills`        |
| Plugins        | [`PluginsSection.tsx`](src/app/platform/_components/PluginsSection.tsx)       | `plugins`       |
| MCP connectors | [`McpSection.tsx`](src/app/platform/_components/McpSection.tsx)               | `mcp`           |
| Release status | [`RoadmapSection.tsx`](src/app/platform/_components/RoadmapSection.tsx)       | `roadmap`       |

All seven read [`platform/_data/content.ts`](src/app/platform/_data/content.ts).
Shared furniture — the band shell, the band header, the status chip, the icon
registry and the closing point grid — lives in
[`_components/shared.tsx`](src/app/platform/_components/shared.tsx).

Four things to know about this page:

- **`status` is the only claim on it that can quietly go stale.** Each
  capability object in `content.ts` carries one of `live` / `rolling` / `next`,
  and it drives both the chip in that capability’s own band *and* its row in
  the release-status band — `RoadmapSection` looks the value up rather than
  re-declaring it, so the two cannot disagree. The defaults are deliberately
  conservative. **Raising one is a marketing claim about shipped software.**
  Change it when the capability is in a customer’s hands, not when it is close.
- **No third-party model names anywhere.** The routing visual names capability
  archetypes (`Deep reasoning`, `Vision`, `Precision maths`) because which
  models GALVA licenses is a commercial detail that changes without notice, and
  a named model dates the page the week it is superseded. If the business ever
  wants real names, they go in `multiModel.routes` and nowhere else.
- **The connector tiles name categories, not vendors.** Logos would promise
  integrations on a schedule GALVA does not control, and would need each of
  those companies’ trademark permission. The categories are what a buyer is
  checking for anyway.
- **Both dark panels are rounded cards inside light sections**, never dark
  sections. A dark section butted against a light one is exactly the seam that
  produced the black hairline bug described under *Motion* below.

Backgrounds follow the home-page convention rather than the `/why-galva` one:
every band opens on `canvas-50` and closes on `canvas-100` or `canvas-200`,
with a `ScrollBeamDivider` as the first child of a `pt-0` section to cover the
step. `MultiModelSection` is the exception — it opens on white to meet the
hero’s bottom fade, so it passes `divider={false}`.

The home page carries a compact six-tile teaser for this page
(`PlatformSection`), between the solution and how-it-works bands. It is
deliberately the shortest band on that page: it exists to hand the visitor to
`/platform`, not to re-explain it.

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
| `platform/_components/shared.tsx` → `ICONS`                     | kebab-case     | 32 keys — `arrow-left-right`, `flask`, `scroll`, `shield-check`, `life-buoy`, …                        |
| `PlatformSection.tsx` → `PLATFORM_ICON_MAP`                     | kebab-case     | `sparkles`, `folders`, `sliders`, `puzzle`, `arrow-left-right`, `route`                                 |

Note that “kebab-case” does not mean “the Lucide export in kebab-case”. The
two platform registries map `flask` → `FlaskConical`, `scroll` → `ScrollText`,
`folders` → `FolderTree` and `table` → `Table2`, so keys are not portable even
between two registries that share a format.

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

> **The section seams are a real colour step, not just a decoration.** Nearly
> every section runs `canvas-50 → canvas-200` and the next one restarts at
> `canvas-50`, so the boundary is about 14 RGB values of difference and paints
> as a hard hairline across the full viewport width.
> [`ScrollBeamDivider`](src/components/ui/ScrollBeamDivider.tsx) covers it —
> but it is a `whileInView` animation, so it used to leave the bare step
> showing whenever it had not fired yet: at the bottom edge of the viewport
> (the old trigger margin was `-100px`, which excludes the bottom 100px) and
> at any point before hydration. It now paints a faint gradient hairline
> unconditionally in CSS and animates the bright beam on top. If you change a
> section's background ramp, check the seam above it.

> **The page container must stay light, too.** `body` is `#0a0318` site-wide so
> the dark footer and the dark final-CTA panels blend into it, and `<main>` on
> `/` and `/why-galva` used to repeat that colour behind a stack of light
> sections. Consecutive sections butt at exactly 0px in layout, but their
> heights are fractional — the problem band ends at y=2623.5 — so at some
> scroll positions Chrome rasterises a single pixel row that neither section
> covers. Against `#0a0318` that row painted as a hard black hairline across
> the full viewport width, which reads as a broken divider and is **not** the
> same bug as the one above. Both pages now use `bg-canvas-100`, which is
> within ~8 RGB of every section edge, so the bleed row is invisible. Verified
> with a control: re-inject `main { background: #0a0318 }` and 4 of 24 seam
> captures show the black row again.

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

### One hover effect with a trap in it

Footer links announce hover with a small dash that grows in to their left
(`w-0` → `w-4` plus `mr-2` — 24px in all, in
[`Footer.tsx`](src/components/layout/Footer.tsx)). That dash sits inside the
link's line box, and the footer columns are only about 160px wide, so it used
to take 24px of measure away from the label: hovering "Electroplating Job
Shops" rewrapped it onto a second line and pushed every link below it down.

`.gv-footer-link` in `globals.css` fixes that by handing the 24px straight
back — the link is `inline-flex`, so it is shrink-to-fit and a `margin-left`
of `-24px` restores exactly the measure the dash consumes. The label keeps its
width and its x-position; the dash just appears in the grid's 32px gutter.

**The two numbers are a pair.** If you resize the dash, the margin has to
follow, and both have to keep the same duration and easing — a margin that
settled faster than the dash would yank the label 24px to the left mid-hover,
which is the same bug mirrored. Verified by sampling the label's own rect
through the transition (40/90/150/220/300/420/650ms): 0px drift on a one-line
label, 0.4px of sub-pixel rounding on a two-line one.

Two things fall out of this that are worth knowing. Real phones never show the
dash at all — touch devices report `hover: none`, so `:hover` never matches.
And in a desktop window narrower than `sm`, where the link columns drop to two
and the left one sits against the container padding, the dash renders flush to
the window edge and squeezes to about 12px. Nothing clips and nothing
overflows, so it is left as is rather than special-cased.

---

## Performance and responsiveness

Measured with Lighthouse 12 against `npm run build && npm start`, median of
three runs per route. Mobile is the throttled preset (slow 4G, 4× CPU); desktop
is the desktop preset.

| Route                                 | Mobile | Desktop |
| ------------------------------------- | ------ | ------- |
| `/`                                   | 90     | 100     |
| `/why-galva`                          | 89     | 100     |
| `/platform`                           | 99     | 100     |
| `/pricing`                            | 92     | 100     |
| `/solutions`                          | 96     | 100     |
| `/solutions/electroplating-job-shops` | 92     | 100     |
| `/resources`                          | 96     | 100     |
| `/about`                              | 96     | 100     |
| `/book-a-demo`                        | 96     | 100     |
| `/contact-us`                         | 91     | 100     |
| `/legal/privacy`                      | 99     | 100     |

> `/platform` is the newest route and the fastest non-legal page on the site,
> for a boring reason worth copying: its hero is a server component using the
> CSS entrance kit, and every band below it is `next/dynamic` inside a
> `.gv-defer` wrapper, so a cold mobile load parses almost no JavaScript above
> the fold. Values from that run: FCP 1.2s, LCP 1.2s, CLS 0.01, TBT 100ms,
> with accessibility and SEO both 100. The desktop number is the preset’s
> usual ceiling and was not separately re-run.
>
> `/` and `/why-galva` were re-measured after the home page was split; the home
> page gained about four points from it, because three of its heaviest bands
> (benefits, the capability carousel and the product tour) left. The remaining
> rows were measured before that change and before the hero's spacing rework —
> none of those edits touch those routes, but treat the numbers as of that date
> rather than as freshly verified.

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
combination. Every `#section` anchor on `/` (eight), on `/why-galva` (four)
and on `/platform` (six) lands exactly on its intended 90px offset on a cold
load. The first section of each page is the exception by design: it is the
top of the page, so it scrolls to 0.

One navbar finding came out of that sweep. The desktop nav row is absolutely
positioned and centred; it used to use `left-1/2` with a translate, which
caps an absolutely positioned element’s shrink-to-fit width at **50% of its
containing block**. Adding a seventh top-level item (`Platform`) therefore
made it wrap at *every* width, not only narrow ones. It now uses
`inset-x-0` + `mx-auto` + `w-fit`, and the desktop/mobile switch moved from
`lg` to `xl`: seven items plus the brand and the two CTAs genuinely do not
fit at 1024, so 1024–1279 now gets the mobile drawer, which has always
listed the same items.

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

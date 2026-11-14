# GALVA.AI — marketing site

The product-marketing site for GALVA.AI, the electroplating assistant. Next.js
16 (App Router) + Tailwind v4 + Framer Motion, structured so that every piece of
copy and media can move to Strapi without touching a component.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Script              | Does                       |
| ------------------- | -------------------------- |
| `npm run dev`       | Dev server (Turbopack)     |
| `npm run build`     | Production build           |
| `npm start`         | Serve the production build |
| `npm run lint`      | ESLint (flat config)       |
| `npm run typecheck` | `tsc --noEmit`             |

---

## Before you do anything else

Two things in this repo are deliberately unfinished, and both are flagged where
they are used rather than only here:

1. **The legal pages are drafts.** All six render a visible "pending legal
   review" notice, and the registered street address is a placeholder. Have a
   Swiss lawyer review them, fill in the address in
   `src/app/legal/_data/company.ts`, then delete `REVIEW_NOTICE` from each
   document's `intro`.
2. **The testimonials and case studies are not real.**
   `src/data/sections/testimonials.json` is illustrative copy; the case studies
   are explicitly framed as worked scenarios with an on-page disclaimer.
   Replace them with approved customer quotes — do not "upgrade" a scenario by
   adding a company name to invented numbers.

Also: `src/data/footer.json` ships placeholder social links. They are internal
paths, which is what keeps them out of the Organization `sameAs` structured
data until real handles replace them.

### Leftovers from the previous scaffold

This directory previously held a clone of the GALVA.AI *product app*. Its route
files and components were left on disk (the sandbox blocked removing them) and
nothing in the marketing site imports them, but they still build as orphan
routes. Remove them:

```bash
rm -rf src/app/{dashboard,chat,auth,profile,subscription,termsncondition,privacypolicy} \
       src/app/api \
       src/components/{sections/Hero.tsx,sections/AppShowcase.tsx,sections/AuthForm.tsx} \
       src/content src/lib/cms src/lib/utils
```

`strapi/README.md` lists the schema files from that scaffold to delete too.
After removing them, run `npm run build` to confirm nothing was in use.

---

## Routes

| Route                              | Page                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------- |
| `/`                                | Home — hero, problem, solution, benefits, product tour, how it works, guide, testimonials, why GALVA.AI, FAQ |
| `/about`                           | The brand entity page — what GALVA.AI is, who builds it, and what it is not            |
| `/solutions`                       | Industry hub                                                                            |
| `/solutions/electroplating-job-shops` | Flagship industry page, with the self-assessment                                     |
| `/solutions/surface-finishing`     | Multi-line plants                                                                       |
| `/solutions/training-academies`    | Colleges and apprenticeships                                                            |
| `/pricing`                         | Personal / Personal Pro / Corporate, FAQ, closing CTA                                   |
| `/resources`                       | Resource hub, surfacing the newest item from each library                               |
| `/resources/blogs`                 | Blog listing (`?page=`, `?q=`, `?category=`) + `/[slug]`                                |
| `/resources/case-studies`          | Worked scenarios + `/[slug]`                                                            |
| `/resources/whitepapers`           | Technical notes + `/[slug]`                                                             |
| `/resources/faqs`                  | 308 → `/#faq`                                                                           |
| `/book-a-demo`                     | Demo funnel step 1 — qualifying copy + form                                             |
| `/book-a-demo/thank-you`           | Step 2 — confirmation, the guide, two exits (noindex)                                   |
| `/contact-us`                      | Step 3 — booking calendar                                                               |
| `/contact-sales`                   | General contact                                                                         |
| `/legal/*`                         | Terms, Privacy, Cookies, Acceptable Use, Disclaimer, Copyright                          |
| `/go/*`                            | Outbound redirects into the product (`sign-in`, `sign-up`, `app`, `product`)            |
| `*`                                | 404 with four real exits                                                                |

---

## The design system

All of it lives in [`src/app/globals.css`](src/app/globals.css) as Tailwind v4
`@theme` tokens.

### Palette

Every colour derives from the three hues the GALVA.AI product already uses — the
blurred-blob backdrop and the signature CTA gradient:

```
#C39FFF  violet        #A19FFF  periwinkle        #77AAFF  blue
```

plus the product's dark surface `#180526` and its dark-mode accent `#00FFC2`.

Those three are pastels: perfect as washes and glows, unusable as text or as a
white-text button fill (`#77AAFF` carries white at about 2.4:1). So each is
extended into a full ramp — the brand hue keeps its slot at `-300`, tints go
above it, shades below:

| Ramp     | Brand hue sits at | Use                                              |
| -------- | ----------------- | ------------------------------------------------ |
| `galva-` | `galva-300` (#C39FFF) | Primary violet. `galva-950` is the dark surface |
| `peri-`  | `peri-300` (#A19FFF)  | The gradient's middle                       |
| `bolt-`  | `bolt-300` (#77AAFF)  | The cool end                                |
| `mint-`  | `mint-400` (#00FFC2)  | "Resolved / verified / in control" states   |
| `canvas-`| —                     | Page backgrounds                            |

Rule of thumb: **50–200** backgrounds and rings · **300** the literal brand hue,
glows and decorative fills · **400–500** icons and gradient mid-stops ·
**600–700** body text and anything carrying white · **900–950** dark surfaces.

### Gradients

Three, declared as custom properties and exposed as utilities:

| Utility          | Value                      | Use                                     |
| ---------------- | -------------------------- | --------------------------------------- |
| `bg-grad-brand`  | `#C39FFF → #A19FFF → #77AAFF` | The product's own pastel gradient. Decorative fills only — never white text |
| `bg-grad-deep`   | `#7E36E8 → #574FE0 → #2E6FE6` | Every primary button. Same identity, shifted until white clears 4.5:1 |
| `bg-grad-tri`    | `#6425BE → #574FE0 → #1E55BC` | Gradient headline text                |

### Type

Poppins (400–900), self-hosted through `next/font` and wired into Tailwind's
`--font-sans`, so every element inherits it without a single component
referencing a font.

### Motion

Framer Motion throughout: magnetic CTAs, scroll-triggered reveals, the
`ScrollBeamDivider` at every section seam, a CSS marquee for testimonials, and
canvas particles in the hero. Every keyframe in `globals.css` has a
`prefers-reduced-motion: reduce` opt-out, and the components that animate
imperatively check `useReducedMotion()`.

---

## Decisions worth knowing about

A few places where the obvious implementation was rejected, and why.

**The hero chat is a script, not a model.** `AssistantDock` replays reviewed
exchanges from `src/data/sections/assistant-demo.json` and labels itself
"Demo". A live model on a marketing page costs an inference per view, needs a
key in the browser's reach, and — for a product whose pitch is that its answers
are verified — would put unreviewed chemistry advice on the front page.

**The product tour and the booking calendar load on a click.** Both are
facades. The tour is a self-hosted 12 MB MP4 behind a poster frame; the
calendar is a third-party widget that sets cookies the moment it renders.
Loading either on page load would quietly make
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
probable cause"). The `_statsNote` keys in the data files record this.

**The three industry pages share one template.** Three separately written pages
become three designs within a year. `src/app/solutions/_components/` renders an
`IndustryPageContent` object; every block below the hero is optional, so a thin
page is a legitimate state rather than a broken one.

**Structured data asserts only what the page says.** The Organization graph
names the Swiss company and the founder's trade qualification; there is
deliberately **no** `offers` node for the pricing figures, because price markup
is eligible for rich results and is the first thing to attract a manual action
when it drifts. The FAQ markup is generated from the same array the page
renders, so the two cannot disagree.

---

## Project layout

```
public/
  Logo/        GALVA.AI wordmarks (black + white)
  UI-logo/     chat and subscription tile icons
  Video/       the product tour MP4
  assets/      backdrop SVG, app mock-up, founder portrait, signature
  downloads/   the lead-magnet PDF
  galva-mark.svg  square brand mark (assistant dock, node diagram, PWA icon)
src/
  app/
    (routes)   one folder per route; page copy in `_data`, page-only components
               in `_components`
    globals.css  the entire design system
    robots.ts · sitemap.ts · manifest.ts · opengraph-image.tsx
  components/
    layout/    Navbar, Footer, ScrollToHash
    sections/  one file per home-page band
    resources/ listing, card, article, sidebar — shared by all three libraries
    ui/        MagneticButton, AssistantDock, ContactForm, BookingEmbed, …
  data/        home-page section content (JSON)
  lib/         site, scroll, page-metadata, structured-data, resource-library
  types/       content blocks, resources, shared interfaces
strapi/        ready-to-import schemas + migration guide
```

### Where content lives

Nothing is hardcoded in a component. Home-page bands read
`src/data/sections/*.json`; every route reads its own `_data` module. Icons are
string `iconKey`s resolved through a registry inside the component, so the data
stays serialisable — which is what makes the Strapi migration a field mapping
rather than a rewrite. See [`strapi/README.md`](strapi/README.md).

---

## Known gaps

- **Mobile layouts were not visually verified.** The responsive rules are in
  place at every breakpoint, but the browser tooling available during the build
  would not apply a viewport resize, so phone and tablet rendering has only been
  reasoned about, not seen. Check it before launch.
- **Social links are placeholders** (`src/data/footer.json`).
- **The registered street address is a placeholder**
  (`src/app/legal/_data/company.ts`).
- **No analytics, no consent banner.** Nothing is loaded that would need one;
  if you set `NEXT_PUBLIC_GTM_ID`, add a consent mechanism and update
  `/legal/cookies` to match.
#   G a l v a A i  
 
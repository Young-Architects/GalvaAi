# Architecture Snapshot

## Repository Map

81 modules, 781 symbols, grouped by area. Every module is in `facts.jsonl`, or query_facts(kind="module").

| Area | Modules | Symbols | Languages |
|------|---------|---------|-----------|
| `src` | 80 | 776 | typescript |
| `.` | 1 | 5 | typescript |

Largest modules:
- `src/components/sections` — 132 symbols (typescript)
- `src/components/ui` — 64 symbols (typescript)
- `src/lib` — 62 symbols (typescript)
- `src/components/layout` — 43 symbols (typescript)
- `src/components/resources` — 43 symbols (typescript)
- `src/lib/cms` — 43 symbols (typescript)
- `src/app/platform/_components` — 32 symbols (typescript)
- `src/app/solutions/_components` — 32 symbols (typescript)
- `src/app` — 25 symbols (typescript)
- `src/types` — 23 symbols (typescript)
- `src/app/pricing/_components` — 15 symbols (typescript)
- `src/app/legal/_data` — 13 symbols (typescript)
- `src/components/providers` — 12 symbols (typescript)
- `src/app/platform` — 9 symbols (typescript)
- `src/app/resources/case-studies/_data` — 9 symbols (typescript)
- `src/app/resources/blogs/_data` — 8 symbols (typescript)
- `src/app/resources/whitepapers/_data` — 8 symbols (typescript)
- `src/app/why-galva` — 8 symbols (typescript)
- `src/lib/cms/adapters` — 8 symbols (typescript)
- `src/app/contact-us/_data` — 7 symbols (typescript)

## Extraction Quality

- Files parsed: **185** / 273 seen (5 file(s) + 3 directory tree(s) skipped by ignore globs)
- Parse errors: 0

## Architecture Pattern

**Architecture pattern: nextjs** (confidence: 95%)

Recognised nextjs from directory names: 78 of 81 typescript modules classified. All 188 imports between ordered layers run inward; none run against the order.

Layer mapping:
- module "src/app" maps to layer "pages"
- module "src/app/about" maps to layer "pages"
- module "src/app/about/_data" maps to layer "pages"
- module "src/app/api/revalidate" maps to layer "pages"
- module "src/app/auth" maps to layer "pages"
- module "src/app/book-a-demo" maps to layer "pages"
- module "src/app/book-a-demo/_components" maps to layer "pages"
- module "src/app/book-a-demo/_data" maps to layer "pages"
- module "src/app/book-a-demo/thank-you" maps to layer "pages"
- module "src/app/book-a-demo/thank-you/_components" maps to layer "pages"
- module "src/app/book-a-demo/thank-you/_data" maps to layer "pages"
- module "src/app/chat" maps to layer "pages"
- … and 66 more (query_insights(explainer="layers") for all)

## How to Add a Feature

This code is laid out as **nextjs**. A dependency runs from an outer layer to an inner one, so a feature is built inward:

1. **pages** — e.g. `src/app`
2. **components** — e.g. `src/components/layout`
3. **hooks** — e.g. `src/hooks`
4. **lib, types** — e.g. `src/lib`

## Entry Points

40 routes, 15 shown:
- **route** ALL `/api/revalidate` (src/app/api/revalidate/route.ts)
- **route** ALL `/go/[target]` (src/app/go/[target]/route.ts)
- **route** GET `/` (src/app/layout.tsx)
- **route** GET `/` (src/app/page.tsx)
- **route** GET `/about` (src/app/about/page.tsx)
- **route** GET `/auth` (src/app/auth/page.tsx)
- **route** GET `/book-a-demo/thank-you` (src/app/book-a-demo/thank-you/page.tsx)
- **route** GET `/book-a-demo` (src/app/book-a-demo/page.tsx)
- **route** GET `/chat` (src/app/chat/page.tsx)
- **route** GET `/contact-sales` (src/app/contact-sales/page.tsx)
- **route** GET `/contact-us` (src/app/contact-us/page.tsx)
- **route** GET `/dashboard` (src/app/dashboard/page.tsx)
- **route** GET `/legal/acceptable-use` (src/app/legal/acceptable-use/page.tsx)
- **route** GET `/legal/cookies` (src/app/legal/cookies/page.tsx)
- **route** GET `/legal/copyright` (src/app/legal/copyright/page.tsx)
- … and 25 more (query_facts(kind="route") for all)

## Routes

| Method | Path | File | Type |
|--------|------|------|------|
| GET | `/` | `src/app/layout.tsx` | layout |
| GET | `/` | `src/app/page.tsx` | page |
| GET | `/about` | `src/app/about/page.tsx` | page |
| ALL | `/api/revalidate` | `src/app/api/revalidate/route.ts` | route |
| GET | `/auth` | `src/app/auth/page.tsx` | page |
| GET | `/book-a-demo` | `src/app/book-a-demo/page.tsx` | page |
| GET | `/book-a-demo/thank-you` | `src/app/book-a-demo/thank-you/page.tsx` | page |
| GET | `/chat` | `src/app/chat/page.tsx` | page |
| GET | `/contact-sales` | `src/app/contact-sales/page.tsx` | page |
| GET | `/contact-us` | `src/app/contact-us/page.tsx` | page |
| GET | `/dashboard` | `src/app/dashboard/page.tsx` | page |
| ALL | `/go/[target]` | `src/app/go/[target]/route.ts` | route |
| GET | `/legal/acceptable-use` | `src/app/legal/acceptable-use/page.tsx` | page |
| GET | `/legal/cookies` | `src/app/legal/cookies/page.tsx` | page |
| GET | `/legal/copyright` | `src/app/legal/copyright/page.tsx` | page |
| GET | `/legal/disclaimer` | `src/app/legal/disclaimer/page.tsx` | page |
| GET | `/legal/privacy` | `src/app/legal/privacy/page.tsx` | page |
| GET | `/legal/terms` | `src/app/legal/terms/page.tsx` | page |
| GET | `/platform` | `src/app/platform/page.tsx` | page |
| GET | `/pricing` | `src/app/pricing/page.tsx` | page |
| GET | `/privacypolicy` | `src/app/privacypolicy/page.tsx` | page |
| GET | `/profile` | `src/app/profile/page.tsx` | page |
| GET | `/resources` | `src/app/resources/page.tsx` | page |
| GET | `/resources/blogs` | `src/app/resources/blogs/layout.tsx` | layout |
| GET | `/resources/blogs` | `src/app/resources/blogs/page.tsx` | page |
| GET | `/resources/blogs/[slug]` | `src/app/resources/blogs/[slug]/page.tsx` | page |
| GET | `/resources/case-studies` | `src/app/resources/case-studies/layout.tsx` | layout |
| GET | `/resources/case-studies` | `src/app/resources/case-studies/page.tsx` | page |
| GET | `/resources/case-studies/[slug]` | `src/app/resources/case-studies/[slug]/page.tsx` | page |
| GET | `/resources/faqs` | `src/app/resources/faqs/page.tsx` | page |
| GET | `/resources/whitepapers` | `src/app/resources/whitepapers/layout.tsx` | layout |
| GET | `/resources/whitepapers` | `src/app/resources/whitepapers/page.tsx` | page |
| GET | `/resources/whitepapers/[slug]` | `src/app/resources/whitepapers/[slug]/page.tsx` | page |
| GET | `/solutions` | `src/app/solutions/page.tsx` | page |
| GET | `/solutions/electroplating-job-shops` | `src/app/solutions/electroplating-job-shops/page.tsx` | page |
| GET | `/solutions/surface-finishing` | `src/app/solutions/surface-finishing/page.tsx` | page |
| GET | `/solutions/training-academies` | `src/app/solutions/training-academies/page.tsx` | page |
| GET | `/subscription` | `src/app/subscription/page.tsx` | page |
| GET | `/termsncondition` | `src/app/termsncondition/page.tsx` | page |
| GET | `/why-galva` | `src/app/why-galva/page.tsx` | page |

## Dependency Rules

- `src/app/book-a-demo/thank-you` -> `src/lib`
- `src/app/legal` -> `src/lib`
- `src/app/platform` -> `src/hooks`
- `src/app/resources/blogs` -> `src/lib`
- `src/app/resources/case-studies` -> `src/lib`
- `src/app/resources/whitepapers` -> `src/lib`
- `src/app/solutions` -> `src/lib`
- `src/app` -> `src/lib/cms`
- `src/app` -> `src/lib`
- `src/components/sections` -> `src/types`
- `src/components/ui` -> `src/types`
- `src/components` -> `src/components/providers`
- `src/components` -> `src/hooks`
- `src/components` -> `src/lib/utils`
- `src/components` -> `src/lib`
- `src/lib/cms` -> `src/lib/cms`
- `src` -> `src/lib`

## Critical Modules

| Module | Fan-In | Fan-Out | Criticality |
|--------|--------|---------|-------------|
| `src/lib` | 19 | 0 | high |
| `src/app` | 0 | 14 | high |
| `src/lib/cms` | 6 | 1 | medium |
| `src/hooks` | 3 | 0 | low |
| `src/types` | 3 | 0 | low |
| `src/components/providers` | 2 | 0 | low |
| `src/components/sections` | 0 | 2 | low |
| `src/lib/utils` | 2 | 0 | low |
| `src/app/book-a-demo/thank-you` | 0 | 1 | low |
| `src/app/platform` | 0 | 1 | low |

## Risk Zones

- **Cyclic dependency detected (4 modules)** (confidence: 100%): The following modules form a dependency cycle: src/content -> src/content/legal -> src/lib/cms -> src/lib/cms/adapters -> src/content. This can cause initialization issues, make refactoring harder, and indicates tight coupling.

---

*Generated at 2026-11-29T17:59:40Z in 1.9003187s. 1795 facts, 78 insights.*

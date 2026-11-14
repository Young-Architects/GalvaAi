# Strapi schemas for the GALVA.AI marketing site

> **Leftovers to delete first.** This folder also contains schemas from the
> earlier GALVA.AI *product-app* scaffold that previously occupied this
> repository. They describe the signed-in app (auth, chat, dashboard,
> subscription), not this marketing site, and importing them would create
> collections nothing here reads. Delete these before importing:
>
> ```
> strapi/content-types/{auth-page,chat-mode,dashboard-page,subscription-page,plan}.schema.json
> strapi/components/sections/{app-showcase,card-grid,founder-story,intro-cta,reveal-list}.json
> strapi/components/shared/{auth-fields,auth-mode,billing-option,card,legal-clause,nav-actions,plan-feature,reveal-card}.json
> ```
>
> Everything else in this folder belongs to the marketing site.

Ready-to-import content types and components matching the JSON and TypeScript
data files this site already ships with. Nothing here is required to run the
site — it runs entirely on local content today — but every data file was shaped
so that moving to Strapi is a field-for-field mapping rather than a rewrite.

## Why the site is already Strapi-shaped

Three rules were followed throughout, and they are what make the migration
small:

1. **No component reads content directly.** Each one imports a single data
   module (`@/data/sections/hero.json`, `./_data/content.ts`, …). Swap that
   module for a fetch and the component is untouched.
2. **Data files are serialisable.** No JSX, no React components, no functions
   inside content. Icons are string `iconKey`s mapped to Lucide components by a
   registry inside the component — which is exactly what Strapi can store.
3. **Copy and configuration are separated.** Prices, policy text and section
   copy live in content files; origins, API keys and feature flags live in
   environment variables. An editor can never break sign-in with a typo.

## Installing the schemas

Copy each file into your Strapi project, keeping the folder structure:

```
strapi/content-types/<name>.schema.json   ->  src/api/<name>/content-types/<name>/schema.json
strapi/components/<category>/<name>.json  ->  src/components/<category>/<name>.json
```

Restart Strapi. The collections appear in the admin.

## Filling it in

`src/data/**` and each route's `_data/**` hold every string the site renders, in
the same shape as the schemas — so they double as the fill-in sheet. Upload the
files in `public/` (the two logos, `galva-mark.svg`, `LandingPage-App.png`,
`Patrik_picture.png`, `Signature.png` and `Video/LandingPageVideo.mp4`) to the
Strapi media library and attach them to the matching fields.

## Wiring the site up

1. **Grant read access.** Either make the collections public under
   *Settings → Roles → Public → find/findOne*, or create a read-only API token
   (*Settings → API Tokens*).

2. **Point the site at it.** In `.env.local`:

   ```ini
   CMS_SOURCE=strapi
   NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
   STRAPI_API_TOKEN=<token, if the API is not public>
   STRAPI_REVALIDATE_SECONDS=60
   STRAPI_WEBHOOK_SECRET=<any long random string>
   ```

   `next.config.ts` reads `NEXT_PUBLIC_STRAPI_URL` and adds it to
   `images.remotePatterns`, so `/uploads/**` media is optimised by `next/image`.

3. **Replace one data module at a time.** Start with the blog — it is the
   library that grows weekly and the one with the least coupling. In
   `src/app/resources/blogs/_data/posts.ts`, replace the exported array with a
   fetch returning the same `ResourceItem[]`, then flip `dynamicParams` to
   `true` in `[slug]/page.tsx` so newly published posts render on first request.
   Nothing else in that route changes.

4. **Make edits appear immediately.** Next 16 does not cache `fetch` by
   default, so a Strapi client should revalidate on a timer and tag its
   requests. For instant updates, add a Strapi webhook
   (*Settings → Webhooks*) on the publish/update/delete events pointing at a
   revalidation route in this app, which calls `revalidateTag('strapi', 'max')`.

Set `CMS_SOURCE=local` (or leave it unset) at any time to fall back to the
bundled content — useful for local work with Strapi switched off.

## What is in here

| Content type | Holds | Mirrors |
| --- | --- | --- |
| `site-settings` | Brand name, contact details, product URL | `src/lib/site.ts` (the non-secret half) |
| `navigation` | Navbar items, dropdowns, mega panel, CTAs | `src/data/navigation.json` |
| `footer` | Brand block, link columns, socials, legal links | `src/data/footer.json` |
| `home-page` | Every band of the home page | `src/data/sections/*.json` |
| `industry-page` | The three `/solutions/*` pages | `src/app/solutions/*/_data/content.ts` |
| `pricing-page` | Plans, FAQ, final CTA | `src/app/pricing/_data/content.ts` |
| `resource` | Blogs, case studies and whitepapers in one collection | `src/app/resources/*/_data/*.ts` |
| `legal-page` | The six `/legal/*` documents | `src/app/legal/*/_data/content.ts` |
| `about-page` | The brand entity page | `src/app/about/_data/content.ts` |
| `contact-page` | Contact, demo-form and booking copy | `src/app/contact-*/_data/content.ts` |

The three resource libraries deliberately share **one** collection type with a
`library` enum, because they already share one `ResourceItem` shape and one set
of rendering components. Three collections would be three places to change a
field.

## A note on the content that is not ready

Two data files carry prominent warnings that must survive the migration:

- `src/data/sections/testimonials.json` holds **illustrative copy, not real
  customer quotes**. Do not import it as published testimonials.
- `src/app/resources/case-studies/_data/case-studies.ts` holds **worked
  scenarios, not customer stories**, and each one renders a visible disclaimer.
  The `scenarioNote` field in `resource.schema.json` exists so that disclaimer
  survives in Strapi rather than being lost in a copy-paste.

Likewise, the six `/legal/*` documents are drafts pending legal review and each
renders a notice saying so. Remove those notices when, and only when, a lawyer
has reviewed them.

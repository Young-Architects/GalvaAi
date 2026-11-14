import { revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'

/**
 * Strapi webhook target for on-demand content refresh.
 *
 * Point a Strapi webhook (Settings -> Webhooks) at
 * `POST https://<your-site>/api/revalidate?secret=<STRAPI_WEBHOOK_SECRET>`
 * on the entry publish/update/delete events. Everything fetched through
 * `strapiFetch` is tagged `strapi`, so one call refreshes the whole site.
 */
export async function POST(request: Request) {
  const secret = process.env.STRAPI_WEBHOOK_SECRET

  if (!secret) {
    return NextResponse.json({ revalidated: false, reason: 'STRAPI_WEBHOOK_SECRET is not set' }, { status: 500 })
  }

  const url = new URL(request.url)
  const provided = url.searchParams.get('secret') ?? request.headers.get('x-strapi-secret')

  if (provided !== secret) {
    return NextResponse.json({ revalidated: false, reason: 'Invalid secret' }, { status: 401 })
  }

  // Next 16 requires a cacheLife profile as the second argument.
  revalidateTag('strapi', 'max')

  return NextResponse.json({ revalidated: true, now: Date.now() })
}

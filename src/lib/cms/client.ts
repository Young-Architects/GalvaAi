/**
 * Minimal Strapi v5 REST client.
 *
 * Used only by the `strapi` adapter. It stays dependency-free on purpose:
 * a tiny query-string builder plus a typed `fetch` wrapper is all the site
 * needs, and it keeps the bundle out of the critical path.
 */

export class StrapiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly endpoint: string,
  ) {
    super(message)
    this.name = 'StrapiError'
  }
}

export function getStrapiUrl(): string {
  const url = process.env.NEXT_PUBLIC_STRAPI_URL
  if (!url) {
    throw new Error(
      'NEXT_PUBLIC_STRAPI_URL is not set. Set it in .env.local, or set CMS_SOURCE=local to use bundled content.',
    )
  }
  return url.replace(/\/$/, '')
}

/** Absolute URL for a Strapi media item (uploads can be local or on a CDN). */
export function strapiMediaUrl(url: string | null | undefined): string {
  if (!url) return ''
  if (/^https?:\/\//.test(url) || url.startsWith('data:')) return url
  return `${getStrapiUrl()}${url.startsWith('/') ? url : `/${url}`}`
}

type QueryValue = string | number | boolean | null | undefined | QueryValue[] | { [key: string]: QueryValue }

/**
 * Serialises nested objects into Strapi's bracket syntax, e.g.
 * `{ populate: { hero: { populate: '*' } } }` -> `populate[hero][populate]=*`
 */
export function buildQuery(params: Record<string, QueryValue>, prefix = ''): string {
  const parts: string[] = []

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue
    const path = prefix ? `${prefix}[${key}]` : key

    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (item !== null && typeof item === 'object') {
          parts.push(buildQuery(item as Record<string, QueryValue>, `${path}[${index}]`))
        } else {
          parts.push(`${encodeURIComponent(`${path}[${index}]`)}=${encodeURIComponent(String(item))}`)
        }
      })
    } else if (typeof value === 'object') {
      parts.push(buildQuery(value as Record<string, QueryValue>, path))
    } else {
      parts.push(`${encodeURIComponent(path)}=${encodeURIComponent(String(value))}`)
    }
  }

  return parts.filter(Boolean).join('&')
}

const revalidateSeconds = Number(process.env.STRAPI_REVALIDATE_SECONDS ?? 60)

/**
 * Fetches a Strapi endpoint.
 *
 * Next 16 does not cache `fetch` by default, so content is revalidated on a
 * timer here. For on-demand updates, point a Strapi webhook at
 * `/api/revalidate` (see `src/app/api/revalidate/route.ts`), which calls
 * `revalidateTag('strapi')`.
 */
export async function strapiFetch<T>(
  endpoint: string,
  params: Record<string, QueryValue> = {},
): Promise<T> {
  const query = buildQuery(params)
  const path = `/api/${endpoint.replace(/^\//, '')}${query ? `?${query}` : ''}`
  const token = process.env.STRAPI_API_TOKEN

  const response = await fetch(`${getStrapiUrl()}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    next: { revalidate: revalidateSeconds, tags: ['strapi', endpoint] },
  })

  if (!response.ok) {
    throw new StrapiError(
      `Strapi request failed with ${response.status} ${response.statusText}`,
      response.status,
      path,
    )
  }

  const json = (await response.json()) as { data: T }
  return json.data
}

import type { CmsAdapter } from './adapter'
import { localAdapter } from './adapters/local'
import { strapiAdapter } from './adapters/strapi'

/**
 * The one place that decides where content comes from.
 *
 * `CMS_SOURCE=strapi` in `.env.local` flips the whole site over to Strapi;
 * anything else (including unset) keeps the bundled content in `src/content`.
 */
export const cms: CmsAdapter =
  process.env.CMS_SOURCE === 'strapi' ? strapiAdapter : localAdapter

export type { CmsAdapter } from './adapter'
export * from './types'
